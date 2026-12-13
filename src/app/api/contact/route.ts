
import { NextResponse } from "next/server";

import {
  contactSchema,
  createLimiter,
  fieldErrors,
} from "@/lib/contact";

import { site } from "@/content/site";

// -----------------------------------------------------------------------------
// Configuration
// -----------------------------------------------------------------------------

export const runtime = "nodejs";

const MAX_BODY_SIZE = 20_000;
const REQUEST_TIMEOUT = 10_000;

const allow = createLimiter(5, 10 * 60 * 1000);

const RESEND_URL = "https://api.resend.com/emails";

// -----------------------------------------------------------------------------
// Response helpers
// -----------------------------------------------------------------------------

function reply(status: number, body: object) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

// -----------------------------------------------------------------------------
// Request body
// -----------------------------------------------------------------------------

class BodyTooLargeError extends Error {}

async function readLimitedBody(request: Request): Promise<string> {
  const contentLength = request.headers.get("content-length");

  if (contentLength !== null) {
    const size = Number(contentLength);

    if (!Number.isSafeInteger(size) || size < 0) {
      throw new Error("Invalid content length.");
    }

    if (size > MAX_BODY_SIZE) {
      throw new BodyTooLargeError();
    }
  }

  if (!request.body) {
    return "";
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];

  let totalSize = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      totalSize += value.byteLength;

      if (totalSize > MAX_BODY_SIZE) {
        await reader.cancel();
        throw new BodyTooLargeError();
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(totalSize);

  let offset = 0;

  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder("utf-8", {
    fatal: true,
  }).decode(body);
}

// -----------------------------------------------------------------------------
// Origin validation
// -----------------------------------------------------------------------------

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");

  if (!origin) return true;

  try {
    const parsedOrigin = new URL(origin);
    const requestOrigin = new URL(request.url);

    return (
      !parsedOrigin.username &&
      !parsedOrigin.password &&
      parsedOrigin.origin === origin &&
      parsedOrigin.origin === requestOrigin.origin
    );
  } catch {
    return false;
  }
}

// -----------------------------------------------------------------------------
// Client identification
// -----------------------------------------------------------------------------

function getClientIp(request: Request): string {
  const forwardedFor = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    .trim();

  const realIp = request.headers
    .get("x-real-ip")
    ?.trim();

  return realIp || forwardedFor || "unknown";
}

// -----------------------------------------------------------------------------
// Email delivery
// -----------------------------------------------------------------------------

async function sendEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is missing.");
    return false;
  }

  const response = await fetch(RESEND_URL, {
    method: "POST",

    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      from:
        process.env.CONTACT_FROM_EMAIL ||
        "Portfolio <onboarding@resend.dev>",

      to: [
        process.env.CONTACT_TO_EMAIL || site.contact.email,
      ],

      reply_to: data.email,

      subject: `Portfolio: ${data.subject}`,

      text: [
        `From: ${data.name} <${data.email}>`,
        "",
        `Subject: ${data.subject}`,
        "",
        data.message,
      ].join("\n"),
    }),

    signal: AbortSignal.timeout(REQUEST_TIMEOUT),
    cache: "no-store",
  });

  if (!response.ok) {
    console.error(
      "Contact delivery failed. Resend status:",
      response.status
    );

    return false;
  }

  return true;
}

// -----------------------------------------------------------------------------
// POST handler
// -----------------------------------------------------------------------------

export async function POST(request: Request) {
  // 1. Validate content type.

  const contentType = request.headers.get("content-type") ?? "";

  const mediaType = contentType
    .split(";")[0]
    .trim()
    .toLowerCase();

  if (mediaType !== "application/json") {
    return reply(415, {
      error: "Send JSON.",
    });
  }

  // 2. Validate origin.

  if (!isSameOrigin(request)) {
    return reply(403, {
      error: "Cross-site requests are not accepted.",
    });
  }

  // 3. Check Fetch Metadata.

  if (
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return reply(403, {
      error: "Cross-site requests are not accepted.",
    });
  }

  // 4. Read request body safely.

  let raw: string;

  try {
    raw = await readLimitedBody(request);
  } catch (error) {
    if (error instanceof BodyTooLargeError) {
      return reply(413, {
        error: "Message is too large.",
      });
    }

    return reply(400, {
      error: "Unable to read request body.",
    });
  }

  // 5. Parse JSON.

  let json: unknown;

  try {
    json = JSON.parse(raw);
  } catch {
    return reply(400, {
      error: "Invalid JSON.",
    });
  }

  // 6. Validate contact fields.

  const parsed = contactSchema.safeParse(json);

  if (!parsed.success) {
    return reply(422, {
      error: "Please check the highlighted fields.",
      fields: fieldErrors(parsed.error),
    });
  }

  const {
    name,
    email,
    subject,
    message,
    company,
  } = parsed.data;

  // 7. Honeypot protection.

  if (company) {
    return reply(200, {
      ok: true,
    });
  }

  // 8. Rate limiting.

  const ip = getClientIp(request);

  if (!allow(ip)) {
    return reply(429, {
      error: "Too many messages. Please try again in a few minutes.",
    });
  }

  // 9. Check Resend configuration.

  if (!process.env.RESEND_API_KEY) {
    return reply(503, {
      error: `The form is not connected yet. Please email ${site.contact.email}.`,
    });
  }

  // 10. Send email.

  try {
    const sent = await sendEmail({
      name,
      email,
      subject,
      message,
    });

    if (!sent) {
      return reply(502, {
        error: `Your message could not be sent. Please email ${site.contact.email}.`,
      });
    }

    // 11. Success.

    return reply(200, {
      ok: true,
    });
  } catch (error) {
    console.error(
      "Contact delivery failed:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return reply(502, {
      error: `Your message could not be sent. Please email ${site.contact.email}.`,
    });
  }
}

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { contactSchema, createLimiter } from "@/lib/contact";
import { POST } from "@/app/api/contact/route";

const good = { name: "Asha Rao", email: "asha@example.com", subject: "Hello there", message: "I would like to talk about a role." };
let ip = 0;
const post = (body: unknown, headers: Record<string, string> = {}) =>
  POST(new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", host: "localhost", "x-forwarded-for": `10.0.0.${++ip}`, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  }));

describe("validation", () => {
  it("accepts a valid message", () => expect(contactSchema.safeParse(good).success).toBe(true));
  it("rejects header injection and bad email", () => {
    expect(contactSchema.safeParse({ ...good, subject: "a\r\nBcc: x@y.z" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...good, email: "nope" }).success).toBe(false);
  });
  it("limits repeated requests, then recovers", () => {
    const allow = createLimiter(2, 1000);
    expect([allow("a", 0), allow("a", 1), allow("a", 2), allow("a", 2000)]).toEqual([true, true, false, true]);
  });
});

describe("POST /api/contact", () => {
  const fetchMock = vi.fn();
  beforeEach(() => { vi.stubGlobal("fetch", fetchMock); fetchMock.mockResolvedValue(new Response("{}", { status: 200 })); vi.stubEnv("RESEND_API_KEY", "test-key"); });
  afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); fetchMock.mockReset(); });

  it("delivers a valid message with reply-to", async () => {
    expect((await post(good)).status).toBe(200);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).reply_to).toBe(good.email);
  });
  it("returns field errors", async () => {
    const res = await post({ ...good, name: "" });
    expect(res.status).toBe(422);
    expect((await res.json()).fields.name).toBeTruthy();
  });
  it("silently drops honeypot submissions", async () => {
    expect((await post({ ...good, company: "bot" })).status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("rejects other origins, wrong types, bad JSON and oversized bodies", async () => {
    expect((await post(good, { origin: "https://evil.example" })).status).toBe(403);
    expect((await post(good, { "content-type": "text/plain" })).status).toBe(415);
    expect((await post("{")).status).toBe(400);
    expect((await post("x".repeat(20_001))).status).toBe(413);
  });
  it("rate limits one address", async () => {
    const h = { "x-forwarded-for": "9.9.9.9" };
    for (let i = 0; i < 5; i++) await post(good, h);
    expect((await post(good, h)).status).toBe(429);
  });
  it("says so when email is not configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await post(good)).status).toBe(503);
  });
  it("reports provider failure without leaking details", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockResolvedValue(new Response("secret", { status: 500 }));
    const res = await post(good);
    expect(res.status).toBe(502);
    expect(JSON.stringify(await res.json())).not.toContain("secret");
  });
});

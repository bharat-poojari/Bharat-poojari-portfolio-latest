import { z } from "zod";

const oneLine = (s: string) => !/[\r\n]/.test(s);

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80, "Name is too long.").refine(oneLine, "Use a single line."),
  email: z.string().trim().max(120).pipe(z.email("Enter a valid email address.")),
  subject: z.string().trim().min(3, "Add a short subject.").max(120, "Subject is too long.").refine(oneLine, "Use a single line."),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(4000, "Message is too long."),
  company: z.string().max(200).optional(), // honeypot: people never see or fill this
});
export type ContactInput = z.infer<typeof contactSchema>;

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) out[String(issue.path[0])] ??= issue.message;
  return out;
}

/** Per-instance sliding window. Enough to blunt casual abuse on a portfolio. */
export function createLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return (key: string, now = Date.now()) => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) { hits.set(key, recent); return false; }
    recent.push(now);
    if (hits.size > 5000) hits.clear();
    hits.set(key, recent);
    return true;
  };
}

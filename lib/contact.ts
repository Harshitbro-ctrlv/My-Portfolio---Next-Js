import { z } from "zod";

/**
 * Contact form validation schema.
 * Supports both `subject` and legacy `company` field names.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80, "Name cannot exceed 80 characters"),
  email: z.string().trim().email("Please provide a valid email address").max(120, "Email cannot exceed 120 characters"),
  subject: z.string().trim().max(120, "Subject cannot exceed 120 characters").optional(),
  company: z.string().trim().max(120, "Subject cannot exceed 120 characters").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2500, "Message cannot exceed 2500 characters"),
  website: z.string().max(0, "Invalid field").optional()
});

export type ContactPayload = z.infer<typeof contactSchema>;

/**
 * Strips carriage returns and newlines to prevent email header injection.
 */
export function sanitizeHeader(input: string): string {
  return input.replace(/[\r\n\t]+/g, " ").trim();
}

/**
 * Basic HTML escaping to prevent XSS in email clients rendering HTML.
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Process-local in-memory rate limiter.
 *
 * NOTE ON DISTRIBUTED ENVIRONMENTS:
 * This in-memory limiter isolates per serverless instance runtime.
 * For distributed serverless production architectures with high multi-instance
 * scaling (e.g. Vercel Serverless Functions across multi-regions), an external
 * store (such as Upstash Redis or Cloudflare Turnstile/KV) should be configured
 * when external credentials and infra are provisioned.
 */
interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const hits = new Map<string, RateLimitEntry>();
const WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS = 5; // 5 submissions per minute per IP

export function isRateLimited(key: string): { limited: boolean; retryAfterSeconds: number } {
  const now = Date.now();

  // Periodic pruning if map gets large
  if (hits.size > 500) {
    for (const [storedKey, hit] of hits) {
      if (now > hit.resetAt) hits.delete(storedKey);
    }
  }

  const current = hits.get(key);

  if (!current || now > current.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { limited: false, retryAfterSeconds: 0 };
  }

  current.count += 1;

  if (current.count > MAX_REQUESTS) {
    const retryAfterSeconds = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    return { limited: true, retryAfterSeconds };
  }

  return { limited: false, retryAfterSeconds: 0 };
}

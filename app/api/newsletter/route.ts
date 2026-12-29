import { newsletterSchema } from "@/lib/validation/schemas";
import {
  checkRateLimit,
  getClientIdentifier,
  noStoreJson,
  readJsonWithLimit,
} from "@/lib/server/api-helpers";

const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_BODY_BYTES = 4 * 1024; // 4 KB

export async function POST(request: Request) {
  const clientId = getClientIdentifier(request);
  const limit = checkRateLimit(`newsletter:${clientId}`, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_MS);
  if (!limit.allowed) {
    return noStoreJson(
      {
        ok: false,
        error: "Too many attempts right now. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const body = await readJsonWithLimit(request, MAX_BODY_BYTES);
  if (!body.ok) {
    return noStoreJson({ ok: false, error: body.error }, body.status);
  }

  const parsed = newsletterSchema.safeParse(body.data);
  if (!parsed.success) {
    return noStoreJson(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Please enter a valid email address.",
      },
      400,
    );
  }

  // Silently accept honeypot-filled submissions without storing them.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return noStoreJson(
      {
        ok: true,
        message: "Thank you for subscribing.",
      },
      201,
    );
  }

  // Phase 2: upsert into MongoDB via SubscriberModel.
  return noStoreJson(
    {
      ok: true,
      message:
        "Thanks for your interest! Your email is valid — subscription storage is currently in preview mode.",
    },
    201,
  );
}

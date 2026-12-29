import { newsletterSchema } from "@/lib/validation/schemas";
import { connectToDatabase } from "@/lib/db/mongodb";
import { SubscriberModel } from "@/lib/models";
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

  try {
    await connectToDatabase();
    const email = parsed.data.email.toLowerCase();
    const existing = await SubscriberModel.findOne({ email }).lean();

    await SubscriberModel.findOneAndUpdate(
      { email },
      { $set: { source: parsed.data.source, active: true } },
      { upsert: true, new: true },
    );

    return noStoreJson(
      {
        ok: true,
        message: existing?.active
          ? "You're already subscribed — thanks for sticking around!"
          : "You're subscribed! Thanks for joining the mailing list.",
      },
      201,
    );
  } catch (error) {
    console.error("Failed to store newsletter subscriber:", error);
    return noStoreJson(
      {
        ok: false,
        error: "Unable to save your subscription right now. Please try again later.",
      },
      500,
    );
  }
}

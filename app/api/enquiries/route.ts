import { enquirySchema } from "@/lib/validation/schemas";
import {
  checkRateLimit,
  collectFieldErrors,
  getClientIdentifier,
  noStoreJson,
  readJsonWithLimit,
} from "@/lib/server/api-helpers";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_BODY_BYTES = 16 * 1024; // 16 KB

export async function POST(request: Request) {
  const clientId = getClientIdentifier(request);
  const limit = checkRateLimit(`enquiries:${clientId}`, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_MS);
  if (!limit.allowed) {
    return noStoreJson(
      {
        ok: false,
        error: "Too many submissions in a short time. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const body = await readJsonWithLimit(request, MAX_BODY_BYTES);
  if (!body.ok) {
    return noStoreJson({ ok: false, error: body.error }, body.status);
  }

  const parsed = enquirySchema.safeParse(body.data);
  if (!parsed.success) {
    return noStoreJson(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fields: collectFieldErrors(parsed.error.issues),
      },
      400,
    );
  }

  // Silently accept honeypot-filled submissions without processing them.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return noStoreJson(
      {
        ok: true,
        message: "Thank you for reaching out. Your enquiry has been received.",
      },
      201,
    );
  }

  // Phase 2: persist via connectToDatabase() + EnquiryModel and dispatch Resend alert.
  return noStoreJson(
    {
      ok: true,
      message:
        "Thank you for your note — your enquiry details look great. Online inbox delivery is being finalized in preview mode, so no email has been sent just yet.",
    },
    201,
  );
}

import { enquirySchema } from "@/lib/validation/schemas";
import { connectToDatabase } from "@/lib/db/mongodb";
import { EnquiryModel } from "@/lib/models";
import { sendEnquiryEmails } from "@/lib/server/mailer";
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

  try {
    await connectToDatabase();
    const doc = await EnquiryModel.create({
      name: parsed.data.name,
      company: parsed.data.company || "",
      email: parsed.data.email.toLowerCase(),
      phone: parsed.data.phone || "",
      service: parsed.data.service,
      budget: parsed.data.budget,
      timeline: parsed.data.timeline,
      description: parsed.data.description,
      status: "new",
      internalNotes: "",
    });

    const mailResult = await sendEnquiryEmails({
      id: String(doc._id),
      name: doc.name,
      company: doc.company,
      email: doc.email,
      phone: doc.phone,
      service: doc.service,
      budget: doc.budget,
      timeline: doc.timeline,
      description: doc.description,
    });

    const confirmationSent = mailResult.customer.sent;
    const message = confirmationSent
      ? "Thank you for reaching out! Your enquiry has been saved and a confirmation email is on its way."
      : "Thank you for reaching out! Your enquiry has been saved, and I'll reply directly to your email soon.";

    return noStoreJson(
      {
        ok: true,
        id: String(doc._id),
        emailSent: {
          owner: mailResult.owner.sent,
          customer: mailResult.customer.sent,
        },
        message,
      },
      201,
    );
  } catch (error) {
    console.error("Failed to save enquiry:", error);
    return noStoreJson(
      {
        ok: false,
        error: "Unable to save your enquiry right now. Please try again or email directly.",
      },
      500,
    );
  }
}

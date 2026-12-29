import { enquirySchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !fields[key]) {
        fields[key] = issue.message;
      }
    }
    return Response.json(
      { ok: false, error: "Validation failed. Check the form fields.", fields },
      { status: 400 },
    );
  }

  // Phase 2 integration point:
  // const db = await connectToDatabase();
  // await EnquiryModel.create({ ...parsed.data, status: "new" });
  // await sendEnquiryNotification(parsed.data);

  const hasDatabase = Boolean(process.env.MONGODB_URI);

  return Response.json(
    {
      ok: true,
      mode: hasDatabase ? "configured" : "phase1_validation_only",
      message:
        "Your enquiry passed server-side validation. Database persistence (MongoDB via lib/models/schemas.ts) and Resend email notifications are ready to wire in Phase 2 — no email was sent yet.",
    },
    { status: 201 },
  );
}

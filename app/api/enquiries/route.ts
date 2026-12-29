import { enquirySchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Unable to read your submission. Please try again." },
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
      { ok: false, error: "Please check the highlighted fields.", fields },
      { status: 400 },
    );
  }

  // Phase 2: persist via connectToDatabase() + EnquiryModel and dispatch Resend alert.
  return Response.json(
    {
      ok: true,
      message:
        "Thank you for your note — your enquiry details look great. Online inbox delivery is being finalized in preview mode, so no email has been sent just yet.",
    },
    { status: 201 },
  );
}

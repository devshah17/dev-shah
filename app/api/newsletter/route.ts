import { newsletterSchema } from "@/lib/validation/schemas";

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

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Please enter a valid email address.",
      },
      { status: 400 },
    );
  }

  // Phase 2 integration point:
  // await connectToDatabase();
  // await SubscriberModel.updateOne(
  //   { email: parsed.data.email.toLowerCase() },
  //   { $setOnInsert: { email: parsed.data.email.toLowerCase(), source: parsed.data.source, active: true } },
  //   { upsert: true },
  // );

  return Response.json(
    {
      ok: true,
      message:
        "Email validated. Connect MONGODB_URI in Phase 2 to store subscribers via SubscriberModel.",
    },
    { status: 201 },
  );
}

import { newsletterSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Please enter a valid email address." },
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

  // Phase 2: upsert into MongoDB via SubscriberModel.
  return Response.json(
    {
      ok: true,
      message:
        "Thanks for your interest! Your email is valid — subscription storage is currently in preview mode.",
    },
    { status: 201 },
  );
}

import { connectToDatabase } from "@/lib/db/mongodb";
import { SubscriberModel } from "@/lib/models";
import { requireAdminApi } from "@/lib/server/admin-auth";
import { noStoreJson } from "@/lib/server/api-helpers";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    await connectToDatabase();
    const items = await SubscriberModel.find({})
      .sort({ createdAt: -1 })
      .limit(500)
      .lean();

    return noStoreJson({
      ok: true,
      items: items.map((doc) => ({
        id: String(doc._id),
        email: doc.email,
        source: doc.source,
        active: doc.active,
        createdAt: doc.createdAt?.toISOString?.() ?? new Date().toISOString(),
      })),
    });
  } catch (error) {
    console.error("Admin subscribers GET error:", error);
    return noStoreJson({ ok: false, error: "Failed to load subscribers." }, 500);
  }
}

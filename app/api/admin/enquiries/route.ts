import { connectToDatabase } from "@/lib/db/mongodb";
import { EnquiryModel } from "@/lib/models";
import { requireAdminApi } from "@/lib/server/admin-auth";
import type { EnquiryStatus } from "@/lib/types/portfolio";
import { noStoreJson } from "@/lib/server/api-helpers";

const VALID_STATUSES = new Set<EnquiryStatus>([
  "new",
  "contacted",
  "in_discussion",
  "converted",
  "rejected",
]);

export async function GET(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const url = new URL(request.url);
  const status = url.searchParams.get("status");
  const filter: { status?: EnquiryStatus } =
    status && VALID_STATUSES.has(status as EnquiryStatus)
      ? { status: status as EnquiryStatus }
      : {};

  try {
    await connectToDatabase();
    const items = await EnquiryModel.find(filter)
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    return noStoreJson({
      ok: true,
      items: items.map((doc) => ({
        id: String(doc._id),
        name: doc.name,
        company: doc.company ?? "",
        email: doc.email,
        phone: doc.phone ?? "",
        service: doc.service,
        budget: doc.budget,
        timeline: doc.timeline,
        description: doc.description,
        status: doc.status,
        internalNotes: doc.internalNotes ?? "",
        createdAt: doc.createdAt?.toISOString?.() ?? new Date().toISOString(),
        updatedAt: doc.updatedAt?.toISOString?.() ?? new Date().toISOString(),
      })),
    });
  } catch (error) {
    console.error("Admin enquiries GET error:", error);
    return noStoreJson({ ok: false, error: "Failed to load enquiries." }, 500);
  }
}

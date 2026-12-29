import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db/mongodb";
import { EnquiryModel } from "@/lib/models";
import { requireAdminApi } from "@/lib/server/admin-auth";
import { adminEnquiryUpdateSchema } from "@/lib/validation/admin-schemas";
import { noStoreJson, readJsonWithLimit } from "@/lib/server/api-helpers";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return noStoreJson({ ok: false, error: "Invalid enquiry ID." }, 400);
  }

  const body = await readJsonWithLimit(request, 8 * 1024);
  if (!body.ok) return noStoreJson({ ok: false, error: body.error }, body.status);

  const parsed = adminEnquiryUpdateSchema.safeParse(body.data);
  if (!parsed.success) {
    return noStoreJson(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid update payload." },
      400,
    );
  }

  try {
    await connectToDatabase();
    const updated = await EnquiryModel.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true },
    ).lean();

    if (!updated) {
      return noStoreJson({ ok: false, error: "Enquiry not found." }, 404);
    }

    return noStoreJson({
      ok: true,
      item: {
        id: String(updated._id),
        status: updated.status,
        internalNotes: updated.internalNotes ?? "",
        updatedAt: updated.updatedAt?.toISOString?.() ?? new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Admin enquiry PATCH error:", error);
    return noStoreJson({ ok: false, error: "Failed to update enquiry." }, 500);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return noStoreJson({ ok: false, error: "Invalid enquiry ID." }, 400);
  }

  try {
    await connectToDatabase();
    const deleted = await EnquiryModel.findByIdAndDelete(id).lean();
    if (!deleted) {
      return noStoreJson({ ok: false, error: "Enquiry not found." }, 404);
    }
    return noStoreJson({ ok: true });
  } catch (error) {
    console.error("Admin enquiry DELETE error:", error);
    return noStoreJson({ ok: false, error: "Failed to delete enquiry." }, 500);
  }
}

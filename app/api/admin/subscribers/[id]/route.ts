import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db/mongodb";
import { SubscriberModel } from "@/lib/models";
import { requireAdminApi } from "@/lib/server/admin-auth";
import { adminSubscriberUpdateSchema } from "@/lib/validation/admin-schemas";
import { noStoreJson, readJsonWithLimit } from "@/lib/server/api-helpers";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return noStoreJson({ ok: false, error: "Invalid subscriber ID." }, 400);
  }

  const body = await readJsonWithLimit(request, 2 * 1024);
  if (!body.ok) return noStoreJson({ ok: false, error: body.error }, body.status);

  const parsed = adminSubscriberUpdateSchema.safeParse(body.data);
  if (!parsed.success) {
    return noStoreJson({ ok: false, error: "Invalid update payload." }, 400);
  }

  try {
    await connectToDatabase();
    const updated = await SubscriberModel.findByIdAndUpdate(
      id,
      { $set: { active: parsed.data.active } },
      { new: true },
    ).lean();

    if (!updated) {
      return noStoreJson({ ok: false, error: "Subscriber not found." }, 404);
    }
    return noStoreJson({
      ok: true,
      item: { id: String(updated._id), active: updated.active },
    });
  } catch (error) {
    console.error("Admin subscriber PATCH error:", error);
    return noStoreJson({ ok: false, error: "Failed to update subscriber." }, 500);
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
    return noStoreJson({ ok: false, error: "Invalid subscriber ID." }, 400);
  }

  try {
    await connectToDatabase();
    const deleted = await SubscriberModel.findByIdAndDelete(id).lean();
    if (!deleted) {
      return noStoreJson({ ok: false, error: "Subscriber not found." }, 404);
    }
    return noStoreJson({ ok: true });
  } catch (error) {
    console.error("Admin subscriber DELETE error:", error);
    return noStoreJson({ ok: false, error: "Failed to delete subscriber." }, 500);
  }
}

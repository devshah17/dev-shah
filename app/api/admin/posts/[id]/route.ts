import mongoose from "mongoose";
import { revalidatePath, revalidateTag } from "next/cache";
import { connectToDatabase } from "@/lib/db/mongodb";
import { BlogPostModel } from "@/lib/models";
import { requireAdminApi } from "@/lib/server/admin-auth";
import { CACHE_TAGS } from "@/lib/server/portfolio-data";
import { adminPostToggleSchema } from "@/lib/validation/admin-schemas";
import { noStoreJson, readJsonWithLimit } from "@/lib/server/api-helpers";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return noStoreJson({ ok: false, error: "Invalid post ID." }, 400);
  }

  const body = await readJsonWithLimit(request, 4 * 1024);
  if (!body.ok) return noStoreJson({ ok: false, error: body.error }, body.status);

  const parsed = adminPostToggleSchema.safeParse(body.data);
  if (!parsed.success) {
    return noStoreJson({ ok: false, error: "Invalid update payload." }, 400);
  }

  try {
    await connectToDatabase();
    const updated = await BlogPostModel.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true },
    ).lean();
    if (!updated) {
      return noStoreJson({ ok: false, error: "Post not found." }, 404);
    }

    revalidateTag(CACHE_TAGS.insights, { expire: 0 });
    revalidatePath("/", "layout");

    return noStoreJson({
      ok: true,
      item: {
        id: String(updated._id),
        featured: updated.featured,
        status: updated.status,
      },
    });
  } catch (error) {
    console.error("Admin post PATCH error:", error);
    return noStoreJson({ ok: false, error: "Failed to update post." }, 500);
  }
}

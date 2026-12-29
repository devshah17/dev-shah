import mongoose from "mongoose";
import { revalidatePath, revalidateTag } from "next/cache";
import { connectToDatabase } from "@/lib/db/mongodb";
import { TestimonialModel } from "@/lib/models";
import { requireAdminApi } from "@/lib/server/admin-auth";
import { CACHE_TAGS } from "@/lib/server/portfolio-data";
import { adminTestimonialSchema } from "@/lib/validation/admin-schemas";
import { noStoreJson, readJsonWithLimit } from "@/lib/server/api-helpers";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return noStoreJson({ ok: false, error: "Invalid testimonial ID." }, 400);
  }

  const body = await readJsonWithLimit(request, 8 * 1024);
  if (!body.ok) return noStoreJson({ ok: false, error: body.error }, body.status);

  const parsed = adminTestimonialSchema.partial().safeParse(body.data);
  if (!parsed.success) {
    return noStoreJson({ ok: false, error: "Invalid testimonial update." }, 400);
  }

  try {
    await connectToDatabase();
    const updated = await TestimonialModel.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true },
    ).lean();
    if (!updated) {
      return noStoreJson({ ok: false, error: "Testimonial not found." }, 404);
    }

    revalidateTag(CACHE_TAGS.testimonials, { expire: 0 });
    revalidatePath("/", "layout");

    return noStoreJson({
      ok: true,
      item: {
        id: String(updated._id),
        authorName: updated.authorName,
        authorRole: updated.authorRole,
        company: updated.company,
        quote: updated.quote,
        featured: updated.featured,
        published: updated.published,
      },
    });
  } catch (error) {
    console.error("Admin testimonial PATCH error:", error);
    return noStoreJson({ ok: false, error: "Failed to update testimonial." }, 500);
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
    return noStoreJson({ ok: false, error: "Invalid testimonial ID." }, 400);
  }

  try {
    await connectToDatabase();
    const deleted = await TestimonialModel.findByIdAndDelete(id).lean();
    if (!deleted) {
      return noStoreJson({ ok: false, error: "Testimonial not found." }, 404);
    }
    revalidateTag(CACHE_TAGS.testimonials, { expire: 0 });
    revalidatePath("/", "layout");
    return noStoreJson({ ok: true });
  } catch (error) {
    console.error("Admin testimonial DELETE error:", error);
    return noStoreJson({ ok: false, error: "Failed to delete testimonial." }, 500);
  }
}

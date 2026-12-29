import { revalidatePath, revalidateTag } from "next/cache";
import { connectToDatabase } from "@/lib/db/mongodb";
import { TestimonialModel } from "@/lib/models";
import { requireAdminApi } from "@/lib/server/admin-auth";
import { CACHE_TAGS } from "@/lib/server/portfolio-data";
import { adminTestimonialSchema } from "@/lib/validation/admin-schemas";
import { noStoreJson, readJsonWithLimit } from "@/lib/server/api-helpers";

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const body = await readJsonWithLimit(request, 8 * 1024);
  if (!body.ok) return noStoreJson({ ok: false, error: body.error }, body.status);

  const parsed = adminTestimonialSchema.safeParse(body.data);
  if (!parsed.success) {
    return noStoreJson(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid testimonial." },
      400,
    );
  }

  try {
    await connectToDatabase();
    const doc = await TestimonialModel.create(parsed.data);
    revalidateTag(CACHE_TAGS.testimonials, { expire: 0 });
    revalidatePath("/", "layout");
    return noStoreJson(
      {
        ok: true,
        item: {
          id: String(doc._id),
          authorName: doc.authorName,
          authorRole: doc.authorRole,
          company: doc.company,
          quote: doc.quote,
          featured: doc.featured,
          published: doc.published,
        },
      },
      201,
    );
  } catch (error) {
    console.error("Admin testimonial POST error:", error);
    return noStoreJson({ ok: false, error: "Failed to create testimonial." }, 500);
  }
}

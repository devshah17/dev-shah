import { revalidatePath, revalidateTag } from "next/cache";
import { connectToDatabase } from "@/lib/db/mongodb";
import { SiteSettingsModel } from "@/lib/models";
import { siteConfig } from "@/lib/data/site";
import { requireAdminApi } from "@/lib/server/admin-auth";
import { CACHE_TAGS } from "@/lib/server/portfolio-data";
import { adminSettingsSchema } from "@/lib/validation/admin-schemas";
import { noStoreJson, readJsonWithLimit } from "@/lib/server/api-helpers";

function defaultSettings() {
  return {
    name: siteConfig.name,
    role: siteConfig.role,
    headline: siteConfig.headline,
    location: siteConfig.location,
    availabilityMode: siteConfig.availability.mode,
    availabilityLabel: siteConfig.availability.label,
    experienceDisplayValue: siteConfig.experiencePlaceholder.displayValue,
    email: siteConfig.contacts.email ?? "",
    linkedin: siteConfig.contacts.linkedin ?? "",
    github: siteConfig.contacts.github ?? "",
    instagram: siteConfig.contacts.instagram ?? "",
    x: siteConfig.contacts.x ?? "",
    whatsapp: siteConfig.contacts.whatsapp ?? "",
    calendly: siteConfig.contacts.calendly ?? "",
    seoTitle: `${siteConfig.name} — Software Engineer | Full Stack Developer`,
    seoDescription: siteConfig.intro,
  };
}

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    await connectToDatabase();
    const doc = await SiteSettingsModel.findOne({ key: "primary" }).lean();
    if (!doc) {
      return noStoreJson({ ok: true, persisted: false, settings: defaultSettings() });
    }

    return noStoreJson({
      ok: true,
      persisted: true,
      settings: {
        name: doc.name,
        role: doc.role,
        headline: doc.headline,
        location: doc.location,
        availabilityMode: doc.availabilityMode,
        availabilityLabel: doc.availabilityLabel,
        experienceDisplayValue: doc.experienceDisplayValue,
        email: doc.email ?? "",
        linkedin: doc.linkedin ?? "",
        github: doc.github ?? "",
        instagram: doc.instagram ?? "",
        x: doc.x ?? "",
        whatsapp: doc.whatsapp ?? "",
        calendly: doc.calendly ?? "",
        seoTitle: doc.seoTitle ?? "",
        seoDescription: doc.seoDescription ?? "",
      },
    });
  } catch (error) {
    console.error("Admin settings GET error:", error);
    return noStoreJson({ ok: false, error: "Failed to load settings." }, 500);
  }
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const body = await readJsonWithLimit(request, 8 * 1024);
  if (!body.ok) return noStoreJson({ ok: false, error: body.error }, body.status);

  const parsed = adminSettingsSchema.safeParse(body.data);
  if (!parsed.success) {
    return noStoreJson(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid settings." },
      400,
    );
  }

  const normalizeOptional = (value?: string | null) =>
    value && value.trim().length > 0 ? value.trim() : null;

  try {
    await connectToDatabase();
    const updated = await SiteSettingsModel.findOneAndUpdate(
      { key: "primary" },
      {
        $set: {
          name: parsed.data.name,
          role: parsed.data.role,
          headline: parsed.data.headline,
          location: parsed.data.location,
          availabilityMode: parsed.data.availabilityMode,
          availabilityLabel: parsed.data.availabilityLabel,
          experienceDisplayValue: parsed.data.experienceDisplayValue,
          email: normalizeOptional(parsed.data.email),
          linkedin: normalizeOptional(parsed.data.linkedin),
          github: normalizeOptional(parsed.data.github),
          instagram: normalizeOptional(parsed.data.instagram),
          x: normalizeOptional(parsed.data.x),
          whatsapp: normalizeOptional(parsed.data.whatsapp),
          calendly: normalizeOptional(parsed.data.calendly),
          seoTitle: parsed.data.seoTitle ?? "",
          seoDescription: parsed.data.seoDescription ?? "",
        },
      },
      { upsert: true, new: true },
    ).lean();

    revalidateTag(CACHE_TAGS.siteSettings, { expire: 0 });
    revalidatePath("/", "layout");

    return noStoreJson({
      ok: true,
      persisted: true,
      settings: {
        name: updated.name,
        role: updated.role,
        headline: updated.headline,
        location: updated.location,
        availabilityMode: updated.availabilityMode,
        availabilityLabel: updated.availabilityLabel,
        experienceDisplayValue: updated.experienceDisplayValue,
        email: updated.email ?? "",
        linkedin: updated.linkedin ?? "",
        github: updated.github ?? "",
        instagram: updated.instagram ?? "",
        x: updated.x ?? "",
        whatsapp: updated.whatsapp ?? "",
        calendly: updated.calendly ?? "",
        seoTitle: updated.seoTitle ?? "",
        seoDescription: updated.seoDescription ?? "",
      },
    });
  } catch (error) {
    console.error("Admin settings PUT error:", error);
    return noStoreJson({ ok: false, error: "Failed to save settings." }, 500);
  }
}

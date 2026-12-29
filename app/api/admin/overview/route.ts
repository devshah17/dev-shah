import { connectToDatabase } from "@/lib/db/mongodb";
import {
  BlogPostModel,
  EnquiryModel,
  ProjectModel,
  SubscriberModel,
  TestimonialModel,
} from "@/lib/models";
import { requireAdminApi } from "@/lib/server/admin-auth";
import { isMailerConfigured } from "@/lib/server/mailer";
import { noStoreJson } from "@/lib/server/api-helpers";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    await connectToDatabase();
    const [
      totalEnquiries,
      newEnquiries,
      totalSubscribers,
      activeSubscribers,
      totalProjects,
      totalPosts,
      totalTestimonials,
    ] = await Promise.all([
      EnquiryModel.countDocuments(),
      EnquiryModel.countDocuments({ status: "new" }),
      SubscriberModel.countDocuments(),
      SubscriberModel.countDocuments({ active: true }),
      ProjectModel.countDocuments(),
      BlogPostModel.countDocuments(),
      TestimonialModel.countDocuments(),
    ]);

    return noStoreJson({
      ok: true,
      dbConnected: true,
      mailerConfigured: isMailerConfigured(),
      stats: {
        totalEnquiries,
        newEnquiries,
        totalSubscribers,
        activeSubscribers,
        totalProjects,
        totalPosts,
        totalTestimonials,
      },
    });
  } catch (error) {
    console.error("Admin overview error:", error);
    return noStoreJson(
      { ok: false, error: "Could not connect to MongoDB. Check MONGODB_URI in .env." },
      500,
    );
  }
}

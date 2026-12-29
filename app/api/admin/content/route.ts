import { revalidatePath, revalidateTag } from "next/cache";
import { connectToDatabase } from "@/lib/db/mongodb";
import { BlogPostModel, ProjectModel, TestimonialModel } from "@/lib/models";
import { projects as staticProjects } from "@/lib/data/projects";
import { insights as staticInsights } from "@/lib/data/insights";
import { requireAdminApi } from "@/lib/server/admin-auth";
import { CACHE_TAGS } from "@/lib/server/portfolio-data";
import { noStoreJson } from "@/lib/server/api-helpers";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    await connectToDatabase();
    const [dbProjects, dbPosts, dbTestimonials] = await Promise.all([
      ProjectModel.find({}).sort({ order: 1, index: 1 }).lean(),
      BlogPostModel.find({}).sort({ publishedAt: -1, createdAt: -1 }).lean(),
      TestimonialModel.find({}).sort({ createdAt: -1 }).lean(),
    ]);

    return noStoreJson({
      ok: true,
      projects: dbProjects.map((p) => ({
        id: String(p._id),
        slug: p.slug,
        index: p.index,
        name: p.name,
        category: p.category,
        industry: p.industry,
        featured: p.featured,
        published: p.published,
        liveUrl: p.liveUrl ?? "",
        repoUrl: p.repoUrl ?? "",
      })),
      posts: dbPosts.map((post) => ({
        id: String(post._id),
        slug: post.slug,
        title: post.title,
        category: post.category,
        readingTime: post.readingTime,
        status: post.status,
        featured: post.featured,
        publishedAt: post.publishedAt?.toISOString?.() ?? null,
      })),
      testimonials: dbTestimonials.map((t) => ({
        id: String(t._id),
        authorName: t.authorName,
        authorRole: t.authorRole,
        company: t.company,
        quote: t.quote,
        featured: t.featured,
        published: t.published,
      })),
    });
  } catch (error) {
    console.error("Admin content GET error:", error);
    return noStoreJson({ ok: false, error: "Failed to load content." }, 500);
  }
}

/**
 * Idempotently seeds MongoDB with the current static projects & insight articles.
 */
export async function POST() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    await connectToDatabase();
    let projectsSeeded = 0;
    let postsSeeded = 0;

    for (let i = 0; i < staticProjects.length; i++) {
      const p = staticProjects[i];
      const existing = await ProjectModel.findOne({ slug: p.slug }).lean();
      if (!existing) {
        await ProjectModel.create({
          slug: p.slug,
          index: p.index,
          name: p.name,
          category: p.category,
          industry: p.industry,
          summary: p.summary,
          visualTheme: p.visualTheme,
          statusLabel: p.statusLabel,
          role: p.role,
          contributionSummary: p.contributionSummary,
          techStack: p.techStack,
          highlights: p.highlights,
          problem: p.problem,
          approach: p.approach,
          challenges: p.challenges,
          architecture: p.architecture,
          codeSnippet: p.codeSnippet,
          liveUrl: p.links.liveUrl,
          repoUrl: p.links.repoUrl,
          featured: p.featured,
          published: true,
          order: i,
        });
        projectsSeeded += 1;
      }
    }

    for (const article of staticInsights) {
      const existing = await BlogPostModel.findOne({ slug: article.slug }).lean();
      if (!existing) {
        await BlogPostModel.create({
          slug: article.slug,
          title: article.title,
          subtitle: article.subtitle,
          excerpt: article.excerpt,
          category: article.category,
          tags: article.tags,
          publishedAt: article.publishedAt ? new Date(article.publishedAt) : null,
          readingTime: article.readingTime,
          featured: article.featured,
          status: article.status,
          coverVariant: article.coverVariant,
          authorName: article.author.name,
          authorRole: article.author.role,
          seoTitle: article.seo.title,
          seoDescription: article.seo.description,
          blocks: article.blocks,
        });
        postsSeeded += 1;
      }
    }

    revalidateTag(CACHE_TAGS.projects, { expire: 0 });
    revalidateTag(CACHE_TAGS.insights, { expire: 0 });
    revalidatePath("/", "layout");

    return noStoreJson({
      ok: true,
      projectsSeeded,
      postsSeeded,
      message:
        projectsSeeded === 0 && postsSeeded === 0
          ? "Database is already synced with your static content."
          : `Seeded ${projectsSeeded} project(s) and ${postsSeeded} insight(s) into MongoDB.`,
    });
  } catch (error) {
    console.error("Admin content seed error:", error);
    return noStoreJson({ ok: false, error: "Failed to seed database." }, 500);
  }
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  CheckCircle2,
  Database,
  Download,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  Save,
  Settings,
  Sparkles,
  Trash2,
  Users,
  XCircle,
} from "lucide-react";
import type { AvailabilityMode, EnquiryStatus } from "@/lib/types/portfolio";
import { cn } from "@/lib/utils";

type TabId = "overview" | "enquiries" | "subscribers" | "content" | "settings";

interface OverviewStats {
  totalEnquiries: number;
  newEnquiries: number;
  totalSubscribers: number;
  activeSubscribers: number;
  totalProjects: number;
  totalPosts: number;
  totalTestimonials: number;
}

interface EnquiryRow {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  status: EnquiryStatus;
  internalNotes: string;
  createdAt: string;
}

interface SubscriberRow {
  id: string;
  email: string;
  source: string;
  active: boolean;
  createdAt: string;
}

interface ProjectRow {
  id: string;
  slug: string;
  index: string;
  name: string;
  category: string;
  industry: string;
  featured: boolean;
  published: boolean;
  liveUrl: string;
  repoUrl: string;
}

interface PostRow {
  id: string;
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  status: "draft" | "published" | "scheduled";
  featured: boolean;
  publishedAt: string | null;
}

interface TestimonialRow {
  id: string;
  authorName: string;
  authorRole: string;
  company: string;
  quote: string;
  featured: boolean;
  published: boolean;
}

interface SettingsForm {
  name: string;
  role: string;
  headline: string;
  location: string;
  availabilityMode: AvailabilityMode;
  availabilityLabel: string;
  experienceDisplayValue: string;
  email: string;
  linkedin: string;
  github: string;
  instagram: string;
  x: string;
  whatsapp: string;
  calendly: string;
  seoTitle: string;
  seoDescription: string;
}

const ENQUIRY_STATUS_OPTIONS: { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in_discussion", label: "In Discussion" },
  { value: "converted", label: "Converted" },
  { value: "rejected", label: "Rejected" },
];

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  new: "border-brand-border bg-brand-soft text-brand-ink",
  contacted: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  in_discussion: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  converted: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  rejected: "border-border bg-surface text-ink-muted",
};

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function AdminDashboard({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("overview");
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [mailerConfigured, setMailerConfigured] = useState(false);

  const [stats, setStats] = useState<OverviewStats>({
    totalEnquiries: 0,
    newEnquiries: 0,
    totalSubscribers: 0,
    activeSubscribers: 0,
    totalProjects: 0,
    totalPosts: 0,
    totalTestimonials: 0,
  });

  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const [subscribers, setSubscribers] = useState<SubscriberRow[]>([]);
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialRow[]>([]);
  const [seeding, setSeeding] = useState(false);

  const [settings, setSettings] = useState<SettingsForm | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);

  const [newTestimonial, setNewTestimonial] = useState({
    authorName: "",
    authorRole: "",
    company: "",
    quote: "",
    featured: false,
  });
  const [addingTestimonial, setAddingTestimonial] = useState(false);

  const loadAll = useCallback(async (withSpinner = true) => {
    if (withSpinner) {
      setLoading(true);
    }
    setDbError(null);
    try {
      const [overviewRes, enqRes, subRes, contentRes, settingsRes] = await Promise.all([
        fetch("/api/admin/overview", { cache: "no-store" }),
        fetch("/api/admin/enquiries", { cache: "no-store" }),
        fetch("/api/admin/subscribers", { cache: "no-store" }),
        fetch("/api/admin/content", { cache: "no-store" }),
        fetch("/api/admin/settings", { cache: "no-store" }),
      ]);

      if (overviewRes.status === 401) {
        router.refresh();
        return;
      }

      const [overviewData, enqData, subData, contentData, settingsData] = await Promise.all([
        overviewRes.json(),
        enqRes.json(),
        subRes.json(),
        contentRes.json(),
        settingsRes.json(),
      ]);

      if (!overviewRes.ok || !overviewData.ok) {
        setDbError(overviewData.error ?? "Failed to connect to MongoDB.");
        return;
      }

      setStats(overviewData.stats);
      setMailerConfigured(Boolean(overviewData.mailerConfigured));

      if (enqData.ok && Array.isArray(enqData.items)) {
        setEnquiries(enqData.items);
        const drafts: Record<string, string> = {};
        for (const row of enqData.items as EnquiryRow[]) {
          drafts[row.id] = row.internalNotes ?? "";
        }
        setNoteDrafts(drafts);
      }

      if (subData.ok && Array.isArray(subData.items)) {
        setSubscribers(subData.items);
      }

      if (contentData.ok) {
        setProjects(contentData.projects ?? []);
        setPosts(contentData.posts ?? []);
        setTestimonials(contentData.testimonials ?? []);
      }

      if (settingsData.ok && settingsData.settings) {
        setSettings(settingsData.settings);
      }
    } catch {
      setDbError("Network error while loading admin data.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadAll(false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadAll]);

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    toast.success("Signed out.");
    router.refresh();
  }

  async function updateEnquiry(id: string, patch: { status?: EnquiryStatus; internalNotes?: string }) {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        toast.error(data.error ?? "Failed to update enquiry.");
        return;
      }
      setEnquiries((prev) =>
        prev.map((row) => (row.id === id ? { ...row, ...patch } : row)),
      );
      if (patch.status) {
        setStats((prev) => {
          const prevRow = enquiries.find((r) => r.id === id);
          if (!prevRow || prevRow.status === patch.status) return prev;
          let delta = 0;
          if (prevRow.status === "new") delta -= 1;
          if (patch.status === "new") delta += 1;
          return { ...prev, newEnquiries: Math.max(0, prev.newEnquiries + delta) };
        });
      }
      toast.success("Enquiry updated.");
    } finally {
      setSavingId(null);
    }
  }

  async function deleteEnquiry(id: string) {
    if (!window.confirm("Delete this enquiry permanently?")) return;
    const res = await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to delete enquiry.");
      return;
    }
    const target = enquiries.find((e) => e.id === id);
    setEnquiries((prev) => prev.filter((row) => row.id !== id));
    setStats((prev) => ({
      ...prev,
      totalEnquiries: Math.max(0, prev.totalEnquiries - 1),
      newEnquiries: target?.status === "new" ? Math.max(0, prev.newEnquiries - 1) : prev.newEnquiries,
    }));
    toast.success("Enquiry deleted.");
  }

  async function toggleSubscriber(row: SubscriberRow) {
    const res = await fetch(`/api/admin/subscribers/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !row.active }),
    });
    if (!res.ok) {
      toast.error("Failed to update subscriber.");
      return;
    }
    setSubscribers((prev) =>
      prev.map((s) => (s.id === row.id ? { ...s, active: !row.active } : s)),
    );
    setStats((prev) => ({
      ...prev,
      activeSubscribers: Math.max(0, prev.activeSubscribers + (row.active ? -1 : 1)),
    }));
    toast.success(row.active ? "Marked inactive." : "Marked active.");
  }

  async function deleteSubscriber(id: string) {
    if (!window.confirm("Remove this subscriber?")) return;
    const res = await fetch(`/api/admin/subscribers/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to delete subscriber.");
      return;
    }
    const target = subscribers.find((s) => s.id === id);
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
    setStats((prev) => ({
      ...prev,
      totalSubscribers: Math.max(0, prev.totalSubscribers - 1),
      activeSubscribers: target?.active ? Math.max(0, prev.activeSubscribers - 1) : prev.activeSubscribers,
    }));
    toast.success("Subscriber deleted.");
  }

  function exportSubscribersCsv() {
    const rows = [
      ["email", "source", "active", "createdAt"],
      ...subscribers.map((s) => [s.email, s.source, String(s.active), s.createdAt]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleSeedContent() {
    setSeeding(true);
    try {
      const res = await fetch("/api/admin/content", { method: "POST" });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        toast.error(data.error ?? "Failed to seed database.");
        return;
      }
      toast.success(data.message ?? "Seed complete.");
      await loadAll();
    } finally {
      setSeeding(false);
    }
  }

  async function toggleProject(row: ProjectRow, field: "featured" | "published") {
    const nextVal = !row[field];
    const res = await fetch(`/api/admin/projects/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: nextVal }),
    });
    if (!res.ok) {
      toast.error("Failed to update project.");
      return;
    }
    setProjects((prev) =>
      prev.map((p) => (p.id === row.id ? { ...p, [field]: nextVal } : p)),
    );
    toast.success("Project updated.");
    router.refresh();
  }

  async function updatePost(row: PostRow, patch: { featured?: boolean; status?: PostRow["status"] }) {
    const res = await fetch(`/api/admin/posts/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) {
      toast.error("Failed to update post.");
      return;
    }
    setPosts((prev) => prev.map((p) => (p.id === row.id ? { ...p, ...patch } : p)));
    toast.success("Post updated.");
    router.refresh();
  }

  async function handleAddTestimonial(e: React.FormEvent) {
    e.preventDefault();
    setAddingTestimonial(true);
    try {
      const res = await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newTestimonial, published: true }),
      });
      const data = (await res.json()) as { ok?: boolean; item?: TestimonialRow; error?: string };
      if (!res.ok || !data.ok || !data.item) {
        toast.error(data.error ?? "Failed to add testimonial.");
        return;
      }
      setTestimonials((prev) => [data.item!, ...prev]);
      setStats((prev) => ({ ...prev, totalTestimonials: prev.totalTestimonials + 1 }));
      setNewTestimonial({ authorName: "", authorRole: "", company: "", quote: "", featured: false });
      toast.success("Testimonial added.");
      router.refresh();
    } finally {
      setAddingTestimonial(false);
    }
  }

  async function deleteTestimonial(id: string) {
    if (!window.confirm("Delete this testimonial?")) return;
    const res = await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to delete testimonial.");
      return;
    }
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    setStats((prev) => ({ ...prev, totalTestimonials: Math.max(0, prev.totalTestimonials - 1) }));
    toast.success("Testimonial deleted.");
    router.refresh();
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        toast.error(data.error ?? "Failed to save settings.");
        return;
      }
      toast.success("Settings saved to MongoDB.");
      router.refresh();
    } finally {
      setSavingSettings(false);
    }
  }

  const filteredEnquiries =
    statusFilter === "all"
      ? enquiries
      : enquiries.filter((row) => row.status === statusFilter);

  const navTabs: { id: TabId; label: string; icon: typeof LayoutDashboard; count?: number }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "enquiries", label: "Enquiries", icon: Inbox, count: stats.newEnquiries },
    { id: "subscribers", label: "Subscribers", icon: Users, count: stats.activeSubscribers },
    { id: "content", label: "Content", icon: Sparkles },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const inputClass =
    "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-ring/20";

  return (
    <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 sm:py-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
            Phase 2 Admin Console
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-bold text-foreground sm:text-4xl">
            Portfolio Dashboard
          </h1>
          <p className="mt-1 text-xs text-ink-muted">Signed in as {adminEmail}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void loadAll()}
            disabled={loading}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-brand-border hover:text-brand-ink disabled:opacity-60"
          >
            <RefreshCw className={cn("size-3.5", loading && "animate-spin")} />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 text-xs font-semibold text-ink-secondary transition-colors hover:border-destructive/40 hover:text-destructive"
          >
            <LogOut className="size-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {navTabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors",
                active
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-card text-ink-secondary hover:border-brand-border hover:text-foreground",
              )}
            >
              <Icon className="size-3.5" />
              {item.label}
              {typeof item.count === "number" && item.count > 0 ? (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] leading-none",
                    active
                      ? "bg-white/20 text-white"
                      : "bg-brand-soft text-brand-ink",
                  )}
                >
                  {item.count}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Error Banner */}
      {dbError ? (
        <div role="alert" className="mt-6 rounded-2xl border border-destructive/30 bg-destructive/10 p-5 text-sm text-destructive">
          <p className="font-semibold">Database connection issue</p>
          <p className="mt-1 text-xs">{dbError}</p>
        </div>
      ) : null}

      {/* Body */}
      {loading && !dbError ? (
        <div className="flex items-center justify-center gap-2 py-24 text-sm text-ink-muted">
          <Loader2 className="size-4 animate-spin" />
          Loading MongoDB data...
        </div>
      ) : null}

      {!loading && !dbError && tab === "overview" ? (
        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: "Total Enquiries", value: stats.totalEnquiries, hint: `${stats.newEnquiries} new` },
              { label: "Subscribers", value: stats.activeSubscribers, hint: `${stats.totalSubscribers} total` },
              { label: "Projects in DB", value: stats.totalProjects, hint: `${stats.totalPosts} posts` },
              { label: "Testimonials", value: stats.totalTestimonials, hint: "Managed in Content" },
            ].map((card) => (
              <div key={card.label} className="rounded-2xl border border-border bg-card p-5">
                <p className="text-xs font-medium text-ink-muted">{card.label}</p>
                <p className="mt-2 font-editorial text-4xl font-bold text-foreground">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-brand-ink">{card.hint}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Database className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">MongoDB</p>
                  <p className="text-xs text-ink-muted">Connected via MONGODB_URI</p>
                </div>
              </div>
              <CheckCircle2 className="size-5 text-emerald-500" />
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl",
                    mailerConfigured
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "bg-amber-500/10 text-amber-600 dark:text-amber-400",
                  )}
                >
                  <Mail className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Gmail Mailer</p>
                  <p className="text-xs text-ink-muted">
                    {mailerConfigured
                      ? "Ready (GMAIL_USER & GMAIL_PASS set)"
                      : "Missing GMAIL_USER or GMAIL_PASS"}
                  </p>
                </div>
              </div>
              {mailerConfigured ? (
                <CheckCircle2 className="size-5 text-emerald-500" />
              ) : (
                <XCircle className="size-5 text-amber-500" />
              )}
            </div>
          </div>

          {stats.totalProjects === 0 && stats.totalPosts === 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-border bg-brand-soft p-6">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  MongoDB content collections are empty
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  Seed your existing static projects and insight articles into MongoDB with one click.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleSeedContent()}
                disabled={seeding}
                className="btn-brand-shiny inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-5 text-xs font-semibold disabled:opacity-60"
              >
                {seeding ? <Loader2 className="size-3.5 animate-spin" /> : <Database className="size-3.5" />}
                Seed Static Content
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      {!loading && !dbError && tab === "enquiries" ? (
        <div className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setStatusFilter("all")}
                className={cn(
                  "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium",
                  statusFilter === "all"
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border bg-card text-ink-secondary",
                )}
              >
                All ({enquiries.length})
              </button>
              {ENQUIRY_STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStatusFilter(opt.value)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium",
                    statusFilter === opt.value
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border bg-card text-ink-secondary",
                  )}
                >
                  {opt.label} ({enquiries.filter((e) => e.status === opt.value).length})
                </button>
              ))}
            </div>
          </div>

          {filteredEnquiries.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-12 text-center text-sm text-ink-muted">
              No enquiries found for this filter.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEnquiries.map((row) => (
                <article key={row.id} className="rounded-2xl border border-border bg-card p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-editorial text-xl font-bold text-foreground">
                          {row.name}
                        </h3>
                        {row.company ? (
                          <span className="text-xs text-ink-muted">· {row.company}</span>
                        ) : null}
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize",
                            STATUS_BADGE[row.status],
                          )}
                        >
                          {row.status.replace("_", " ")}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        <a href={`mailto:${row.email}`} className="font-medium text-brand-ink hover:underline">
                          {row.email}
                        </a>
                        {row.phone ? ` · ${row.phone}` : ""} · {formatDate(row.createdAt)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={row.status}
                        aria-label={`Status for ${row.name}`}
                        disabled={savingId === row.id}
                        onChange={(e) =>
                          void updateEnquiry(row.id, { status: e.target.value as EnquiryStatus })
                        }
                        className="h-9 cursor-pointer rounded-xl border border-input bg-background px-2.5 text-xs font-medium text-foreground"
                      >
                        {ENQUIRY_STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <a
                        href={`mailto:${row.email}?subject=${encodeURIComponent(`Re: ${row.service} enquiry`)}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-medium text-foreground hover:border-brand-border hover:text-brand-ink"
                      >
                        <Mail className="size-3.5" />
                        Reply
                      </a>
                      <button
                        type="button"
                        onClick={() => void deleteEnquiry(row.id)}
                        aria-label={`Delete enquiry from ${row.name}`}
                        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-xl border border-border text-ink-muted hover:border-destructive/40 hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-surface px-3 py-1 font-medium text-foreground">
                      {row.service}
                    </span>
                    <span className="rounded-full bg-surface px-3 py-1 text-ink-secondary">
                      Budget: {row.budget}
                    </span>
                    <span className="rounded-full bg-surface px-3 py-1 text-ink-secondary">
                      Timeline: {row.timeline}
                    </span>
                  </div>

                  <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-ink-secondary">
                    {row.description}
                  </p>

                  <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4 sm:flex-row">
                    <input
                      type="text"
                      placeholder="Add internal follow-up notes..."
                      value={noteDrafts[row.id] ?? ""}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({ ...prev, [row.id]: e.target.value }))
                      }
                      className={inputClass}
                    />
                    <button
                      type="button"
                      disabled={savingId === row.id}
                      onClick={() =>
                        void updateEnquiry(row.id, { internalNotes: noteDrafts[row.id] ?? "" })
                      }
                      className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-brand-border bg-brand-soft px-4 text-xs font-semibold text-brand-ink hover:bg-brand hover:text-brand-foreground disabled:opacity-60"
                    >
                      <Save className="size-3.5" />
                      Save Note
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      ) : null}

      {!loading && !dbError && tab === "subscribers" ? (
        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-secondary">
              {stats.activeSubscribers} active of {stats.totalSubscribers} total subscribers
            </p>
            <button
              type="button"
              onClick={exportSubscribersCsv}
              disabled={subscribers.length === 0}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground hover:border-brand-border hover:text-brand-ink disabled:opacity-50"
            >
              <Download className="size-3.5" />
              Export CSV
            </button>
          </div>

          {subscribers.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-12 text-center text-sm text-ink-muted">
              No newsletter subscribers yet.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-surface/60 text-xs uppercase tracking-wider text-ink-muted">
                  <tr>
                    <th className="px-5 py-3">Email</th>
                    <th className="px-5 py-3">Source</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Joined</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {subscribers.map((sub) => (
                    <tr key={sub.id}>
                      <td className="px-5 py-3.5 font-medium text-foreground">{sub.email}</td>
                      <td className="px-5 py-3.5 capitalize text-ink-secondary">{sub.source}</td>
                      <td className="px-5 py-3.5">
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                            sub.active
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                              : "border-border bg-surface text-ink-muted",
                          )}
                        >
                          {sub.active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-ink-muted">{formatDate(sub.createdAt)}</td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void toggleSubscriber(sub)}
                            className="cursor-pointer rounded-lg border border-border px-2.5 py-1 text-xs font-medium text-ink-secondary hover:border-brand-border hover:text-brand-ink"
                          >
                            {sub.active ? "Deactivate" : "Reactivate"}
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteSubscriber(sub.id)}
                            aria-label={`Delete ${sub.email}`}
                            className="inline-flex size-7 cursor-pointer items-center justify-center rounded-lg border border-border text-ink-muted hover:border-destructive/40 hover:text-destructive"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : null}

      {!loading && !dbError && tab === "content" ? (
        <div className="mt-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
            <div>
              <h2 className="font-editorial text-xl font-bold text-foreground">
                Sync Static Content to MongoDB
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Safely inserts any projects or insight articles from <code>lib/data/</code> that are not in MongoDB yet.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleSeedContent()}
              disabled={seeding}
              className="btn-brand-shiny inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-5 text-xs font-semibold disabled:opacity-60"
            >
              {seeding ? <Loader2 className="size-3.5 animate-spin" /> : <Database className="size-3.5" />}
              Sync / Seed Database
            </button>
          </div>

          {/* Projects */}
          <section className="space-y-3">
            <h3 className="font-editorial text-2xl font-bold text-foreground">
              Projects ({projects.length})
            </h3>
            {projects.length === 0 ? (
              <p className="text-sm text-ink-muted">No projects in MongoDB yet. Click Sync / Seed Database above.</p>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {projects.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">{p.name}</p>
                      <p className="text-xs text-ink-muted">{p.category} · {p.industry}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void toggleProject(p, "featured")}
                        className={cn(
                          "cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium",
                          p.featured
                            ? "border-brand-border bg-brand-soft text-brand-ink"
                            : "border-border text-ink-muted",
                        )}
                      >
                        {p.featured ? "Featured" : "Not featured"}
                      </button>
                      <button
                        type="button"
                        onClick={() => void toggleProject(p, "published")}
                        className={cn(
                          "cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium",
                          p.published
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            : "border-border text-ink-muted",
                        )}
                      >
                        {p.published ? "Published" : "Hidden"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Insights */}
          <section className="space-y-3">
            <h3 className="font-editorial text-2xl font-bold text-foreground">
              Insights ({posts.length})
            </h3>
            {posts.length === 0 ? (
              <p className="text-sm text-ink-muted">No posts in MongoDB yet.</p>
            ) : (
              <div className="space-y-2.5">
                {posts.map((post) => (
                  <div key={post.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">{post.title}</p>
                      <p className="text-xs text-ink-muted">{post.category} · {post.readingTime}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void updatePost(post, { featured: !post.featured })}
                        className={cn(
                          "cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium",
                          post.featured
                            ? "border-brand-border bg-brand-soft text-brand-ink"
                            : "border-border text-ink-muted",
                        )}
                      >
                        {post.featured ? "Featured" : "Standard"}
                      </button>
                      <select
                        value={post.status}
                        aria-label={`Status for ${post.title}`}
                        onChange={(e) =>
                          void updatePost(post, { status: e.target.value as PostRow["status"] })
                        }
                        className="h-8 cursor-pointer rounded-lg border border-input bg-background px-2 text-xs text-foreground"
                      >
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                        <option value="scheduled">Scheduled</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Testimonials */}
          <section className="space-y-4">
            <h3 className="font-editorial text-2xl font-bold text-foreground">
              Testimonials ({testimonials.length})
            </h3>
            <form onSubmit={handleAddTestimonial} className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-card p-5 sm:grid-cols-3">
              <input
                required
                placeholder="Author name"
                value={newTestimonial.authorName}
                onChange={(e) => setNewTestimonial((p) => ({ ...p, authorName: e.target.value }))}
                className={inputClass}
              />
              <input
                required
                placeholder="Role (e.g. CTO)"
                value={newTestimonial.authorRole}
                onChange={(e) => setNewTestimonial((p) => ({ ...p, authorRole: e.target.value }))}
                className={inputClass}
              />
              <input
                required
                placeholder="Company"
                value={newTestimonial.company}
                onChange={(e) => setNewTestimonial((p) => ({ ...p, company: e.target.value }))}
                className={inputClass}
              />
              <textarea
                required
                minLength={10}
                rows={2}
                placeholder="Testimonial quote..."
                value={newTestimonial.quote}
                onChange={(e) => setNewTestimonial((p) => ({ ...p, quote: e.target.value }))}
                className="rounded-xl border border-input bg-background p-3 text-sm text-foreground outline-none focus:border-brand sm:col-span-3"
              />
              <div className="flex items-center justify-between sm:col-span-3">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-ink-secondary">
                  <input
                    type="checkbox"
                    checked={newTestimonial.featured}
                    onChange={(e) => setNewTestimonial((p) => ({ ...p, featured: e.target.checked }))}
                  />
                  Mark as featured
                </label>
                <button
                  type="submit"
                  disabled={addingTestimonial}
                  className="btn-brand-shiny inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-semibold disabled:opacity-60"
                >
                  <Plus className="size-3.5" />
                  Add Testimonial
                </button>
              </div>
            </form>

            {testimonials.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {testimonials.map((t) => (
                  <div key={t.id} className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-foreground">{t.authorName}</p>
                        <p className="text-xs text-ink-muted">{t.authorRole} · {t.company}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void deleteTestimonial(t.id)}
                        aria-label={`Delete testimonial from ${t.authorName}`}
                        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-border text-ink-muted hover:border-destructive/40 hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                    <p className="mt-3 text-sm italic leading-relaxed text-ink-secondary">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        </div>
      ) : null}

      {!loading && !dbError && tab === "settings" && settings ? (
        <form onSubmit={handleSaveSettings} className="mt-8 space-y-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-foreground">
              Site Settings (MongoDB)
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Stored in <code>SiteSettingsModel</code> for Phase 2 dynamic site configuration.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">Name</label>
              <input value={settings.name} onChange={(e) => setSettings({ ...settings, name: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">Experience Display</label>
              <input value={settings.experienceDisplayValue} onChange={(e) => setSettings({ ...settings, experienceDisplayValue: e.target.value })} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-foreground">Role Line</label>
              <input value={settings.role} onChange={(e) => setSettings({ ...settings, role: e.target.value })} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-foreground">Headline</label>
              <input value={settings.headline} onChange={(e) => setSettings({ ...settings, headline: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">Location</label>
              <input value={settings.location} onChange={(e) => setSettings({ ...settings, location: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">Availability Mode</label>
              <select
                value={settings.availabilityMode}
                onChange={(e) => setSettings({ ...settings, availabilityMode: e.target.value as AvailabilityMode })}
                className={inputClass}
              >
                <option value="consulting_and_roles">Consulting &amp; Senior Roles</option>
                <option value="consulting_only">Consulting Only</option>
                <option value="open_to_roles">Open to Roles</option>
                <option value="booked">Booked</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-foreground">Availability Label</label>
              <input value={settings.availabilityLabel} onChange={(e) => setSettings({ ...settings, availabilityLabel: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">Email</label>
              <input value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">GitHub URL</label>
              <input value={settings.github} onChange={(e) => setSettings({ ...settings, github: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">LinkedIn URL</label>
              <input value={settings.linkedin} onChange={(e) => setSettings({ ...settings, linkedin: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">X URL</label>
              <input value={settings.x} onChange={(e) => setSettings({ ...settings, x: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">Instagram URL</label>
              <input value={settings.instagram} onChange={(e) => setSettings({ ...settings, instagram: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">Calendly URL (30-min Meet)</label>
              <input
                placeholder="https://calendly.com/your-handle/30min"
                value={settings.calendly}
                onChange={(e) => setSettings({ ...settings, calendly: e.target.value })}
                className={inputClass}
              />
              <p className="mt-1 text-[11px] text-ink-muted">
                Powers the embedded &ldquo;Book a 30-min Meet&rdquo; scheduler modal across Home, Contact, Footer &amp; Cmd+K.
              </p>
            </div>
          </div>

          <div className="flex justify-end border-t border-border pt-5">
            <button
              type="submit"
              disabled={savingSettings}
              className="btn-brand-shiny inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-semibold disabled:opacity-60"
            >
              {savingSettings ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              Save Settings
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
}

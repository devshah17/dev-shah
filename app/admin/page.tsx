import type { Metadata } from "next";
import { Suspense } from "react";
import { io } from "next/cache";
import { Loader2, ShieldAlert } from "lucide-react";
import {
  getAdminSession,
  getExpectedAdminEmail,
  isAdminAuthConfigured,
} from "@/lib/server/admin-auth";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin Panel — Dev Shah",
  robots: { index: false, follow: false },
};

async function AdminGate() {
  // Explicitly opt this suspended subtree into request-time rendering so
  // session cookie + expiry Date.now() checks never run during prerendering.
  await io();
  const session = await getAdminSession();

  if (!isAdminAuthConfigured()) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 sm:py-28">
        <div className="shadow-soft rounded-[28px] border border-brand-border bg-card p-8 sm:p-10">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-ink">
            <ShieldAlert className="size-6" />
          </div>
          <h1 className="mt-5 font-editorial text-3xl font-bold text-foreground">
            Finish Admin Setup
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Admin authentication fails closed until you set a password in your environment file.
            Add the following keys to <code className="rounded bg-surface px-1.5 py-0.5 text-xs">.env</code> and restart the server:
          </p>
          <pre className="mt-5 overflow-x-auto rounded-2xl border border-border bg-surface p-4 text-xs leading-relaxed text-foreground">
{`ADMIN_PASSWORD=your-strong-password
# Optional (defaults to GMAIL_USER if omitted):
ADMIN_EMAIL=your-email@example.com
# Optional (recommended 32+ random chars):
ADMIN_SESSION_SECRET=your-long-random-secret`}
          </pre>
        </div>
      </div>
    );
  }

  if (!session) {
    return <AdminLoginForm defaultEmail={getExpectedAdminEmail()} />;
  }

  return <AdminDashboard adminEmail={session.email} />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center gap-2 py-32 text-sm text-ink-muted">
          <Loader2 className="size-4 animate-spin" />
          Loading admin console...
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}

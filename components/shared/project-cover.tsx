import Image from "next/image";
import type { ProjectVisualTheme } from "@/lib/types/portfolio";
import { cn } from "@/lib/utils";

const READY_IMAGES: Partial<Record<ProjectVisualTheme, string>> = {
  "trip-planner": "/images/project-trip-planner.jpg",
  "ai-chatbot": "/images/project-ai-chatbot.jpg",
  marketplace: "/images/project-marketplace.jpg",
};

const ALT_TEXT: Record<ProjectVisualTheme, string> = {
  "trip-planner": "AI Trip Planner travel itinerary platform",
  "ai-chatbot": "AI Chat Bot conversational interface",
  marketplace: "AI Service Marketplace two-sided platform layout",
  "expense-tracker": "Expense Tracker financial dashboard preview",
  "social-app": "Real-time Social Application with live location tracking",
  "healthcare-platform": "Healthcare Platform responsive UI preview",
  "qa-platform": "Q&A Web Application thread interface preview",
};

interface ProjectCoverProps {
  theme: ProjectVisualTheme;
  index?: string;
  compact?: boolean;
  className?: string;
}

export function ProjectCover({ theme, className }: ProjectCoverProps) {
  const imageSrc = READY_IMAGES[theme];

  if (imageSrc) {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface",
          className,
        )}
      >
        <Image
          src={imageSrc}
          alt={ALT_TEXT[theme]}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-border bg-surface p-6",
        className,
      )}
      aria-label={ALT_TEXT[theme]}
    >
      {theme === "expense-tracker" ? (
        <div className="relative w-full max-w-[305px] rounded-2xl border border-border/90 bg-white p-5 text-[#23211F] shadow-[0_18px_40px_-22px_rgba(35,33,31,0.22)] transition-transform duration-500 group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-20 rounded-full bg-[#23211F]/18" />
            <span className="rounded-full bg-[#FFF1EB] px-2.5 py-0.5 text-[10px] font-semibold text-[#C8461A]">
              Monthly
            </span>
          </div>
          <div className="mt-5 flex h-24 items-end gap-2.5">
            {[40, 68, 52, 92, 60, 78, 46].map((height, i) => (
              <div
                key={i}
                style={{ height: `${height}%` }}
                className={cn(
                  "flex-1 rounded-t-md",
                  i === 3 || i === 5 ? "bg-[#EA6A3E]" : "bg-[#E9E2D7]",
                )}
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[#F0EAE1] pt-3">
            <span className="h-2 w-20 rounded-full bg-[#23211F]/12" />
            <span className="h-2 w-10 rounded-full bg-[#EA6A3E]/65" />
          </div>
        </div>
      ) : null}

      {theme === "social-app" ? (
        <div className="relative flex w-full max-w-[315px] gap-3 transition-transform duration-500 group-hover:-translate-y-0.5">
          <div className="flex-1 space-y-2.5 rounded-2xl border border-border/90 bg-white p-3.5 text-[#23211F] shadow-[0_18px_40px_-22px_rgba(35,33,31,0.22)]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold text-[#C8461A]">
                <span className="size-2 rounded-full bg-[#EA6A3E] animate-ds-signal" />
                Live
              </span>
              <span className="h-2 w-8 rounded-full bg-[#23211F]/12" />
            </div>
            <div className="relative h-20 overflow-hidden rounded-xl bg-[#FAF7F2] p-2">
              <svg viewBox="0 0 180 72" className="size-full">
                <path
                  d="M12 58 Q60 12 108 42 T168 18"
                  fill="none"
                  stroke="#EA6A3E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="5 4"
                />
                <circle cx="28" cy="46" r="5" fill="#23211F" fillOpacity="0.55" />
                <circle cx="108" cy="42" r="6" fill="#EA6A3E" />
                <circle cx="108" cy="42" r="13" fill="#EA6A3E" fillOpacity="0.2" />
                <circle cx="156" cy="24" r="4.5" fill="#23211F" fillOpacity="0.55" />
              </svg>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-5 rounded-full bg-[#F3C8B6]" />
              <span className="h-2 flex-1 rounded-full bg-[#23211F]/12" />
            </div>
          </div>
          <div className="flex w-16 flex-col justify-between rounded-2xl border border-brand-border/70 bg-[#FFF1EB] p-2.5 shadow-[0_14px_30px_-20px_rgba(200,70,26,0.3)]">
            <span className="size-6 rounded-full bg-white shadow-xs" />
            <div className="space-y-1.5">
              <span className="block h-1.5 w-full rounded-full bg-[#EA6A3E]/50" />
              <span className="block h-1.5 w-2/3 rounded-full bg-[#EA6A3E]/30" />
            </div>
            <span className="text-center text-[9px] font-semibold text-[#C8461A]">
              Sync
            </span>
          </div>
        </div>
      ) : null}

      {theme === "healthcare-platform" ? (
        <div className="relative w-full max-w-[310px] rounded-2xl border border-border/90 bg-white p-5 text-[#23211F] shadow-[0_18px_40px_-22px_rgba(35,33,31,0.22)] transition-transform duration-500 group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-3">
            <div className="flex items-center gap-2">
              <span className="flex size-6 items-center justify-center rounded-lg bg-[#FFF1EB] text-xs font-bold text-[#C8461A]">
                +
              </span>
              <span className="h-2.5 w-20 rounded-full bg-[#23211F]/18" />
            </div>
            <span className="rounded-full bg-[#FFF1EB] px-2.5 py-0.5 text-[9.5px] font-semibold text-[#C8461A]">
              Active
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#FAF7F2] p-3">
              <span className="block h-1.5 w-10 rounded-full bg-[#23211F]/15" />
              <span className="mt-2.5 block h-3 w-14 rounded-full bg-[#EA6A3E]/85" />
            </div>
            <div className="rounded-xl bg-[#FAF7F2] p-3">
              <span className="block h-1.5 w-12 rounded-full bg-[#23211F]/15" />
              <span className="mt-2.5 block h-3 w-10 rounded-full bg-[#23211F]/22" />
            </div>
          </div>
          <div className="mt-3.5 space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-[#F0EAE1] px-2.5 py-2">
              <span className="h-2 w-24 rounded-full bg-[#23211F]/15" />
              <span className="size-2 rounded-full bg-[#EA6A3E]" />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-[#F0EAE1] px-2.5 py-2">
              <span className="h-2 w-20 rounded-full bg-[#23211F]/15" />
              <span className="h-1.5 w-8 rounded-full bg-[#23211F]/15" />
            </div>
          </div>
        </div>
      ) : null}

      {theme === "qa-platform" ? (
        <div className="relative w-full max-w-[310px] space-y-2.5 transition-transform duration-500 group-hover:-translate-y-0.5">
          <div className="rounded-2xl border border-border/90 bg-white p-4 text-[#23211F] shadow-[0_18px_40px_-22px_rgba(35,33,31,0.22)]">
            <div className="flex items-start gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF1EB] text-[10px] font-bold text-[#C8461A]">
                Q
              </span>
              <div className="flex-1 space-y-2">
                <span className="block h-2.5 w-4/5 rounded-full bg-[#23211F]/20" />
                <span className="block h-2 w-3/5 rounded-full bg-[#23211F]/10" />
                <div className="flex gap-1.5 pt-1">
                  <span className="rounded-full bg-[#FAF7F2] px-2 py-0.5 text-[9px] font-medium text-[#514D46]">
                    API
                  </span>
                  <span className="rounded-full bg-[#FFF1EB] px-2 py-0.5 text-[9px] font-semibold text-[#C8461A]">
                    React
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="ml-5 rounded-2xl border border-brand-border/70 bg-[#FFF1EB] p-3.5 text-[#23211F] shadow-[0_12px_28px_-18px_rgba(200,70,26,0.28)]">
            <div className="flex items-center gap-2.5">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-white text-[10px] font-bold text-[#C8461A] shadow-xs">
                A
              </span>
              <div className="flex-1 space-y-1.5">
                <span className="block h-2 w-full rounded-full bg-[#EA6A3E]/45" />
                <span className="block h-2 w-2/3 rounded-full bg-[#EA6A3E]/25" />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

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
  "ai-chatbot": "AI Chatbot conversational interface",
  marketplace: "AI Service Marketplace PWA layout",
  "expense-tracker": "Expense Tracker financial dashboard preview",
  "car-dealership": "Hercules Car Dealership platform showcase",
  "social-app": "Real-time Social Application with live location sharing",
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
        "relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-border bg-gradient-to-br from-[#F7F1E8] to-[#F3E5DB] p-6 dark:from-[#211E1A] dark:to-[#241A15]",
        className,
      )}
      aria-label={ALT_TEXT[theme]}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 size-36 rounded-full bg-[#EA6A3E]/18 blur-2xl"
      />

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

      {theme === "car-dealership" ? (
        <div className="relative w-full max-w-[310px] rounded-2xl border border-border/90 bg-white p-5 text-[#23211F] shadow-[0_18px_40px_-22px_rgba(35,33,31,0.22)] transition-transform duration-500 group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-2.5">
            <span className="font-editorial text-lg font-bold tracking-tight text-[#23211F]">
              Hercules
            </span>
            <span className="size-2 rounded-full bg-[#EA6A3E]" />
          </div>
          <div className="mt-4 flex items-center justify-center rounded-xl bg-[#FAF7F2] px-4 py-5">
            <svg viewBox="0 0 200 72" className="h-14 w-full text-[#23211F]">
              <path
                d="M16 50 L32 50 L50 26 L112 24 L148 38 L184 42 L184 52 L16 52 Z"
                fill="#23211F"
                fillOpacity="0.08"
                stroke="#23211F"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <line x1="66" y1="27" x2="62" y2="39" stroke="#EA6A3E" strokeWidth="2.5" />
              <circle cx="54" cy="52" r="10" fill="#FFFFFF" stroke="#23211F" strokeWidth="2.2" />
              <circle cx="148" cy="52" r="10" fill="#FFFFFF" stroke="#23211F" strokeWidth="2.2" />
              <circle cx="54" cy="52" r="2.6" fill="#EA6A3E" />
              <circle cx="148" cy="52" r="2.6" fill="#EA6A3E" />
            </svg>
          </div>
          <div className="mt-3.5 flex items-center justify-between">
            <span className="h-2 w-24 rounded-full bg-[#23211F]/12" />
            <span className="rounded-full bg-[#FFF1EB] px-3 py-1 text-[9.5px] font-semibold text-[#C8461A]">
              Explore
            </span>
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
    </div>
  );
}

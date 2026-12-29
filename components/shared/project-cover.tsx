import Image from "next/image";
import type { ProjectVisualTheme } from "@/lib/types/portfolio";
import { cn } from "@/lib/utils";

const READY_IMAGES: Partial<Record<ProjectVisualTheme, string>> = {
  "trip-planner": "/images/project-trip-planner.jpg",
  "ai-chatbot": "/images/project-ai-chatbot.jpg",
  marketplace: "/images/project-marketplace.jpg",
};

const ALT_TEXT: Record<ProjectVisualTheme, string> = {
  "trip-planner": "AI Trip Planner travel itinerary platform in cream, black, and orange",
  "ai-chatbot": "AI Chatbot conversational interface in cream, black, and signal orange",
  marketplace: "AI Service Marketplace PWA layout in cream, black, and signal orange",
  "expense-tracker": "Expense Tracker financial dashboard in cream, black, and signal orange",
  "car-dealership": "Hercules Car Dealership platform showcase in cream, black, and signal orange",
  "social-app": "Real-time Social Application with live location sharing in cream, black, and signal orange",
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
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-border bg-[#EDE6D8] p-6 dark:bg-[#1C1A16]",
        className,
      )}
      aria-label={ALT_TEXT[theme]}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-brand/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 size-36 rounded-full bg-[#111110]/10 blur-2xl dark:bg-white/8"
      />

      {theme === "expense-tracker" ? (
        <div className="relative w-full max-w-[310px] rounded-2xl border-2 border-[#111110] bg-white p-5 text-[#111110] shadow-[6px_6px_0_0_#FF5C26] transition-transform duration-300 group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-20 rounded-full bg-[#111110]" />
            <span className="rounded-full bg-[#FF5C26] px-2.5 py-0.5 text-[10px] font-bold text-[#111110]">
              LEDGER
            </span>
          </div>
          <div className="mt-5 flex h-24 items-end gap-2.5">
            {[42, 72, 50, 96, 62, 82, 46].map((height, i) => (
              <div
                key={i}
                style={{ height: `${height}%` }}
                className={cn(
                  "flex-1 rounded-t-md",
                  i === 3 || i === 5 ? "bg-[#FF5C26]" : "bg-[#111110]/85",
                )}
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[#E6DFD2] pt-3">
            <span className="h-2 w-16 rounded-full bg-[#111110]/20" />
            <span className="h-2 w-10 rounded-full bg-[#FF5C26]/70" />
          </div>
        </div>
      ) : null}

      {theme === "car-dealership" ? (
        <div className="relative w-full max-w-[315px] rounded-2xl border-2 border-[#111110] bg-[#111110] p-5 text-[#F6F2EA] shadow-[6px_6px_0_0_#FF5C26] transition-transform duration-300 group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
            <span className="font-editorial text-lg font-bold tracking-tight">
              Hercules
            </span>
            <span className="size-2.5 rounded-full bg-[#FF5C26]" />
          </div>
          <div className="mt-4 flex items-center justify-center rounded-xl bg-[#F6F2EA] px-4 py-5">
            <svg viewBox="0 0 200 72" className="h-14 w-full text-[#111110]">
              <path
                d="M16 50 L32 50 L50 26 L112 24 L148 38 L184 42 L184 52 L16 52 Z"
                fill="#111110"
              />
              <line x1="66" y1="27" x2="62" y2="39" stroke="#FF5C26" strokeWidth="3" />
              <line x1="112" y1="26" x2="112" y2="39" stroke="#FF5C26" strokeWidth="2.5" />
              <circle cx="54" cy="52" r="10.5" fill="#F6F2EA" stroke="#111110" strokeWidth="3.5" />
              <circle cx="148" cy="52" r="10.5" fill="#F6F2EA" stroke="#111110" strokeWidth="3.5" />
              <circle cx="54" cy="52" r="3" fill="#FF5C26" />
              <circle cx="148" cy="52" r="3" fill="#FF5C26" />
            </svg>
          </div>
          <div className="mt-3.5 flex items-center justify-between">
            <span className="h-2 w-24 rounded-full bg-white/25" />
            <span className="rounded-full bg-[#FF5C26] px-3 py-1 text-[9.5px] font-bold text-[#111110]">
              COSMOS DB
            </span>
          </div>
        </div>
      ) : null}

      {theme === "social-app" ? (
        <div className="relative flex w-full max-w-[320px] gap-3 transition-transform duration-300 group-hover:-translate-y-0.5">
          <div className="flex-1 space-y-2.5 rounded-2xl border-2 border-[#111110] bg-white p-3.5 text-[#111110] shadow-[6px_6px_0_0_#FF5C26]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[9.5px] font-extrabold uppercase tracking-wider">
                <span className="size-2 rounded-full bg-[#FF5C26] animate-ds-signal" />
                Live Feed
              </span>
              <span className="h-2 w-8 rounded-full bg-[#111110]/15" />
            </div>
            <div className="relative h-20 overflow-hidden rounded-xl bg-[#F6F2EA] p-2">
              <svg viewBox="0 0 180 72" className="size-full">
                <path
                  d="M12 58 Q60 12 108 42 T168 18"
                  fill="none"
                  stroke="#FF5C26"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="6 5"
                />
                <circle cx="28" cy="46" r="6" fill="#111110" />
                <circle cx="108" cy="42" r="7" fill="#FF5C26" />
                <circle cx="108" cy="42" r="14" fill="#FF5C26" fillOpacity="0.22" />
                <circle cx="156" cy="24" r="5" fill="#111110" />
              </svg>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-5 rounded-full bg-[#111110]" />
              <span className="h-2 flex-1 rounded-full bg-[#111110]/15" />
              <span className="rounded-full bg-[#111110] px-2.5 py-0.5 text-[9px] font-bold text-[#F6F2EA]">
                PIN
              </span>
            </div>
          </div>
          <div className="flex w-16 flex-col justify-between rounded-2xl border-2 border-[#111110] bg-[#FF5C26] p-2.5">
            <span className="size-6 rounded-full border-2 border-[#111110] bg-white" />
            <div className="space-y-1.5">
              <span className="block h-1.5 w-full rounded-full bg-[#111110]/80" />
              <span className="block h-1.5 w-2/3 rounded-full bg-[#111110]/55" />
            </div>
            <span className="text-center font-editorial text-[9px] font-extrabold text-[#111110]">
              LIVE
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

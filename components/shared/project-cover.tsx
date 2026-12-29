import Image from "next/image";
import type { ProjectVisualTheme } from "@/lib/types/portfolio";
import { cn } from "@/lib/utils";

const PROJECT_IMAGE_MAP: Record<ProjectVisualTheme, string> = {
  "trip-planner": "/images/project-trip-planner.jpg",
  "ai-chatbot": "/images/project-ai-chatbot.jpg",
  marketplace: "/images/project-marketplace.jpg",
  "expense-tracker": "/images/project-expense-tracker.jpg",
  "car-dealership": "/images/project-dealership.jpg",
  "social-app": "/images/project-social-app.jpg",
};

const ALT_TEXT: Record<ProjectVisualTheme, string> = {
  "trip-planner": "AI Trip Planner travel itinerary platform displayed on a tablet",
  "ai-chatbot": "AI Conversational Assistant web interface displayed on a laptop",
  marketplace: "AI Service Marketplace platform layout preview",
  "expense-tracker": "Expense Tracker and Insights analytics dashboard displayed on a tablet",
  "car-dealership": "Hercules Car Dealership digital showroom displayed on a desktop monitor",
  "social-app": "Real-Time Social Platform community interface across laptop and mobile",
};

interface ProjectCoverProps {
  theme: ProjectVisualTheme;
  index?: string;
  compact?: boolean;
  className?: string;
}

export function ProjectCover({
  theme,
  className,
}: ProjectCoverProps) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface",
        className,
      )}
    >
      <Image
        src={PROJECT_IMAGE_MAP[theme]}
        alt={ALT_TEXT[theme]}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
      />
    </div>
  );
}

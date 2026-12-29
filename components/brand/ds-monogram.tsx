import { cn } from "@/lib/utils";

interface DsMonogramProps {
  className?: string;
  variant?: "boxed" | "bare";
}

export function DsMonogram({ className, variant = "boxed" }: DsMonogramProps) {
  if (variant === "bare") {
    return (
      <svg
        viewBox="0 0 64 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("h-6 w-auto", className)}
        aria-hidden="true"
      >
        <path
          d="M6 6H18.5C26.5081 6 33 12.268 33 20C33 27.732 26.5081 34 18.5 34H6V6Z"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinejoin="miter"
        />
        <path
          d="M12.5 12V28"
          stroke="var(--brand)"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <path
          d="M56.5 12.2C54.6 8.6 50.8 6.5 46.2 6.5C40.6 6.5 36.5 9.6 36.5 13.7C36.5 17.8 40.2 19.3 46.6 20.3C53.2 21.3 57.5 22.9 57.5 27.3C57.5 31.6 53 34.3 46.7 34.3C41.5 34.3 37.5 32.1 35.6 28.4"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="square"
        />
      </svg>
    );
  }

  return (
    <span
      className={cn(
        "relative inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground shadow-[0_1px_0_rgba(0,0,0,0.03)] transition-colors dark:shadow-none",
        className,
      )}
    >
      <svg
        viewBox="0 0 64 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-auto"
        aria-hidden="true"
      >
        <path
          d="M6 6H18.5C26.5081 6 33 12.268 33 20C33 27.732 26.5081 34 18.5 34H6V6Z"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinejoin="miter"
        />
        <path
          d="M56.5 12.2C54.6 8.6 50.8 6.5 46.2 6.5C40.6 6.5 36.5 9.6 36.5 13.7C36.5 17.8 40.2 19.3 46.6 20.3C53.2 21.3 57.5 22.9 57.5 27.3C57.5 31.6 53 34.3 46.7 34.3C41.5 34.3 37.5 32.1 35.6 28.4"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="square"
        />
      </svg>
      <span
        aria-hidden="true"
        className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-brand"
      />
    </span>
  );
}

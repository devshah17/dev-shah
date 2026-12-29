"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type AvatarState = "idle" | "thinking" | "speaking";

interface AiAvatarProps {
  state?: AvatarState;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Custom animated geometric AI avatar styled in warm cream, graphite, and bright orange.
 */
export function AiAvatar({
  state = "idle",
  size = "md",
  className,
}: AiAvatarProps) {
  const sizeClass =
    size === "sm" ? "size-9" : size === "lg" ? "size-16" : "size-11";

  return (
    <div
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        sizeClass,
        className,
      )}
      aria-hidden="true"
    >
      {/* Subtle rotating orbit ring */}
      <motion.span
        animate={{ rotate: 360 }}
        transition={{
          duration: state === "thinking" ? 2.4 : 11,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className={cn(
          "absolute -inset-1 rounded-full border border-dashed",
          state === "thinking"
            ? "border-[#ff8547]"
            : "border-brand-border dark:border-[#ff8a4c]/45",
        )}
      />

      {/* Ambient glow */}
      <motion.span
        animate={
          state === "speaking"
            ? { scale: [1, 1.18, 1], opacity: [0.35, 0.7, 0.35] }
            : state === "thinking"
              ? { scale: [1, 1.12, 1], opacity: [0.3, 0.55, 0.3] }
              : { scale: [1, 1.06, 1], opacity: [0.18, 0.32, 0.18] }
        }
        transition={{
          duration: state === "idle" ? 3.2 : 1.1,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute inset-0 rounded-full bg-brand-bright blur-md"
      />

      {/* Avatar sphere */}
      <motion.svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={
          state === "idle"
            ? { y: [0, -1.6, 0] }
            : state === "speaking"
              ? { scale: [1, 1.04, 1] }
              : { rotate: [-4, 4, -4] }
        }
        transition={{
          duration: state === "idle" ? 2.8 : 0.9,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="relative size-full drop-shadow-sm"
      >
        <defs>
          <radialGradient id="ds-avatar-shell" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FF9E6B" />
            <stop offset="52%" stopColor="#FF6A24" />
            <stop offset="100%" stopColor="#C8461A" />
          </radialGradient>
        </defs>

        {/* Outer glossy sphere */}
        <circle cx="32" cy="32" r="29" fill="url(#ds-avatar-shell)" />
        {/* Top specular highlight */}
        <ellipse
          cx="24"
          cy="14"
          rx="11"
          ry="4.5"
          transform="rotate(-18 24 14)"
          fill="#FFFFFF"
          fillOpacity="0.34"
        />

        {/* Dark glass visor */}
        <rect
          x="13"
          y="22"
          width="38"
          height="22"
          rx="11"
          fill="#1B1916"
          fillOpacity="0.94"
        />
        <rect
          x="14.5"
          y="23.5"
          width="35"
          height="19"
          rx="9.5"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Animated eyes */}
        {state === "thinking" ? (
          <>
            <motion.circle
              cx="23"
              cy="33"
              r="2.6"
              fill="#FF9457"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 0.9, repeat: Number.POSITIVE_INFINITY, delay: 0 }}
            />
            <motion.circle
              cx="32"
              cy="33"
              r="2.6"
              fill="#FAF7F2"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 0.9, repeat: Number.POSITIVE_INFINITY, delay: 0.18 }}
            />
            <motion.circle
              cx="41"
              cy="33"
              r="2.6"
              fill="#FF9457"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 0.9, repeat: Number.POSITIVE_INFINITY, delay: 0.36 }}
            />
          </>
        ) : (
          <>
            <motion.rect
              x="21.5"
              y="29"
              width="6"
              height="8"
              rx="3"
              fill="#FAF7F2"
              animate={
                state === "speaking"
                  ? { scaleY: [1, 0.65, 1] }
                  : { scaleY: [1, 1, 1, 0.12, 1] }
              }
              style={{ transformOrigin: "24.5px 33px" }}
              transition={
                state === "speaking"
                  ? { duration: 0.45, repeat: Number.POSITIVE_INFINITY }
                  : { duration: 4.4, times: [0, 0.88, 0.92, 0.96, 1], repeat: Number.POSITIVE_INFINITY }
              }
            />
            <motion.rect
              x="36.5"
              y="29"
              width="6"
              height="8"
              rx="3"
              fill="#FAF7F2"
              animate={
                state === "speaking"
                  ? { scaleY: [1, 0.65, 1] }
                  : { scaleY: [1, 1, 1, 0.12, 1] }
              }
              style={{ transformOrigin: "39.5px 33px" }}
              transition={
                state === "speaking"
                  ? { duration: 0.45, repeat: Number.POSITIVE_INFINITY, delay: 0.08 }
                  : { duration: 4.4, times: [0, 0.88, 0.92, 0.96, 1], repeat: Number.POSITIVE_INFINITY }
              }
            />
            {/* Warm subtle cheek sparks */}
            <circle cx="19" cy="37.5" r="1.6" fill="#FF8547" fillOpacity="0.6" />
            <circle cx="45" cy="37.5" r="1.6" fill="#FF8547" fillOpacity="0.6" />
          </>
        )}
      </motion.svg>
    </div>
  );
}

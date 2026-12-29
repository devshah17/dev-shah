"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { AiAvatar } from "@/components/shared/ai-avatar";
import { LiveIstClock } from "@/components/home/live-ist-clock";
import { useUIStore } from "@/lib/stores";

export function Hero3DStage({
  projectCount,
  experienceValue,
}: {
  projectCount: number;
  experienceValue: string;
}) {
  const openAssistant = useUIStore((s) => s.openAssistant);
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateY = useSpring(rawX, { stiffness: 180, damping: 22 });
  const rotateX = useSpring(rawY, { stiffness: 180, damping: 22 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const node = stageRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(px * 12);
    rawY.set(-py * 10);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1200 }}
      className="relative mx-auto w-full max-w-[460px] py-3 sm:py-5"
    >
      {/* Subtle 3D orbital halo behind the hero frame */}
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{
          duration: 34,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="pointer-events-none absolute -inset-4 hidden rounded-full border border-dashed border-brand-border/75 sm:block dark:border-[#ff8a4c]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 bottom-6 top-6 rounded-[32px] border border-brand-border/50"
      />

      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="relative"
      >
        {/* Main sculpted artwork card */}
        <div className="relative overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_32px_70px_-32px_rgba(35,33,31,0.28)] dark:border-[#ff8a4c]/25 dark:shadow-[0_32px_70px_-30px_rgba(255,106,36,0.28)]">
          <div className="relative aspect-[4/5] w-full">
            <Image
              src="/images/hero-editorial.jpg"
              alt="Sculptural composition in warm cream, graphite, and bright orange representing modern digital product craft"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/10"
            />
          </div>
        </div>

        {/* Floating 3D card — top-right AI Avatar launcher (safely inset on mobile) */}
        <motion.button
          type="button"
          onClick={openAssistant}
          animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
          transition={{
            duration: 4.6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{ transform: "translateZ(42px)" }}
          className="absolute right-3 top-3 flex cursor-pointer items-center gap-2.5 rounded-2xl border border-white/60 bg-card/94 p-2 pr-3.5 text-left shadow-[0_18px_38px_-14px_rgba(35,33,31,0.26)] backdrop-blur-md transition-colors hover:border-brand-border sm:-right-5 sm:top-8 dark:border-[#ff8a4c]/35"
        >
          <AiAvatar state="idle" size="sm" />
          <div>
            <p className="text-[11px] font-bold leading-tight text-foreground">
              Ask Dev&apos;s AI
            </p>
            <p className="flex items-center gap-1 text-[10px] font-medium text-brand-ink">
              Interactive guide
              <ArrowUpRight className="size-3" />
            </p>
          </div>
        </motion.button>

        {/* Floating 3D card — bottom-left live status & IST clock */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{
            duration: 5.2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 0.4,
          }}
          style={{ transform: "translateZ(36px)" }}
          className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl border border-white/60 bg-card/94 px-4 py-3 shadow-[0_18px_38px_-14px_rgba(35,33,31,0.24)] backdrop-blur-md sm:-left-6 sm:bottom-6 sm:right-auto sm:min-w-[235px] dark:border-white/15"
        >
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
              {experienceValue} Building
            </p>
            <p className="mt-0.5 text-xs font-semibold text-foreground">
              Web Apps · Real-Time · AI
            </p>
          </div>
          <LiveIstClock className="shrink-0 rounded-full bg-brand-soft px-2.5 py-1 text-[10.5px] font-semibold text-brand-ink" />
        </motion.div>

        {/* Floating 3D mini badge — desktop right edge */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
          transition={{
            duration: 4.9,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 0.8,
          }}
          style={{ transform: "translateZ(50px)" }}
          className="absolute -right-6 bottom-24 hidden items-center gap-2 rounded-full border border-border bg-card/95 px-3.5 py-2 shadow-[0_14px_30px_-14px_rgba(35,33,31,0.24)] backdrop-blur-md sm:flex dark:border-[#ff8a4c]/30"
        >
          <Layers className="size-3.5 text-brand-bright" />
          <span className="text-[11px] font-semibold text-foreground">
            {projectCount} Shipped Case Studies
          </span>
          <Sparkles className="size-3 text-brand-bright" />
        </motion.div>
      </motion.div>
    </div>
  );
}

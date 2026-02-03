"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

export function HoverCard({
  className,
  children,
  accent = "rgb(var(--accent1))",
}: {
  className?: string;
  children: React.ReactNode;
  accent?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  // motion values for highlight position
  const mx = useMotionValue(50);
  const my = useMotionValue(30);

  // local state only to enable tilt after first hover (prevents initial jump)
  const [active, setActive] = useState(false);

  // pause tilt while interacting with carousel (drag/click)
  const [paused, setPaused] = useState(false);
  const pauseTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    function onEvt(e: Event) {
      const ce = e as CustomEvent<{ paused: boolean }>;
      const nextPaused = !!ce.detail?.paused;

      if (pauseTimeoutRef.current) {
        window.clearTimeout(pauseTimeoutRef.current);
        pauseTimeoutRef.current = null;
      }

      setPaused(nextPaused);

      // fail-safe for interrupted pointer events in nested carousels
      if (nextPaused) {
        pauseTimeoutRef.current = window.setTimeout(() => {
          setPaused(false);
          pauseTimeoutRef.current = null;
        }, 650);
      }
    }

    window.addEventListener("carousel:interacting", onEvt as EventListener);
    return () => {
      if (pauseTimeoutRef.current) {
        window.clearTimeout(pauseTimeoutRef.current);
      }
      window.removeEventListener(
        "carousel:interacting",
        onEvt as EventListener,
      );
    };
  }, []);

  const highlight = useMotionTemplate`
    radial-gradient(420px circle at ${mx}% ${my}%,
      rgba(255,255,255,0.12),
      rgba(255,255,255,0.06) 25%,
      transparent 55%)
  `;

  const ring = useMemo(() => {
    // ring is a subtle gradient border that picks up the accent color
    // (kept in inline style so accent can be any CSS color)
    return {
      background: `linear-gradient(135deg, ${accent}55, rgba(255,255,255,0.08), ${accent}22)`,
    } as React.CSSProperties;
  }, [accent]);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (paused) return;

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    mx.set(Math.max(0, Math.min(100, x)));
    my.set(Math.max(0, Math.min(100, y)));
  }

  function onLeave() {
    setActive(false);
    mx.set(50);
    my.set(30);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={onLeave}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
      className={cn(
        "group relative rounded-3xl focus-within:outline-none",
        "focus-within:ring-2 focus-within:ring-white/25 focus-within:ring-offset-2 focus-within:ring-offset-bg",
        className,
      )}
      style={{
        transformStyle: "preserve-3d",
        WebkitTapHighlightColor: "transparent",
      }}
    >
      {/* outer glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-2 rounded-[28px] opacity-0 blur-2xl transition duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at 30% 20%, ${accent}33, transparent 55%)`,
        }}
      />

      {/* ring (subtle gradient border) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={ring}
      />

      {/* card body */}
      <motion.div
        className={cn(
          "relative rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-soft backdrop-blur-xl",
          "transition duration-300 group-hover:border-white/20",
        )}
        // tilt: subtle and only when hovering; disabled while paused
        animate={
          active && !paused
            ? {
                rotateX: -2.2,
                rotateY: 2.2,
              }
            : {
                rotateX: 0,
                rotateY: 0,
              }
        }
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        style={{
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
          willChange: "transform",
        }}
      >
        {/* inner highlight that follows cursor */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={{ backgroundImage: highlight }}
        />

        {/* subtle top sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.06] to-transparent opacity-70"
        />

        {/* content */}
        <div className="relative" style={{ transform: "translateZ(8px)" }}>
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

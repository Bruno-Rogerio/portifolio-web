"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

type Variant = "primary" | "secondary" | "ghost";

export function Button({
  href,
  children,
  className,
  variant = "primary",
  target,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  target?: string;
}) {
  const base =
    "relative inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand/40 overflow-hidden";

  const variants: Record<Variant, string> = {
    primary:
      "text-white bg-[rgb(var(--brand))] border border-white/10 shadow-soft hover:shadow-[0_10px_30px_-10px_rgba(59,130,246,0.6)]",
    secondary: "text-text bg-white/5 border border-white/10 hover:bg-white/10",
    ghost: "text-text hover:bg-white/5",
  };

  return (
    <motion.div
      whileHover={{ y: -1.5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="inline-block"
    >
      <Link
        href={href}
        target={target}
        className={cn(base, variants[variant], className, "group")}
      >
        {/* SHIMMER ANIMADO (só no primary) */}
        {variant === "primary" && (
          <span className="pointer-events-none absolute inset-0">
            <span className="absolute -inset-[2px] opacity-0 blur-md transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_40%)]" />
            <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />
          </span>
        )}

        {/* brilho superior suave */}
        <span className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-white/[0.12] to-transparent opacity-60" />

        {/* conteúdo */}
        <span className="relative z-10 flex items-center gap-2">
          {children}
        </span>
      </Link>
    </motion.div>
  );
}

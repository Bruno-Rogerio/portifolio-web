"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";

const items = [
  { t: "Dashboard e Admin", c: "rgb(var(--accent2))" },
  { t: "Agenda e Sessões", c: "rgb(var(--accent1))" },
  { t: "Pagamentos e PIX", c: "rgb(var(--accent3))" },
  { t: "Notificações", c: "rgb(var(--brand))" },
  { t: "Blog e SEO", c: "rgb(var(--accent2))" },
  { t: "Integrações API", c: "rgb(var(--accent1))" },
  { t: "Automações", c: "rgb(var(--accent3))" },
];

function Chip({ label, color }: { label: string; color: string }) {
  return (
    <div className="mx-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      <span className="text-sm text-text/90">{label}</span>
    </div>
  );
}

export function CapabilitiesMarquee() {
  return (
    <section className="mt-10">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] py-4 backdrop-blur-xl">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg via-transparent to-bg" />

          <motion.div
            className="flex whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 22, ease: "linear", repeat: Infinity }}
          >
            {[...items, ...items].map((it, i) => (
              <Chip key={it.t + i} label={it.t} color={it.c} />
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

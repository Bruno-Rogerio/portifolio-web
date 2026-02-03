"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Mail, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const WHATSAPP = "https://wa.me/55SEUNUMEROAQUI";
const EMAIL = "mailto:seuemail@dominio.com";

function NavLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative rounded-full px-3 py-1.5 text-sm text-muted transition",
        "hover:text-text hover:bg-white/5",
        className,
      )}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-3 -bottom-0.5 h-px scale-x-0 bg-gradient-to-r from-[rgb(var(--brand))] via-[rgb(var(--accent1))] to-[rgb(var(--accent2))] transition-transform duration-300 group-hover:scale-x-100"
      />
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50">
      {/* backdrop */}
      <div className="absolute inset-0 border-b border-white/10 bg-bg/60 backdrop-blur-xl" />

      {/* subtle top glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(800px circle at 50% 0%, rgba(168,85,247,0.14), transparent 55%), radial-gradient(700px circle at 20% 10%, rgba(34,211,238,0.12), transparent 55%)",
        }}
      />

      {/* light line */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px opacity-60"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(59,130,246,0.25), rgba(168,85,247,0.18), rgba(34,211,238,0.18), transparent)",
        }}
      />

      <Container className="relative flex h-16 items-center justify-between">
        {/* LOGO / NOME */}
        <Link href="/" className="group flex items-center gap-3">
          <motion.div
            whileHover={{ y: -1, rotate: -1 }}
            transition={{ type: "spring", stiffness: 380, damping: 22 }}
            className="relative"
          >
            {/* glow */}
            <div className="absolute -inset-2 rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.25),transparent_55%),radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.22),transparent_55%)] opacity-0 blur-xl transition duration-300 group-hover:opacity-100" />

            <div className="relative grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur">
              <span className="text-xs font-semibold text-text">BO</span>
            </div>
          </motion.div>

          <div className="leading-tight">
            <p className="text-sm font-semibold text-text">Bruno Oliveira</p>
            <p className="text-xs text-muted">Soluções Web</p>
          </div>
        </Link>

        {/* MENU DESKTOP */}
        <nav className="hidden items-center gap-2 md:flex">
          <NavLink href="/solucoes">Soluções</NavLink>
          <NavLink href="/#servicos">Serviços</NavLink>
          <NavLink href="/#processo">Processo</NavLink>
          <NavLink href={EMAIL}>Contato</NavLink>
        </nav>

        {/* CTAs */}
        <div className="flex items-center gap-2">
          <Button
            href={EMAIL}
            variant="secondary"
            className="hidden sm:inline-flex"
          >
            <Mail className="h-4 w-4" />
            <span className="ml-2">E-mail</span>
          </Button>

          <Button href={WHATSAPP} target="_blank" variant="primary">
            <MessageCircle className="h-4 w-4" />
            <span className="ml-2">WhatsApp</span>
          </Button>
        </div>
      </Container>
    </header>
  );
}

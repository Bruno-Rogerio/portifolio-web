"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Mail, MessageCircle, Sparkles } from "lucide-react";

const WHATSAPP = "https://wa.me/55SEUNUMEROAQUI";
const EMAIL = "mailto:seuemail@dominio.com";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden">
      {/* glow de fundo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(900px circle at 10% 0%, rgba(168,85,247,0.18), transparent 60%), radial-gradient(800px circle at 90% 20%, rgba(34,211,238,0.14), transparent 60%)",
        }}
      />

      <div className="relative border-t border-white/10 bg-white/[0.03] backdrop-blur-xl">
        <Container className="py-14">
          {/* MINI CTA */}
          <div className="mb-12 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  <Sparkles className="h-4 w-4 text-[rgb(var(--accent2))]" />
                  <span className="text-xs text-muted">
                    Vamos conversar sobre seu projeto?
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-text sm:text-xl">
                  Transforme sua ideia em uma solução web profissional.
                </h3>

                <p className="mt-2 max-w-xl text-sm text-muted">
                  Me envie uma mensagem e eu te ajudo a estruturar a melhor
                  solução para o seu negócio.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href={WHATSAPP}
                  target="_blank"
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-[rgb(var(--brand))] px-5 py-2.5 text-sm font-medium text-white shadow-soft transition hover:shadow-[0_10px_30px_-10px_rgba(59,130,246,0.6)]"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  WhatsApp
                </Link>

                <Link
                  href={EMAIL}
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-text transition hover:bg-white/10"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  E-mail
                </Link>
              </div>
            </div>
          </div>

          {/* LINHA INFERIOR */}
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">
              © {new Date().getFullYear()} Bruno Oliveira. Todos os direitos
              reservados.
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted">
              <span>Next.js</span>
              <span>TypeScript</span>
              <span>Tailwind</span>
              <span>Sistemas Web sob medida</span>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}

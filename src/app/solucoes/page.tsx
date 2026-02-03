import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { HoverCard } from "@/components/ui/hover-card";
import { solutions } from "@/data/solutions";

export default function SolucoesPage() {
  return (
    <main className="pt-10 pb-20">
      <Container>
        <SectionTitle
          eyebrow="Soluções desenvolvidas"
          title="Módulos e fluxos aplicados em sistemas web."
          description="Funcionalidades que já implementei e que podem ser adaptadas para diferentes necessidades e negócios."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {solutions.map((s) => (
            <Link key={s.slug} href={`/solucoes/${s.slug}`} className="block">
              <HoverCard className="h-full">
                <p className="text-lg font-semibold text-text">{s.title}</p>
                <p className="mt-1 text-sm text-muted">{s.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {s.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {s.stack.map((t, i) => (
                    <span
                      key={t + i}
                      className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-sm font-medium text-brand">
                    Ver detalhes →
                  </p>
                </div>
              </HoverCard>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}

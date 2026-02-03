import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { HoverCard } from "@/components/ui/hover-card";
import { SolutionCarousel } from "@/components/ui/solution-carousel";
import { Reveal } from "@/components/ui/reveal";
import { solutions } from "@/data/solutions";
import { ArrowRight, Sparkles } from "lucide-react";

const accents = [
  "rgb(var(--accent2))", // ciano
  "rgb(var(--accent1))", // roxo
  "rgb(var(--accent3))", // âmbar
  "rgb(var(--brand))", // azul
];

export function SolutionsSection() {
  return (
    <section id="solucoes" className="mt-16 sm:mt-20">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Soluções desenvolvidas"
            title="Funcionalidades reais aplicadas em sistemas web."
            description="Em vez de listar apenas projetos, aqui estão módulos e fluxos que já implementei e que podem ser adaptados para diferentes negócios."
          />
        </Reveal>

        <div className="mt-10 grid gap-5">
          {solutions.map((s, idx) => {
            const accent = accents[idx % accents.length];

            return (
              <Reveal key={s.slug} delay={0.06 * idx}>
                <HoverCard className="h-full" accent={accent}>
                  <div className="grid gap-8 lg:grid-cols-[460px_1fr]">
                    {/* ESQUERDA */}
                    <div className="min-w-0">
                      {/* badge */}
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                        <Sparkles
                          className="h-4 w-4"
                          style={{ color: accent }}
                        />
                        <span className="text-xs font-medium text-muted">
                          Solução pronta para adaptar
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-semibold leading-tight text-text sm:text-2xl">
                        {s.title}
                      </h3>

                      <p className="mt-2 text-sm text-muted">{s.subtitle}</p>

                      <p className="mt-4 text-sm leading-relaxed text-muted">
                        {s.summary}
                      </p>

                      {/* stack tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {s.stack.map((t, i) => (
                          <span
                            key={t + i}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted transition hover:border-white/20 hover:bg-white/10"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* bullets */}
                      <ul className="mt-6 space-y-2 text-sm text-muted">
                        {s.bullets.map((b, i) => (
                          <li key={b + i} className="flex gap-2">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ background: accent }}
                            />
                            <span className="leading-relaxed">{b}</span>
                          </li>
                        ))}
                      </ul>

                      {/* link */}
                      <div className="mt-7">
                        <Link
                          href={`/solucoes/${s.slug}`}
                          className="group inline-flex items-center gap-2 text-sm font-medium text-text"
                        >
                          <span
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 transition group-hover:border-white/20 group-hover:bg-white/10"
                            style={{
                              boxShadow: `0 0 0 1px rgba(255,255,255,0.02)`,
                            }}
                          >
                            Ver detalhes da solução
                          </span>
                          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>

                    {/* DIREITA */}
                    <div className="min-w-0">
                      <SolutionCarousel images={s.images} />
                    </div>
                  </div>
                </HoverCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-8 flex items-center">
            <Link
              href="/solucoes"
              className="group inline-flex items-center gap-2 text-sm font-medium text-brand"
            >
              <span className="hover:underline">Ver todas as soluções</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

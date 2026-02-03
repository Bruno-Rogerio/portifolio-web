import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { HoverCard } from "@/components/ui/hover-card";
import { SolutionCarousel } from "@/components/ui/solution-carousel";
import { getSolutionBySlug } from "@/data/solutions";
import { Button } from "@/components/ui/button";

const WHATSAPP = "https://wa.me/55SEUNUMEROAQUI";
const EMAIL = "mailto:seuemail@dominio.com";

export default function SolucaoDetalhePage({
  params,
}: {
  params: { slug: string };
}) {
  const solution = getSolutionBySlug(params.slug);
  if (!solution) return notFound();

  return (
    <main className="pt-10 pb-20">
      <Container>
        <SectionTitle
          eyebrow="Solução desenvolvida"
          title={solution.title}
          description={solution.subtitle}
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <HoverCard className="h-full lg:col-span-2">
            <p className="text-sm leading-relaxed text-muted">
              {solution.summary}
            </p>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">
                Galeria
              </p>
              <SolutionCarousel images={solution.images} />
            </div>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">
                O que foi entregue
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {solution.bullets.map((b, i) => (
                  <li key={b + i} className="list-disc ml-5">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </HoverCard>

          <HoverCard className="h-full">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              Stack e tecnologias
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {solution.stack.map((t, i) => (
                <span
                  key={t + i}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">
                Contato
              </p>

              <p className="mt-3 text-sm text-muted">
                Se você quer algo nesse nível para o seu negócio, me chama e eu
                te retorno com perguntas objetivas para montar escopo e
                proposta.
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <Button href={WHATSAPP} target="_blank" variant="primary">
                  Falar no WhatsApp
                </Button>
                <Button href={EMAIL} variant="secondary">
                  Enviar e-mail
                </Button>
              </div>
            </div>
          </HoverCard>
        </div>
      </Container>
    </main>
  );
}

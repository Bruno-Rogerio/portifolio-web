import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { projects } from "@/data/projects";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";

const WHATSAPP = "https://wa.me/55SEUNUMEROAQUI";

export default function ProjetoDetalhePage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return notFound();

  return (
    <main className="pt-10 pb-20">
      <Container>
        <SectionTitle
          eyebrow="Case"
          title={project.title}
          description={project.subtitle}
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <div className="glass rounded-3xl p-6 shadow-soft lg:col-span-2">
            <p className="text-sm leading-relaxed text-muted">
              {project.summary}
            </p>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">
                Funcionalidades
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {project.features.map((f) => (
                  <li key={f} className="list-disc ml-5">
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {project.results?.length ? (
              <div className="mt-8">
                <p className="text-xs uppercase tracking-[0.18em] text-muted">
                  Resultados
                </p>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {project.results.map((r) => (
                    <li key={r} className="list-disc ml-5">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="glass rounded-3xl p-6 shadow-soft">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              Destaques
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
                >
                  {h}
                </span>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">
                Stack
              </p>
              <p className="mt-2 text-sm text-muted">
                {project.stack.join(" • ")}
              </p>
            </div>

            <div className="mt-6">
              <Button
                href={WHATSAPP}
                target="_blank"
                variant="primary"
                className="w-full"
              >
                Quero um projeto assim
              </Button>
            </div>
          </aside>
        </div>
      </Container>
    </main>
  );
}

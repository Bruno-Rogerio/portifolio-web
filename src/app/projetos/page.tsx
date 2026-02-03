import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { projects } from "@/data/projects";
import Link from "next/link";

export default function ProjetosPage() {
  return (
    <main className="pt-10">
      <Container>
        <SectionTitle
          eyebrow="Portfólio"
          title="Projetos"
          description="Seleção de projetos com foco em experiência, desempenho e escalabilidade."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/projetos/${p.slug}`}
              className="glass rounded-3xl p-6 shadow-soft transition hover:border-white/20"
            >
              <p className="text-base font-semibold text-text">{p.title}</p>
              <p className="mt-2 text-sm text-muted">{p.summary}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.highlights.slice(0, 4).map((h) => (
                  <span
                    key={h}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-xs text-muted">{p.stack.join(" • ")}</p>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}

import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";
import { HoverCard } from "@/components/ui/hover-card";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { AuroraBg } from "@/components/ui/aurora-bg";
import { Reveal } from "@/components/ui/reveal";
import { CapabilitiesMarquee } from "@/components/sections/capabilities-marquee";

const WHATSAPP = "https://wa.me/55SEUNUMEROAQUI";
const EMAIL = "mailto:seuemail@dominio.com";

export default function HomePage() {
  const services = [
    {
      t: "Sites Institucionais e Landing Pages",
      d: "Design premium, foco em conversão, performance e SEO.",
    },
    {
      t: "Sistemas Web e Áreas do Cliente",
      d: "Autenticação, permissões, painéis, fluxos e automações.",
    },
    {
      t: "Dashboards e Painéis Admin",
      d: "Métricas, relatórios, gestão de usuários e rotinas internas.",
    },
    {
      t: "Pagamentos e Assinaturas",
      d: "Checkout, planos, webhooks e liberação automática de acesso.",
    },
    {
      t: "Agendamentos e Notificações",
      d: "Agenda online, confirmações e integrações com e-mail/WhatsApp.",
    },
    {
      t: "Integrações e Automação",
      d: "APIs, CRMs, gateways e processos que tiram o manual do caminho.",
    },
  ];

  const accents = [
    "rgb(var(--brand))",
    "rgb(var(--accent1))",
    "rgb(var(--accent2))",
    "rgb(var(--accent3))",
  ];

  return (
    <main>
      {/* HERO */}
      <section className="relative pt-14 sm:pt-20">
        <AuroraBg />

        <Container className="relative">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-soft backdrop-blur-xl sm:p-10">
              <div className="absolute right-6 top-6 hidden h-32 w-32 rounded-3xl border border-white/10 bg-white/5 sm:block" />

              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-[rgb(var(--accent2))]" />
                <p className="text-xs uppercase tracking-[0.18em] text-muted">
                  Soluções web sob medida
                </p>
              </div>

              <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight text-text sm:text-5xl">
                Sites e sistemas profissionais{" "}
                <span className="bg-gradient-to-r from-[rgb(var(--brand))] via-[rgb(var(--accent1))] to-[rgb(var(--accent2))] bg-clip-text text-transparent">
                  com padrão premium
                </span>{" "}
                para negócios que querem crescer.
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Desenvolvimento de sites institucionais, landing pages e
                sistemas web completos com dashboard, pagamentos, automações,
                integrações e foco em performance.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href="/#solucoes" variant="primary">
                  Ver soluções desenvolvidas
                </Button>
                <Button href={WHATSAPP} target="_blank" variant="secondary">
                  Falar no WhatsApp
                </Button>
                <Button href={EMAIL} variant="ghost">
                  Ou por e-mail
                </Button>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  { k: "Entrega", v: "Prazos claros e execução objetiva" },
                  { k: "Qualidade", v: "Performance, SEO e arquitetura" },
                  { k: "Evolução", v: "Base pronta para escalar" },
                ].map((item, i) => (
                  <Reveal key={item.k} delay={0.06 * i}>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/[0.07]">
                      <p className="text-sm font-medium text-text">{item.k}</p>
                      <p className="mt-1 text-sm text-muted">{item.v}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* MARQUEE DE CAPACIDADES */}
      <CapabilitiesMarquee />

      {/* SERVIÇOS */}
      <section id="servicos" className="mt-16 sm:mt-20">
        <Container>
          <Reveal>
            <SectionTitle
              eyebrow="O que eu desenvolvo"
              title="Do site institucional ao sistema completo."
              description="Estruturas pensadas para conversão, performance e automação. Soluções sob medida para o seu negócio."
            />
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.t} delay={0.04 * i}>
                <HoverCard
                  className="h-full"
                  accent={accents[i % accents.length]}
                >
                  <p className="text-base font-semibold text-text">{s.t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {s.d}
                  </p>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* SOLUÇÕES DESENVOLVIDAS */}
      <SolutionsSection />

      {/* PROCESSO */}
      <section id="processo" className="mt-16 sm:mt-20">
        <Container>
          <Reveal>
            <SectionTitle
              eyebrow="Como funciona"
              title="Um processo simples, transparente e eficiente."
              description="Você sabe exatamente o que vai acontecer em cada etapa."
            />
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                n: "01",
                t: "Diagnóstico",
                d: "Entendimento do negócio e objetivos.",
              },
              {
                n: "02",
                t: "Proposta",
                d: "Escopo claro, prazos e entregáveis.",
              },
              {
                n: "03",
                t: "Desenvolvimento",
                d: "Execução com checkpoints e validações.",
              },
              {
                n: "04",
                t: "Entrega",
                d: "Deploy, ajustes finais e suporte inicial.",
              },
            ].map((step, i) => (
              <Reveal key={step.n} delay={0.05 * i}>
                <HoverCard
                  className="h-full"
                  accent={accents[(i + 1) % accents.length]}
                >
                  <p className="text-xs text-muted">{step.n}</p>
                  <p className="mt-2 text-base font-semibold text-text">
                    {step.t}
                  </p>
                  <p className="mt-2 text-sm text-muted">{step.d}</p>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA FINAL */}
      <section className="mt-16 sm:mt-20 pb-20">
        <Container>
          <Reveal>
            <HoverCard accent="rgb(var(--accent1))">
              <h3 className="text-2xl font-semibold text-text">
                Vamos tirar seu projeto do papel com uma solução web
                profissional.
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                Me envie uma mensagem com o que você precisa. Eu retorno com
                perguntas objetivas e, se fizer sentido, já seguimos para escopo
                e proposta.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href={WHATSAPP} target="_blank" variant="primary">
                  Falar no WhatsApp
                </Button>
                <Button href={EMAIL} variant="secondary">
                  Enviar e-mail
                </Button>
              </div>
            </HoverCard>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}

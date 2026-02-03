export type Solution = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  bullets: string[];
  stack: string[];
  images: { src: string; alt: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "admin-dashboards",
    title: "Painel Admin e Dashboards de Gestão",
    subtitle: "Operação, indicadores e controle do sistema em um único lugar.",
    summary:
      "Estrutura de painel administrativo com dashboards, gerenciamento de dados e configurações, desenhada para rotina real de operação e tomada de decisão.",
    bullets: [
      "Dashboards com indicadores e visão do negócio",
      "Listas com filtros, busca e paginação",
      "CRUD completo com validações e boa UX",
      "Configurações e regras do sistema centralizadas",
      "Gestão de conteúdo do site (banners e seções)",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Node", "Supabase"],
    images: [
      {
        src: "/solucoes/admin-dashboard-clientes.png",
        alt: "Dashboard de clientes e indicadores",
      },
      {
        src: "/solucoes/admin-dashboard-financeiro.png",
        alt: "Dashboard financeiro (Admin)",
      },
      {
        src: "/solucoes/admin-produtos-edicao.png",
        alt: "Gestão de produtos (edição e catálogo)",
      },
      {
        src: "/solucoes/admin-configuracoes.png",
        alt: "Configurações e regras do sistema",
      },
      {
        src: "/solucoes/admin-banners.png",
        alt: "Gestão de banners e conteúdo do site",
      },
      {
        src: "/solucoes/cms-banners.png",
        alt: "CMS de banners para páginas e campanhas",
      },
      {
        src: "/solucoes/cms-blog-gerenciamento.png",
        alt: "Gerenciamento de conteúdo de blog no CMS",
      },
      {
        src: "/solucoes/campanhas-cupom-regras.png",
        alt: "Regras de cupons e campanhas promocionais",
      },
      {
        src: "/solucoes/campanhas-promocoes-fidelidade.png",
        alt: "Promoções e fidelidade com regras de negócio",
      },
    ],
  },

  {
    slug: "agenda-notificacoes",
    title: "Agenda, Sessões e Notificações",
    subtitle: "Fluxos completos do cliente até a operação, com automações.",
    summary:
      "Sistema com agendamento pelo cliente, gerenciamento interno e automações de comunicação. Foco em reduzir manual, organizar a rotina e melhorar experiência.",
    bullets: [
      "Agendamento pelo cliente com escolha de horários",
      "Gestão de agenda e disponibilidade (Admin)",
      "Gestão de sessões e atendimentos",
      "Painel do profissional para visão operacional",
      "Notificações e eventos para automações",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Node"],
    images: [
      {
        src: "/solucoes/agenda-cliente-agendamento.png",
        alt: "Agendamento pelo cliente (seleção de horário)",
      },
      {
        src: "/solucoes/agenda-admin-gerenciamento.png",
        alt: "Gestão de agenda (Admin)",
      },
      {
        src: "/solucoes/profissional-dashboard.png",
        alt: "Dashboard do profissional (visão operacional)",
      },
      {
        src: "/solucoes/sessoes-gerenciamento.png",
        alt: "Gestão de sessões e atendimentos",
      },
      {
        src: "/solucoes/notificacoes-sistema.png",
        alt: "Sistema de notificações e automações",
      },
    ],
  },

  {
    slug: "pagamentos",
    title: "Pagamentos (Cartão e PIX)",
    subtitle:
      "Checkout e fluxo de pagamento integrado com liberação automatizada.",
    summary:
      "Integração de pagamentos com foco em segurança e automação. Estrutura preparada para regras de acesso, confirmação e acompanhamento do status de pagamento.",
    bullets: [
      "Checkout com cartão (Stripe)",
      "Pagamento via PIX (fluxo e confirmação)",
      "Base pronta para webhooks e automações",
      "Liberação de acesso e regras por status",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Node", "Stripe"],
    images: [
      {
        src: "/solucoes/pagamento-stripe-checkout.png",
        alt: "Checkout com cartão (Stripe)",
      },
      {
        src: "/solucoes/pagamento-pix.png",
        alt: "Pagamento via PIX (fluxo e confirmação)",
      },
    ],
  },
];

export function getSolutionBySlug(slug: string) {
  return solutions.find((s) => s.slug === slug);
}

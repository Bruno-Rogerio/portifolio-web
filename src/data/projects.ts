export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  features: string[];
  stack: string[];
  results?: string[];
};

export const projects: Project[] = [
  {
    slug: "plataforma-avaliacoes",
    title: "Plataforma com Avaliações e Área do Cliente",
    subtitle:
      "Sistema completo com autenticação, dashboard e fluxos automatizados.",
    summary:
      "Uma plataforma construída para centralizar experiência do cliente, avaliações, gestão interna e comunicação em um único lugar.",
    highlights: [
      "Dashboard",
      "Sistema de avaliações",
      "Notificações",
      "Área do cliente",
    ],
    features: [
      "Painel administrativo com métricas e gestão",
      "Fluxo de avaliações com regras e moderação",
      "Notificações automáticas (e-mail/WhatsApp ou push, conforme integração)",
      "Permissões e perfis de usuário",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Node", "Supabase"],
    results: [
      "Redução de trabalho manual",
      "Experiência mais fluida para o usuário",
    ],
  },
  {
    slug: "pagamentos-assinaturas",
    title: "Checkout com Pagamentos e Assinaturas",
    subtitle: "Cobrança recorrente, planos e liberação automática de acesso.",
    summary:
      "Solução para venda de produtos digitais e serviços, com checkout seguro e regras de acesso automatizadas.",
    highlights: [
      "Pagamentos",
      "Assinaturas",
      "Webhooks",
      "Automação de acesso",
    ],
    features: [
      "Checkout com cartão (Stripe) e webhooks",
      "Gestão de planos e ciclos",
      "Liberação automática de acesso mediante pagamento",
      "Histórico e status de cobranças",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Node", "Stripe"],
  },
  {
    slug: "agendamento-blog",
    title: "Site com Agendamento e Blog",
    subtitle: "Conteúdo para SEO, agenda online e captação de leads.",
    summary:
      "Site pensado para conversão, com seções estratégicas, blog para tráfego orgânico e agendamento integrado.",
    highlights: ["Agendamento", "Blog", "SEO", "Performance"],
    features: [
      "Páginas otimizadas para conversão",
      "Blog com estrutura de SEO",
      "Agendamento com confirmações",
      "Formulários e captação de leads",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind"],
  },
];

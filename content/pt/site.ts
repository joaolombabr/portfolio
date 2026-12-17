import type { Site } from "@/types/content";

export const site: Site = {
  role: "Engenheiro Full Stack, Backend & IA Aplicada",
  location: "Cachoeira, BA · UTC-3 · remoto",
  metaTitle: "João Paulo Lomba — Full Stack, Backend & IA Aplicada",
  metaDescription:
    "Plataformas SaaS multi-tenant (TypeScript, Node.js, Next.js, PostgreSQL com RLS), APIs REST e agentes de IA em produção com travas determinísticas e testes automatizados.",
  heroChip: "Disponível para remoto · PJ (CNPJ ativo)",
  heroHeadlineLead: "Sistemas, APIs e IA que rodam em",
  heroHeadlineAccent: "produção.",
  heroSubheadline:
    "Plataformas SaaS multi-tenant (TypeScript, Node.js, Next.js, PostgreSQL com RLS), pipelines de API e agentes LLM com travas determinísticas e testes automatizados.",
  proof: [
    { value: "100", label: "pedidos reais em média a cada dois dias, feitos por um agente de IA em produção" },
    { value: "1.492", label: "casos de teste automatizados em 22 suítes no agente Yasmin (691/894 → 894/894)" },
    { value: "460+", label: "testes automatizados aprovados em plataforma SaaS multi-tenant (e 32 de isolamento RLS)" },
    { value: "11", label: "pipes sobre 4 bases de dados na malha de integração que mantenho" },
  ],
};
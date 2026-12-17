import type { Site } from "@/types/content";

export const site: Site = {
  role: "Full-Stack, Backend & Applied AI Engineer",
  location: "Cachoeira, Bahia, Brazil · UTC-3 · remote",
  metaTitle: "João Paulo Lomba — Full-Stack, Backend & Applied AI Engineer",
  metaDescription:
    "Multi-tenant SaaS platforms (TypeScript, Node.js, Next.js, PostgreSQL with RLS), REST APIs, and production LLM agents with deterministic guards and automated tests.",
  heroChip: "Open to remote work · PJ (Brazil) & international contracts",
  heroHeadlineLead: "Systems, APIs and AI built for",
  heroHeadlineAccent: "production.",
  heroSubheadline:
    "Multi-tenant SaaS platforms (TypeScript, Node.js, Next.js, PostgreSQL with RLS), API integration pipelines, and LLM agents with deterministic guards and automated tests.",
  proof: [
    { value: "100", label: "real orders every two days, on average, handled by an AI agent in production" },
    { value: "1,492", label: "automated test cases across 22 suites on Yasmin (691/894 → 894/894)" },
    { value: "460+", label: "passing automated tests on multi-tenant SaaS modules (plus 32 RLS isolation tests)" },
    { value: "11", label: "pipes over 4 databases in the integration mesh I maintain" },
  ],
};
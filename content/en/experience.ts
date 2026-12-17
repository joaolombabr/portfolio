import type { Education, Principle, Role } from "@/types/content";

export const principles: Principle[] = [
  {
    title: "Proof lives outside the model",
    body: "If a conversation event matters — a question asked, an order created — the evidence has to come from somewhere the model cannot write to.",
  },
  {
    title: "Two prompt fixes, then code",
    body: "When a behaviour fails twice for the same reason after a prompt fix, the cause is not in the prompt. It becomes a deterministic check.",
  },
  {
    title: "Root cause before the fix",
    body: "I separate understanding from correcting. A fix proposed before the cause is proven with evidence is a guess with a commit message.",
  },
  {
    title: "Break it on a clone",
    body: "Failure modes — bad credentials, dead hosts, timeouts — are tested on an isolated copy, never on the live service or shared credentials.",
  },
];

export const roles: Role[] = [
  {
    company: "Escalys",
    role: "Full-Stack, Integrations & AI Engineer (contractor)",
    period: "Jun 2026 — present",
    location: "Remote",
    bullets: [
      "Build and ship end-to-end modules for a modular multi-tenant SaaS platform (TypeScript, Node.js, Next.js, Prisma, PostgreSQL, Redis, and S3), including CSV imports, checklist builders, configurable blocking rules, and supervision dashboards.",
      "Enforce multi-tenant isolation using PostgreSQL Row-Level Security (RLS) with composite tenant keys, expand/contract migrations, 32 automated tenant-isolation scenarios, and 460+ passing automated tests across modules.",
      "Architect and maintain a REST/webhook integration mesh (Pipefy → n8n → Asaas → WhatsApp) supporting 11 pipes and 4 databases.",
      "Built Python AI agents that classify documents and extract structured data from PDFs, eliminating manual handling.",
      "Validate data with SQL on PostgreSQL, test APIs with Postman, and use Claude Code daily under strict review guardrails — diff audits, linting, typechecks, and automated test suites before every PR.",
    ],
    stack: ["TypeScript", "Node.js", "Next.js", "Prisma", "PostgreSQL (RLS)", "Python", "n8n", "Redis", "REST APIs"],
  },
  {
    company: "Casa Clínica",
    role: "IT Analyst / Technical Support",
    period: "2023 — 2025",
    location: "Animal health education center · Cachoeira, BA · started as intern, hired full-time",
    bullets: [
      "Owned IT and infrastructure for the organization: user support, hardware and software incidents, Windows and Active Directory administration.",
      "Direct support for non-technical users, translating technical issues into clear, plain language.",
    ],
    stack: ["IT support", "Infrastructure", "Windows", "Active Directory"],
  },
  {
    company: "Freelance",
    role: "Full-Stack & Automation Developer",
    period: "2022 — present",
    location: "Client and independent projects · remote",
    bullets: [
      "Yasmin multi-agent WhatsApp ordering system (in production): ~100 orders every 2 days, 16 n8n workflows, Redis + PostgreSQL, 12 deterministic guards, and 1,492 automated test cases across 22 suites.",
      "Web apps and REST APIs with JWT auth, validation, and global error handling (React, TypeScript, Node.js, Python, FastAPI).",
      "Power BI dashboards and reports at IATec (FADBA) and for a startup client, fed by SQL queries and REST APIs.",
      "valeriajoias.com website with automated transactional emails in n8n, plus AI response evaluation and data labeling.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Python", "FastAPI", "n8n", "Power BI", "Docker"],
  },
];

export const education: Education = {
  degree: "Technologist in Information Technology Management",
  institution: "UNIAENE (formerly FADBA)",
  period: "2023 — 2025",
  certifications: [
    "Pipefy Process Manager — Pipefy, May 2026",
    "Machine Learning — Microsoft, 2025",
    "Databases — Oracle, 2025",
    "Data Science — Udemy, 2025",
    "Java — Udemy, 2025",
  ],
  languages: ["Portuguese — native", "English — advanced, comfortable in live meetings"],
};
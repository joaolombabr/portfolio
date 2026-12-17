import type { Education, Principle, Role } from "@/types/content";

export const principles: Principle[] = [
  {
    title: "A prova mora fora do modelo",
    body: "Se um evento da conversa importa — uma pergunta feita, um pedido criado — a evidência tem que vir de um lugar onde o modelo não consegue escrever.",
  },
  {
    title: "Duas correções de prompt, depois código",
    body: "Quando um comportamento falha duas vezes pelo mesmo motivo depois de ajustar o prompt, a causa não está no prompt. Vira uma checagem determinística.",
  },
  {
    title: "Causa raiz antes da correção",
    body: "Separo entender de corrigir. Correção proposta antes de a causa estar provada com evidência é um chute com mensagem de commit.",
  },
  {
    title: "Quebre no clone",
    body: "Modos de falha — credencial inválida, host fora do ar, timeout — são testados numa cópia isolada, nunca no atendimento real nem com credencial compartilhada.",
  },
];

export const roles: Role[] = [
  {
    company: "Escalys",
    role: "Desenvolvedor Full Stack, Integrações & IA (PJ)",
    period: "jun/2026 — atual",
    location: "Remoto",
    bullets: [
      "Desenvolvo e entrego módulos ponta a ponta em plataforma SaaS modular multi-assinante (TypeScript, Node.js, Next.js, Prisma, PostgreSQL, Redis e S3), incluindo importação via CSV, construtor de checklists, regras de bloqueio parametrizáveis e painel de supervisão.",
      "Implemento isolamento multi-tenant com PostgreSQL Row-Level Security (RLS) e chaves compostas por assinante, migrations no padrão expand/contract, 32 cenários automatizados de isolamento e mais de 460 testes automatizados aprovados em módulos distintos.",
      "Arquitetei e mantenho uma malha de integrações via APIs REST e Webhooks (Pipefy → n8n → Asaas → WhatsApp) que sustenta uma operação com 11 pipes e 4 bases de dados.",
      "Desenvolvi agentes em Python com IA para classificação automática de documentos e extração estruturada de dados de PDFs, eliminando digitação manual.",
      "Valido dados com SQL em PostgreSQL, testo APIs no Postman e opero fluxo assistido por Claude Code com revisão de diffs, lint, checagem de tipos e bateria de testes antes de cada PR.",
    ],
    stack: ["TypeScript", "Node.js", "Next.js", "Prisma", "PostgreSQL (RLS)", "Python", "n8n", "Redis", "APIs REST"],
  },
  {
    company: "Casa Clínica",
    role: "Analista de TI / Suporte Técnico",
    period: "2023 — 2025",
    location: "Centro de educação em saúde animal · Cachoeira, BA · entrei como estagiário, fui efetivado",
    bullets: [
      "Responsável pela TI e infraestrutura da instituição: suporte técnico a usuários, incidentes de hardware e software, administração de Windows e Active Directory.",
      "Atendimento direto a usuários não técnicos, traduzindo problemas técnicos para linguagem acessível no dia a dia.",
    ],
    stack: ["Suporte de TI", "Infraestrutura", "Windows", "Active Directory"],
  },
  {
    company: "Freelancer",
    role: "Desenvolvedor Full Stack & Automação",
    period: "2022 — atual",
    location: "Projetos para clientes e independentes · remoto",
    bullets: [
      "Sistema multiagente Yasmin (WhatsApp, em produção): ~100 pedidos a cada 2 dias, 16 workflows n8n, Redis + PostgreSQL, 12 travas determinísticas e 1.492 casos de teste em 22 suítes.",
      "Aplicações web e APIs REST com autenticação JWT, validação e tratamento global de erros (React, TypeScript, Node.js, Python, FastAPI).",
      "Dashboards e relatórios em Power BI na IATec (FADBA) e para uma startup cliente, alimentados por consultas SQL e APIs REST.",
      "Site valeriajoias.com com e-mails transacionais automatizados em n8n, além de avaliação de respostas de IA e rotulagem de dados.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Python", "FastAPI", "n8n", "Power BI", "Docker"],
  },
];

export const education: Education = {
  degree: "Tecnólogo em Gestão da Tecnologia da Informação",
  institution: "UNIAENE (antiga FADBA)",
  period: "2023 — 2025",
  certifications: [
    "Gerente de Processos Pipefy — Pipefy, mai/2026",
    "Machine Learning — Microsoft, 2025",
    "Banco de Dados — Oracle, 2025",
    "Formação Cientista de Dados — Udemy, 2025",
    "Java Completo — Udemy, 2025",
  ],
  languages: ["Português — nativo", "Inglês — avançado, confortável em reunião ao vivo"],
};
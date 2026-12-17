import type { StackCategory } from "@/types/content";

export const stack: StackCategory[] = [
  {
    label: "Back-end & APIs",
    items: ["TypeScript", "Node.js", "Python", "FastAPI", "Django", "Express", "Java / Spring Boot", "REST", "Webhooks", "JWT / OAuth"],
  },
  {
    label: "Front-end",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Dados",
    items: ["PostgreSQL", "Prisma", "Redis", "SQL", "MySQL", "MongoDB", "Power BI"],
  },
  {
    label: "IA & automação",
    items: ["n8n", "OpenAI API (tool calling)", "Claude API", "LangChain", "RAG / pgvector", "MCP", "Agent evals", "Prompt engineering", "Pipefy"],
  },
  {
    label: "Infra & DevOps",
    items: ["Linux", "Docker", "Docker Compose", "Nginx", "GitHub Actions", "AWS (EC2, S3, Lambda)"],
  },
  {
    label: "Testes & qualidade",
    items: ["Pytest", "Jest", "JUnit", "Ruff", "Postman", "Code review"],
  },
];
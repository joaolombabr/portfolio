/** Locale-independent facts. Everything a visitor reads lives in content/<locale>/. */
export const shared = {
  name: "João Paulo Lomba",
  url: "https://joaolomba.vercel.app",
  email: "joaolombadev@gmail.com",
  github: "https://github.com/joaolombabr",
  linkedin: "https://www.linkedin.com/in/joaolombadev/",
  /** Public CVs, without phone number. Sources in cv/, regenerated as described in cv/README.md. */
  resume: {
    en: "/Joao_Paulo_Lomba_CV_EN.pdf",
    pt: "/Joao_Paulo_Lomba_CV_PT.pdf",
  },
} as const;

/** Route of each locale. Portuguese sits at the root; English lives at /en (with /pt redirecting to /). */
export const localePath = { pt: "/", en: "/en" } as const;
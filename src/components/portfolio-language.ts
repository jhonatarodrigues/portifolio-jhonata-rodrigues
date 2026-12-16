import { useEffect, useState } from "react";

export type PortfolioLanguage = "pt" | "en";

export const portfolioCopy = {
  "pt": {
    "skip": "Pular para o conteúdo",
    "home": "Jhonata Rodrigues, início",
    "nav": "Navegação principal",
    "projects": "Projetos",
    "career": "Trajetória",
    "contact": "Contato",
    "hello": "Olá, eu sou o Jhonata Rodrigues.",
    "headlineFirst": "Eu construo apps.",
    "headlineSecond": "E sobrevivo ao",
    "headlineThird": "dia do ",
    "intro": "Transformo ideias em apps com React Native para iOS e Android, TypeScript e integrações com Node.js. Lidero o lado técnico do primeiro commit à publicação.",
    "viewProjects": "Ver projetos",
    "coffee": "CÓDIGO, CAFÉ E UM POUCO DE SANGUE FRIO.",
    "portrait": "Retrato de Jhonata Rodrigues",
    "photoTag": "PESSOA REAL. BUGS TAMBÉM.",
    "caption": "FIG. 01 — QUEM ESTÁ ATRÁS DO CÓDIGO",
    "specialties": "Especialidades",
    "commitToDeploy": "DO COMMIT AO DEPLOY",
    "realLife": "VIDA REAL",
    "openSource": "01 / CÓDIGO ABERTO",
    "lessTalk": "Menos discurso.",
    "moreCommit": "Mais commit.",
    "publicWork": "Experimentos e estudos públicos.",
    "noMockups": "Sem mockup inventado. O código está aí.",
    "experiment": "EXPERIMENTO / 01",
    "motionArt": "MOTION, EM CÓDIGO.",
    "lottieTitleStart": "Um pouco de",
    "lottieTitleEnd": "movimento.",
    "lottieDescription": "Prova de conceito de animação Lottie em React Native.",
    "viewRepo": "Ver repositório",
    "study": "ESTUDO / 02",
    "learnArt": "APRENDER. ESCREVER. REPETIR.",
    "learnTitleStart": "Aprendizado",
    "learnTitleEnd": "em construção.",
    "brevlyDescription": "Projeto de estudo em TypeScript da formação Rocketseat.",
    "laboratory": "LABORATÓRIO / 03",
    "goldenArt": "DOIS LADOS DO MESMO TESTE.",
    "goldenTitle": "App encontra API.",
    "goldenDescription": "App de teste em Flutter e API em TypeScript. Duas partes, dois repositórios.",
    "viewApp": "Ver app",
    "viewApi": "Ver API",
    "moreGithub": "Mais código no GitHub",
    "fieldExperience": "02 / EXPERIÊNCIA DE CAMPO",
    "tutorialStart": "Não foi só",
    "tutorialEnd": "um tutorial.",
    "production": "Apps em produção, times e decisões.",
    "outsideLocalhost": "Minha trajetória fora do localhost.",
    "degree": "Ciências da Computação",
    "graduation": "Formação · 2019",
    "golNote": "NOTA DE CAMPO / GOL",
    "beforeErrors": "50 mil+",
    "afterErrors": "2 mil",
    "errorPerDay": "erros por dia.",
    "golResult": "Resultado da equipe no app legado da GOL, conforme o currículo. Fiz parte desse trabalho — ninguém resolve isso sozinho.",
    "stability": "MENOS RUÍDO. MAIS ESTABILIDADE.",
    "toolbox": "Minha caixa de ferramentas",
    "ai": "Também experimento formas de organizar contexto para agentes de IA em projetos, com instruções globais e skills reutilizáveis.",
    "nextCommit": "03 / O PRÓXIMO COMMIT COMEÇA COM UMA CONVERSA",
    "letsTalk": "Vamos falar",
    "letsTalkAbout": "de ",
    "lifeQuestion": "vida real?",
    "contactNote": "Sobre apps, desafios técnicos e ideias que merecem sair do papel.",
    "contactLinkedin": "Vamos conversar no LinkedIn",
    "footerNote": "FEITO DE CÓDIGO. E EXPERIÊNCIA.",
    "toTop": "De volta ao topo ↑"
  },
  "en": {
    "skip": "Skip to content",
    "home": "Jhonata Rodrigues, home",
    "nav": "Main navigation",
    "projects": "Projects",
    "career": "Experience",
    "contact": "Contact",
    "hello": "Hi, I’m Jhonata Rodrigues.",
    "headlineFirst": "I build apps.",
    "headlineSecond": "And I survive",
    "headlineThird": "the day we ",
    "intro": "I turn ideas into iOS and Android apps with React Native, TypeScript, and Node.js integrations. I lead the technical work from the first commit to release.",
    "viewProjects": "See projects",
    "coffee": "CODE, COFFEE, AND A COOL HEAD.",
    "portrait": "Portrait of Jhonata Rodrigues",
    "photoTag": "REAL PERSON. REAL BUGS.",
    "caption": "FIG. 01 — THE PERSON BEHIND THE CODE",
    "specialties": "Specialties",
    "commitToDeploy": "FROM COMMIT TO DEPLOY",
    "realLife": "REAL LIFE",
    "openSource": "01 / OPEN SOURCE",
    "lessTalk": "Less talk.",
    "moreCommit": "More commits.",
    "publicWork": "Public experiments and studies.",
    "noMockups": "No mockups. The code is right there.",
    "experiment": "EXPERIMENT / 01",
    "motionArt": "MOTION, IN CODE.",
    "lottieTitleStart": "A little",
    "lottieTitleEnd": "movement.",
    "lottieDescription": "A proof of concept for Lottie animations in React Native.",
    "viewRepo": "View repository",
    "study": "STUDY / 02",
    "learnArt": "LEARN. CODE. REPEAT.",
    "learnTitleStart": "Learning",
    "learnTitleEnd": "in progress.",
    "brevlyDescription": "A TypeScript project from my Rocketseat coursework.",
    "laboratory": "LAB / 03",
    "goldenArt": "TWO SIDES OF THE SAME EXPERIMENT.",
    "goldenTitle": "App meets API.",
    "goldenDescription": "A Flutter test app and a TypeScript API. Two parts, two repositories.",
    "viewApp": "View app",
    "viewApi": "View API",
    "moreGithub": "More code on GitHub",
    "fieldExperience": "02 / FIELD EXPERIENCE",
    "tutorialStart": "More than",
    "tutorialEnd": "a tutorial.",
    "production": "Apps in production, teams, and decisions.",
    "outsideLocalhost": "My career beyond localhost.",
    "degree": "Computer Science",
    "graduation": "Degree · 2019",
    "golNote": "FIELD NOTE / GOL",
    "beforeErrors": "50K+",
    "afterErrors": "2K",
    "errorPerDay": "errors a day.",
    "golResult": "A team result on GOL’s legacy app. I was part of the effort, and nobody fixes this alone.",
    "stability": "LESS NOISE. MORE STABILITY.",
    "toolbox": "My toolbox",
    "ai": "I also explore how to organize project context for AI agents, with shared instructions and reusable skills.",
    "nextCommit": "03 / THE NEXT COMMIT STARTS WITH A CONVERSATION",
    "letsTalk": "Let’s talk",
    "letsTalkAbout": "about ",
    "lifeQuestion": "real life?",
    "contactNote": "About apps, technical challenges, and ideas worth building.",
    "contactLinkedin": "Let’s talk on LinkedIn",
    "footerNote": "BUILT WITH CODE. AND EXPERIENCE.",
    "toTop": "Back to top ↑"
  }
};

const languageKey = "jhonata-portfolio-language";

const pageMetadata = {
  pt: {
    lang: "pt-BR",
    title: "Jhonata Rodrigues — Build da Vida Real",
    description: portfolioCopy.pt.intro,
  },
  en: {
    lang: "en",
    title: "Jhonata Rodrigues — A Real-Life Build",
    description: portfolioCopy.en.intro,
  },
};

export function usePortfolioLanguage() {
  const [language, setLanguage] = useState<PortfolioLanguage>("pt");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(languageKey);
      if (saved === "pt" || saved === "en") {
        setLanguage(saved);
        return;
      }
    } catch {
      // Visitors can still switch languages if storage is blocked.
    }
    for (const locale of navigator.languages.length ? navigator.languages : [navigator.language]) {
      const prefix = locale.toLowerCase().split("-")[0];
      if (prefix === "pt" || prefix === "en") {
        setLanguage(prefix);
        return;
      }
    }
  }, []);

  useEffect(() => {
    const { lang, title, description } = pageMetadata[language];
    document.documentElement.lang = lang;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [language]);

  function selectLanguage(next: PortfolioLanguage) {
    setLanguage(next);
    try {
      window.localStorage.setItem(languageKey, next);
    } catch {
      // The selection remains active for the current page.
    }
  }

  return [language, selectLanguage] as const;
}

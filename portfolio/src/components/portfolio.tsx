import { ArrowDown, ArrowUpRight, Github, Linkedin, MoveUpRight } from "lucide-react";
import { BuildSimulator } from "./build-simulator";
import { GameInvitation } from "./game-invitation";
import { LanguageSwitch } from "./language-switch";
import { portfolioCopy, usePortfolioLanguage } from "./portfolio-language";

const github = "https://github.com/jhonatarodrigues";
const linkedin = "https://www.linkedin.com/in/jhonatarodrigues/";
const stack = ["React Native", "React", "TypeScript", "Redux", "Zustand", "Node.js", "MySQL", "Jest", "Firebase", "Sentry", "CI/CD", "iOS / Android"];
const experiencePt = [
  { name: "Valeti", date: "dez/2024", label: "MOBILE · LIDERANÇA TÉCNICA", text: "Trabalho no app principal com React Native e integrações Node.js/MySQL. Da decisão técnica ao build, acompanho o caminho do primeiro commit à publicação. Também uso IA no dia a dia do desenvolvimento na Valeti." },
  { name: "MB Labs", date: "abr — dez/2024", label: "PRODUTO BANCÁRIO", text: "Desenvolvi features, corrigi bugs e escrevi testes com Jest em um produto bancário. Porque confiança também se constrói em código." },
  { name: "BRQ / GOL", date: "set/2023 — abr/2024", label: "ARQUITETURA MOBILE", text: "Em um time pequeno, trabalhei na arquitetura mobile, com Firebase e Sentry, e na publicação em lojas. Um app legado, desafios bem reais." },
  { name: "OneBrain", date: "mar/2021 — ago/2023", label: "APPS PARA O DIA A DIA", text: "Atuei em CargoPag, DPaschoal e Tenda Atacado, com atenção à performance em aparelhos de entrada. O app precisa funcionar fora do celular do desenvolvedor." },
  { name: "Superlógica", date: "fev/2019 — ago/2021", label: "REACT NATIVE · PUBLICAÇÃO", text: "Trabalhei no Área do Condômino, na migração para React Native, em notificações push e na publicação do app." },
];
const experienceEn = [
  {
    "name": "Valeti",
    "date": "Dec 2024",
    "label": "MOBILE · TECH LEADERSHIP",
    "text": "I work on the flagship app with React Native and Node.js/MySQL integrations. I help steer technical decisions and take builds from the first commit to release. I also use AI in my day-to-day development work at Valeti."
  },
  {
    "name": "MB Labs",
    "date": "Apr–Dec 2024",
    "label": "BANKING PRODUCT",
    "text": "I built features, fixed bugs, and wrote Jest tests for a banking product. Trust is something you build in code, too."
  },
  {
    "name": "BRQ / GOL",
    "date": "Sep 2023–Apr 2024",
    "label": "MOBILE ARCHITECTURE",
    "text": "On a small team, I worked on mobile architecture with Firebase and Sentry and shipped apps to the stores. A legacy app with very real challenges."
  },
  {
    "name": "OneBrain",
    "date": "Mar 2021–Aug 2023",
    "label": "EVERYDAY APPS",
    "text": "I worked on CargoPag, DPaschoal, and Tenda Atacado, focusing on performance on entry-level phones. Apps have to work beyond the developer’s phone."
  },
  {
    "name": "Superlógica",
    "date": "Feb 2019–Aug 2021",
    "label": "REACT NATIVE · APP RELEASES",
    "text": "I worked on Área do Condômino, migrating to React Native, building push notifications, and publishing the app."
  }
];
function Asterisk({ className = "" }: { className?: string }) { return <span className={`asterisk ${className}`} aria-hidden="true"><i /><i /><i /></span>; }
export function Portfolio() {
  const [language, setLanguage] = usePortfolioLanguage();
  const copy = portfolioCopy[language];
  const experience = language === "en" ? experienceEn : experiencePt;


  return <div className="portfolio">
    <a className="skip-link" href="#conteudo">{copy.skip}</a>
    <header className="site-header wrap"><a href="#inicio" className="brand" aria-label={copy.home}><Asterisk /><span>JHONATA<span className="brand-second">RODRIGUES<span className="brand-dot">.</span></span></span></a><nav aria-label={copy.nav}><a href="#projetos">{copy.projects}</a><a href="#trajetoria">{copy.career}</a><a href="#contato">{copy.contact} <ArrowUpRight size={14} aria-hidden="true" /></a></nav><LanguageSwitch language={language} onChange={setLanguage} /></header>
    <main id="conteudo">
      <section className="hero wrap" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy"><div className="eyebrow"><span className="status-dot" /> MOBILE / FULL-STACK <span className="eyebrow-divider">/</span> AMERICANA, SP</div><p className="hero-name">{copy.hello}</p><h1 id="hero-title">{copy.headlineFirst}<br />{copy.headlineSecond}<br />{copy.headlineThird}<span className="deploy">deploy<span className="period">.</span></span></h1><p className="intro">{copy.intro}</p><div className="hero-actions"><a className="button button-primary" href="#projetos">{copy.viewProjects} <ArrowDown size={18} aria-hidden="true" /></a><a className="button button-outline" href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a></div><GameInvitation language={language} onLanguageChange={setLanguage} /><p className="hero-footnote">{copy.coffee}</p></div>
        <figure className="portrait"><div className="photo-frame"><img src="/images/jhonata-retrato.jpg" alt={copy.portrait} width="900" height="893" fetchPriority="high" /><span className="photo-tag">{copy.photoTag}</span><Asterisk className="photo-asterisk" /></div><figcaption><span>{copy.caption}</span><span>↳ JHONATA R.</span></figcaption></figure>
      </section>
      <div className="skill-strip" aria-label={copy.specialties}><div className="wrap"><span>REACT NATIVE</span><Asterisk /><span>TYPESCRIPT</span><Asterisk /><span>{copy.commitToDeploy}</span><Asterisk /><span>{copy.realLife}</span><Asterisk /></div></div>
      <div className="wrap terminal-wrap"><BuildSimulator language={language} /></div>
      <section className="projects wrap section" id="projetos" aria-labelledby="projects-title"><div className="section-heading"><div><p className="section-index">{copy.openSource}</p><h2 id="projects-title">{copy.lessTalk}<br /><span className="serif-note">{copy.moreCommit}</span></h2></div><p className="section-aside">{copy.publicWork}<br />{copy.noMockups}</p></div><div className="project-grid">
        <article className="project-card"><div className="card-top"><span>{copy.experiment}</span><Github size={21} aria-hidden="true" /></div><div className="project-art art-lottie" aria-hidden="true"><span className="orbit orbit-one" /><span className="orbit orbit-two" /><span className="orbit-core" /><span className="art-caption">{copy.motionArt}</span></div><div className="project-content"><span className="project-tech">REACT NATIVE · LOTTIE</span><h3>{copy.lottieTitleStart}<br />{copy.lottieTitleEnd}</h3><p>{copy.lottieDescription}</p><span className="repo-name">react-native-lottie-animacao</span><a href={`${github}/react-native-lottie-animacao`} target="_blank" rel="noopener noreferrer">{copy.viewRepo} <ArrowUpRight size={19} aria-hidden="true" /></a></div></article>
        <article className="project-card"><div className="card-top"><span>{copy.study}</span><Github size={21} aria-hidden="true" /></div><div className="project-art art-brevly" aria-hidden="true"><span className="code-glyph">{'{'}<span>↗</span>{'}'}</span><span className="art-caption">{copy.learnArt}</span></div><div className="project-content"><span className="project-tech">TYPESCRIPT · ROCKETSEAT</span><h3>{copy.learnTitleStart}<br />{copy.learnTitleEnd}</h3><p>{copy.brevlyDescription}</p><span className="repo-name">brevly-rocketseat-ftr</span><a href={`${github}/brevly-rocketseat-ftr`} target="_blank" rel="noopener noreferrer">{copy.viewRepo} <ArrowUpRight size={19} aria-hidden="true" /></a></div></article>
        <article className="project-card"><div className="card-top"><span>{copy.laboratory}</span><Github size={21} aria-hidden="true" /></div><div className="project-art art-golden" aria-hidden="true"><span className="connection">APP<span>↔</span>API</span><span className="art-caption">{copy.goldenArt}</span></div><div className="project-content"><span className="project-tech">FLUTTER · TYPESCRIPT</span><h3>Goldenrazor.<br />{copy.goldenTitle}</h3><p>{copy.goldenDescription}</p><span className="repo-name">goldenrazor + goldenrazorapi</span><div className="dual-links"><a href={`${github}/goldenrazor`} target="_blank" rel="noopener noreferrer">{copy.viewApp} <ArrowUpRight size={19} aria-hidden="true" /></a><a href={`${github}/goldenrazorapi`} target="_blank" rel="noopener noreferrer">{copy.viewApi} <ArrowUpRight size={19} aria-hidden="true" /></a></div></div></article>
      </div><a className="all-repos" href={`${github}?tab=repositories`} target="_blank" rel="noopener noreferrer">{copy.moreGithub} <ArrowUpRight size={18} aria-hidden="true" /></a></section>
      <section className="trajectory section" id="trajetoria" aria-labelledby="trajectory-title"><div className="wrap"><div className="section-heading"><div><p className="section-index">{copy.fieldExperience}</p><h2 id="trajectory-title">{copy.tutorialStart}<br /><span className="serif-note">{copy.tutorialEnd}</span></h2></div><p className="section-aside">{copy.production}<br />{copy.outsideLocalhost}</p></div><div className="trajectory-grid"><div className="timeline">{experience.map((job, i) => <article className="job" key={job.name}><span className="job-number">0{i + 1}</span><div><div className="job-heading"><h3>{job.name}</h3><span className="job-date">{job.date}</span></div><p className="job-label">{job.label}</p><p className="job-description">{job.text}</p></div></article>)}<div className="education"><span aria-hidden="true">↳</span><div><strong>{copy.degree}</strong><p>{copy.graduation}</p></div></div></div><aside className="experience-aside"><div className="case-card"><p className="section-index">{copy.golNote}</p><span className="case-number">{copy.beforeErrors}<span className="case-arrow">↘</span>{copy.afterErrors}</span><h3>{copy.errorPerDay}</h3><p>{copy.golResult}</p><span className="case-footer">{copy.stability}</span></div><div className="toolbox"><h3>{copy.toolbox}<span aria-hidden="true">↙</span></h3><div className="stack-tags">{stack.map(item => <span key={item}>{item}</span>)}<span>{language === "pt" ? "IA" : "AI"}</span></div></div><p className="ai-note">{copy.ai}</p></aside></div></div></section>
      <section className="contact wrap" id="contato" aria-labelledby="contact-title"><div><p className="section-index">{copy.nextCommit}</p><h2 id="contact-title">{copy.letsTalk}<br />{copy.letsTalkAbout}<span className="serif-note">{copy.lifeQuestion}</span></h2><p>{copy.contactNote}</p><a className="button button-primary" href={linkedin} target="_blank" rel="noopener noreferrer">{copy.contactLinkedin} <ArrowUpRight size={19} aria-hidden="true" /></a></div><div className="contact-mark" aria-hidden="true"><Asterisk /><MoveUpRight /></div></section>
    </main><footer className="site-footer wrap"><span>JHONATA RODRIGUES © 2026</span><span>{copy.footerNote}</span><a href="#inicio">{copy.toTop}</a></footer>
  </div>;
}
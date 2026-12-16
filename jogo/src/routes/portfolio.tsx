import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Github, Linkedin, Play, Rocket, Smartphone, Sparkles, TrainFront } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { links } from "@/lib/content";
import { useSiteSettings } from "@/lib/settings";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfólio em texto — Jhonata Rodrigues" },
      { name: "description", content: "Experiência de Jhonata Rodrigues em React Native, TypeScript, confiabilidade mobile, Node.js, MySQL, liderança técnica e IA." },
      { property: "og:title", content: "Portfólio — Jhonata Rodrigues" },
      { property: "og:description", content: "Do mobile à liderança técnica: conheça as três fases da carreira de Jhonata Rodrigues." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const icons = [Smartphone, TrainFront, Rocket];

function Portfolio() {
  const { t } = useSiteSettings();
  return (
    <div className="site-page portfolio-page">
      <SiteHeader portfolio />
      <main>
        <section className="portfolio-hero">
          <Link to="/" className="back-link"><ArrowLeft size={16} /> {t.backToGame}</Link>
          <span className="section-kicker">{t.textVersion}</span>
          <h1>{t.portfolioTitle}</h1>
          <p>{t.portfolioIntro}</p>
          <Link to="/" className="button-primary"><Play size={17} fill="currentColor" /> {t.playNow}</Link>
        </section>

        <section className="portfolio-chapters" aria-label={t.mapTitle}>
          {t.phases.map((phase, index) => {
            const Icon = icons[index] ?? Rocket;
            return (
              <article className="portfolio-chapter" key={phase.number}>
                <div className="chapter-marker"><span>{phase.number}</span><Icon size={30} aria-hidden="true" /></div>
                <div className="chapter-content">
                  <span className="company-label">{phase.company}</span>
                  <h2>{phase.name}</h2>
                  <h3>{phase.role}</h3>
                  <p>{phase.story}</p>
                  <blockquote><span>&gt;_</span><div><strong>{phase.cardTitle}</strong><p>{phase.cardText}</p></div></blockquote>
                  {index === 2 ? (
                    <aside className="ai-highlight" aria-label={t.aiTitle}>
                      <div className="ai-highlight-heading"><span className="section-kicker">{t.aiDiscoveryLabel}</span><Sparkles size={22} aria-hidden="true" /></div>
                      <h3>{t.aiTitle}</h3>
                      <p>{t.aiText}</p>
                      <ul className="ai-concepts">
                        {t.aiConcepts.map((concept, conceptIndex) => <li key={concept}><span>0{conceptIndex + 1}</span>{concept}</li>)}
                      </ul>
                      <span className="ai-terminal"><b aria-hidden="true">&gt;_</b> {t.aiTerminal}</span>
                    </aside>
                  ) : null}
                  <h4>{t.technologies}</h4>
                  <ul className="portfolio-tech">{phase.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
                </div>
              </article>
            );
          })}
        </section>

        <section className="contact-section">
          <span className="section-kicker">{t.victoryTag}</span>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <div className="contact-buttons">
            <a className="button-primary" href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19} /> {t.linkedin}<ArrowUpRight size={17} /></a>
            <a className="button-secondary" href={links.github} target="_blank" rel="noreferrer"><Github size={19} /> {t.github}<ArrowUpRight size={17} /></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight, Braces, MoveRight } from "lucide-react";
import { Game } from "@/components/Game";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { useSiteSettings } from "@/lib/settings";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jhonata Rodrigues: Quase em Produção" },
      { name: "description", content: "Portfólio jogável de Jhonata Rodrigues: uma carreira em três fases e alguns bugs. Mobile, liderança técnica e código em pixel art." },
      { property: "og:title", content: "Jhonata Rodrigues: Quase em Produção" },
      { property: "og:description", content: "Uma carreira em três fases e alguns bugs. Jogue o portfólio ou leia a versão em texto." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = useSiteSettings();
  return (
    <div className="site-page">
      <SiteHeader />
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="hero-title-wrap">
              <span className="section-kicker"><Braces size={16} /> {t.eyebrow}</span>
              <h1><span>{t.titleA}</span><strong>{t.titleB}</strong><i aria-hidden="true">_</i></h1>
            </div>
            <div className="hero-intro">
              <span className="hero-index">[ 00 → 03 ]</span>
              <h2>{t.subtitle}</h2>
              <p>{t.intro}</p>
              <a href="#jogo" className="hero-jump">START <ArrowDownRight size={20} /></a>
            </div>
          </div>
          <div className="movement-hints" aria-label="Como jogar">
            <span><kbd>←</kbd><kbd>→</kbd> {t.move.replace("← → ou A/D para mover", "ou A/D para mover").replace("or A/D to move", "or A/D to move")}</span>
            <span><kbd>W</kbd><kbd>␣</kbd> {t.jump.replace("Espaço ou W para pular", "para pular").replace("Space or W to jump", "to jump")}</span>
            <span><kbd>SHIFT</kbd> {t.run.replace("Shift para correr", "para correr").replace("Shift to run", "to run")}</span>
            <MoveRight size={20} aria-hidden="true" />
          </div>
        </section>
        <Game />
      </main>
      <SiteFooter />
    </div>
  );
}

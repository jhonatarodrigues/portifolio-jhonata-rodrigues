import { Link } from "@tanstack/react-router";
import { Gamepad2, Settings2, X } from "lucide-react";
import { useState } from "react";
import { useSiteSettings } from "@/lib/settings";

export function SiteHeader({ portfolio = false }: { portfolio?: boolean }) {
  const { t, language, setLanguage, reducedMotion, setReducedMotion } = useSiteSettings();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <header className="site-header">
      <Link to="/" className="brand-mark" aria-label="Jhonata Rodrigues — início">
        <span className="brand-pixel" aria-hidden="true">JR</span>
        <span className="brand-copy">QUASE EM<br />PRODUÇÃO</span>
      </Link>
      <nav className="header-actions" aria-label="Navegação principal">
        <Link to={portfolio ? "/" : "/portfolio/"} className="nav-link">
          {portfolio ? <Gamepad2 size={16} aria-hidden="true" /> : null}
          {portfolio ? t.backToGame : t.portfolio}
        </Link>
        <label className="language-select">
          <span className="sr-only">{t.languageLabel}</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value as "pt" | "en")}>
            <option value="pt">PT</option>
            <option value="en">EN</option>
          </select>
        </label>
        <button
          type="button"
          className="icon-button settings-trigger"
          aria-label={settingsOpen ? t.closeSettings : t.openSettings}
          aria-expanded={settingsOpen}
          onClick={() => setSettingsOpen((open) => !open)}
        >
          {settingsOpen ? <X size={18} /> : <Settings2 size={18} />}
        </button>
      </nav>
      {settingsOpen ? (
        <div className="settings-panel">
          <div className="settings-heading">
            <span>{t.settings}</span>
            <span className="tiny-label">BUILD 0.9</span>
          </div>
          <div className="setting-row">
            <div>
              <strong>{t.reducedMotion}</strong>
              <p>{t.reducedMotionHint}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={reducedMotion}
              aria-label={t.reducedMotion}
              className={`pixel-switch ${reducedMotion ? "is-on" : ""}`}
              onClick={() => setReducedMotion(!reducedMotion)}
            >
              <span />
            </button>
          </div>
          <p className="settings-note">{t.soundDisabled}</p>
        </div>
      ) : null}
    </header>
  );
}

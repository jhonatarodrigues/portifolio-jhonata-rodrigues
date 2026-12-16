import type { PortfolioLanguage } from "./portfolio-language";

export function LanguageSwitch({ language, onChange }: {
  language: PortfolioLanguage;
  onChange: (language: PortfolioLanguage) => void;
}) {
  return (
    <div className="language-switch" role="group" aria-label={language === "en" ? "Language" : "Idioma"}>
      <button type="button" lang="pt-BR" aria-label="Português" aria-pressed={language === "pt"} onClick={() => onChange("pt")}>PT</button>
      <button type="button" lang="en" aria-label="English" aria-pressed={language === "en"} onClick={() => onChange("en")}>EN</button>
    </div>
  );
}

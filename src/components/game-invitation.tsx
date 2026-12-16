import { useEffect, useRef } from "react";
import { ArrowUpRight, Gamepad2, X } from "lucide-react";
import type { PortfolioLanguage } from "./portfolio-language";
import { LanguageSwitch } from "./language-switch";

const desktopQuery = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const invitationSeenKey = "jhonata-portfolio-game-invitation-seen";

const labels = {
  pt: {
    kicker: "PORTFÓLIO JOGÁVEL",
    title: "Desbloqueie meu portfólio.",
    description: "Passe por três fases, colecione commits e conheça minha trajetória em um jogo de plataforma.",
    play: "Jogar o portfólio",
    later: "Agora não",
    close: "Fechar convite",
  },
  en: {
    kicker: "PLAYABLE PORTFOLIO",
    title: "Unlock my portfolio.",
    description: "Play through three levels, collect commits, and explore my career in a platform game.",
    play: "Play the portfolio",
    later: "Maybe later",
    close: "Close invitation",
  },
};

export function GameInvitation({ language, onLanguageChange }: {
  language: PortfolioLanguage;
  onLanguageChange: (language: PortfolioLanguage) => void;
}) {
  const copy = labels[language];
  const dialog = useRef<HTMLDialogElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const dismiss = useRef<HTMLButtonElement>(null);
  const hasOpened = useRef(false);

  useEffect(() => {
    const desktop = window.matchMedia(desktopQuery);
    const element = dialog.current;

    function syncDesktop() {
      if (!element) return;
      if (!desktop.matches) {
        if (element.open) element.close();
        return;
      }
      if (hasOpened.current || !element.showModal) return;
      try {
        if (window.localStorage.getItem(invitationSeenKey)) return;
      } catch {
        // Keep the invitation available when storage is disabled.
      }

      element.showModal();
      dismiss.current?.focus();
      hasOpened.current = true;
      try {
        window.localStorage.setItem(invitationSeenKey, "1");
      } catch {
        // hasOpened keeps the invitation from reopening on this page.
      }
    }

    syncDesktop();
    desktop.addEventListener("change", syncDesktop);
    return () => desktop.removeEventListener("change", syncDesktop);
  }, []);

  function restoreFocus() {
    if (window.matchMedia(desktopQuery).matches) link.current?.focus();
  }

  return (
    <>
      <a ref={link} className="game-invite-link" href="/jogo/">
        <Gamepad2 size={19} aria-hidden="true" />
        {copy.play}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <dialog
        ref={dialog}
        className="game-invite-dialog"
        aria-labelledby="game-invite-title"
        aria-describedby="game-invite-description"
        onClose={restoreFocus}
      >
        <button
          className="game-invite-close"
          type="button"
          aria-label={copy.close}
          onClick={() => dialog.current?.close()}
        >
          <X size={20} aria-hidden="true" />
        </button>
        <div className="game-invite-topline">
          <p className="game-invite-kicker"><Gamepad2 size={18} aria-hidden="true" /> {copy.kicker}</p>
          <LanguageSwitch language={language} onChange={onLanguageChange} />
        </div>
        <h2 id="game-invite-title">{copy.title}</h2>
        <p id="game-invite-description">{copy.description}</p>
        <div className="game-invite-actions">
          <a className="button button-primary" href="/jogo/">
            {copy.play} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button
            ref={dismiss}
            className="button button-outline"
            type="button"
            onClick={() => dialog.current?.close()}
          >
            {copy.later}
          </button>
        </div>
      </dialog>
    </>
  );
}

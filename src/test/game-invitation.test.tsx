import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Portfolio } from "../components/portfolio";
import { GameInvitation } from "../components/game-invitation";

function desktopMatches(matches: boolean) {
  vi.spyOn(window, "matchMedia").mockImplementation(query => ({
    matches,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }) as unknown as MediaQueryList);
}

beforeEach(() => {
  vi.stubGlobal("HTMLDialogElement", window.HTMLDialogElement);
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: {
      configurable: true,
      value() { this.open = true; },
    },
    close: {
      configurable: true,
      value() { this.open = false; this.dispatchEvent(new Event("close")); },
    },
  });
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  Reflect.deleteProperty(HTMLDialogElement.prototype, "showModal");
  Reflect.deleteProperty(HTMLDialogElement.prototype, "close");
});

it("shows the invitation once on desktop and keeps a localized link after dismissal", () => {
  desktopMatches(true);
  const page = render(<GameInvitation language="pt" onLanguageChange={vi.fn()} />);
  const invitation = screen.getByRole("dialog", { name: "Desbloqueie meu portfólio." });
  expect(invitation).toBeVisible();
  expect(screen.getByRole("button", { name: "Agora não" })).toHaveFocus();
  fireEvent.click(screen.getByRole("button", { name: "Agora não" }));
  const link = screen.getByRole("link", { name: "Jogar o portfólio" });
  expect(link).toHaveAttribute("href", "/jogo/");
  expect(link).toHaveFocus();

  page.unmount();
  render(<GameInvitation language="en" onLanguageChange={vi.fn()} />);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Play the portfolio" })).toHaveAttribute("href", "/jogo/");
});

it("does not open or record the invitation on mobile", () => {
  desktopMatches(false);
  render(<GameInvitation language="pt" onLanguageChange={vi.fn()} />);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(localStorage.length).toBe(0);
});

it("changes the page language from inside the invitation and remembers the selection", () => {
  desktopMatches(true);
  vi.spyOn(navigator, "languages", "get").mockReturnValue(["pt-BR"]);
  const page = render(<Portfolio />);
  const invite = screen.getByRole("dialog", { name: "Desbloqueie meu portfólio." });
  fireEvent.click(within(invite).getByRole("button", { name: "English" }));
  expect(screen.getByRole("dialog", { name: "Unlock my portfolio." })).toBeVisible();
  expect(document.documentElement.lang).toBe("en");
  fireEvent.click(within(invite).getByRole("button", { name: "Maybe later" }));
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("I build apps.");
  page.unmount();
  render(<Portfolio />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("I build apps.");
});

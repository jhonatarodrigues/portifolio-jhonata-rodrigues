import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Portfolio } from "../components/portfolio";

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
  document.documentElement.lang = "pt-BR";
});

describe("Portfolio language", () => {
  it("uses the first supported browser language and translates the simulator", () => {
    vi.spyOn(navigator, "languages", "get").mockReturnValue(["fr-FR", "en-GB", "pt-BR"]);
    render(<Portfolio />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("I build apps.");
    expect(screen.getByRole("button", { name: "Simulate a build" })).toBeEnabled();
    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByText("AI", { exact: true })).toBeVisible();
    expect(screen.getByText(/I also use AI in my day-to-day development work at Valeti/)).toBeVisible();
  });

  it("remembers a manual selection across visits", () => {
    vi.spyOn(navigator, "languages", "get").mockReturnValue(["en-US"]);
    const page = render(<Portfolio />);
    fireEvent.click(screen.getByRole("button", { name: "Português" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Eu construo apps.");
    expect(document.documentElement.lang).toBe("pt-BR");
    expect(screen.getByText("IA", { exact: true })).toBeVisible();
    expect(screen.getByText(/uso IA no dia a dia do desenvolvimento na Valeti/)).toBeVisible();
    page.unmount();
    render(<Portfolio />);
    expect(screen.getByRole("button", { name: "Português" })).toHaveAttribute("aria-pressed", "true");
  });

  it("falls back to Portuguese when the browser prefers unsupported languages", () => {
    vi.spyOn(navigator, "languages", "get").mockReturnValue(["ja-JP"]);
    render(<Portfolio />);
    expect(screen.getByRole("button", { name: "Simular um build" })).toBeEnabled();
    expect(document.documentElement.lang).toBe("pt-BR");
  });
});

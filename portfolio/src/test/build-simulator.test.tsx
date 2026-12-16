import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BuildSimulator, buildSteps } from "../components/build-simulator";

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });
describe("Simulação local de build", () => {
  it("executa quatro etapas em ordem, anuncia a conclusão e permite repetir", () => {
    vi.useFakeTimers();
    render(<BuildSimulator />);
    fireEvent.click(screen.getByRole("button", { name: "Simular um build" }));
    expect(screen.getByRole("status")).toHaveTextContent("Rodando testes…");
    expect(screen.getByRole("button")).toBeDisabled();
    act(() => { vi.advanceTimersByTime(950); });
    expect(screen.getByRole("status")).toHaveTextContent("Compilando para iOS e Android…");
    act(() => { vi.advanceTimersByTime(950); });
    expect(screen.getByRole("status")).toHaveTextContent("Preparando a publicação…");
    act(() => { vi.advanceTimersByTime(950); });
    expect(screen.getByRole("status")).toHaveTextContent("Build concluído. O bug foi informado da decisão.");
    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
    fireEvent.click(screen.getByRole("button", { name: "Rodar de novo" }));
    expect(screen.getByRole("status")).toHaveTextContent(buildSteps[0] ?? "Rodando testes…");
  });
  it("conclui sem sequência animada quando há preferência por movimento reduzido", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    render(<BuildSimulator />);
    fireEvent.click(screen.getByRole("button", { name: "Simular um build" }));
    expect(screen.getByRole("status")).toHaveTextContent("Build concluído. O bug foi informado da decisão.");
    expect(screen.getByRole("button", { name: "Rodar de novo" })).toBeEnabled();
  });
});

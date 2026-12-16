import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Play } from "lucide-react";

import type { PortfolioLanguage } from "./portfolio-language";

export const buildSteps = [
  "Rodando testes…",
  "Compilando para iOS e Android…",
  "Preparando a publicação…",
  "Build concluído. O bug foi informado da decisão.",
];

const terminalCopy = {
  pt: {
    steps: buildSteps,
    title: "Na minha máquina funciona.",
    subtitle: "Agora é a sua vez de dar o build.",
    idle: "Pronto para compilar uma pequena dose de realidade.",
    running: "Build em andamento",
    repeat: "Rodar de novo",
    start: "Simular um build",
    disclaimer: "SIMULAÇÃO LOCAL. NENHUM SERVIDOR FOI ACORDADO.",
  },
  en: {
    steps: [
      "Running tests…",
      "Compiling for iOS and Android…",
      "Preparing the release…",
      "Build complete. The bug has been informed.",
    ],
    title: "It works on my machine.",
    subtitle: "Now it’s your turn to build.",
    idle: "Ready to compile a small dose of reality.",
    running: "Build in progress",
    repeat: "Run again",
    start: "Simulate a build",
    disclaimer: "LOCAL SIMULATION. NO SERVERS WERE WOKEN UP.",
  },
};

export function BuildSimulator({ language = "pt" }: { language?: PortfolioLanguage }) {
  const copy = terminalCopy[language];
  const steps = copy.steps;
  const [step, setStep] = useState(-1);
  const [ready, setReady] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const running = step >= 0 && step < steps.length - 1;
  const completed = step === steps.length - 1;
  useEffect(() => {
    setReady(true);
    return () => timers.current.forEach(clearTimeout);
  }, []);
  function run() {
    timers.current.forEach(clearTimeout);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setStep(steps.length - 1); return; }
    setStep(0);
    timers.current = steps.slice(1).map((_, i) => setTimeout(() => setStep(i + 1), (i + 1) * 950));
  }
  return <section className="terminal" aria-labelledby="build-title">
    <div className="terminal-heading"><span className="terminal-symbol" aria-hidden="true">&gt;_</span><div><h2 id="build-title">{copy.title}</h2><p>{copy.subtitle}</p></div></div>
    <div className="terminal-output" role="status" aria-live="polite" aria-atomic="true"><span className="terminal-prompt" aria-hidden="true">$</span><span>{step < 0 ? copy.idle : steps[step]}</span>{completed && <Check size={16} aria-hidden="true" />}</div>
    <button className="build-button" onClick={run} disabled={!ready || running}>{running ? copy.running : completed ? copy.repeat : copy.start}{running ? <span aria-hidden="true">···</span> : completed ? <ArrowUpRight size={17} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}</button>
    <span className="terminal-disclaimer">{copy.disclaimer}</span>
  </section>;
}

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Github, Linkedin, LockKeyhole, Map, Pause, Play, RotateCcw, Rocket, Smartphone, TrainFront, Volume2, VolumeX } from "lucide-react";
import { ChipTune } from "@/game/audio";
import { collectedCommits, createGameState, matchCommits, phaseProgress, updateGame, VIEW_HEIGHT, VIEW_WIDTH, type GameState } from "@/game/engine";
import { levels } from "@/game/levels";
import { renderGame } from "@/game/renderer";
import { links } from "@/lib/content";
import { useSiteSettings } from "@/lib/settings";

type GameStatus = "idle" | "intro" | "playing" | "paused" | "story" | "levelComplete" | "discovery" | "finished" | "gameOver";
type HeldInput = { left: boolean; right: boolean; run: boolean };

const phaseIcons = [Smartphone, TrainFront, Rocket];
const TOTAL_COMMITS = levels.reduce((total, level) => total + level.tokens.length, 0);

export function Game() {
  const { t, reducedMotion } = useSiteSettings();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const advanceRef = useRef<HTMLButtonElement>(null);
  const matchLivesRef = useRef(3);
  const matchCommitIdsRef = useRef<Set<string>>(new Set());
  const gameRef = useRef<GameState>(createGameState(levels[0]!, matchLivesRef.current, matchCommitIdsRef.current));
  const levelIndexRef = useRef(0);
  const statusRef = useRef<GameStatus>("idle");
  const reducedMotionRef = useRef(reducedMotion);
  const inputRef = useRef<HeldInput>({ left: false, right: false, run: false });
  const jumpQueuedRef = useRef(false);
  const audioRef = useRef<ChipTune | null>(null);
  const noticeTimerRef = useRef<number | null>(null);
  const [levelIndex, setLevelIndex] = useState(0);
  const [status, setStatus] = useState<GameStatus>("idle");
  const [musicOn, setMusicOn] = useState(false);
  const [unlocked, setUnlocked] = useState(0);
  const [notice, setNotice] = useState("");
  const [hud, setHud] = useState({ lives: 3, commits: 0, score: 0, progress: 0 });
  const phase = t.phases[levelIndex] ?? t.phases[0];

  const changeStatus = useCallback((next: GameStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimerRef.current !== null) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setNotice(""), 1700);
  }, []);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const saved = Number(window.localStorage.getItem("jr-unlocked") ?? 0);
    if (Number.isFinite(saved)) setUnlocked(Math.max(0, Math.min(2, saved)));
  }, []);

  const updateHud = useCallback(() => {
    const state = gameRef.current;
    const level = levels[levelIndexRef.current]!;
    setHud({ lives: state.lives, commits: collectedCommits(state), score: matchCommits(state), progress: phaseProgress(state, level) });
  }, []);

  const unlockPhase = useCallback((index: number) => {
    setUnlocked((current) => {
      const next = Math.max(current, Math.min(2, index));
      window.localStorage.setItem("jr-unlocked", String(next));
      return next;
    });
  }, []);

  const loadLevel = useCallback((index: number, immediately = false) => {
    const safeIndex = Math.max(0, Math.min(levels.length - 1, index));
    levelIndexRef.current = safeIndex;
    const nextState = createGameState(levels[safeIndex]!, matchLivesRef.current, matchCommitIdsRef.current);
    gameRef.current = nextState;
    inputRef.current = { left: false, right: false, run: false };
    jumpQueuedRef.current = false;
    setLevelIndex(safeIndex);
    audioRef.current?.setLevel(safeIndex);
    setHud({ lives: nextState.lives, commits: collectedCommits(nextState), score: matchCommits(nextState), progress: 0 });
    changeStatus(immediately ? "playing" : "intro");
    if (immediately) canvasRef.current?.focus();
  }, [changeStatus]);

  const startMatch = useCallback((index = 0) => {
    matchLivesRef.current = 3;
    matchCommitIdsRef.current = new Set();
    loadLevel(index);
  }, [loadLevel]);

  const beginPlay = useCallback(() => {
    changeStatus("playing");
    canvasRef.current?.focus();
  }, [changeStatus]);

  useEffect(() => {
    advanceRef.current?.focus({ preventScroll: true });
  }, [status]);

  const toggleMusic = useCallback(async () => {
    audioRef.current ??= new ChipTune();
    audioRef.current.setLevel(levelIndexRef.current);
    const next = !musicOn;
    await audioRef.current.setEnabled(next);
    setMusicOn(next);
  }, [musicOn]);

  useEffect(() => {
    return () => {
      audioRef.current?.destroy();
      if (noticeTimerRef.current !== null) window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const keyMap: Record<string, keyof HeldInput> = {
      ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right",
      ShiftLeft: "run", ShiftRight: "run",
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Escape") {
        if (statusRef.current === "playing") changeStatus("paused");
        else if (statusRef.current === "paused") changeStatus("playing");
        return;
      }
      const target = event.target as HTMLElement | null;
      const advance = advanceRef.current;
      if (
        advance && statusRef.current !== "playing" && !event.defaultPrevented &&
        !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.isComposing &&
        (event.code === "Space" || event.key === "Enter") &&
        (target === advance || !target?.closest("button, a, input, select, textarea, [contenteditable]"))
      ) {
        event.preventDefault();
        if (!event.repeat) advance.click();
        return;
      }
      if (statusRef.current !== "playing") return;
      if (target?.closest("button, a, input, select, textarea")) return;
      const mapped = keyMap[event.code];
      if (mapped) {
        inputRef.current[mapped] = true;
        event.preventDefault();
      }
      if (["Space", "KeyW", "ArrowUp"].includes(event.code)) {
        if (!event.repeat) jumpQueuedRef.current = true;
        event.preventDefault();
      }
    };
    const onKeyUp = (event: KeyboardEvent) => {
      const mapped = keyMap[event.code];
      if (mapped) inputRef.current[mapped] = false;
    };
    const clearInput = () => {
      inputRef.current = { left: false, right: false, run: false };
      if (statusRef.current === "playing") changeStatus("paused");
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", clearInput);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", clearInput);
    };
  }, [changeStatus]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    let animationFrame = 0;
    let previous = performance.now();
    let lastHud = 0;

    const frame = (now: number) => {
      const dt = (now - previous) / 1000;
      previous = now;
      if (statusRef.current === "playing") {
        const events = updateGame(gameRef.current, levels[levelIndexRef.current]!, {
          ...inputRef.current,
          jumpPressed: jumpQueuedRef.current,
        }, dt);
        jumpQueuedRef.current = false;
        for (const event of events) {
          if (event === "token") {
            audioRef.current?.blip("token");
            showNotice(t.tokenFound);
          }
          if (event === "checkpoint") {
            audioRef.current?.blip("checkpoint");
            showNotice(t.checkpoint);
          }
          if (event === "hurt") {
            matchLivesRef.current = gameRef.current.lives;
            audioRef.current?.blip("hurt");
            updateHud();
          }
          if (event === "gameOver") changeStatus("gameOver");
          if (event === "story") changeStatus("story");
          if (event === "complete") {
            audioRef.current?.blip("complete");
            updateHud();
            unlockPhase(levelIndexRef.current + 1);
            changeStatus(levelIndexRef.current === levels.length - 1 ? "discovery" : "levelComplete");
          }
        }
        if (now - lastHud > 90) {
          updateHud();
          lastHud = now;
        }
      }
      const state = gameRef.current;
      canvas.dataset["playerX"] = state.player.x.toFixed(0);
      canvas.dataset["playerY"] = state.player.y.toFixed(0);
      canvas.dataset["onGround"] = String(state.player.onGround);
      canvas.dataset["gameTime"] = state.elapsed.toFixed(3);
      canvas.dataset["lives"] = String(state.lives);
      canvas.dataset["lastDamage"] = state.lastDamage ?? "";
      canvas.dataset["maxX"] = String(Math.round(state.maxX));
      canvas.dataset["matchCommits"] = String(matchCommits(state));
      canvas.dataset["bugPositions"] = state.bugs.map((bug) => `${bug.id}:${Math.round(bug.x)}`).join(",");
      renderGame(
        context, state, levels[levelIndexRef.current]!, reducedMotionRef.current ? 0 : now,
        reducedMotionRef.current, statusRef.current === "playing" ? t.bugLines : undefined,
      );
      animationFrame = requestAnimationFrame(frame);
    };
    animationFrame = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animationFrame);
  }, [changeStatus, showNotice, t, unlockPhase, updateHud]);

  const holdProps = (key: keyof HeldInput, label: string) => ({
    "aria-label": label,
    onPointerDown: (event: React.PointerEvent<HTMLButtonElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      inputRef.current[key] = true;
    },
    onPointerUp: () => { inputRef.current[key] = false; },
    onPointerCancel: () => { inputRef.current[key] = false; },
    onLostPointerCapture: () => { inputRef.current[key] = false; },
  });

  const queueJump = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    if (statusRef.current === "playing") jumpQueuedRef.current = true;
  };

  const selectPhase = (index: number) => {
    if (statusRef.current === "idle" || statusRef.current === "gameOver" || statusRef.current === "finished") startMatch(index);
    else loadLevel(index);
    document.getElementById("jogo")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <section id="jogo" className="game-section" aria-label={t.gameLabel}>
      <div className="game-shell">
        <div className="game-topbar">
          <div className="game-build"><span className="live-dot" /> JR.EXE <span>·</span> BUILD 0.9</div>
          <div className="game-top-actions">
            <button type="button" className="icon-button" onClick={() => void toggleMusic()} aria-label={musicOn ? t.musicOff : t.musicOn} title={musicOn ? t.musicOff : t.musicOn}>
              {musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
            </button>
            {status !== "idle" && status !== "gameOver" ? (
              <button type="button" className="icon-button" onClick={() => loadLevel(levelIndexRef.current, true)} aria-label={t.restart} title={t.restart}>
                <RotateCcw size={16} />
              </button>
            ) : null}
            {status === "playing" || status === "paused" ? (
              <button type="button" className="icon-button" onClick={() => changeStatus(status === "playing" ? "paused" : "playing")} aria-label={status === "playing" ? t.pause : t.resume}>
                {status === "playing" ? <Pause size={16} /> : <Play size={16} />}
              </button>
            ) : null}
          </div>
        </div>

        <div className="game-viewport">
          <canvas ref={canvasRef} width={VIEW_WIDTH} height={VIEW_HEIGHT} tabIndex={0} aria-label={`${t.gameLabel}: ${phase.name}`} />
          <div className="game-hud" aria-live="polite">
            <div className="hud-phase"><span>{t.phase} {phase.number}</span><strong>{phase.name}</strong></div>
            <div className="hud-stats">
              <span className="hud-lives" aria-label={`${hud.lives} ${t.lives}`}><b>{hud.lives}×</b>{Array.from({ length: 3 }, (_, index) => <i key={index} className={index < hud.lives ? "full" : ""} />)}</span>
              <span className="hud-commit"><b>◆</b> {hud.commits}/{levels[levelIndex]?.tokens.length ?? 0}</span>
            </div>
          </div>
          <div className="mini-progress" aria-label={`${t.progress}: ${hud.progress}%`}>
            <span style={{ width: `${hud.progress}%` }} />
            <i style={{ left: "50%" }} />
          </div>
          {notice ? <div className="game-notice"><Check size={14} /> {notice}</div> : null}

          {status !== "playing" ? (
            <div className={`game-overlay ${status === "idle" ? "is-idle" : ""}`}>
              {status === "idle" ? (
                <div className="start-card">
                  <span className="eyebrow-tag">{t.phase} 01 · {t.phases[0].name}</span>
                  <button type="button" className="play-button" onClick={() => startMatch(0)}>
                    <Play size={22} fill="currentColor" /> {t.play}
                  </button>
                  <span className="start-hint">CLICK / TOQUE</span>
                </div>
              ) : null}

              {status === "intro" ? (
                <article className="narrative-card">
                  <div className="card-log"><span>{t.storyLabel}</span><span>LOG_{phase.number}.TXT</span></div>
                  <span className="eyebrow-tag">{t.phase} {phase.number} · {phase.company}</span>
                  <h2>{phase.name}</h2>
                  <h3>{phase.role}</h3>
                  <p>{phase.story}</p>
                  {levelIndex === 0 ? (
                    <div className="bug-tutorial">
                      <strong>{t.bugWarning}</strong>
                      <p>{t.bugTutorial}</p>
                    </div>
                  ) : null}
                  <div className="tech-row">{phase.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <button type="button" className="button-primary" ref={advanceRef} aria-keyshortcuts="Space Enter" onClick={beginPlay}><Play size={17} fill="currentColor" /> {t.startPhase}</button>
                  <p className="keyboard-continue-hint">{t.continueShortcut}</p>
                </article>
              ) : null}

              {status === "story" ? (
                <article className="narrative-card compact-card">
                  <div className="card-log"><span>{t.storyLabel}</span><span>{phase.terminal}</span></div>
                  <span className="terminal-line">&gt; {phase.company}</span>
                  <h2>{phase.cardTitle}</h2>
                  <p>{phase.cardText}</p>
                  <button type="button" className="button-primary" ref={advanceRef} aria-keyshortcuts="Space Enter" onClick={beginPlay}>{t.continue} <ChevronRight size={17} /></button>
                  <p className="keyboard-continue-hint">{t.continueShortcut}</p>
                </article>
              ) : null}

              {status === "paused" ? (
                <article className="narrative-card compact-card pause-card">
                  <span className="eyebrow-tag">CTRL + Z</span>
                  <h2>{t.pauseTitle}</h2>
                  <p>{t.pauseText}</p>
                  <div className="overlay-actions">
                    <button type="button" className="button-primary" onClick={beginPlay}><Play size={17} /> {t.resume}</button>
                    <button type="button" className="button-secondary" onClick={() => loadLevel(levelIndexRef.current, true)}><RotateCcw size={16} /> {t.restart}</button>
                  </div>
                </article>
              ) : null}

              {status === "levelComplete" ? (
                <article className="narrative-card compact-card">
                  <span className="success-icon"><Check size={28} /></span>
                  <span className="eyebrow-tag">0 ERRORS · {hud.commits} COMMITS</span>
                  <h2>{t.levelComplete}</h2>
                  <p>{phase.name} · {phase.company}</p>
                  <button type="button" className="button-primary" ref={advanceRef} aria-keyshortcuts="Space Enter" onClick={() => loadLevel(levelIndexRef.current + 1)}>{t.nextPhase} <ChevronRight size={17} /></button>
                  <p className="keyboard-continue-hint">{t.continueShortcut}</p>
                </article>
              ) : null}

              {status === "discovery" ? (
                <article className="narrative-card compact-card ai-discovery">
                  <div className="card-log"><span>{t.aiDiscoveryLabel}</span><span>VALETI_AI.LOG</span></div>
                  <span className="terminal-line">&gt; {t.aiTerminal}</span>
                  <h2>{t.aiTitle}</h2>
                  <p>{t.aiText}</p>
                  <ul className="discovery-concepts">
                    {t.aiConcepts.map((concept, index) => <li key={concept}><span>0{index + 1}</span>{concept}</li>)}
                  </ul>
                  <button type="button" className="button-primary" ref={advanceRef} aria-keyshortcuts="Space Enter" onClick={() => changeStatus("finished")}>{t.finishDeploy} <ChevronRight size={17} /></button>
                  <p className="keyboard-continue-hint">{t.continueShortcut}</p>
                </article>
              ) : null}

              {status === "gameOver" ? (
                <article className="narrative-card compact-card final-card game-over-card">
                  <span className="eyebrow-tag">BUILD INTERRUPTED · {phase.name}</span>
                  <h2>{t.gameOverTitle}</h2>
                  <p>{t.gameOverText}</p>
                  <div className="match-score" aria-label={`${t.matchScore}: ${hud.score}/${TOTAL_COMMITS}`}>
                    <span>{t.matchScore}</span><strong>{hud.score}/{TOTAL_COMMITS}</strong>
                  </div>
                  <button type="button" className="button-primary" onClick={() => startMatch(0)}><RotateCcw size={16} /> {t.newMatch}</button>
                </article>
              ) : null}

              {status === "finished" ? (
                <article className="narrative-card final-card">
                  <span className="eyebrow-tag">{t.victoryTag}</span>
                  <h2>{t.finalTitle}</h2>
                  <div className="match-score" aria-label={`${t.matchScore}: ${hud.score}/${TOTAL_COMMITS}`}>
                    <span>{t.matchScore}</span><strong>{hud.score}/{TOTAL_COMMITS}</strong>
                  </div>
                  <p>{t.finalText}</p>
                  <div className="contact-buttons">
                    <a className="button-primary" href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> {t.linkedin}</a>
                    <a className="button-secondary" href={links.github} target="_blank" rel="noreferrer"><Github size={18} /> {t.github}</a>
                  </div>
                  <button type="button" className="text-button" onClick={() => startMatch(0)}><RotateCcw size={15} /> {t.restartAll}</button>
                </article>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="touch-controls" aria-label={t.controls}>
          <div className="direction-controls">
            <button type="button" className="touch-key" {...holdProps("left", t.left)}><ArrowLeft size={22} /></button>
            <button type="button" className="touch-key" {...holdProps("right", t.right)}><ArrowRight size={22} /></button>
          </div>
          <div className="desktop-hints"><span>{t.move}</span><span>{t.jump}</span><span>{t.run}</span></div>
          <div className="action-controls">
            <button type="button" className="touch-key run-key" {...holdProps("run", t.runButton)}><span>B</span><small>{t.runButton}</small></button>
            <button type="button" className="touch-key jump-key" aria-label={t.jumpButton} onPointerDown={queueJump}><span>A</span><small>{t.jumpButton}</small></button>
          </div>
        </div>
      </div>

      <div className="phase-map" id="fases">
        <div className="section-heading">
          <div><span className="section-kicker"><Map size={15} /> {t.phaseSelect}</span><h2>{t.mapTitle}</h2></div>
          <p>{t.mapIntro}</p>
        </div>
        <div className="phase-grid">
          {t.phases.map((item, index) => {
            const Icon = phaseIcons[index] ?? Rocket;
            const isUnlocked = index <= unlocked;
            return (
              <article className={`phase-card phase-${index + 1} ${!isUnlocked ? "is-locked" : ""}`} key={item.number}>
                <div className="phase-card-art">
                  <span className="phase-big-number">{item.number}</span>
                  <Icon size={52} strokeWidth={1.4} aria-hidden="true" />
                  <span className="phase-status">{isUnlocked ? <Check size={12} /> : <LockKeyhole size={12} />}{isUnlocked ? t.unlocked : t.locked}</span>
                </div>
                <div className="phase-card-body">
                  <span className="company-label">{item.company}</span>
                  <h3>{item.name}</h3>
                  <p>{item.role}</p>
                  <div className="tech-row">{item.tech.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <button type="button" className="phase-play" disabled={!isUnlocked} onClick={() => selectPhase(index)}>
                    {isUnlocked ? <Play size={15} fill="currentColor" /> : <LockKeyhole size={14} />}
                    {isUnlocked ? t.replay : t.finishToUnlock}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

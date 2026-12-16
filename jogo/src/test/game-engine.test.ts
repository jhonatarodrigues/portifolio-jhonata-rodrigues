import { describe, expect, it } from "vitest";
import {
  collectedCommits,
  createGameState,
  JUMP_SPEED,
  matchCommits,
  phaseProgress,
  RUN_SPEED,
  updateGame,
  WALK_SPEED,
  type GameState,
} from "@/game/engine";
import { levels, type Bug, type Level, type Rect } from "@/game/levels";

const flatLevel = (): Level => ({
  id: 99,
  theme: "city",
  width: 2000,
  start: { x: 40, y: 414 },
  exit: { x: 1800, y: 366, w: 64, h: 94 },
  platforms: [{ x: 0, y: 460, w: 2000, h: 100 }],
  hazards: [],
  bugs: [],
  tokens: [{ id: "test-commit-01", x: 150, y: 420 }],
  checkpoints: [{ x: 400, y: 414 }],
  storyX: 700,
  signs: [],
});

const idle = { left: false, right: false, run: false, jumpPressed: false };
const testBug = (): Bug => ({
  id: "test-bug", species: "crawler", x: 150, y: 428, w: 36, h: 32,
  minX: 140, maxX: 220, speed: 60, direction: 1,
});

function settle(level: Level, state = createGameState(level)) {
  for (let i = 0; i < 20; i += 1) updateGame(state, level, idle, 1 / 60);
  return state;
}

function damageState(kind: "pit" | "spikes" | "bug"): { level: Level; state: GameState } {
  const level = flatLevel();
  const state = settle(level);
  state.checkpoint = { x: 400, y: 414 };
  if (kind === "pit") state.player.y = 700;
  if (kind === "spikes") {
    level.hazards = [{ x: 160, y: 432, w: 46, h: 28 }];
    state.player.x = 150;
  }
  if (kind === "bug") {
    level.bugs = [testBug()];
    state.bugs = [testBug()];
    state.player.x = 150;
  }
  return { level, state };
}


function canJumpTo(level: Level, from: Rect, target: Rect): boolean {
  const arena = { ...level, bugs: [], hazards: [] };
  const playerWidth = createGameState(arena).player.w;

  for (const direction of [1, -1]) {
    for (let gap = 10; gap <= 130; gap += 5) {
      const x = direction === 1 ? target.x - playerWidth - gap : target.x + target.w + gap;
      if (x < from.x || x + playerWidth > from.x + from.w) continue;

      const state = createGameState(arena);
      Object.assign(state.player, { x, y: from.y - state.player.h, vx: direction * WALK_SPEED, onGround: true });
      for (let frame = 0; frame < 60; frame += 1) {
        updateGame(state, arena, { ...idle, left: direction < 0, right: direction > 0, jumpPressed: frame === 0 }, 1 / 60);
        const p = state.player;
        if (p.onGround && p.y + p.h === target.y && p.x < target.x + target.w && p.x + p.w > target.x) return true;
      }
    }
  }

  return false;
}

describe("game physics and progression", () => {
  it("can reach the first platform of each section at walking speed", () => {
    for (const level of levels) {
      for (const ground of level.platforms.filter((platform) => platform.y === 460)) {
        const first = level.platforms.find((platform) =>
          platform.y < ground.y && platform.x >= ground.x && platform.x < ground.x + ground.w
        );
        if (first) expect(canJumpTo(level, ground, first), `${level.theme}: platform at ${first.x}`).toBe(true);
      }
    }
  });

  it("can reach the second platform in the metro's third block without running", () => {
    const metro = levels[1]!;
    const first = metro.platforms.find((platform) => platform.x === 1550)!;
    const second = metro.platforms.find((platform) => platform.x === 1810)!;
    expect(canJumpTo(metro, first, second)).toBe(true);
  });

  it("reaches the upper commit in the metro's fourth block from a standing jump", () => {
    const metro = levels[1]!;
    const lower = metro.platforms.find((platform) => platform.x === 2340)!;
    const commit = metro.tokens[7]!;
    const upper = metro.platforms.find((platform) =>
      platform.y < lower.y && commit.x >= platform.x && commit.x < platform.x + platform.w
    )!;

    for (const setback of [0, 16, 32]) {
      const state = createGameState(metro);
      Object.assign(state.player, {
        x: lower.x + lower.w - state.player.w - setback,
        y: lower.y - state.player.h,
        onGround: true,
      });
      let landed = false;
      for (let frame = 0; frame < 60; frame += 1) {
        updateGame(state, metro, { ...idle, right: true, jumpPressed: frame === 0 }, 1 / 60);
        if (state.player.onGround && state.player.y + state.player.h === upper.y) {
          landed = true;
          break;
        }
      }
      expect(landed, `takeoff ${setback}px back from the edge`).toBe(true);
    }
  });

  it("puts all three species under a walk-jump route in the last block", () => {
    const station = levels[2]!;
    const floor = station.platforms.find((platform) => platform.x === 2910)!;
    const bugs = station.bugs.filter((bug) =>
      bug.minX === floor.x && bug.maxX + bug.w === floor.x + floor.w
    );
    expect(bugs.map((bug) => bug.species).sort()).toEqual(["crawler", "glitch", "runner"]);
    const first = station.platforms.find((platform) => platform.x === 3000)!;
    const second = station.platforms.find((platform) => platform.x === 3230)!;
    expect(canJumpTo(station, first, second)).toBe(true);
  });

  it("can climb from the deploy station's first platform to the upper commit", () => {
    const station = levels[2]!;
    const ledges = [2340, 2530, 2670].map((x) => station.platforms.find((platform) => platform.x === x)!);
    expect(canJumpTo(station, ledges[0]!, ledges[1]!)).toBe(true);
    expect(canJumpTo(station, ledges[1]!, ledges[2]!)).toBe(true);
  });

  it("makes running faster than walking", () => {
    const walking = settle(flatLevel());
    const running = settle(flatLevel());
    for (let i = 0; i < 30; i += 1) {
      updateGame(walking, flatLevel(), { ...idle, right: true }, 1 / 60);
      updateGame(running, flatLevel(), { ...idle, right: true, run: true }, 1 / 60);
    }
    expect(walking.player.vx).toBe(WALK_SPEED);
    expect(running.player.vx).toBe(RUN_SPEED);
    expect(running.player.x).toBeGreaterThan(walking.player.x);
  });

  it("jumps and lands back on a solid platform", () => {
    const level = flatLevel();
    const state = settle(level);
    updateGame(state, level, { ...idle, jumpPressed: true }, 1 / 60);
    expect(state.player.vy).toBeLessThan(0);
    expect(state.player.vy).toBeGreaterThanOrEqual(-JUMP_SPEED);
    for (let i = 0; i < 120; i += 1) updateGame(state, level, idle, 1 / 60);
    expect(state.player.onGround).toBe(true);
    expect(state.player.y).toBe(414);
  });

  it("preserves the jump arc when touching a platform corner while rising", () => {
    const level = flatLevel();
    level.platforms.push({ x: 200, y: 350, w: 150, h: 24 });
    const state = createGameState(level);
    state.player.x = 168;
    state.player.y = 330;
    state.player.vx = 220;
    state.player.vy = -320;
    updateGame(state, level, { ...idle, right: true }, 1 / 60);
    expect(state.player.x).toBe(170);
    expect(state.player.y).toBeLessThan(330);
    expect(state.player.vy).toBeLessThan(0);
    expect(state.player.vy).toBeGreaterThan(-320);
    expect(state.player.onGround).toBe(false);
  });

  it("resolves a ceiling only when crossing its lower face", () => {
    const level = flatLevel();
    level.platforms.push({ x: 200, y: 350, w: 150, h: 24 });
    const state = createGameState(level);
    state.player.x = 230;
    state.player.y = 378;
    state.player.vy = -500;
    updateGame(state, level, idle, 1 / 120);
    expect(state.player.y).toBe(374);
    expect(state.player.vy).toBe(0);
  });

  it("collects each stable commit ID once and reports phase progress", () => {
    const level = flatLevel();
    const state = settle(level);
    state.player.x = 140;
    state.player.y = 400;
    updateGame(state, level, idle, 1 / 60);
    const afterFirst = collectedCommits(state);
    updateGame(state, level, idle, 1 / 60);
    expect(afterFirst).toBe(1);
    expect(collectedCommits(state)).toBe(1);
    expect(matchCommits(state)).toBe(1);
    expect(state.collectedCommitIds.has("test-commit-01")).toBe(true);
    expect(phaseProgress(state, level)).toBeGreaterThan(0);
  });

  it("activates a checkpoint and returns to it after damage", () => {
    const level = flatLevel();
    const state = settle(level);
    state.player.x = 400;
    updateGame(state, level, idle, 1 / 60);
    expect(state.checkpoint.x).toBe(400);
    state.player.y = 700;
    updateGame(state, level, idle, 1 / 60);
    expect(state.player.x).toBe(400);
    expect(state.player.y).toBe(414);
    expect(state.lives).toBe(2);
  });

  it.each(["pit", "spikes", "bug"] as const)("%s costs exactly one life and grants brief invulnerability", (kind) => {
    const { level, state } = damageState(kind);
    const events = updateGame(state, level, idle, 1 / 60);
    expect(events).toContain("hurt");
    expect(state.lives).toBe(2);
    expect(state.deaths).toBe(1);
    expect(state.player.x).toBe(400);
    expect(state.invulnerable).toBeGreaterThan(0);
    state.player.x = 150;
    if (kind === "pit") state.player.y = 700;
    updateGame(state, level, idle, 1 / 60);
    expect(state.lives).toBe(2);
    expect(state.deaths).toBe(1);
  });

  it("reaches Game Over at zero lives without restoring them", () => {
    const level = flatLevel();
    level.hazards = [{ x: 150, y: 432, w: 46, h: 28 }];
    const state = settle(level);
    state.lives = 1;
    state.player.x = 150;
    const events = updateGame(state, level, idle, 1 / 60);
    expect(events).toContain("gameOver");
    expect(state.gameOver).toBe(true);
    expect(state.lives).toBe(0);
    updateGame(state, level, idle, 1 / 60);
    expect(state.lives).toBe(0);
  });

  it("preserves lives and score across respawns, restarts and phase changes", () => {
    const level = flatLevel();
    const collected = new Set<string>();
    const state = settle(level, createGameState(level, 3, collected));
    state.player.x = 140;
    state.player.y = 400;
    updateGame(state, level, idle, 1 / 60);
    state.player.y = 700;
    updateGame(state, level, idle, 1 / 60);
    expect(state.lives).toBe(2);
    expect(matchCommits(state)).toBe(1);

    const restarted = createGameState(level, state.lives, collected);
    expect(restarted.lives).toBe(2);
    expect(restarted.tokens[0]).toBe(true);
    restarted.player.x = 140;
    restarted.player.y = 400;
    const repeatedEvents = updateGame(restarted, level, idle, 1 / 60);
    expect(repeatedEvents).not.toContain("token");
    expect(matchCommits(restarted)).toBe(1);

    const nextPhase = createGameState(levels[1]!, restarted.lives, collected);
    expect(nextPhase.lives).toBe(2);
    expect(matchCommits(nextPhase)).toBe(1);
  });

  it("turns bugs around at their patrol limits", () => {
    const level = flatLevel();
    const bug = { ...testBug(), x: 218, maxX: 220, speed: 120, direction: 1 as const };
    level.bugs = [bug];
    const state = createGameState(level);
    state.player.x = 500;
    updateGame(state, level, idle, 1 / 60);
    expect(state.bugs[0]!.x).toBe(220);
    expect(state.bugs[0]!.direction).toBe(-1);
  });

  it("provides three species, unique commit IDs and 28 possible commits", () => {
    expect(levels).toHaveLength(3);
    expect(levels[0]!.bugs.every((bug) => bug.species === "crawler")).toBe(true);
    expect(levels[1]!.bugs.every((bug) => bug.species === "runner")).toBe(true);
    expect(new Set(levels[2]!.bugs.map((bug) => bug.species))).toEqual(new Set(["crawler", "runner", "glitch"]));
    const tokens = levels.flatMap((level) => level.tokens);
    expect(tokens).toHaveLength(28);
    expect(new Set(tokens.map((token) => token.id)).size).toBe(28);
    for (const level of levels) {
      expect(level.platforms.length).toBeGreaterThan(4);
      expect(level.checkpoints.length).toBeGreaterThan(0);
      expect(level.exit.x).toBeLessThan(level.width);
      expect(level.storyX).toBeLessThan(level.exit.x);
      for (const checkpoint of level.checkpoints) {
        expect(level.platforms.some((platform) =>
          checkpoint.x >= platform.x && checkpoint.x <= platform.x + platform.w &&
          Math.abs(platform.y - (checkpoint.y + 46)) <= 6
        )).toBe(true);
      }
      for (const bug of level.bugs) {
        expect(bug.x).toBeGreaterThan(level.start.x + 150);
        expect(level.platforms.some((platform) =>
          platform.y === bug.y + bug.h && bug.minX === platform.x && bug.maxX + bug.w === platform.x + platform.w
        )).toBe(true);
      }
    }
  });

  it("completes every phase without resetting match lives or score", () => {
    const collected = new Set<string>();
    let lives = 2;
    for (const level of levels) {
      const state = createGameState(level, lives, collected);
      state.player.x = level.exit.x + level.exit.w;
      state.player.y = 410;
      const events = updateGame(state, level, idle, 1 / 60);
      expect(events).toContain("complete");
      expect(state.completed).toBe(true);
      expect(state.lives).toBe(2);
      lives = state.lives;
    }
    expect(lives).toBe(2);
    expect(matchCommits(createGameState(levels[0]!, lives, collected))).toBe(0);
  });
});

import type { Bug, Level, Rect } from "./levels";

export type Input = {
  left: boolean;
  right: boolean;
  run: boolean;
  jumpPressed: boolean;
};

export type Player = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  onGround: boolean;
  facing: 1 | -1;
  coyote: number;
  jumpBuffer: number;
};

export type GameEvent = "token" | "checkpoint" | "story" | "complete" | "hurt" | "gameOver";

export type GameState = {
  player: Player;
  checkpoint: { x: number; y: number };
  tokens: boolean[];
  collectedCommitIds: Set<string>;
  bugs: Bug[];
  activatedCheckpoints: boolean[];
  storySeen: boolean;
  completed: boolean;
  gameOver: boolean;
  lives: number;
  deaths: number;
  lastDamage: "pit" | "spikes" | "bug" | null;
  elapsed: number;
  maxX: number;
  cameraX: number;
  invulnerable: number;
  events: GameEvent[];
};

export const VIEW_WIDTH = 960;
export const VIEW_HEIGHT = 540;
export const GRAVITY = 1750;
export const WALK_SPEED = 220;
export const RUN_SPEED = 345;
export const JUMP_SPEED = 680;
export const INVULNERABILITY_SECONDS = 1.15;
const STEP = 1 / 120;
const EPSILON = 0.01;

export function createGameState(level: Level, lives = 3, collectedCommitIds = new Set<string>()): GameState {
  return {
    player: {
      x: level.start.x,
      y: level.start.y,
      vx: 0,
      vy: 0,
      w: 30,
      h: 46,
      onGround: false,
      facing: 1,
      coyote: 0,
      jumpBuffer: 0,
    },
    checkpoint: { ...level.start },
    tokens: level.tokens.map((token) => collectedCommitIds.has(token.id)),
    collectedCommitIds,
    bugs: level.bugs.map((bug) => ({ ...bug })),
    activatedCheckpoints: level.checkpoints.map(() => false),
    storySeen: false,
    completed: false,
    gameOver: lives <= 0,
    lives,
    deaths: 0,
    lastDamage: null,
    elapsed: 0,
    maxX: level.start.x,
    cameraX: 0,
    invulnerable: 0,
    events: [],
  };
}

export function overlaps(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function approach(value: number, target: number, amount: number): number {
  if (value < target) return Math.min(value + amount, target);
  return Math.max(value - amount, target);
}

export function respawn(state: GameState): void {
  state.player.x = state.checkpoint.x;
  state.player.y = state.checkpoint.y;
  state.player.vx = 0;
  state.player.vy = 0;
  state.player.onGround = false;
  state.maxX = Math.max(state.maxX, state.checkpoint.x);
}

function takeDamage(state: GameState, cause: "pit" | "spikes" | "bug"): boolean {
  if (state.invulnerable > 0 || state.gameOver || state.completed) return false;
  state.lastDamage = cause;
  state.lives = Math.max(0, state.lives - 1);
  state.deaths += 1;
  state.invulnerable = INVULNERABILITY_SECONDS;
  state.events.push("hurt");
  if (state.lives === 0) {
    state.gameOver = true;
    state.player.vx = 0;
    state.player.vy = 0;
    state.events.push("gameOver");
  } else {
    respawn(state);
  }
  return true;
}

function updateBugs(state: GameState, dt: number): void {
  for (const bug of state.bugs) {
    bug.x += bug.direction * bug.speed * dt;
    if (bug.x <= bug.minX) {
      bug.x = bug.minX;
      bug.direction = 1;
    } else if (bug.x >= bug.maxX) {
      bug.x = bug.maxX;
      bug.direction = -1;
    }
  }
}

function resolveHorizontal(player: Player, platforms: Rect[], previousX: number): void {
  const body = { x: player.x, y: player.y, w: player.w, h: player.h };
  for (const platform of platforms) {
    if (!overlaps(body, platform)) continue;
    const previousRight = previousX + player.w;
    const previousLeft = previousX;
    if (player.vx > 0 && previousRight <= platform.x + EPSILON) {
      player.x = platform.x - player.w;
      player.vx = 0;
    } else if (player.vx < 0 && previousLeft >= platform.x + platform.w - EPSILON) {
      player.x = platform.x + platform.w;
      player.vx = 0;
    }
    body.x = player.x;
  }
}

function resolveVertical(player: Player, platforms: Rect[], previousY: number): void {
  const body = { x: player.x, y: player.y, w: player.w, h: player.h };
  const previousBottom = previousY + player.h;
  for (const platform of platforms) {
    if (!overlaps(body, platform)) continue;
    const platformBottom = platform.y + platform.h;
    if (player.vy >= 0 && previousBottom <= platform.y + EPSILON && body.y + body.h >= platform.y) {
      player.y = platform.y - player.h;
      player.vy = 0;
      player.onGround = true;
    } else if (player.vy < 0 && previousY >= platformBottom - EPSILON && body.y <= platformBottom) {
      player.y = platformBottom;
      player.vy = 0;
    }
    body.y = player.y;
  }
}

function stepGame(state: GameState, level: Level, input: Input, dt: number): void {
  const player = state.player;
  state.elapsed += dt;
  state.invulnerable = Math.max(0, state.invulnerable - dt);
  updateBugs(state, dt);

  const direction = Number(input.right) - Number(input.left);
  const speed = input.run ? RUN_SPEED : WALK_SPEED;
  const acceleration = player.onGround ? 1900 : 1100;
  player.vx = approach(player.vx, direction * speed, acceleration * dt);
  if (direction !== 0) player.facing = direction > 0 ? 1 : -1;

  player.coyote = player.onGround ? 0.1 : Math.max(0, player.coyote - dt);
  player.jumpBuffer = input.jumpPressed ? 0.12 : Math.max(0, player.jumpBuffer - dt);
  if (player.jumpBuffer > 0 && player.coyote > 0) {
    player.vy = -JUMP_SPEED;
    player.onGround = false;
    player.coyote = 0;
    player.jumpBuffer = 0;
  }

  player.vy = Math.min(player.vy + GRAVITY * dt, 900);
  const previousX = player.x;
  player.x += player.vx * dt;
  resolveHorizontal(player, level.platforms, previousX);

  const previousY = player.y;
  player.y += player.vy * dt;
  player.onGround = false;
  resolveVertical(player, level.platforms, previousY);
  player.x = Math.max(0, Math.min(player.x, level.width - player.w));

  const body = { x: player.x, y: player.y, w: player.w, h: player.h };
  if (player.y > VIEW_HEIGHT + 100) {
    takeDamage(state, "pit");
    return;
  }
  if (level.hazards.some((hazard) => overlaps(body, hazard))) {
    takeDamage(state, "spikes");
    return;
  }
  if (state.bugs.some((bug) => overlaps(body, bug))) {
    takeDamage(state, "bug");
    return;
  }

  level.tokens.forEach((token, index) => {
    if (state.tokens[index]) return;
    const tokenBody = { x: token.x - 12, y: token.y - 14, w: 24, h: 28 };
    if (overlaps(body, tokenBody)) {
      state.tokens[index] = true;
      if (!state.collectedCommitIds.has(token.id)) {
        state.collectedCommitIds.add(token.id);
        state.events.push("token");
      }
    }
  });

  level.checkpoints.forEach((checkpoint, index) => {
    if (state.activatedCheckpoints[index]) return;
    if (Math.abs(player.x - checkpoint.x) < 42) {
      state.activatedCheckpoints[index] = true;
      state.checkpoint = { ...checkpoint };
      state.events.push("checkpoint");
    }
  });

  if (!state.storySeen && player.x >= level.storyX) {
    state.storySeen = true;
    state.events.push("story");
  }

  state.maxX = Math.max(state.maxX, player.x);
  if (player.x + player.w >= level.exit.x) {
    state.completed = true;
    state.events.push("complete");
  }

  const targetCamera = Math.max(0, Math.min(player.x - 300, level.width - VIEW_WIDTH));
  state.cameraX += (targetCamera - state.cameraX) * Math.min(1, dt * 7);
}

export function updateGame(state: GameState, level: Level, input: Input, rawDt: number): GameEvent[] {
  state.events = [];
  if (state.completed || state.gameOver) return state.events;
  const dt = Math.min(Math.max(rawDt, 0), 1 / 20);
  const steps = Math.max(1, Math.ceil(dt / STEP));
  for (let index = 0; index < steps; index += 1) {
    stepGame(state, level, { ...input, jumpPressed: index === 0 && input.jumpPressed }, dt / steps);
    if (state.events.includes("hurt")) {
      state.cameraX = Math.max(0, Math.min(state.player.x - 300, level.width - VIEW_WIDTH));
      break;
    }
    if (state.completed || state.gameOver || state.events.includes("story")) break;
  }
  return state.events;
}

export function phaseProgress(state: GameState, level: Level): number {
  return Math.max(0, Math.min(100, Math.round((state.maxX / level.exit.x) * 100)));
}

export function collectedCommits(state: GameState): number {
  return state.tokens.filter(Boolean).length;
}

export function matchCommits(state: GameState): number {
  return state.collectedCommitIds.size;
}

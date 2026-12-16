import type { GameState } from "./engine";
import { VIEW_HEIGHT, VIEW_WIDTH } from "./engine";
import type { Bug, Level } from "./levels";

const palette = {
  petrol: "#102f38",
  deep: "#101f2c",
  violet: "#493b68",
  violetDark: "#292a46",
  cream: "#f4edcf",
  lime: "#d9f99d",
  limeDark: "#8cab67",
  coral: "#ff7c6b",
  coralDark: "#b84e57",
  ink: "#152731",
  skin: "#dca77d",
  steel: "#526176",
};

function rect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function text(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, size = 10, color = palette.cream, align: CanvasTextAlign = "left"): void {
  ctx.font = `700 ${size}px "IBM Plex Mono", monospace`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(value, Math.round(x), Math.round(y));
}

function drawSky(ctx: CanvasRenderingContext2D, level: Level, camera: number, time: number, reduced: boolean): void {
  rect(ctx, 0, 0, VIEW_WIDTH, VIEW_HEIGHT, palette.petrol);
  rect(ctx, 0, 0, VIEW_WIDTH, 150, level.theme === "city" ? "#343551" : level.theme === "metro" ? palette.deep : "#292a46");
  rect(ctx, 0, 150, VIEW_WIDTH, 150, level.theme === "city" ? palette.violet : level.theme === "metro" ? "#20293a" : "#343551");
  if (level.theme !== "metro") {
    for (let i = 0; i < 45; i += 1) {
      const x = ((i * 173 + 41 - camera * 0.08) % 1120 + 1120) % 1120 - 40;
      const y = 26 + ((i * 47) % 190);
      const blink = reduced || Math.floor(time / 500 + i) % 3 !== 0;
      rect(ctx, x, y, i % 5 === 0 ? 3 : 2, 2, blink ? palette.cream : palette.steel);
    }
  }
}

function drawCity(ctx: CanvasRenderingContext2D, camera: number, time: number, reduced: boolean): void {
  const moonX = 760 - camera * 0.04;
  rect(ctx, moonX, 66, 58, 58, palette.cream);
  rect(ctx, moonX - 8, 82, 8, 26, palette.cream);
  rect(ctx, moonX + 14, 78, 10, 10, "#d8d1b8");
  rect(ctx, moonX + 38, 98, 8, 8, "#d8d1b8");
  const drift = reduced ? 0 : (time * 0.004) % 1100;
  for (let i = 0; i < 4; i += 1) {
    const x = ((i * 330 + drift - camera * 0.12) % 1350 + 1350) % 1350 - 180;
    const y = 110 + (i % 2) * 56;
    rect(ctx, x, y, 96, 12, "#756384");
    rect(ctx, x + 18, y - 10, 42, 10, "#756384");
    rect(ctx, x + 48, y + 12, 68, 8, "#756384");
  }
  for (let layer = 0; layer < 2; layer += 1) {
    const parallax = layer === 0 ? 0.18 : 0.34;
    const baseY = layer === 0 ? 430 : 460;
    for (let i = 0; i < 15; i += 1) {
      const w = 72 + ((i * 31) % 70);
      const h = 100 + ((i * 67) % (layer === 0 ? 170 : 120));
      const x = ((i * 142 - camera * parallax) % 2100 + 2100) % 2100 - 200;
      rect(ctx, x, baseY - h, w, h, layer === 0 ? "#2b354c" : "#183642");
      rect(ctx, x + 8, baseY - h - 8, w - 20, 8, layer === 0 ? "#2b354c" : "#183642");
      for (let wy = baseY - h + 18; wy < baseY - 20; wy += 24) {
        for (let wx = x + 12; wx < x + w - 10; wx += 22) {
          if ((Math.floor(wx + wy + i) % 4) === 0) continue;
          rect(ctx, wx, wy, 7, 9, layer === 0 ? "#716677" : "#78937e");
        }
      }
      if (i % 3 === 0) {
        rect(ctx, x + w / 2 - 2, baseY - h - 32, 4, 24, palette.coralDark);
        rect(ctx, x + w / 2 - 5, baseY - h - 36, 10, 5, palette.coral);
      }
    }
  }
  text(ctx, "APP CITY", 58 - camera * 0.22, 245, 16, palette.lime);
}

function drawMetro(ctx: CanvasRenderingContext2D, camera: number, time: number, reduced: boolean): void {
  rect(ctx, 0, 82, VIEW_WIDTH, 18, "#384153");
  rect(ctx, 0, 100, VIEW_WIDTH, 6, palette.coralDark);
  for (let i = 0; i < 8; i += 1) {
    const x = ((i * 250 - camera * 0.18) % 2000 + 2000) % 2000 - 250;
    rect(ctx, x, 120, 28, 340, "#31374a");
    rect(ctx, x + 28, 120, 190, 20, "#31374a");
    rect(ctx, x + 44, 140, 18, 240, "#242d3d");
    rect(ctx, x + 170, 140, 18, 240, "#242d3d");
    rect(ctx, x + 62, 158, 108, 8, "#242d3d");
    rect(ctx, x + 75, 184, 80, 12, i % 2 === 0 ? palette.limeDark : palette.coralDark);
  }
  const trainX = reduced ? 290 : ((time * 0.06 - camera * 0.25) % 1700) - 500;
  rect(ctx, trainX, 330, 420, 92, "#3b4b59");
  rect(ctx, trainX, 330, 420, 8, palette.cream);
  rect(ctx, trainX + 24, 350, 72, 34, "#152731");
  rect(ctx, trainX + 112, 350, 72, 34, "#152731");
  rect(ctx, trainX + 200, 350, 72, 34, "#152731");
  rect(ctx, trainX + 288, 350, 72, 34, "#152731");
  rect(ctx, trainX + 24, 396, 336, 6, palette.coral);
  for (let i = 0; i < 12; i += 1) {
    const x = ((i * 120 - camera * 0.45) % 1440 + 1440) % 1440 - 100;
    rect(ctx, x, 440, 64, 5, palette.steel);
  }
  text(ctx, "METRÔ DOS BUGS", 52 - camera * 0.15, 228, 15, palette.coral);
}

function drawStation(ctx: CanvasRenderingContext2D, camera: number, time: number, reduced: boolean): void {
  const planetX = 740 - camera * 0.06;
  rect(ctx, planetX, 64, 100, 100, "#756384");
  rect(ctx, planetX - 16, 82, 132, 64, "#756384");
  rect(ctx, planetX - 34, 102, 168, 16, palette.coralDark);
  rect(ctx, planetX - 22, 94, 144, 8, palette.coral);
  rect(ctx, planetX + 18, 82, 20, 12, "#5b4f71");
  for (let i = 0; i < 7; i += 1) {
    const x = ((i * 260 - camera * 0.22) % 1820 + 1820) % 1820 - 180;
    const h = 150 + (i % 3) * 45;
    rect(ctx, x, 460 - h, 150, h, "#263b48");
    rect(ctx, x + 12, 476 - h, 126, h - 28, "#1a2b38");
    for (let y = 492 - h; y < 430; y += 34) {
      rect(ctx, x + 24, y, 66, 8, palette.steel);
      const active = reduced || (Math.floor(time / 300) + i + y) % 3 !== 0;
      rect(ctx, x + 104, y, 12, 8, active ? palette.lime : palette.coralDark);
    }
    rect(ctx, x + 68, 430 - h, 8, 30, palette.coral);
  }
  const shipX = reduced ? 430 : 430 + Math.sin(time / 900) * 8;
  rect(ctx, shipX, 178, 60, 96, palette.cream);
  rect(ctx, shipX + 12, 158, 36, 20, palette.cream);
  rect(ctx, shipX + 20, 146, 20, 12, palette.coral);
  rect(ctx, shipX - 14, 236, 20, 38, palette.coralDark);
  rect(ctx, shipX + 54, 236, 20, 38, palette.coralDark);
  rect(ctx, shipX + 20, 198, 20, 20, palette.petrol);
  text(ctx, "ESTAÇÃO 03", 52 - camera * 0.15, 228, 15, palette.lime);
}

function drawPlatforms(ctx: CanvasRenderingContext2D, level: Level): void {
  for (const platform of level.platforms) {
    rect(ctx, platform.x, platform.y, platform.w, platform.h, palette.ink);
    rect(ctx, platform.x, platform.y, platform.w, 5, level.theme === "metro" ? palette.coral : palette.lime);
    rect(ctx, platform.x, platform.y + 5, platform.w, 4, level.theme === "station" ? palette.violet : palette.limeDark);
    if (platform.h > 30) {
      for (let x = platform.x + 24; x < platform.x + platform.w - 20; x += 86) {
        rect(ctx, x, platform.y + 24, 42, 3, palette.steel);
        rect(ctx, x + 39, platform.y + 24, 3, 18, palette.steel);
        rect(ctx, x + 34, platform.y + 39, 13, 5, palette.steel);
        rect(ctx, x + 5, platform.y + 20, 5, 5, palette.coralDark);
      }
    } else {
      rect(ctx, platform.x + 12, platform.y + 13, platform.w - 24, 3, palette.violet);
      for (let x = platform.x + 20; x < platform.x + platform.w - 10; x += 42) {
        rect(ctx, x, platform.y + 10, 5, 5, palette.coral);
      }
    }
  }
}

function drawToken(ctx: CanvasRenderingContext2D, x: number, y: number, time: number, reduced: boolean): void {
  const bob = reduced ? 0 : Math.round(Math.sin(time / 240 + x) * 4);
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y + bob));
  ctx.fillStyle = palette.lime;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(12, 0);
  ctx.lineTo(0, 14);
  ctx.lineTo(-12, 0);
  ctx.closePath();
  ctx.fill();
  rect(ctx, -3, -7, 6, 14, palette.petrol);
  rect(ctx, -7, -3, 14, 6, palette.petrol);
  rect(ctx, -2, -2, 4, 4, palette.cream);
  ctx.restore();
}

function drawTerminal(ctx: CanvasRenderingContext2D, x: number, y: number, time: number, reduced: boolean, active = false): void {
  rect(ctx, x, y + 12, 48, 54, palette.ink);
  rect(ctx, x + 4, y + 16, 40, 30, active ? palette.limeDark : palette.violet);
  rect(ctx, x + 8, y + 20, 32, 20, palette.deep);
  const scan = reduced ? 27 : 21 + (Math.floor(time / 130) % 14);
  rect(ctx, x + 10, y + scan, 28, 2, active ? palette.lime : palette.coral);
  rect(ctx, x + 12, y + 50, 24, 4, palette.steel);
  rect(ctx, x + 20, y + 66, 8, 16, palette.ink);
  rect(ctx, x + 8, y + 80, 32, 5, palette.ink);
  rect(ctx, x + 34, y + 52, 5, 5, active ? palette.lime : palette.coral);
}

function drawHazard(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number): void {
  rect(ctx, x, y + h - 5, w, 5, palette.coralDark);
  for (let px = x; px < x + w; px += 12) {
    ctx.fillStyle = palette.coral;
    ctx.beginPath();
    ctx.moveTo(px, y + h);
    ctx.lineTo(px + 6, y);
    ctx.lineTo(px + 12, y + h);
    ctx.fill();
  }
}

function drawBug(ctx: CanvasRenderingContext2D, bug: Bug, time: number, reduced: boolean): void {
  const step = reduced ? 0 : Math.floor(time / 110) % 2;
  ctx.save();
  ctx.translate(Math.round(bug.x + bug.w / 2), Math.round(bug.y));
  ctx.scale(bug.direction, 1);
  ctx.translate(-bug.w / 2, 0);
  if (bug.species === "crawler") {
    rect(ctx, 3, 8, 29, 19, palette.coralDark);
    rect(ctx, 7, 4, 21, 20, palette.coral);
    rect(ctx, 17, 5, 3, 18, palette.ink);
    rect(ctx, 25, 9, 9, 12, palette.cream);
    rect(ctx, 29, 12, 3, 4, palette.ink);
    rect(ctx, 10, 9, 4, 4, palette.ink);
    rect(ctx, 2, 27 + step * 2, 10, 4, palette.ink);
    rect(ctx, 24, 29 - step * 2, 10, 4, palette.ink);
  } else if (bug.species === "runner") {
    rect(ctx, 4, 9, 28, 15, palette.violet);
    rect(ctx, 9, 5, 18, 6, palette.violet);
    rect(ctx, 25, 10, 10, 12, palette.lime);
    rect(ctx, 30, 12, 3, 4, palette.ink);
    rect(ctx, 8, 13, 5, 5, palette.coral);
    rect(ctx, 2, 24, 7, 5 + step * 3, palette.cream);
    rect(ctx, 15, 24, 5, 8 - step * 3, palette.cream);
    rect(ctx, 28, 24, 6, 5 + step * 3, palette.cream);
    rect(ctx, 12, 1, 3, 6, palette.coral);
    rect(ctx, 22, 0, 3, 7, palette.coral);
  } else {
    rect(ctx, 4, 5, 28, 23, palette.limeDark);
    rect(ctx, 8, 8, 24, 17, palette.lime);
    rect(ctx, 11, 12, 6, 6, palette.petrol);
    rect(ctx, 24, 10, 6, 7, palette.cream);
    rect(ctx, 27, 12, 3, 4, palette.ink);
    rect(ctx, 2, 1, 4, 9, palette.coral);
    rect(ctx, 30, 0, 4, 8, palette.coral);
    rect(ctx, 0, 28, 12, 4, palette.violet);
    rect(ctx, 23, 28, 13, 4, step ? palette.coral : palette.violet);
  }
  ctx.restore();
}

type BugSpeech = { line: number; until: number; next: number };
const bugSpeech = new WeakMap<Bug, BugSpeech>();

function drawBugSpeech(
  ctx: CanvasRenderingContext2D, bug: Bug, elapsed: number, camera: number, lines: readonly string[],
  occupied: Array<{ left: number; right: number }>,
): void {
  const anchor = bug.x + bug.w / 2;
  if (anchor < camera + 16 || anchor > camera + VIEW_WIDTH - 16 || lines.length === 0) return;

  let speech = bugSpeech.get(bug);
  if (!speech || elapsed >= speech.next) {
    // Roll once per utterance and keep that line stable while the bug moves.
    const line = speech && lines.length > 1
      ? (speech.line + 1 + Math.floor(Math.random() * (lines.length - 1))) % lines.length
      : Math.floor(Math.random() * lines.length);
    speech = { line, until: elapsed + 3.1, next: elapsed + 6 + Math.random() * 4 };
    bugSpeech.set(bug, speech);
  }
  if (elapsed >= speech.until) return;

  const size = 14;
  const padding = 8;
  const maxWidth = 230;
  const lineHeight = 18;
  ctx.font = `700 ${size}px "IBM Plex Mono", monospace`;
  const rows: string[] = [];
  let row = "";
  for (const word of lines[speech.line]!.split(" ")) {
    const candidate = row ? `${row} ${word}` : word;
    if (row && ctx.measureText(candidate).width > maxWidth - padding * 2) {
      rows.push(row);
      row = word;
    } else {
      row = candidate;
    }
  }
  rows.push(row);

  const width = Math.min(maxWidth, Math.ceil(Math.max(...rows.map((value) => ctx.measureText(value).width))) + padding * 2);
  const height = rows.length * lineHeight + 8;
  const left = Math.max(camera + 10, Math.min(anchor - width / 2, camera + VIEW_WIDTH - width - 10));
  if (occupied.some((bubble) => left < bubble.right && left + width > bubble.left)) return;
  occupied.push({ left, right: left + width });
  const bottom = bug.y - 20;
  const top = bottom - height;
  const tail = Math.max(left + 7, Math.min(anchor, left + width - 7));
  rect(ctx, left + 3, top + 4, width, height, palette.deep);
  rect(ctx, left, top, width, height, palette.deep);
  rect(ctx, left + 2, top + 2, width - 4, height - 4, palette.cream);
  ctx.fillStyle = palette.deep;
  ctx.beginPath();
  ctx.moveTo(tail - 7, bottom - 2);
  ctx.lineTo(tail + 7, bottom - 2);
  ctx.lineTo(anchor, bug.y - 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = palette.cream;
  ctx.beginPath();
  ctx.moveTo(tail - 4, bottom - 3);
  ctx.lineTo(tail + 4, bottom - 3);
  ctx.lineTo(anchor, bug.y - 8);
  ctx.closePath();
  ctx.fill();
  rows.forEach((value, index) => text(
    ctx, value, left + width / 2, top + 4 + lineHeight * (index + 0.5), size, palette.ink, "center",
  ));
}

function drawPlayer(ctx: CanvasRenderingContext2D, state: GameState, time: number, reduced: boolean): void {
  const player = state.player;
  const running = Math.abs(player.vx) > 30 && player.onGround;
  const frame = reduced ? 0 : Math.floor(time / (Math.abs(player.vx) > 250 ? 75 : 115)) % 4;
  const leg = running ? [0, 3, 0, -3][frame] ?? 0 : 0;
  const bob = running && !reduced ? (frame % 2) : 0;
  ctx.save();
  if (state.invulnerable > 0) ctx.globalAlpha = reduced ? 0.65 : (Math.floor(time / 90) % 2 === 0 ? 1 : 0.4);
  ctx.translate(Math.round(player.x + player.w / 2), Math.round(player.y + bob));
  ctx.scale(player.facing, 1);
  ctx.translate(-15, 0);
  rect(ctx, 8, 0, 16, 4, palette.ink);
  rect(ctx, 5, 4, 22, 7, palette.ink);
  rect(ctx, 6, 10, 21, 12, palette.skin);
  rect(ctx, 4, 9, 11, 7, palette.cream);
  rect(ctx, 17, 9, 11, 7, palette.cream);
  rect(ctx, 7, 11, 7, 4, palette.petrol);
  rect(ctx, 19, 11, 6, 4, palette.petrol);
  rect(ctx, 14, 11, 4, 2, palette.ink);
  rect(ctx, 8, 18, 20, 6, palette.ink);
  rect(ctx, 11, 22, 15, 4, palette.ink);
  rect(ctx, 4, 23, 24, 17, palette.coral);
  rect(ctx, 11, 23, 10, 15, palette.cream);
  rect(ctx, 13, 25, 6, 12, palette.violet);
  rect(ctx, 0, 25 + (running ? -leg : 0), 5, 14, palette.coralDark);
  rect(ctx, 27, 25 + (running ? leg : 0), 5, 14, palette.coralDark);
  rect(ctx, 6, 40, 8, 5 + Math.max(0, leg), palette.ink);
  rect(ctx, 19, 40, 8, 5 + Math.max(0, -leg), palette.ink);
  rect(ctx, 3, 43 + Math.max(0, leg), 12, 3, palette.lime);
  rect(ctx, 19, 43 + Math.max(0, -leg), 12, 3, palette.lime);
  rect(ctx, 25, 25, 3, 7, palette.lime);
  ctx.restore();
}

export function renderGame(
  ctx: CanvasRenderingContext2D, state: GameState, level: Level, time: number,
  reducedMotion: boolean, bugLines?: readonly string[],
): void {
  ctx.imageSmoothingEnabled = false;
  const camera = reducedMotion ? Math.max(0, Math.min(state.player.x - 300, level.width - VIEW_WIDTH)) : state.cameraX;
  drawSky(ctx, level, camera, time, reducedMotion);
  if (level.theme === "city") drawCity(ctx, camera, time, reducedMotion);
  if (level.theme === "metro") drawMetro(ctx, camera, time, reducedMotion);
  if (level.theme === "station") drawStation(ctx, camera, time, reducedMotion);

  ctx.save();
  ctx.translate(-Math.round(camera), 0);
  drawPlatforms(ctx, level);
  for (const sign of level.signs) {
    rect(ctx, sign.x, sign.y - 28, Math.max(92, sign.text.length * 7 + 16), 24, palette.deep);
    rect(ctx, sign.x, sign.y - 28, 4, 24, palette.coral);
    text(ctx, sign.text, sign.x + 10, sign.y - 16, 9, palette.cream);
  }
  level.tokens.forEach((token, index) => {
    if (!state.tokens[index]) drawToken(ctx, token.x, token.y, time, reducedMotion);
  });
  level.checkpoints.forEach((checkpoint, index) => {
    drawTerminal(ctx, checkpoint.x - 14, checkpoint.y - 40, time, reducedMotion, state.activatedCheckpoints[index]);
    text(ctx, "CP", checkpoint.x + 10, checkpoint.y - 48, 8, state.activatedCheckpoints[index] ? palette.lime : palette.cream, "center");
  });
  level.hazards.forEach((hazard) => drawHazard(ctx, hazard.x, hazard.y, hazard.w, hazard.h));
  state.bugs.forEach((bug) => drawBug(ctx, bug, time, reducedMotion));
  drawTerminal(ctx, level.exit.x + 8, level.exit.y + 8, time, reducedMotion, true);
  if (level.theme === "station") text(ctx, "IA", level.exit.x + 32, level.exit.y - 8, 10, palette.lime, "center");
  rect(ctx, level.exit.x + 60, level.exit.y, 4, 94, palette.cream);
  rect(ctx, level.exit.x + 64, level.exit.y + 4, 42, 24, palette.coral);
  text(ctx, ">", level.exit.x + 84, level.exit.y + 16, 17, palette.cream, "center");
  drawPlayer(ctx, state, time, reducedMotion);
  if (bugLines) {
    const occupied: Array<{ left: number; right: number }> = [];
    state.bugs.forEach((bug) => drawBugSpeech(ctx, bug, state.elapsed, camera, bugLines, occupied));
  }
  ctx.restore();

  rect(ctx, 0, VIEW_HEIGHT - 8, VIEW_WIDTH, 8, palette.deep);
}

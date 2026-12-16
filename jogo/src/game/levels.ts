export type Rect = { x: number; y: number; w: number; h: number };
export type Point = { x: number; y: number };

export type LevelTheme = "city" | "metro" | "station";
export type BugSpecies = "crawler" | "runner" | "glitch";
export type Token = Point & { id: string };
export type Bug = Rect & {
  id: string;
  species: BugSpecies;
  minX: number;
  maxX: number;
  speed: number;
  direction: 1 | -1;
};

export type Level = {
  id: number;
  theme: LevelTheme;
  width: number;
  start: Point;
  exit: Rect;
  platforms: Rect[];
  hazards: Rect[];
  bugs: Bug[];
  tokens: Token[];
  checkpoints: Point[];
  storyX: number;
  signs: { x: number; y: number; text: string }[];
};

const ground = (x: number, w: number): Rect => ({ x, y: 460, w, h: 100 });
const ledge = (x: number, y: number, w: number): Rect => ({ x, y, w, h: 24 });
const cityFloor = [ground(0, 850), ground(940, 800), ground(1830, 690), ground(2610, 790)];
const metroFloor = [ground(0, 640), ground(730, 640), ground(1460, 700), ground(2250, 590), ground(2930, 570)];
const stationFloor = [ground(0, 720), ground(810, 620), ground(1530, 660), ground(2280, 540), ground(2910, 690)];

function groundBug(id: string, species: BugSpecies, floor: Rect, x: number, speed: number, direction: 1 | -1): Bug {
  const w = 36;
  const h = 32;
  return { id, species, x, y: floor.y - h, w, h, minX: floor.x, maxX: floor.x + floor.w - w, speed, direction };
}

const tokenRow = (stage: string, points: [number, number][]): Token[] => points.map(([x, y], index) => ({
  id: `${stage}-commit-${String(index + 1).padStart(2, "0")}`,
  x,
  y,
}));

export const levels: Level[] = [
  {
    id: 0,
    theme: "city",
    width: 3400,
    start: { x: 90, y: 410 },
    exit: { x: 3240, y: 366, w: 64, h: 94 },
    platforms: [
      ...cityFloor,
      ledge(420, 374, 170), ledge(690, 302, 120), ledge(1050, 354, 190),
      ledge(1370, 292, 150), ledge(1960, 364, 180), ledge(2250, 294, 150),
      ledge(2730, 368, 160), ledge(2980, 308, 140),
    ],
    hazards: [
      { x: 1590, y: 436, w: 48, h: 24 },
      { x: 2420, y: 436, w: 44, h: 24 },
    ],
    bugs: [
      groundBug("city-bug-01", "crawler", cityFloor[0]!, 290, 55, 1),
    ],
    tokens: tokenRow("city", [[260, 398], [480, 326], [740, 254], [1110, 306], [1435, 244], [2010, 316], [2310, 246], [2790, 320], [3035, 260]]),
    checkpoints: [{ x: 1680, y: 410 }],
    storyX: 1260,
    signs: [
      { x: 180, y: 406, text: "RN + TS" },
      { x: 1870, y: 406, text: "iOS / ANDROID" },
      { x: 3140, y: 406, text: "DEPLOY →" },
    ],
  },
  {
    id: 1,
    theme: "metro",
    width: 3500,
    start: { x: 90, y: 410 },
    exit: { x: 3330, y: 366, w: 64, h: 94 },
    platforms: [
      ...metroFloor,
      ledge(360, 350, 160), ledge(790, 354, 180), ledge(1100, 370, 160),
      ledge(1550, 350, 170), ledge(1810, 270, 160), ledge(2340, 360, 170),
      ledge(2555, 275, 140), ledge(3010, 350, 180),
    ],
    hazards: [
      { x: 1050, y: 432, w: 48, h: 28 },
    ],
    bugs: [
      groundBug("metro-bug-01", "runner", metroFloor[0]!, 300, 135, -1),
    ],
    tokens: tokenRow("metro", [[250, 398], [420, 302], [850, 306], [1160, 322], [1600, 302], [1890, 222], [2400, 312], [2610, 227], [3080, 302]]),
    checkpoints: [{ x: 1760, y: 410 }],
    storyX: 1375,
    signs: [
      { x: 170, y: 406, text: "LINHA LEGADO" },
      { x: 1510, y: 406, text: "SENTRY + FIREBASE" },
      { x: 2970, y: 406, text: "50K+ → 2K/DIA" },
    ],
  },
  {
    id: 2,
    theme: "station",
    width: 3600,
    start: { x: 90, y: 410 },
    exit: { x: 3420, y: 350, w: 70, h: 110 },
    platforms: [
      ...stationFloor,
      ledge(410, 360, 170), ledge(860, 356, 170), ledge(1190, 364, 160),
      ledge(1600, 350, 170), ledge(1920, 264, 170), ledge(2340, 352, 180), ledge(2530, 278, 130),
      ledge(2670, 220, 140), ledge(3000, 348, 160), ledge(3230, 270, 130),
    ],
    hazards: [
      { x: 3380, y: 432, w: 44, h: 28 },
    ],
    bugs: [
      groundBug("station-bug-01", "crawler", stationFloor[0]!, 290, 60, 1),
      groundBug("station-bug-02", "runner", stationFloor[1]!, 1100, 120, 1),
      groundBug("station-bug-03", "glitch", stationFloor[3]!, 2500, 170, -1),
      groundBug("station-bug-04", "crawler", stationFloor[4]!, 3100, 60, -1),
      groundBug("station-bug-05", "runner", stationFloor[4]!, 3310, 120, 1),
      groundBug("station-bug-06", "glitch", stationFloor[4]!, 3435, 170, -1),
    ],
    tokens: tokenRow("station", [[250, 398], [470, 312], [920, 308], [1240, 316], [1660, 302], [1980, 216], [2410, 304], [2720, 172], [3060, 300], [3280, 222]]),
    checkpoints: [{ x: 1810, y: 410 }, { x: 2760, y: 410 }],
    storyX: 1450,
    signs: [
      { x: 170, y: 406, text: "NODE / MYSQL" },
      { x: 1580, y: 406, text: "AI ASSISTED" },
      { x: 3170, y: 406, text: "READY TO SHIP" },
    ],
  },
];

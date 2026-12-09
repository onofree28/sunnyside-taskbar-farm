import {
  assets,
  ANIMAL_TYPES,
  CROPS_DATA,
  GOBLIN_ANIMS,
  HAIR_STYLES,
  HUMAN_ANIMS,
  SKELETON_ANIMS,
  drawStripFrame
} from './assets.js';
import { audio } from './audio.js';
import {
  DIFFICULTIES,
  SEASONS,
  UPGRADE_DEFS,
  getAnimalCost,
  getCropById,
  getHelperCost,
  getPlotCost,
  getUpgradeCost
} from './game.js';

export {
  DIFFICULTIES,
  SEASONS,
  UPGRADE_DEFS,
  getAnimalCost,
  getCropById,
  getHelperCost,
  getPlotCost,
  getUpgradeCost
};

const WORLD_W = 1420;
const WORLD_H = 980;
const MAX_PLOTS = 16; // 4x4 grid
const BASE_MAX_HELPERS = 6;

// Dedicated 2D zones across the valley
const ZONES = {
  windmill: { x: 145, y: 185 },
  cottage1: { x: 278, y: 195 },
  cottage2: { x: 412, y: 195 },
  well: { x: 535, y: 210 },
  campfire: { x: 615, y: 228 },
  crate: { x: 695, y: 226 },
  fieldOrigin: { x: 547, y: 382, cols: 4, spacingX: 62, spacingY: 54 },
  animalZones: {
    chicken: { x: 96, y: 352, w: 256, h: 160, label: 'Galinheiro', keeperUpgrade: 'keeperChicken', hair: 'longhair' },
    cow: { x: 96, y: 608, w: 256, h: 192, label: 'Pasto das Vacas', keeperUpgrade: 'keeperCow', hair: 'bowlhair' },
    sheep: { x: 448, y: 704, w: 256, h: 192, label: 'Aprisco das Ovelhas', keeperUpgrade: 'keeperSheep', hair: 'curlyhair' },
    pig: { x: 768, y: 704, w: 256, h: 192, label: 'Curral dos Porcos', keeperUpgrade: 'keeperPig', hair: 'shorthair' }
  },
  pond: { x: 1152, y: 448, rx: 122, ry: 90 },
  pier: { x: 1024, y: 448 }
};

// Warm wooden lampposts scattered across trails, gates, village and pier
const LAMPS = [
  { x: 215, y: 252 },
  { x: 350, y: 252 },
  { x: 485, y: 252 },
  { x: 655, y: 252 },
  { x: 845, y: 252 },
  { x: 274, y: 342 }, // Galinheiro gate
  { x: 274, y: 598 }, // Pasto das Vacas gate
  { x: 626, y: 694 }, // Aprisco das Ovelhas gate
  { x: 946, y: 694 }, // Curral dos Porcos gate
  { x: 960, y: 405 }, // Pond pier path
  { x: 690, y: 342 }  // Garden gate
];

const BORDER_TREES = [
  { x: 62, y: 115, type: 'tree_02', scale: 2.3 },
  { x: 140, y: 88, type: 'tree_01', scale: 2.2 },
  { x: 250, y: 82, type: 'tree_02', scale: 2.1 },
  { x: 485, y: 92, type: 'tree_01', scale: 2.3 },
  { x: 655, y: 88, type: 'tree_02', scale: 2.2 },
  { x: 830, y: 105, type: 'tree_01', scale: 2.2 },
  { x: 1030, y: 115, type: 'tree_02', scale: 2.3 },
  { x: 1240, y: 140, type: 'tree_01', scale: 2.3 },
  { x: 1345, y: 245, type: 'tree_02', scale: 2.2 },
  { x: 1355, y: 440, type: 'tree_01', scale: 2.3 },
  { x: 1335, y: 655, type: 'tree_02', scale: 2.2 },
  { x: 1245, y: 830, type: 'tree_01', scale: 2.3 },
  { x: 1095, y: 895, type: 'tree_02', scale: 2.2 },
  { x: 750, y: 925, type: 'tree_01', scale: 2.2 },
  { x: 400, y: 920, type: 'tree_02', scale: 2.2 },
  { x: 120, y: 890, type: 'tree_01', scale: 2.3 },
  { x: 56, y: 720, type: 'tree_02', scale: 2.2 },
  { x: 56, y: 485, type: 'tree_01', scale: 2.2 },
  { x: 58, y: 280, type: 'tree_02', scale: 2.1 }
];

const DECOR_MUSHROOMS = [
  { x: 96, y: 245, key: 'mushroom_red' },
  { x: 760, y: 155, key: 'mushroom_blue' },
  { x: 92, y: 830, key: 'mushroom_red' },
  { x: 745, y: 845, key: 'mushroom_blue2' },
  { x: 1265, y: 275, key: 'mushroom_red' },
  { x: 1155, y: 635, key: 'mushroom_blue3' }
];

const DECOR_PROPS = [
  { x: 590, y: 242, key: 'drop_wood', scale: 1.8 },
  { x: 642, y: 244, key: 'drop_wood', scale: 1.7 },
  { x: 98, y: 555, key: 'drop_rock', scale: 1.9 },
  { x: 935, y: 345, key: 'drop_rock', scale: 1.8 },
  { x: 1270, y: 555, key: 'drop_rock', scale: 2.0 },
  { x: 412, y: 765, key: 'drop_rock', scale: 1.7 }
];

const BERRY_BUSHES = [
  { x: 108, y: 278 },
  { x: 472, y: 175 },
  { x: 762, y: 225 },
  { x: 938, y: 215 },
  { x: 368, y: 515 },
  { x: 855, y: 535 },
  { x: 1110, y: 615 },
  { x: 365, y: 845 }
];

const TREE_STUMPS = [
  { x: 190, y: 138 },
  { x: 560, y: 145 },
  { x: 878, y: 162 },
  { x: 1165, y: 242 },
  { x: 105, y: 518 },
  { x: 745, y: 760 },
  { x: 1085, y: 745 }
];

const MEADOW_FLOWERS = Array.from({ length: 44 }, (_, i) => ({
  x: 85 + ((i * 197) % (WORLD_W - 170)),
  y: 110 + ((i * 139) % (WORLD_H - 190)),
  kind: i % 3
}));

// Precomputed 2D tile grid (32px tiles, 45x31) for seamless 90-degree autotiled dirt roads & garden!
const GRID_COLS = Math.ceil(WORLD_W / 32);
const GRID_ROWS = Math.ceil(WORLD_H / 32);
const DIRT_GRID = Array.from({ length: GRID_ROWS }, () => new Uint8Array(GRID_COLS));
function markDirtRect(c0, r0, w, h) {
  for (let r = r0; r < r0 + h; r++) {
    for (let c = c0; c < c0 + w; c++) {
      if (r >= 0 && r < GRID_ROWS && c >= 0 && c < GRID_COLS) DIRT_GRID[r][c] = 1;
    }
  }
}
markDirtRect(4, 8, 27, 2);   // Main east-west village road (r8..r9)
markDirtRect(6, 10, 2, 1);   // Spur straight into Galinheiro gate (c6..c7 -> r11)
markDirtRect(12, 10, 2, 11); // West-center north-south avenue (c12..c13, r10..r20)
markDirtRect(6, 17, 6, 1);   // Branch toward Pasto das Vacas (c6..c11, r17)
markDirtRect(6, 18, 2, 1);   // Spur straight into Pasto das Vacas gate (c6..c7 -> r19)
markDirtRect(12, 19, 17, 2); // South avenue (c12..c28, r19..r20)
markDirtRect(17, 21, 2, 1);  // Spur straight into Aprisco das Ovelhas gate (c17..c18 -> r22)
markDirtRect(27, 21, 2, 1);  // Spur straight into Curral dos Porcos gate (c27..c28 -> r22)
markDirtRect(29, 10, 2, 5);  // East path down toward Pond (c29..c30, r10..r14)
markDirtRect(31, 13, 1, 2);  // Short pier approach (c31, r13..r14)
markDirtRect(19, 10, 2, 1);  // Spur straight into 4x4 Garden gate (c19..c20 -> r11)
markDirtRect(16, 11, 8, 7);  // 4x4 Garden earth patch (c16..c23, r11..r17)

function isDirtTile(c, r) {
  if (r < 0 || r >= GRID_ROWS || c < 0 || c >= GRID_COLS) return false;
  return DIRT_GRID[r][c] === 1;
}

export class MobileFarmGame {
  constructor(canvas, state, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.state = state;
    this.callbacks = callbacks;

    this.viewW = window.innerWidth;
    this.viewH = window.innerHeight;
    this.zoom = 1.0;
    this.camX = 0;
    this.camY = 0;

    this.time = 0;
    this.plots = [];
    this.workers = [];
    this.keepers = [];
    this.animals = [];
    this.drops = [];
    this.particles = [];
    this.floatingTexts = [];
    this.birds = [];
    this.fireflies = [];
    this.raindrops = [];
    this.snowflakes = [];
    this.visitors = [];
    this.shootingStars = [];
    this.starCooldown = 6;

    // Traveling Merchant & temporary event buffs
    this.merchant = null;
    this.merchantCooldown = 45;
    this.buffs = {
      frenzyTimer: 0,      // 3x gold for 120s
      blessingTimer: 0,    // 2.5x growth + watered for 90s
      goldenCharges: 0     // next N planted crops guaranteed golden
    };

    this.raidCooldown = 44;
    this.dayTime = 45;
    this.seasonTimer = 210;
    this.isRaining = false;
    this.rainTimer = 95 + Math.random() * 60;
    this.cottageBuildTimer = 0;
    this.constructions = [];
    this.damagedStructures = {};
    this.crateContents = [];
    this.crateTosses = [];
    this.crateBounce = 0;
    this.restedBuffTimer = 0;

    // Resource stock (safe for existing saves)
    this.state.wood = this.state.wood || 0;
    this.state.stone = this.state.stone || 0;

    // Bosque do Lenhador (NE Grove above the lake — 6 regenerating trees)
    this.woodNodes = [
      { id: 0, x: 1038, y: 185, type: 'tree_01', hp: 100, state: 'ready', regenTimer: 0, regenDuration: 28, shake: 0 },
      { id: 1, x: 1126, y: 170, type: 'tree_02', hp: 100, state: 'ready', regenTimer: 0, regenDuration: 28, shake: 0 },
      { id: 2, x: 1218, y: 192, type: 'tree_01', hp: 100, state: 'ready', regenTimer: 0, regenDuration: 28, shake: 0 },
      { id: 3, x: 1072, y: 266, type: 'tree_02', hp: 100, state: 'ready', regenTimer: 0, regenDuration: 28, shake: 0 },
      { id: 4, x: 1168, y: 262, type: 'tree_01', hp: 100, state: 'ready', regenTimer: 0, regenDuration: 28, shake: 0 },
      { id: 5, x: 1268, y: 274, type: 'tree_02', hp: 100, state: 'ready', regenTimer: 0, regenDuration: 28, shake: 0 }
    ];

    // Pedreira / Mina (SE Quarry below the lake — 6 regenerating rock/ore nodes)
    this.stoneNodes = [
      { id: 0, x: 1082, y: 660, hp: 100, state: 'ready', regenTimer: 0, regenDuration: 32, isRich: true, shake: 0 },
      { id: 1, x: 1164, y: 646, hp: 100, state: 'ready', regenTimer: 0, regenDuration: 32, isRich: false, shake: 0 },
      { id: 2, x: 1248, y: 668, hp: 100, state: 'ready', regenTimer: 0, regenDuration: 32, isRich: false, shake: 0 },
      { id: 3, x: 1098, y: 748, hp: 100, state: 'ready', regenTimer: 0, regenDuration: 32, isRich: false, shake: 0 },
      { id: 4, x: 1190, y: 760, hp: 100, state: 'ready', regenTimer: 0, regenDuration: 32, isRich: true, shake: 0 },
      { id: 5, x: 1276, y: 746, hp: 100, state: 'ready', regenTimer: 0, regenDuration: 32, isRich: false, shake: 0 }
    ];

    // Dedicated Lumberjack & Miner workers (activated when upgrades are bought)
    this.lumberjack = {
      x: 1120, y: 230, facingLeft: false, anim: 'idle', animTime: 0,
      home: ZONES.cottage1, resting: false, targetNode: null, hitFxTimer: 0
    };
    this.miner = {
      x: 1160, y: 710, facingLeft: false, anim: 'idle', animTime: 0,
      home: ZONES.cottage2, resting: false, targetNode: null, hitFxTimer: 0
    };
    this.wasNight = false;

    this.market = { hotCropId: null, coldCropId: null, timer: 130 };
    this.pomodoro = { active: false, remainingSec: 0, totalSec: 0 };

    this.guard = {
      x: 680,
      y: 315,
      facingLeft: false,
      anim: 'idle',
      animTime: 0,
      targetX: null,
      targetY: null,
      waitTimer: 1.2,
      attackCooldown: 0
    };

    this.fisher = {
      state: 'casting',
      anim: 'casting',
      animTime: 0,
      timer: 1.4,
      biteBonusWindow: false
    };
    this.ducks = [
      { x: ZONES.pond.x + 15, y: ZONES.pond.y - 10, tx: ZONES.pond.x + 50, ty: ZONES.pond.y + 15, facingLeft: false, animTime: 0 },
      { x: ZONES.pond.x - 25, y: ZONES.pond.y + 24, tx: ZONES.pond.x + 30, ty: ZONES.pond.y - 20, facingLeft: true, animTime: 2 }
    ];

    this.rollMarket();
    this.ensureQuest();
    this.resize();
    this.syncEntitiesFromState();
    this.centerCamera();
  }

  getMinZoom() {
    return Math.max(0.75, this.viewW / WORLD_W, this.viewH / WORLD_H);
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.viewW = window.innerWidth;
    this.viewH = window.innerHeight;
    this.canvas.width = Math.floor(this.viewW * dpr);
    this.canvas.height = Math.floor(this.viewH * dpr);
    this.canvas.style.width = `${this.viewW}px`;
    this.canvas.style.height = `${this.viewH}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
    const minZ = this.getMinZoom();
    if (this.zoom < minZ) this.zoom = minZ;
    this.clampCamera();
  }

  centerCamera() {
    this.zoom = Math.max(0.95, this.getMinZoom());
    const focusX = 630;
    const focusY = 470;
    this.camX = focusX - this.viewW / (2 * this.zoom);
    this.camY = focusY - this.viewH / (2 * this.zoom);
    this.clampCamera();
  }

  clampCamera() {
    const visibleW = this.viewW / this.zoom;
    const visibleH = this.viewH / this.zoom;
    this.camX = Math.max(0, Math.min(Math.max(0, WORLD_W - visibleW), this.camX));
    this.camY = Math.max(0, Math.min(Math.max(0, WORLD_H - visibleH), this.camY));
  }

  panCamera(dxScreen, dyScreen) {
    this.camX += dxScreen / this.zoom;
    this.camY += dyScreen / this.zoom;
    this.clampCamera();
  }

  setZoom(nextZoom, pivotScreenX = this.viewW / 2, pivotScreenY = this.viewH / 2) {
    const minZ = this.getMinZoom();
    const clamped = Math.max(minZ, Math.min(Math.max(1.75, minZ + 0.6), nextZoom));
    const worldBeforeX = this.camX + pivotScreenX / this.zoom;
    const worldBeforeY = this.camY + pivotScreenY / this.zoom;
    this.zoom = clamped;
    this.camX = worldBeforeX - pivotScreenX / this.zoom;
    this.camY = worldBeforeY - pivotScreenY / this.zoom;
    this.clampCamera();
  }

  screenToWorld(sx, sy) {
    return {
      x: this.camX + sx / this.zoom,
      y: this.camY + sy / this.zoom
    };
  }

  vibrate(pattern) {
    if (navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch { /* ignore */ }
    }
  }

  // --- Shared Progression Helpers ---
  getDifficulty() {
    return DIFFICULTIES[this.state.difficulty] || DIFFICULTIES.normal;
  }

  getSeason() {
    const idx = ((this.state.seasonIndex || 0) % SEASONS.length + SEASONS.length) % SEASONS.length;
    return SEASONS[idx];
  }

  getMaxPlotsForWidth() { return MAX_PLOTS; }
  getMaxHelpers() { return BASE_MAX_HELPERS + (this.state.upgrades.cottage ? 2 : 0); }

  getClickDamage() {
    return 2 + Math.floor((this.state.level - 1) / 2) + (this.state.upgrades.guard || 0) + (this.state.prestigeCount || 0);
  }

  getPrestigeStarsPreview() {
    const earned = this.state.totalGoldEarned || 0;
    const lvl = this.state.level || 1;
    if (lvl < 12 && earned < 45000) return 0;
    return Math.max(1, Math.floor(Math.sqrt(earned / 22000) + Math.max(0, lvl - 10) * 0.4));
  }

  canPrestige() { return this.getPrestigeStarsPreview() > 0; }
  getPrestigeGoldMultiplier() { return 1 + (this.state.prestigeStars || 0) * 0.2; }
  getPrestigeGrowthMultiplier() { return 1 + (this.state.prestigeStars || 0) * 0.08; }

  getGrowthMultiplier() {
    const base = 1 + (this.state.upgrades.growthSpeed || 0) * 0.12;
    const mill = this.state.upgrades.windmill ? 1.2 : 1;
    const rain = this.isRaining ? 1.3 : 1;
    const focus = this.pomodoro.active ? 1.6 : 1;
    const blessing = this.buffs.blessingTimer > 0 ? 2.5 : 1;
    const season = this.getSeason().growthMult;
    return base * mill * rain * focus * blessing * season * this.getPrestigeGrowthMultiplier();
  }

  getValueMultiplier() {
    const base = 1 + (this.state.upgrades.harvestValue || 0) * 0.15;
    const mill = this.state.upgrades.windmill ? 1.2 : 1;
    const levelBonus = 1 + (this.state.level - 1) * 0.03;
    const focus = this.pomodoro.active ? 1.6 : 1;
    const frenzy = this.buffs.frenzyTimer > 0 ? 3.0 : 1;
    const diff = this.getDifficulty().rewardMult;
    return base * mill * levelBonus * focus * frenzy * diff * this.getPrestigeGoldMultiplier();
  }

  getWorkerSpeed() {
    const focus = this.pomodoro.active ? 1.2 : 1;
    const rested = this.restedBuffTimer > 0 ? 1.2 : 1;
    return 76 * (1 + (this.state.upgrades.workerSpeed || 0) * 0.1) * focus * rested;
  }

  getXpForNextLevel() {
    return Math.round(90 * Math.pow(1.52, this.state.level - 1));
  }

  getNightFactor() {
    if (!this.state.settings.weatherEnabled) return 0;
    const phase = (this.dayTime % 360) / 360;
    if (phase < 0.55) return 0;
    if (phase < 0.68) return (phase - 0.55) / 0.13;
    if (phase < 0.88) return 1;
    return 1 - (phase - 0.88) / 0.12;
  }

  isRestTime() {
    return this.state.settings.weatherEnabled && !this.pomodoro.active && this.getNightFactor() > 0.72;
  }

  rollMarket() {
    const pool = this.state.unlockedCrops.length >= 2
      ? [...this.state.unlockedCrops]
      : CROPS_DATA.slice(0, 4).map((c) => c.id);
    const hotCropId = pool[Math.floor(Math.random() * pool.length)];
    const rem = pool.filter((id) => id !== hotCropId);
    const coldCropId = rem.length ? rem[Math.floor(Math.random() * rem.length)] : null;
    this.market = { hotCropId, coldCropId, timer: 135 };
  }

  getCropMarketMultiplier(cropId) {
    let mult = 1.0;
    if (this.market.hotCropId === cropId) mult *= 1.5;
    else if (this.market.coldCropId === cropId) mult *= 0.8;
    const season = this.getSeason();
    if (season.bonusCrops.includes(cropId)) mult *= season.bonusCropMult;
    return mult;
  }

  getSeedPlantCost(cropId) {
    const diff = this.getDifficulty();
    if (diff.seedFeeRate <= 0) return 0;
    const crop = getCropById(cropId);
    if (crop.id === 'wheat') return 0;
    return Math.max(1, Math.round(crop.value * diff.seedFeeRate));
  }

  pickNextCropId() {
    let chosen = this.state.selectedCropId || 'wheat';
    if (this.state.mixMode && this.state.unlockedCrops.length > 1) {
      chosen = this.state.unlockedCrops[Math.floor(Math.random() * this.state.unlockedCrops.length)];
    }
    const fee = this.getSeedPlantCost(chosen);
    if (fee > 0 && this.state.gold < fee) return 'wheat';
    return chosen;
  }

  paySeedCost(cropId) {
    const fee = this.getSeedPlantCost(cropId);
    if (fee <= 0) return true;
    if (this.state.gold >= fee) {
      this.state.gold -= fee;
      this.notifyStateChange();
      return true;
    }
    return false;
  }

  rollGolden() {
    if (this.buffs.goldenCharges > 0) {
      this.buffs.goldenCharges -= 1;
      this.notifyStateChange();
      return true;
    }
    const base = this.pomodoro.active ? 0.11 : 0.06;
    const seasonBonus = this.getSeason().goldenBonus || 0;
    const prestigeBonus = Math.min(0.2, (this.state.prestigeCount || 0) * 0.03);
    return Math.random() < base + seasonBonus + prestigeBonus;
  }

  syncEntitiesFromState() {
    const f = ZONES.fieldOrigin;
    const targetPlots = Math.min(this.state.plotCount, MAX_PLOTS);
    while (this.plots.length < targetPlots) {
      const idx = this.plots.length;
      const col = idx % f.cols;
      const row = Math.floor(idx / f.cols);
      this.plots.push({
        id: idx,
        x: f.x + col * f.spacingX,
        y: f.y + row * f.spacingY,
        state: idx < 3 ? 'growing' : 'empty',
        cropId: 'wheat',
        progress: idx < 3 ? 0.25 + idx * 0.22 : 0,
        watered: idx < 3,
        isGolden: false,
        claimedBy: null
      });
    }

    const targetHelpers = Math.min(this.state.helperCount, this.getMaxHelpers());
    while (this.workers.length < targetHelpers) {
      const idx = this.workers.length;
      const home = idx % 2 === 0 ? ZONES.cottage1 : ZONES.cottage2;
      this.workers.push({
        id: idx,
        hair: HAIR_STYLES[idx % HAIR_STYLES.length],
        home,
        x: ZONES.crate.x + 25 + (idx % 3) * 30,
        y: ZONES.crate.y + 42 + Math.floor(idx / 3) * 26,
        facingLeft: false,
        state: 'idle',
        anim: 'idle',
        animTime: Math.random() * 5,
        resting: false,
        targetPlot: null,
        taskType: null,
        actionTimer: 0,
        carryingCrop: null,
        carryingGolden: false,
        wanderX: null,
        wanderY: null,
        idleTimer: 0.4 + Math.random() * 1.2,
        expression: null,
        expressionTimer: 0
      });
    }

    // Sync dedicated animals into their OWN species sector!
    for (const def of ANIMAL_TYPES) {
      const zone = ZONES.animalZones[def.id];
      const targetCount = this.state.animals[def.id] || 0;
      const existing = this.animals.filter((a) => a.type === def.id).length;
      for (let i = existing; i < targetCount; i++) {
        this.animals.push({
          id: `${def.id}_${i}_${Math.random().toString(36).slice(2, 6)}`,
          type: def.id,
          def,
          zone,
          x: zone.x + 34 + Math.random() * (zone.w - 68),
          y: zone.y + 52 + Math.random() * (zone.h - 74),
          facingLeft: Math.random() < 0.5,
          targetX: null,
          targetY: null,
          waitTimer: 1 + Math.random() * 3,
          dropTimer: def.interval * (0.4 + Math.random() * 0.6),
          animTime: Math.random() * 4,
          loveTimer: 0
        });
      }
    }

    // Sync dedicated sector keepers (1 per unlocked keeper upgrade)
    for (const [sectorId, zone] of Object.entries(ZONES.animalZones)) {
      const unlocked = Boolean(this.state.upgrades[zone.keeperUpgrade]);
      const exists = this.keepers.some((k) => k.sectorId === sectorId);
      if (unlocked && !exists) {
        this.keepers.push({
          sectorId,
          zone,
          hair: zone.hair,
          home: sectorId === 'chicken' || sectorId === 'cow' ? ZONES.cottage1 : ZONES.cottage2,
          x: zone.x + zone.w / 2,
          y: zone.y + zone.h / 2,
          facingLeft: false,
          state: 'idle',
          anim: 'idle',
          animTime: Math.random() * 4,
          resting: false,
          targetX: null,
          targetY: null,
          targetDrop: null,
          targetAnimal: null,
          actionTimer: 0,
          waitTimer: 1.0,
          expression: null,
          expressionTimer: 0
        });
      }
    }
  }

  // --- Quests, Pomodoro, Offline, Actions ---
  ensureQuest() {
    if (this.state.quest && this.state.quest.target > 0) return;
    this.state.quest = this.generateQuest();
  }

  generateQuest() {
    const lvl = this.state.level || 1;
    const pool = ['harvest', 'drops', 'gold', 'wood', 'stone'];
    if (this.state.upgrades.pond) pool.push('fish');
    if (this.state.settings.goblinEnabled && this.state.difficulty !== 'zen') pool.push('scare');
    const type = pool[Math.floor(Math.random() * pool.length)];
    const rewardMult = (1 + (lvl - 1) * 0.35) * this.getDifficulty().rewardMult;

    if (type === 'wood') {
      const target = 8 + Math.min(24, lvl * 2);
      return { type, title: `Colete ${target} Lenha no Bosque`, progress: 0, target, rewardGold: Math.round(70 * rewardMult), rewardXp: Math.round(32 * rewardMult) };
    }
    if (type === 'stone') {
      const target = 8 + Math.min(24, lvl * 2);
      return { type, title: `Minere ${target} Pedra na Pedreira`, progress: 0, target, rewardGold: Math.round(80 * rewardMult), rewardXp: Math.round(36 * rewardMult) };
    }

    if (type === 'harvest') {
      const target = 6 + Math.min(18, lvl * 2);
      return { type, title: `Colha ${target} plantações`, progress: 0, target, rewardGold: Math.round(55 * rewardMult), rewardXp: Math.round(28 * rewardMult) };
    }
    if (type === 'drops') {
      const target = 3 + Math.min(8, Math.floor(lvl / 2));
      return { type, title: `Recolha ${target} drops`, progress: 0, target, rewardGold: Math.round(65 * rewardMult), rewardXp: Math.round(30 * rewardMult) };
    }
    if (type === 'fish') {
      const target = 3 + Math.min(6, Math.floor(lvl / 2));
      return { type, title: `Pesque ${target} peixes`, progress: 0, target, rewardGold: Math.round(85 * rewardMult), rewardXp: Math.round(38 * rewardMult) };
    }
    if (type === 'scare') {
      const target = this.state.difficulty === 'challenge' ? 2 : 1;
      return { type, title: `Derrote ${target} invasor${target > 1 ? 'es' : ''}`, progress: 0, target, rewardGold: Math.round(80 * rewardMult), rewardXp: Math.round(38 * rewardMult) };
    }
    const targetGold = Math.round(90 * rewardMult);
    return { type: 'gold', title: `Ganhe ${targetGold}g na fazenda`, progress: 0, target: targetGold, rewardGold: Math.round(60 * rewardMult), rewardXp: Math.round(30 * rewardMult) };
  }

  recordQuestProgress(type, amount = 1) {
    const q = this.state.quest;
    if (!q || q.type !== type || q.progress >= q.target) return;
    const wasReady = q.progress >= q.target;
    q.progress = Math.min(q.target, q.progress + amount);
    if (!wasReady && q.progress >= q.target) {
      audio.playQuestComplete();
      this.vibrate([15, 25, 20]);
      if (this.callbacks.onToast) this.callbacks.onToast(`Pedido concluído! Resgate +${q.rewardGold}g.`);
    }
    this.notifyStateChange();
  }

  isQuestReady() {
    const q = this.state.quest;
    return Boolean(q && q.progress >= q.target);
  }

  claimQuest() {
    const q = this.state.quest;
    if (!q || q.progress < q.target) return false;
    this.state.questsCompleted = (this.state.questsCompleted || 0) + 1;
    this.addGold(q.rewardGold, ZONES.crate.x, ZONES.crate.y - 36);
    this.addXp(q.rewardXp);
    this.state.quest = this.generateQuest();
    audio.playUpgrade();
    this.notifyStateChange();
    return true;
  }

  startPomodoro(minutes = 25) {
    this.pomodoro = { active: true, totalSec: minutes * 60, remainingSec: minutes * 60 };
    audio.playUpgrade();
    if (this.callbacks.onToast) this.callbacks.onToast(`Modo Foco (${minutes}m): produção 2× ativada!`);
    this.notifyStateChange();
  }

  stopPomodoro() {
    this.pomodoro.active = false;
    this.pomodoro.remainingSec = 0;
    this.notifyStateChange();
  }

  applyOfflineProgress() {
    const now = Date.now();
    const last = this.state.lastSavedAt || now;
    const elapsedSec = Math.min(8 * 3600, Math.max(0, (now - last) / 1000));
    if (elapsedSec < 45) return null;

    const crop = getCropById(this.state.selectedCropId);
    const cottageBonus = this.state.upgrades.cottage ? 1.3 : 1;
    const cyclesPerPlot = (elapsedSec * this.getGrowthMultiplier()) / (crop.growTime + 5);
    const efficiency = Math.min(1, 0.35 + this.state.helperCount * 0.16);
    const goldGained = Math.max(1, Math.round(cyclesPerPlot * this.state.plotCount * crop.value * this.getValueMultiplier() * efficiency * 0.55 * cottageBonus));
    const xpGained = Math.max(1, Math.round(goldGained * 0.45));
    this.addGold(goldGained);
    this.addXp(xpGained);
    return { elapsedSec: Math.round(elapsedSec), goldGained, xpGained };
  }

  addGold(amount, x = null, y = null, isGolden = false) {
    if (amount <= 0) return;
    this.state.gold += amount;
    this.state.totalGoldEarned += amount;
    this.state.lifetimeGold = (this.state.lifetimeGold || 0) + amount;
    if (x !== null && y !== null) {
      this.spawnFloatingText(isGolden ? `★ +${amount}g` : `+${amount}g`, x, y, isGolden ? '#fff07c' : '#ffd966');
    }
    this.recordQuestProgress('gold', amount);
    this.notifyStateChange();
  }

  addXp(amount) {
    if (amount <= 0) return;
    this.state.xp += amount;
    let leveledUp = false;
    let bossMilestone = false;
    while (this.state.xp >= this.getXpForNextLevel()) {
      this.state.xp -= this.getXpForNextLevel();
      this.state.level += 1;
      leveledUp = true;
      if (this.state.level % 5 === 0) bossMilestone = true;
    }
    if (leveledUp) {
      audio.playUpgrade();
      this.spawnFloatingText(`Nível ${this.state.level}!`, ZONES.crate.x, ZONES.crate.y - 45, '#a8f084');
      if (bossMilestone && this.state.difficulty !== 'zen' && this.state.settings.goblinEnabled) {
        this.spawnBossRaid();
      }
    }
    this.notifyStateChange();
  }

  notifyStateChange() {
    if (this.callbacks.onStateChange) this.callbacks.onStateChange(this.state);
  }

  spawnFloatingText(text, x, y, color = '#fff7d6') {
    this.floatingTexts.push({ text, x, y, vy: -24, life: 1.3, maxLife: 1.3, color });
  }

  spawnParticles(x, y, color, count = 6) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 22 + Math.random() * 44;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 18,
        size: 2.5 + Math.random() * 2.5,
        color,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8
      });
    }
  }

  spawnDrop(x, y, spriteKey, value, dropKind = 'animal', sectorId = null) {
    this.drops.push({
      x, y: y - 8,
      vx: (Math.random() - 0.5) * 30,
      vy: -54 - Math.random() * 20,
      floorY: y + 6,
      spriteKey, value, dropKind, sectorId,
      age: 0,
      bobOffset: Math.random() * Math.PI * 2
    });
  }

  setDifficulty(diffId) {
    if (!DIFFICULTIES[diffId]) return;
    this.state.difficulty = diffId;
    if (diffId === 'zen') {
      this.visitors.forEach((v) => { v.state = 'flee'; });
      this.plots.forEach((p) => { if (p.state === 'weed') p.state = 'empty'; });
    }
    this.notifyStateChange();
  }

  setMixMode(enabled) {
    this.state.mixMode = Boolean(enabled);
    this.notifyStateChange();
  }

  selectCrop(cropId) {
    if (!this.state.unlockedCrops.includes(cropId)) return false;
    this.state.selectedCropId = cropId;
    this.state.mixMode = false;
    this.notifyStateChange();
    return true;
  }

  unlockCrop(cropId) {
    const def = getCropById(cropId);
    if (!def || this.state.unlockedCrops.includes(cropId)) return false;
    if (this.state.gold < def.unlockCost) return false;
    this.state.gold -= def.unlockCost;
    this.state.unlockedCrops.push(cropId);
    this.state.selectedCropId = cropId;
    audio.playUpgrade();
    this.notifyStateChange();
    return true;
  }

  getUpgradeMaterialCost(def, curLevel) {
    const scale = 1 + curLevel * 0.7;
    return {
      wood: def.woodCost ? Math.round(def.woodCost * scale) : 0,
      stone: def.stoneCost ? Math.round(def.stoneCost * scale) : 0
    };
  }

  buyUpgrade(upgradeId) {
    const def = UPGRADE_DEFS.find((u) => u.id === upgradeId);
    if (!def) return false;
    const cur = this.state.upgrades[upgradeId] || 0;
    if (cur >= def.max) return false;
    const cost = getUpgradeCost(def, cur, this.state.prestigeCount || 0);
    const mat = this.getUpgradeMaterialCost(def, cur);
    if (this.state.gold < cost) return false;
    if ((this.state.wood || 0) < mat.wood) return false;
    if ((this.state.stone || 0) < mat.stone) return false;
    this.state.gold -= cost;
    this.state.wood = (this.state.wood || 0) - mat.wood;
    this.state.stone = (this.state.stone || 0) - mat.stone;
    this.state.upgrades[upgradeId] = cur + 1;
    audio.playUpgrade();
    this.syncEntitiesFromState();

    if (upgradeId === 'windmill') {
      this.startConstruction('windmill', ZONES.windmill.x, ZONES.windmill.y - 26, 68, 86, 6);
    }
    if (upgradeId === 'cottage') {
      this.startConstruction('cottage', ZONES.cottage2.x, ZONES.cottage2.y - 28, 84, 78, 6);
    }
    if (upgradeId === 'pond') {
      this.startConstruction('pond', ZONES.pond.x, ZONES.pond.y, 240, 176, 6);
    }
    if (upgradeId === 'guard') this.spawnParticles(this.guard.x, this.guard.y - 16, '#a8dadc', 14);
    if (upgradeId === 'lumberjack') this.spawnParticles(this.lumberjack.x, this.lumberjack.y - 16, '#c68b59', 14);
    if (upgradeId === 'miner') this.spawnParticles(this.miner.x, this.miner.y - 16, '#adb5bd', 14);
    if (upgradeId.startsWith('keeper')) {
      const k = this.keepers.find((kp) => kp.zone.keeperUpgrade === upgradeId);
      if (k) this.spawnParticles(k.x, k.y - 16, '#ffd966', 14);
    }
    this.notifyStateChange();
    return true;
  }

  getResourceSellPrice(kind) {
    const base = kind === 'stone' ? 8 : 6;
    return Math.max(1, Math.round(base * this.getValueMultiplier()));
  }

  sellResource(kind, amount = 10) {
    const key = kind === 'stone' ? 'stone' : 'wood';
    const have = this.state[key] || 0;
    const qty = Math.min(have, amount);
    if (qty <= 0) return false;
    this.state[key] = have - qty;
    const total = qty * this.getResourceSellPrice(key);
    this.addGold(total, ZONES.crate.x, ZONES.crate.y - 28, false);
    audio.playCoin();
    this.notifyStateChange();
    return true;
  }

  startConstruction(id, x, y, w, h, duration = 6) {
    this.constructions = this.constructions.filter((c) => c.id !== id);
    this.constructions.push({ id, x, y, w, h, progress: 0, duration });
  }

  getConstruction(id) {
    return this.constructions.find((c) => c.id === id) || null;
  }

  buyPlot() {
    if (this.state.plotCount >= MAX_PLOTS) return false;
    const cost = getPlotCost(this.state.plotCount, this.state.prestigeCount || 0);
    if (this.state.gold < cost) return false;
    this.state.gold -= cost;
    this.state.plotCount += 1;
    this.syncEntitiesFromState();
    const newest = this.plots[this.plots.length - 1];
    if (newest) this.spawnParticles(newest.x, newest.y, '#c58c58', 10);
    audio.playUpgrade();
    this.notifyStateChange();
    return true;
  }

  buyHelper() {
    if (this.state.helperCount >= this.getMaxHelpers()) return false;
    const cost = getHelperCost(this.state.helperCount, this.state.prestigeCount || 0);
    if (this.state.gold < cost) return false;
    this.state.gold -= cost;
    this.state.helperCount += 1;
    this.syncEntitiesFromState();
    const newest = this.workers[this.workers.length - 1];
    if (newest) this.spawnParticles(newest.x, newest.y - 16, '#ffd966', 12);
    audio.playUpgrade();
    this.notifyStateChange();
    return true;
  }

  buyAnimal(typeId) {
    const def = ANIMAL_TYPES.find((a) => a.id === typeId);
    if (!def) return false;
    const owned = this.state.animals[typeId] || 0;
    if (owned >= 4) return false;
    const cost = getAnimalCost(def, owned, this.state.prestigeCount || 0);
    if (this.state.gold < cost) return false;
    this.state.gold -= cost;
    this.state.animals[typeId] = owned + 1;
    this.syncEntitiesFromState();
    audio.playPet();
    this.notifyStateChange();
    return true;
  }

  performPrestige() {
    const gainedStars = this.getPrestigeStarsPreview();
    if (gainedStars <= 0) return false;

    const nextPrestige = (this.state.prestigeCount || 0) + 1;
    const nextStars = (this.state.prestigeStars || 0) + gainedStars;
    const startingPlots = Math.min(9, 5 + Math.min(4, nextPrestige));
    const startingGold = 35 + nextPrestige * 25;

    this.state.prestigeCount = nextPrestige;
    this.state.prestigeStars = nextStars;
    this.state.gold = startingGold;
    this.state.totalGoldEarned = startingGold;
    this.state.xp = 0;
    this.state.level = 1;
    this.state.selectedCropId = 'wheat';
    this.state.mixMode = false;
    this.state.unlockedCrops = ['wheat'];
    this.state.plotCount = startingPlots;
    this.state.helperCount = 1;
    this.state.upgrades = {
      growthSpeed: 0, harvestValue: 0, workerSpeed: 0, autoCollect: 0,
      windmill: 0, cottage: 0, pond: 0, guard: 0,
      keeperChicken: 0, keeperCow: 0, keeperSheep: 0, keeperPig: 0
    };
    this.state.animals = { chicken: 1, cow: 0, sheep: 0, pig: 0 };
    this.state.quest = null;

    this.plots = [];
    this.workers = [];
    this.keepers = [];
    this.animals = [];
    this.drops = [];
    this.visitors = [];
    this.raidCooldown = 38;
    this.ensureQuest();
    this.rollMarket();
    this.syncEntitiesFromState();

    audio.playGolden();
    this.vibrate([25, 40, 50]);
    if (this.callbacks.onToast) this.callbacks.onToast(`⭐ Temporada ${nextPrestige + 1}! +${gainedStars}⭐`);
    this.notifyStateChange();
    return true;
  }

  setGoblinEnabled(enabled) {
    this.state.settings.goblinEnabled = Boolean(enabled);
    if (!enabled) this.visitors.forEach((v) => { v.state = 'flee'; });
    this.notifyStateChange();
  }

  setWeatherEnabled(enabled) {
    this.state.settings.weatherEnabled = Boolean(enabled);
    if (!enabled) {
      this.isRaining = false;
      this.raindrops = [];
      this.snowflakes = [];
      this.fireflies = [];
      this.workers.forEach((w) => { w.resting = false; });
      this.keepers.forEach((k) => { k.resting = false; });
    }
    this.notifyStateChange();
  }

  // --- 2D Simulation Update ---
  update(dt) {
    const cdt = Math.min(dt, 0.1);
    this.time += cdt;
    if (this.cottageBuildTimer > 0) this.cottageBuildTimer = Math.max(0, this.cottageBuildTimer - cdt);
    if (this.restedBuffTimer > 0) this.restedBuffTimer = Math.max(0, this.restedBuffTimer - cdt);

    // Advance active construction blueprints
    for (let i = this.constructions.length - 1; i >= 0; i--) {
      const c = this.constructions[i];
      c.progress += cdt / c.duration;
      if (Math.random() < cdt * 5) {
        this.spawnParticles(c.x + (Math.random() - 0.5) * c.w * 0.6, c.y + (Math.random() - 0.5) * 20, '#f4d58d', 1);
      }
      if (c.progress >= 1) {
        this.constructions.splice(i, 1);
        audio.playUpgrade();
        this.spawnParticles(c.x, c.y, '#ffe066', 18);
        this.spawnFloatingText('Construído!', c.x, c.y - 24, '#a8f084');
      }
    }

    const restingNow = this.isRestTime();
    if (this.wasNight && !restingNow) {
      this.restedBuffTimer = 75;
      for (const w of this.workers) {
        w.expression = 'expr_love';
        w.expressionTimer = 2.6;
      }
      if (this.callbacks.onToast) this.callbacks.onToast('☀️ Amanheceu! Fazendeiros descansados (+25% velocidade).');
    }
    this.wasNight = restingNow;

    this.updatePomodoro(cdt);
    this.updateSeasonAndMarket(cdt);
    this.updateWeather(cdt);
    this.updatePlots(cdt);
    this.updateWorkers(cdt);
    this.updateCrateTosses(cdt);
    this.updateResourceNodes(cdt);
    this.updateGatherers(cdt);
    this.updateKeepers(cdt);
    this.updateGuard(cdt);
    this.updateAnimals(cdt);
    this.updatePond(cdt);
    this.updateDrops(cdt);
    this.updateVisitors(cdt);
    this.updateMerchant(cdt);
    this.updateShootingStars(cdt);
    this.updateBirds(cdt);
    this.updateParticles(cdt);
    this.updateFloatingTexts(cdt);
  }

  updatePomodoro(dt) {
    if (!this.pomodoro.active) return;
    this.pomodoro.remainingSec -= dt;
    if (this.pomodoro.remainingSec <= 0) {
      this.pomodoro.active = false;
      this.pomodoro.remainingSec = 0;
      this.state.pomodorosCompleted = (this.state.pomodorosCompleted || 0) + 1;
      const bonus = Math.round((80 + this.state.level * 25) * this.getValueMultiplier());
      this.addGold(bonus, ZONES.crate.x, ZONES.crate.y - 44, true);
      this.addXp(45);
      audio.playPomodoroBell();
      this.vibrate([30, 50, 30]);
      if (this.callbacks.onToast) this.callbacks.onToast(`Ciclo de Foco concluído! +${bonus}g!`);
      this.notifyStateChange();
    }
  }

  updateSeasonAndMarket(dt) {
    this.market.timer -= dt;
    if (this.market.timer <= 0) {
      this.rollMarket();
      const hot = getCropById(this.market.hotCropId);
      if (this.callbacks.onToast) this.callbacks.onToast(`Mercado: ${hot.name} em alta (+50%)!`);
      this.notifyStateChange();
    }
    this.seasonTimer -= dt;
    if (this.seasonTimer <= 0) {
      this.seasonTimer = 210;
      this.state.seasonIndex = ((this.state.seasonIndex || 0) + 1) % SEASONS.length;
      const season = this.getSeason();
      if (this.callbacks.onToast) this.callbacks.onToast(`${season.icon} Chegou o ${season.name}!`);
      this.notifyStateChange();
    }
  }

  updateWeather(dt) {
    if (!this.state.settings.weatherEnabled) return;
    this.dayTime += dt;
    const season = this.getSeason();
    const isWinter = season.id === 'winter';

    this.rainTimer -= dt;
    if (this.rainTimer <= 0) {
      this.isRaining = !this.isRaining && !isWinter;
      this.rainTimer = this.isRaining ? 34 : (season.id === 'spring' ? 75 : 115) + Math.random() * 60;
      if (this.isRaining && this.callbacks.onToast) this.callbacks.onToast('Chuvinha suave! Canteiros regados (+40%).');
    }

    if (this.isRaining) {
      for (const p of this.plots) { if (p.state === 'growing') p.watered = true; }
      while (this.raindrops.length < 85) {
        this.raindrops.push({ x: Math.random() * WORLD_W, y: Math.random() * WORLD_H, vy: 260 + Math.random() * 80, len: 9 + Math.random() * 6 });
      }
    }
    for (let i = this.raindrops.length - 1; i >= 0; i--) {
      const r = this.raindrops[i];
      r.y += r.vy * dt;
      r.x -= 32 * dt;
      if (r.y > WORLD_H) {
        if (this.isRaining) { r.y = -10; r.x = Math.random() * WORLD_W; }
        else this.raindrops.splice(i, 1);
      }
    }

    if (isWinter && this.snowflakes.length < 56 && Math.random() < dt * 14) {
      this.snowflakes.push({ x: Math.random() * WORLD_W, y: -10, vy: 32 + Math.random() * 20, phase: Math.random() * 6, size: 2 + Math.random() * 1.6 });
    }
    for (let i = this.snowflakes.length - 1; i >= 0; i--) {
      const s = this.snowflakes[i];
      s.y += s.vy * dt;
      s.x += Math.sin(this.time * 2 + s.phase) * 14 * dt;
      if (s.y > WORLD_H || !isWinter) this.snowflakes.splice(i, 1);
    }

    const night = this.getNightFactor();
    if (night > 0.35 && this.fireflies.length < 28 && Math.random() < dt * 3) {
      this.fireflies.push({ x: 80 + Math.random() * (WORLD_W - 160), y: 120 + Math.random() * (WORLD_H - 220), phase: Math.random() * 6, vx: (Math.random() - 0.5) * 16, vy: (Math.random() - 0.5) * 12, life: 5 + Math.random() * 4 });
    }
    for (let i = this.fireflies.length - 1; i >= 0; i--) {
      const f = this.fireflies[i];
      f.life -= dt;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      if (f.life <= 0 || night < 0.2) this.fireflies.splice(i, 1);
    }
  }

  updatePlots(dt) {
    const growthMult = this.getGrowthMultiplier();
    const diff = this.getDifficulty();
    const season = this.getSeason();
    const prestigePressure = 1 + (this.state.prestigeCount || 0) * 0.28;

    for (const p of this.plots) {
      if (p.state === 'growing') {
        const crop = getCropById(p.cropId);
        const waterBoost = p.watered ? 1.55 : 0.65;
        p.progress += (dt * growthMult * waterBoost) / crop.growTime;
        if (p.watered && !this.isRaining && diff.dryRate > 0 && Math.random() < dt * diff.dryRate * season.dryMult * prestigePressure) {
          p.watered = false;
        }
        if (p.progress >= 1) { p.progress = 1; p.state = 'ready'; }
      } else if (p.state === 'empty' && !p.claimedBy && diff.weedRate > 0 && Math.random() < dt * diff.weedRate * prestigePressure) {
        p.state = 'weed';
      }
    }
  }

  pickTaskForWorker(worker) {
    const dist = (p) => Math.hypot(p.x - worker.x, p.y - worker.y);
    const findBest = (pred) => {
      let best = null; let bestD = Infinity;
      for (const p of this.plots) {
        if (pred(p) && (!p.claimedBy || p.claimedBy === worker.id)) {
          const d = dist(p);
          if (d < bestD) { bestD = d; best = p; }
        }
      }
      return best;
    };
    let p = findBest((x) => x.state === 'ready');
    if (p) return { plot: p, task: 'harvest' };
    p = findBest((x) => x.state === 'growing' && !x.watered);
    if (p) return { plot: p, task: 'water' };
    p = findBest((x) => x.state === 'weed');
    if (p) return { plot: p, task: 'weed' };
    p = findBest((x) => x.state === 'empty');
    if (p) return { plot: p, task: 'plant' };
    return null;
  }

  releasePlotClaim(worker) {
    if (worker.targetPlot && worker.targetPlot.claimedBy === worker.id) {
      worker.targetPlot.claimedBy = null;
    }
    worker.targetPlot = null;
  }

  moveTowards(ent, tx, ty, speed, dt) {
    const dx = tx - ent.x;
    const dy = ty - ent.y;
    const d = Math.hypot(dx, dy);
    if (d <= 5) return true;
    ent.facingLeft = dx < -1;
    ent.x += (dx / d) * speed * dt;
    ent.y += (dy / d) * speed * dt;
    return false;
  }

  isInsideGarden(x, y) {
    return x > 508 && x < 772 && y > 350 && y < 580;
  }

  getSolidBoxes(includeGarden = true) {
    const boxes = [
      // Lake (1024..1280, 352..544) with comfortable shore margin
      { x: 1012, y: 342, w: 280, h: 214 },
      // 4 Animal pens (never entered by raiders, guard, or field workers)
      { x: 88, y: 344, w: 272, h: 176 },
      { x: 88, y: 600, w: 272, h: 208 },
      { x: 440, y: 696, w: 272, h: 208 },
      { x: 760, y: 696, w: 272, h: 208 }
    ];
    if (includeGarden) {
      boxes.push({ x: 506, y: 346, w: 270, h: 238 });
    }
    return boxes;
  }

  moveNav(ent, tx, ty, speed, dt, opts = {}) {
    const allowGarden = Boolean(opts.allowGarden);
    const inGardenNow = this.isInsideGarden(ent.x, ent.y);
    const targetInGarden = this.isInsideGarden(tx, ty);

    // Gate-aware routing for the fenced 4x4 garden (gate at x=640, y=352)
    let goalX = tx;
    let goalY = ty;
    let blockGarden = true;

    if (allowGarden) {
      if (!inGardenNow && targetInGarden) {
        if (Math.abs(ent.x - 640) > 26 || ent.y > 356) {
          goalX = 640;
          goalY = 330;
          blockGarden = true;
        } else {
          blockGarden = false;
        }
      } else if (inGardenNow && !targetInGarden) {
        if (Math.abs(ent.x - 640) > 24 || ent.y > 362) {
          goalX = 640;
          goalY = 342;
          blockGarden = false;
        } else {
          goalX = 640;
          goalY = 324;
          blockGarden = false;
        }
      } else if (inGardenNow && targetInGarden) {
        blockGarden = false;
      }
    }

    const dx = goalX - ent.x;
    const dy = goalY - ent.y;
    const d = Math.hypot(dx, dy);
    if (d <= 6) {
      return goalX === tx && goalY === ty;
    }

    ent.facingLeft = dx < -1;
    const step = Math.min(d, speed * dt);
    let nx = ent.x + (dx / d) * step;
    let ny = ent.y + (dy / d) * step;

    const boxes = this.getSolidBoxes(blockGarden);
    for (const b of boxes) {
      if (nx > b.x && nx < b.x + b.w && ny > b.y && ny < b.y + b.h) {
        const dLeft = Math.abs(nx - b.x);
        const dRight = Math.abs(b.x + b.w - nx);
        const dTop = Math.abs(ny - b.y);
        const dBot = Math.abs(b.y + b.h - ny);
        const m = Math.min(dLeft, dRight, dTop, dBot);
        if (m === dTop) {
          ny = b.y - 1;
          nx += (goalX >= ent.x ? 1 : -1) * step * 0.7;
        } else if (m === dBot) {
          ny = b.y + b.h + 1;
          nx += (goalX >= ent.x ? 1 : -1) * step * 0.7;
        } else if (m === dLeft) {
          nx = b.x - 1;
          ny += (goalY >= ent.y ? 1 : -1) * step * 0.7;
        } else {
          nx = b.x + b.w + 1;
          ny += (goalY >= ent.y ? 1 : -1) * step * 0.7;
        }
      }
    }

    ent.x = nx;
    ent.y = ny;
    return false;
  }

  updateCrateTosses(dt) {
    if (this.crateBounce > 0) this.crateBounce = Math.max(0, this.crateBounce - dt * 4.5);
    for (let i = this.crateTosses.length - 1; i >= 0; i--) {
      const t = this.crateTosses[i];
      t.t += dt / t.dur;
      if (t.t >= 1) {
        this.crateContents.push({ cropId: t.cropId, isGolden: t.isGolden });
        if (this.crateContents.length > 3) this.crateContents.shift();
        this.crateBounce = 1;
        this.spawnParticles(ZONES.crate.x, ZONES.crate.y - 14, t.isGolden ? '#fff07c' : '#ffd966', 6);
        this.crateTosses.splice(i, 1);
      }
    }
  }

  updateWorkers(dt) {
    const speed = this.getWorkerSpeed();
    const restTime = this.isRestTime();

    for (const w of this.workers) {
      w.animTime += dt;
      if (w.expressionTimer > 0) { w.expressionTimer -= dt; if (w.expressionTimer <= 0) w.expression = null; }

      // Night resting routine inside village cottages
      if (restTime && w.state !== 'carry_to_crate' && w.state !== 'working') {
        this.releasePlotClaim(w);
        const homeDoorX = w.home.x;
        const homeDoorY = w.home.y + 8;
        if (!w.resting) {
          const arrived = this.moveNav(w, homeDoorX, homeDoorY, speed * 0.9, dt, { allowGarden: true });
          w.anim = arrived ? 'idle' : 'walk';
          if (arrived) w.resting = true;
        }
        continue;
      } else if (!restTime && w.resting) {
        w.resting = false;
        w.state = 'idle';
        w.x = w.home.x + (Math.random() - 0.5) * 20;
        w.y = w.home.y + 18;
      }

      // Farmer 0 hammers any active construction site!
      const activeBuild = this.constructions[0];
      if (w.id === 0 && activeBuild && w.state !== 'carry_to_crate') {
        this.releasePlotClaim(w);
        const buildTargetX = activeBuild.x + activeBuild.w * 0.42;
        const buildTargetY = activeBuild.y + activeBuild.h * 0.25;
        const arrived = this.moveTowards(w, buildTargetX, buildTargetY, speed * 1.25, dt);
        w.anim = arrived ? 'hammering' : 'run';
        if (arrived) w.facingLeft = true;
        continue;
      }

      // Repair damaged structures ONLY after raiders are dispersed!
      const activeRaiders = this.hasActiveRaiders();
      if (!activeRaiders && w.state !== 'carry_to_crate') {
        const repairTarget = this.pickDamagedStructureForWorker(w);
        if (repairTarget) {
          this.releasePlotClaim(w);
          repairTarget.claimedBy = w.id;
          const arrived = this.moveNav(w, repairTarget.standX, repairTarget.standY, speed * 1.15, dt, { allowGarden: true });
          if (!arrived) {
            w.anim = 'run';
            repairTarget.repairing = false;
          } else {
            w.anim = 'hammering';
            w.facingLeft = repairTarget.x < w.x;
            w.expression = 'expr_working';
            w.expressionTimer = 0.5;
            repairTarget.repairing = true;
            const hasMat = (this.state.wood || 0) >= 1 || (this.state.stone || 0) >= 1;
            repairTarget.hp = Math.min(100, repairTarget.hp + dt * (hasMat ? 40 : 20));
            if (Math.random() < dt * 7) {
              this.spawnParticles(repairTarget.x + (Math.random() - 0.5) * 24, repairTarget.y - 16, hasMat ? '#ffe066' : '#ffd166', 1);
            }
            if (repairTarget.hp >= 100) {
              if ((this.state.wood || 0) >= 1) this.state.wood -= 1;
              else if ((this.state.stone || 0) >= 1) this.state.stone -= 1;
              this.finishStructureRepair(repairTarget, hasMat);
              w.state = 'idle';
              w.anim = 'idle';
            }
          }
          continue;
        }
      } else if (activeRaiders) {
        // Pause repairs while raiders are still active
        for (const s of Object.values(this.damagedStructures)) {
          if (s.claimedBy === w.id) {
            s.claimedBy = null;
            s.repairing = false;
          }
        }
      }

      if (w.state === 'idle') {
        const assignment = this.pickTaskForWorker(w);
        if (assignment) {
          assignment.plot.claimedBy = w.id;
          w.targetPlot = assignment.plot;
          w.taskType = assignment.task;
          w.state = 'move_to_plot';
          w.anim = 'walk';
        } else {
          w.idleTimer -= dt;
          if (w.wanderX !== null) {
            const arrived = this.moveNav(w, w.wanderX, w.wanderY, speed * 0.55, dt, { allowGarden: true });
            w.anim = arrived ? 'idle' : 'walk';
            if (arrived) { w.wanderX = null; w.idleTimer = 1.6 + Math.random() * 2.2; }
          } else if (w.idleTimer <= 0) {
            w.wanderX = 540 + Math.random() * 200;
            w.wanderY = 390 + Math.random() * 150;
          } else {
            w.anim = 'idle';
          }
        }
      } else if (w.state === 'move_to_plot') {
        const p = w.targetPlot;
        if (!p) { w.state = 'idle'; continue; }
        const arrived = this.moveNav(w, p.x - 16, p.y + 4, speed, dt, { allowGarden: true });
        if (!arrived) {
          w.anim = 'walk';
        } else {
          w.facingLeft = false;
          w.state = 'working';
          w.animTime = 0;
          if (w.taskType === 'plant') { w.anim = 'dig'; w.actionTimer = 0.9; }
          else if (w.taskType === 'weed') { w.anim = 'dig'; w.actionTimer = 1.1; }
          else if (w.taskType === 'water') { w.anim = 'watering'; w.actionTimer = 0.8; w.expression = 'expr_working'; w.expressionTimer = 0.8; }
          else { w.anim = 'doing'; w.actionTimer = 0.7; }
        }
      } else if (w.state === 'working') {
        w.actionTimer -= dt;
        const p = w.targetPlot;
        if (w.taskType === 'water' && Math.random() < 0.25 && p) this.spawnParticles(p.x, p.y - 4, '#6ec6ff', 1);
        if (w.actionTimer <= 0) {
          if (p) {
            if (w.taskType === 'weed' && p.state === 'weed') {
              p.state = 'empty';
              this.spawnParticles(p.x, p.y - 4, '#52b788', 6);
              audio.playWeedPull();
              this.releasePlotClaim(w);
              w.state = 'idle'; w.anim = 'idle';
            } else if (w.taskType === 'plant' && p.state === 'empty') {
              const cropId = this.pickNextCropId();
              this.paySeedCost(cropId);
              p.cropId = cropId; p.state = 'growing'; p.progress = 0.04; p.watered = this.isRaining; p.isGolden = this.rollGolden();
              this.spawnParticles(p.x, p.y - 4, p.isGolden ? '#ffe066' : '#b07d4f', 5);
              audio.playPlant();
              this.releasePlotClaim(w);
              w.state = 'idle'; w.anim = 'idle';
            } else if (w.taskType === 'water' && p.state === 'growing') {
              p.watered = true; p.progress = Math.min(0.99, p.progress + 0.08);
              this.spawnParticles(p.x, p.y - 6, '#64c8ff', 6);
              audio.playWater();
              this.releasePlotClaim(w);
              w.state = 'idle'; w.anim = 'idle';
            } else if (w.taskType === 'harvest' && p.state === 'ready') {
              const cropId = p.cropId; const wasGolden = p.isGolden;
              p.state = 'empty'; p.progress = 0; p.watered = false; p.isGolden = false;
              this.releasePlotClaim(w);
              w.carryingCrop = cropId; w.carryingGolden = wasGolden;
              w.state = 'carry_to_crate'; w.anim = 'carry';
              if (wasGolden) audio.playGolden(); else audio.playHarvest();
            } else {
              this.releasePlotClaim(w);
              w.state = 'idle'; w.anim = 'idle';
            }
          } else {
            w.state = 'idle'; w.anim = 'idle';
          }
        }
      } else if (w.state === 'carry_to_crate') {
        const arrived = this.moveNav(w, ZONES.crate.x + 14, ZONES.crate.y + 22, speed * 0.92, dt, { allowGarden: true });
        if (!arrived) {
          w.anim = 'carry';
        } else {
          const crop = getCropById(w.carryingCrop);
          const goldMult = (w.carryingGolden ? 2.5 : 1) * this.getCropMarketMultiplier(crop.id);
          const gold = Math.max(1, Math.round(crop.value * this.getValueMultiplier() * goldMult));
          this.state.harvests += 1;
          if (w.carryingGolden) this.state.goldenHarvests = (this.state.goldenHarvests || 0) + 1;
          this.addGold(gold, ZONES.crate.x, ZONES.crate.y - 26, w.carryingGolden);
          this.addXp(crop.xp * (w.carryingGolden ? 2 : 1));
          this.recordQuestProgress('harvest', 1);
          this.crateTosses.push({
            cropId: w.carryingCrop,
            isGolden: w.carryingGolden,
            sx: w.x,
            sy: w.y - 42,
            ex: ZONES.crate.x,
            ey: ZONES.crate.y - 16,
            t: 0,
            dur: 0.36
          });
          audio.playCoin();
          w.carryingCrop = null; w.carryingGolden = false;
          w.state = 'idle'; w.anim = 'idle';
        }
      }
    }
  }

  // Dedicated keepers care for animals & collect drops inside their own sector
  updateKeepers(dt) {
    const speed = this.getWorkerSpeed() * 0.9;
    const restTime = this.isRestTime();

    for (const k of this.keepers) {
      k.animTime += dt;
      if (k.expressionTimer > 0) { k.expressionTimer -= dt; if (k.expressionTimer <= 0) k.expression = null; }

      if (restTime) {
        if (!k.resting) {
          const arrived = this.moveTowards(k, k.home.x, k.home.y + 8, speed, dt);
          k.anim = arrived ? 'idle' : 'walk';
          if (arrived) k.resting = true;
        }
        continue;
      } else if (k.resting) {
        k.resting = false;
        k.x = k.home.x;
        k.y = k.home.y + 18;
        k.state = 'idle';
      }

      // 1. Collect any drop inside this sector
      const dropIdx = this.drops.findIndex((d) => d.sectorId === k.sectorId);
      if (dropIdx >= 0) {
        const d = this.drops[dropIdx];
        const arrived = this.moveTowards(k, d.x, d.floorY, speed, dt);
        k.anim = arrived ? 'doing' : 'walk';
        if (arrived) {
          this.collectDrop(dropIdx, false);
          k.expression = 'expr_working';
          k.expressionTimer = 0.8;
        }
        continue;
      }

      // 2. Periodically pet/feed an animal in this sector
      if (k.state === 'caring') {
        k.actionTimer -= dt;
        k.anim = 'doing';
        if (k.actionTimer <= 0) {
          if (k.targetAnimal) {
            k.targetAnimal.loveTimer = 1.4;
            k.targetAnimal.dropTimer = Math.max(0.5, k.targetAnimal.dropTimer - 4);
            this.spawnParticles(k.targetAnimal.x, k.targetAnimal.y - 14, '#ff8fab', 4);
          }
          k.targetAnimal = null;
          k.state = 'idle';
          k.waitTimer = 3.2 + Math.random() * 2.5;
        }
        continue;
      }

      k.waitTimer -= dt;
      const sectorAnimals = this.animals.filter((a) => a.type === k.sectorId);
      if (k.waitTimer <= 0 && sectorAnimals.length > 0) {
        if (!k.targetAnimal) {
          k.targetAnimal = sectorAnimals[Math.floor(Math.random() * sectorAnimals.length)];
        }
        const arrived = this.moveTowards(k, k.targetAnimal.x - 16, k.targetAnimal.y + 2, speed * 0.78, dt);
        k.anim = arrived ? 'doing' : 'walk';
        if (arrived) {
          k.state = 'caring';
          k.actionTimer = 0.9;
        }
      } else {
        // Patrol peacefully inside own sector
        const z = k.zone;
        if (k.targetX === null) {
          k.targetX = z.x + 36 + Math.random() * (z.w - 72);
          k.targetY = z.y + 58 + Math.random() * (z.h - 80);
        }
        const arrived = this.moveTowards(k, k.targetX, k.targetY, speed * 0.5, dt);
        k.anim = arrived ? 'idle' : 'walk';
        if (arrived) k.targetX = null;
      }
    }
  }

  updateGuard(dt) {
    const guardLvl = this.state.upgrades.guard || 0;
    if (guardLvl <= 0) return;
    const g = this.guard;
    g.animTime += dt;
    if (g.attackCooldown > 0) g.attackCooldown -= dt;

    let target = null; let bestD = Infinity;
    for (const v of this.visitors) {
      if (v.state === 'flee') continue;
      const d = Math.hypot(v.x - g.x, v.y - g.y);
      if (d < bestD) { bestD = d; target = v; }
    }

    const moveSpeed = 115 + guardLvl * 18;
    if (target) {
      const arrived = this.moveNav(g, target.x - 18, target.y, moveSpeed, dt, { allowGarden: true });
      if (!arrived) g.anim = 'run';
      else {
        g.facingLeft = target.x < g.x;
        g.anim = 'attack';
        if (g.attackCooldown <= 0) {
          g.attackCooldown = Math.max(0.55, 1.15 - guardLvl * 0.2);
          this.damageVisitor(target, 2 + guardLvl * 2, false);
        }
      }
      return;
    }

    if (g.targetX !== null) {
      const arrived = this.moveNav(g, g.targetX, g.targetY, 52, dt, { allowGarden: false });
      g.anim = arrived ? 'idle' : 'walk';
      if (arrived) { g.targetX = null; g.waitTimer = 1.6 + Math.random() * 2.4; }
    } else {
      g.waitTimer -= dt;
      g.anim = 'idle';
      if (g.waitTimer <= 0) {
        const patrolWaypoints = [
          { x: 224, y: 288 },
          { x: 416, y: 288 },
          { x: 640, y: 288 },
          { x: 890, y: 288 },
          { x: 416, y: 480 },
          { x: 416, y: 635 },
          { x: 640, y: 635 },
          { x: 860, y: 635 }
        ];
        const wp = patrolWaypoints[Math.floor(Math.random() * patrolWaypoints.length)];
        g.targetX = wp.x;
        g.targetY = wp.y;
      }
    }
  }

  updateAnimals(dt) {
    const seasonAnimalMult = this.getSeason().animalMult;
    // Tap-to-chop ready trees in Bosque do Lenhador!
    for (const n of this.woodNodes) {
      if (n.state === 'ready' && Math.hypot(x - n.x, y - (n.y - 24)) < 36) {
        n.hp -= 38;
        n.shake = 1;
        this.spawnParticles(n.x, n.y - 20, '#c68b59', 6);
        audio.playGoblinBonk();
        this.vibrate(10);
        if (n.hp <= 0) this.harvestWoodNode(n, true);
        return true;
      }
    }

    // Tap-to-mine ready boulders in Pedreira / Mina!
    for (const r of this.stoneNodes) {
      if (r.state === 'ready' && Math.hypot(x - r.x, y - (r.y - 10)) < 34) {
        r.hp -= 38;
        r.shake = 1;
        this.spawnParticles(r.x, r.y - 10, r.isRich ? '#ffe066' : '#adb5bd', 6);
        audio.playGoblinBonk();
        this.vibrate(10);
        if (r.hp <= 0) this.harvestStoneNode(r, true);
        return true;
      }
    }

    for (const a of this.animals) {
      a.animTime += dt;
      if (a.loveTimer > 0) a.loveTimer -= dt;
      const z = a.zone;
      if (a.targetX !== null) {
        const arrived = this.moveTowards(a, a.targetX, a.targetY, 24, dt);
        if (arrived) { a.targetX = null; a.waitTimer = 2 + Math.random() * 4; }
      } else {
        a.waitTimer -= dt;
        if (a.waitTimer <= 0) {
          a.targetX = z.x + 28 + Math.random() * (z.w - 56);
          a.targetY = z.y + 52 + Math.random() * (z.h - 72);
        }
      }
      const hasKeeper = Boolean(this.state.upgrades[z.keeperUpgrade]);
      a.dropTimer -= dt * (hasKeeper ? 1.35 : 1.0);
      if (a.dropTimer <= 0 && this.drops.length < 24) {
        a.dropTimer = a.def.interval * (0.85 + Math.random() * 0.3);
        const value = Math.max(1, Math.round(a.def.dropValue * this.getValueMultiplier() * seasonAnimalMult));
        this.spawnDrop(a.x, a.y, `drop_${a.def.dropId}`, value, 'animal', a.type);
      }
    }
  }

  updatePond(dt) {
    if (!this.state.upgrades.pond) return;
    const pond = ZONES.pond;
    for (const d of this.ducks) {
      d.animTime += dt;
      const arrived = this.moveTowards(d, d.tx, d.ty, 14, dt);
      if (arrived) {
        const ang = Math.random() * Math.PI * 2;
        const rad = 0.25 + Math.random() * 0.52;
        d.tx = pond.x + Math.cos(ang) * pond.rx * rad;
        d.ty = pond.y + Math.sin(ang) * pond.ry * rad;
      }
    }

    const f = this.fisher;
    f.animTime += dt;
    f.timer -= dt;
    if (f.state === 'casting' && f.timer <= 0) {
      f.state = 'waiting'; f.anim = 'waiting'; f.animTime = 0;
      f.timer = (this.pomodoro.active ? 5 : 9) + Math.random() * 5;
      f.biteBonusWindow = false;
    } else if (f.state === 'waiting' && f.timer <= 0) {
      f.state = 'reeling'; f.anim = 'reeling'; f.animTime = 0;
      f.timer = 2.6; f.biteBonusWindow = true;
      audio.playSplash();
    } else if (f.state === 'reeling' && f.timer <= 0) {
      this.finishFishCatch(false);
    } else if (f.state === 'caught' && f.timer <= 0) {
      f.state = 'casting'; f.anim = 'casting'; f.animTime = 0; f.timer = 1.3;
    }
  }

  finishFishCatch(clickedBonus) {
    const f = this.fisher;
    f.state = 'caught'; f.anim = 'caught'; f.animTime = 0; f.timer = 1.1; f.biteBonusWindow = false;
    const val = Math.round((45 + this.state.level * 14) * this.getValueMultiplier() * this.getSeason().animalMult * (clickedBonus ? 2 : 1));
    this.state.fishCaught = (this.state.fishCaught || 0) + 1;
    this.recordQuestProgress('fish', 1);
    this.spawnDrop(ZONES.pier.x - 16, ZONES.pier.y + 8, 'drop_fish', val, 'fish', null);
    this.spawnParticles(ZONES.pier.x + 28, ZONES.pier.y, '#7ce8ff', 10);
    if (clickedBonus) {
      this.spawnFloatingText('Pesca Perfeita!', ZONES.pier.x, ZONES.pier.y - 42, '#7ce8ff');
      audio.playGolden();
      this.vibrate(20);
    } else {
      audio.playSplash();
    }
  }

  updateDrops(dt) {
    const autoCollect = Boolean(this.state.upgrades.autoCollect);
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.age += dt;
      d.vy += 240 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.y >= d.floorY) {
        d.y = d.floorY; d.vy *= -0.35; d.vx *= 0.6;
        if (Math.abs(d.vy) < 12) d.vy = 0;
      }
      if ((autoCollect && d.age > 2.4) || d.age > 45) this.collectDrop(i, false);
    }
  }

  collectDrop(index, clickedBonus = true) {
    const d = this.drops[index];
    if (!d) return;
    this.drops.splice(index, 1);
    const amount = clickedBonus ? Math.round(d.value * 1.2) : d.value;
    this.addGold(amount, d.x, d.y - 16);
    this.addXp(Math.max(2, Math.round(amount * 0.25)));
    if (d.dropKind === 'animal') this.recordQuestProgress('drops', 1);
    this.spawnParticles(d.x, d.y - 6, '#ffe066', 6);
    audio.playCoin();
  }

  hasActiveRaiders() {
    return this.visitors.some((v) => v.state !== 'flee');
  }

  getSabotageTargets() {
    const list = [
      { id: 'garden_fence', name: 'Cerca da Horta', x: 560, y: 352, standX: 560, standY: 332, w: 68, h: 32 },
      { id: 'cottage1', name: 'Cabana', x: ZONES.cottage1.x, y: ZONES.cottage1.y, standX: ZONES.cottage1.x + 32, standY: ZONES.cottage1.y + 20, w: 76, h: 70 },
      { id: 'well', name: 'Poço', x: ZONES.well.x, y: ZONES.well.y, standX: ZONES.well.x + 26, standY: ZONES.well.y + 18, w: 48, h: 52 },
      { id: 'chicken_fence', name: 'Cerca do Galinheiro', x: 272, y: 352, standX: 272, standY: 332, w: 68, h: 32 }
    ];
    if (this.state.upgrades.windmill) {
      list.push({ id: 'windmill', name: 'Moinho', x: ZONES.windmill.x, y: ZONES.windmill.y, standX: ZONES.windmill.x + 28, standY: ZONES.windmill.y + 24, w: 54, h: 72 });
    }
    if (this.state.upgrades.cottage || this.state.helperCount >= 3) {
      list.push({ id: 'cottage2', name: 'Cabana 2', x: ZONES.cottage2.x, y: ZONES.cottage2.y, standX: ZONES.cottage2.x + 32, standY: ZONES.cottage2.y + 20, w: 76, h: 70 });
    }
    return list;
  }

  damageStructure(target, amount) {
    let entry = this.damagedStructures[target.id];
    if (!entry) {
      entry = { ...target, hp: 100, broken: false, claimedBy: null, repairing: false };
      this.damagedStructures[target.id] = entry;
    }
    entry.repairing = false;
    entry.hp = Math.max(0, entry.hp - amount);
    if (entry.hp <= 0 && !entry.broken) {
      entry.broken = true;
      this.spawnParticles(entry.x, entry.y - 18, '#b07d4f', 14);
      this.spawnFloatingText('💥 Quebrou!', entry.x, entry.y - 36, '#ff7b7b');
      if (this.callbacks.onToast) {
        this.callbacks.onToast(`⚠️ ${entry.name} danificada! Os fazendeiros vão reparar após a invasão.`);
      }
    }
    return entry;
  }

  pickDamagedStructureForWorker(worker) {
    const entries = Object.values(this.damagedStructures);
    if (entries.length === 0) return null;
    const mine = entries.find((s) => s.claimedBy === worker.id);
    if (mine) return mine;
    const unclaimed = entries.find((s) => s.claimedBy === null);
    return unclaimed || null;
  }

  finishStructureRepair(entry, turbo = false) {
    delete this.damagedStructures[entry.id];
    this.addXp(turbo ? 18 : 14);
    this.spawnParticles(entry.x, entry.y - 18, '#ffe066', 14);
    this.spawnFloatingText(turbo ? '⚡ Reparado!' : '🔨 Reparado!', entry.x, entry.y - 38, '#a7f3d0');
    audio.playPlant();
    this.notifyStateChange();
  }

  // --- Lumberjack Grove & Quarry / Mine ---
  harvestWoodNode(node, byPlayer = false) {
    const lvl = this.state.upgrades.lumberjack || 0;
    const yieldAmt = (byPlayer ? 2 : 2 + Math.floor(lvl * 0.8));
    node.hp = 0;
    node.state = 'stump';
    node.regenTimer = node.regenDuration;
    this.state.wood = (this.state.wood || 0) + yieldAmt;
    this.recordQuestProgress('wood', yieldAmt);
    this.addXp(byPlayer ? 5 : 4);
    this.spawnParticles(node.x, node.y - 22, '#c68b59', 10);
    this.spawnFloatingText(`+${yieldAmt} 🪵`, node.x, node.y - 42, '#f4d3a1');
    audio.playPlant();
    this.notifyStateChange();
  }

  harvestStoneNode(node, byPlayer = false) {
    const lvl = this.state.upgrades.miner || 0;
    const yieldAmt = (byPlayer ? 2 : 2 + Math.floor(lvl * 0.8));
    node.hp = 0;
    node.state = 'depleted';
    node.regenTimer = node.regenDuration;
    this.state.stone = (this.state.stone || 0) + yieldAmt;
    this.recordQuestProgress('stone', yieldAmt);
    this.addXp(byPlayer ? 6 : 5);
    this.spawnParticles(node.x, node.y - 12, '#adb5bd', 10);
    this.spawnFloatingText(`+${yieldAmt} 🪨`, node.x, node.y - 32, '#dbe4ec');

    // Rare Gold Ore bonus from rich boulders!
    const goldChance = (node.isRich ? 0.3 : 0.1) + lvl * 0.05;
    if (Math.random() < goldChance) {
      const oreGold = Math.round((22 + this.state.level * 12) * this.getValueMultiplier());
      this.addGold(oreGold, node.x, node.y - 50, true);
      this.spawnParticles(node.x, node.y - 16, '#ffe066', 12);
      audio.playGolden();
    } else {
      audio.playGoblinBonk();
    }
    this.notifyStateChange();
  }

  updateResourceNodes(dt) {
    for (const n of this.woodNodes) {
      if (n.shake > 0) n.shake = Math.max(0, n.shake - dt * 6);
      if (n.state !== 'ready') {
        n.regenTimer -= dt;
        if (n.regenTimer <= 0) {
          n.state = 'ready';
          n.hp = 100;
          this.spawnParticles(n.x, n.y - 16, '#80ed99', 6);
        } else if (n.regenTimer < n.regenDuration * 0.5) {
          n.state = 'sapling';
        }
      }
    }
    for (const r of this.stoneNodes) {
      if (r.shake > 0) r.shake = Math.max(0, r.shake - dt * 6);
      if (r.state !== 'ready') {
        r.regenTimer -= dt;
        if (r.regenTimer <= 0) {
          r.state = 'ready';
          r.hp = 100;
          this.spawnParticles(r.x, r.y - 10, '#ced4da', 6);
        }
      }
    }
  }

  updateGatherers(dt) {
    const restTime = this.isRestTime();
    const baseSpeed = this.getWorkerSpeed() * 0.92;

    // 1. Lumberjack in the NE Grove
    const lumLvl = this.state.upgrades.lumberjack || 0;
    if (lumLvl > 0) {
      const l = this.lumberjack;
      l.animTime += dt;
      if (restTime) {
        if (!l.resting) {
          const arrived = this.moveNav(l, l.home.x, l.home.y + 8, baseSpeed, dt, { allowGarden: false });
          l.anim = arrived ? 'idle' : 'walk';
          if (arrived) l.resting = true;
        }
      } else {
        if (l.resting) { l.resting = false; l.x = l.home.x; l.y = l.home.y + 20; l.targetNode = null; }
        if (!l.targetNode || l.targetNode.state !== 'ready') {
          const ready = this.woodNodes.filter((n) => n.state === 'ready');
          l.targetNode = ready.length ? ready.reduce((a, b) => (Math.hypot(a.x - l.x, a.y - l.y) < Math.hypot(b.x - l.x, b.y - l.y) ? a : b)) : null;
        }
        if (l.targetNode) {
          const n = l.targetNode;
          const arrived = this.moveNav(l, n.x - 22, n.y + 4, baseSpeed, dt, { allowGarden: false });
          if (!arrived) {
            l.anim = 'walk';
          } else {
            l.facingLeft = false;
            l.anim = 'axe';
            const dps = 22 + lumLvl * 11;
            n.hp -= dps * dt;
            l.hitFxTimer -= dt;
            if (l.hitFxTimer <= 0) {
              l.hitFxTimer = 0.52;
              n.shake = 1;
              this.spawnParticles(n.x, n.y - 18, '#c68b59', 3);
            }
            if (n.hp <= 0) {
              this.harvestWoodNode(n, false);
              l.targetNode = null;
            }
          }
        } else {
          l.anim = 'idle';
        }
      }
    }

    // 2. Miner in the SE Quarry
    const minLvl = this.state.upgrades.miner || 0;
    if (minLvl > 0) {
      const m = this.miner;
      m.animTime += dt;
      if (restTime) {
        if (!m.resting) {
          const arrived = this.moveNav(m, m.home.x, m.home.y + 8, baseSpeed, dt, { allowGarden: false });
          m.anim = arrived ? 'idle' : 'walk';
          if (arrived) m.resting = true;
        }
      } else {
        if (m.resting) { m.resting = false; m.x = m.home.x; m.y = m.home.y + 20; m.targetNode = null; }
        if (!m.targetNode || m.targetNode.state !== 'ready') {
          const ready = this.stoneNodes.filter((n) => n.state === 'ready');
          m.targetNode = ready.length ? ready.reduce((a, b) => (Math.hypot(a.x - m.x, a.y - m.y) < Math.hypot(b.x - m.x, b.y - m.y) ? a : b)) : null;
        }
        if (m.targetNode) {
          const r = m.targetNode;
          const arrived = this.moveNav(m, r.x - 20, r.y + 2, baseSpeed, dt, { allowGarden: false });
          if (!arrived) {
            m.anim = 'walk';
          } else {
            m.facingLeft = false;
            m.anim = 'mining';
            const dps = 20 + minLvl * 11;
            r.hp -= dps * dt;
            m.hitFxTimer -= dt;
            if (m.hitFxTimer <= 0) {
              m.hitFxTimer = 0.52;
              r.shake = 1;
              this.spawnParticles(r.x, r.y - 10, r.isRich ? '#ffe066' : '#adb5bd', 3);
            }
            if (r.hp <= 0) {
              this.harvestStoneNode(r, false);
              m.targetNode = null;
            }
          }
        } else {
          m.anim = 'idle';
        }
      }
    }
  }

  spawnRaider(kind, targetPlot, offset = 0, isBoss = false) {
    const diff = this.getDifficulty();
    const prestigeHpScale = 1 + (this.state.prestigeCount || 0) * 0.45;
    const baseHp = (isBoss ? 18 : 4) + Math.floor(this.state.level * (isBoss ? 3.2 : 0.9));
    const maxHp = Math.max(2, Math.round(baseHp * diff.hpMult * prestigeHpScale));
    const entryRoll = Math.random();
    let sx, sy;
    if (entryRoll < 0.5) {
      sx = WORLD_W + 28 + offset * 28;
      sy = 278 + (offset % 2) * 18;
    } else if (entryRoll < 0.85) {
      sx = -28 - offset * 28;
      sy = 278 + (offset % 2) * 18;
    } else {
      sx = 1120 + offset * 24;
      sy = WORLD_H + 28 + offset * 20;
    }
    // ~45% of raiders (60% of bosses) try to smash farm structures (fences, cottages, windmill, well)!
    const structures = this.getSabotageTargets();
    const sabotageChance = isBoss ? 0.6 : 0.45;
    const targetStructure = (structures.length > 0 && Math.random() < sabotageChance)
      ? structures[Math.floor(Math.random() * structures.length)]
      : null;

    // Alert workers with "!" bubble when raiders enter the farm!
    for (const w of this.workers) {
      if (!w.resting) {
        w.expression = 'expr_alerted';
        w.expressionTimer = 1.8;
      }
    }
    this.visitors.push({
      kind, isBoss, hp: maxHp, maxHp,
      scale: isBoss ? 2.5 : 1.95,
      x: sx,
      y: sy,
      facingLeft: sx > WORLD_W / 2,
      state: 'enter',
      anim: kind === 'goblin' ? 'run' : 'walk',
      animTime: 0,
      targetPlot,
      targetStructure,
      stealTimer: 0,
      sabotageFxTimer: 0,
      hurtTimer: 0
    });
  }

  spawnBossRaid() {
    const candidates = this.plots.filter((p) => p.state === 'growing' || p.state === 'ready');
    const targetPlot = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : this.plots[0];
    if (!targetPlot) return;
    const kind = this.getNightFactor() > 0.4 ? 'skeleton' : 'goblin';
    this.spawnRaider(kind, targetPlot, 0, true);
    audio.playBossAlert();
    this.vibrate([30, 40, 30]);
    const name = kind === 'skeleton' ? 'Esqueleto Chefe' : 'Goblin Rei';
    if (this.callbacks.onToast) this.callbacks.onToast(`👑 ${name} invadiu a fazenda!`);
  }

  updateVisitors(dt) {
    const diff = this.getDifficulty();
    const allowRaids = this.state.settings.goblinEnabled && diff.id !== 'zen';

    if (allowRaids && this.visitors.length === 0) {
      this.raidCooldown -= dt * this.getSeason().raidMult;
      if (this.raidCooldown <= 0) {
        const candidates = this.plots.filter((p) => p.state === 'growing' || p.state === 'ready');
        if (candidates.length > 0) {
          const [minG, maxG] = diff.groupSize;
          const count = minG + Math.floor(Math.random() * (maxG - minG + 1));
          const isNight = this.getNightFactor() > 0.48;
          const bossChance = diff.id === 'challenge' && this.state.level >= 4 ? 0.18 : 0.08;
          if (Math.random() < bossChance) this.spawnBossRaid();
          else {
            for (let i = 0; i < count; i++) {
              const targetPlot = candidates[Math.floor(Math.random() * candidates.length)];
              this.spawnRaider(isNight && Math.random() < 0.55 ? 'skeleton' : 'goblin', targetPlot, i, false);
            }
            audio.playGoblinAlert();
          }
        }
        const [minR, maxR] = diff.raidInterval;
        this.raidCooldown = minR + Math.random() * (maxR - minR);
      }
    }

    for (let i = this.visitors.length - 1; i >= 0; i--) {
      const v = this.visitors[i];
      v.animTime += dt;
      if (v.state === 'enter') {
        const baseSpeed = v.kind === 'skeleton' ? 58 : 88;
        const moveSpeed = v.isBoss ? baseSpeed * 0.72 : baseSpeed;
        if (v.targetStructure) {
          const arrived = this.moveNav(v, v.targetStructure.standX, v.targetStructure.standY, moveSpeed, dt, { allowGarden: false });
          if (!arrived) v.anim = v.kind === 'goblin' ? 'run' : 'walk';
          else {
            v.state = 'sabotaging';
            v.facingLeft = v.targetStructure.x < v.x;
            v.anim = v.kind === 'goblin' ? 'axe' : 'attack';
            v.sabotageFxTimer = 0;
          }
        } else {
          const arrived = this.moveNav(v, v.targetPlot.x + 14, v.targetPlot.y + 2, moveSpeed, dt, { allowGarden: true });
          if (!arrived) v.anim = v.kind === 'goblin' ? 'run' : 'walk';
          else { v.state = 'stealing'; v.anim = v.kind === 'goblin' ? 'doing' : 'attack'; v.stealTimer = 0; }
        }
      } else if (v.state === 'sabotaging') {
        const st = v.targetStructure;
        if (!st) { v.state = 'flee'; continue; }
        v.facingLeft = st.x < v.x;
        v.anim = v.kind === 'goblin' ? 'axe' : 'attack';
        const dps = v.isBoss ? 24 : 15;
        const entry = this.damageStructure(st, dps * dt);
        v.sabotageFxTimer = (v.sabotageFxTimer || 0) - dt;
        if (v.sabotageFxTimer <= 0) {
          v.sabotageFxTimer = 0.48;
          this.spawnParticles(st.x + (Math.random() - 0.5) * 20, st.y - 16, '#c68b59', 3);
        }
        if (entry.hp <= 0) {
          v.state = 'flee';
          v.anim = v.kind === 'goblin' ? 'run' : 'walk';
        }
      } else if (v.state === 'stealing') {
        v.stealTimer += dt;
        if (v.stealTimer >= (v.isBoss ? 11 : 7.5)) {
          if (v.targetPlot && v.targetPlot.state !== 'empty' && v.targetPlot.state !== 'weed') {
            v.targetPlot.state = 'growing';
            v.targetPlot.progress = Math.max(0.1, v.targetPlot.progress - (v.isBoss ? 0.65 : 0.42));
            this.spawnFloatingText('Saqueou!', v.targetPlot.x, v.targetPlot.y - 26, '#ff9e7d');
          }
          v.state = 'flee'; v.anim = v.kind === 'goblin' ? 'run' : 'walk';
        }
      } else if (v.state === 'hurt') {
        v.hurtTimer -= dt;
        if (v.hurtTimer <= 0) {
          if (v.hp <= 0) {
            v.state = 'flee';
            v.anim = v.kind === 'goblin' ? 'run' : 'walk';
          } else if (v.targetStructure) {
            v.state = 'sabotaging';
            v.anim = v.kind === 'goblin' ? 'axe' : 'attack';
          } else {
            v.state = 'stealing';
            v.anim = v.kind === 'goblin' ? 'doing' : 'attack';
          }
        }
      } else if (v.state === 'flee') {
        const arrived = this.moveNav(v, WORLD_W + 75, 282, 165, dt, { allowGarden: true });
        if (arrived || v.x > WORLD_W + 60) this.visitors.splice(i, 1);
      }
    }
  }

  damageVisitor(v, amount, byPlayer = true) {
    if (!v || v.state === 'flee') return;
    v.hp = Math.max(0, v.hp - amount);
    v.state = 'hurt'; v.anim = 'hurt'; v.animTime = 0; v.hurtTimer = 0.28;
    this.spawnFloatingText(`-${amount}`, v.x, v.y - (v.isBoss ? 52 : 38), byPlayer ? '#ffadad' : '#a8dadc');
    this.spawnParticles(v.x, v.y - 16, v.isBoss ? '#c77dff' : '#ffcf56', 6);
    if (byPlayer) audio.playGoblinBonk(); else audio.playSwordHit();

    if (v.hp <= 0) {
      this.state.goblinsScared += 1;
      if (v.isBoss) this.state.bossesDefeated = (this.state.bossesDefeated || 0) + 1;
      const mult = (v.isBoss ? 4.5 : 1) * (v.kind === 'skeleton' ? 1.35 : 1);
      const bonus = Math.round((24 + this.state.level * 12) * this.getValueMultiplier() * mult);
      this.addGold(byPlayer ? bonus : Math.round(bonus * 0.8), v.x, v.y - 46, v.isBoss);
      this.addXp(v.isBoss ? 75 : 18);
      this.recordQuestProgress('scare', 1);
      this.spawnParticles(v.x, v.y - 18, '#ffe066', v.isBoss ? 18 : 10);
      if (v.isBoss) { audio.playGolden(); this.vibrate([25, 35, 45]); }
      else this.vibrate(14);
    }
  }

  // --- Traveling Merchant & Night Shooting Stars ---
  createMerchantOffer() {
    const lvl = this.state.level || 1;
    const pScale = 1 + (this.state.prestigeCount || 0) * 0.35;
    const basePrice = Math.round((85 + lvl * 48) * pScale);
    const offers = [
      {
        id: 'frenzy',
        title: '🔥 Frenesi da Colheita (3×)',
        desc: 'Todas as vendas rendem 3× ouro por 2 minutos!',
        cost: Math.round(basePrice * 1.15)
      },
      {
        id: 'golden',
        title: '✨ Sementes Douradas (8×)',
        desc: 'As próximas 8 plantações nascem 100% Douradas!',
        cost: Math.round(basePrice * 0.95)
      },
      {
        id: 'blessing',
        title: '🌧️ Bênção da Colheita',
        desc: 'Crescimento 2,5× e solo sempre regado por 90s!',
        cost: Math.round(basePrice * 0.9)
      }
    ];
    return offers[Math.floor(Math.random() * offers.length)];
  }

  updateMerchant(dt) {
    if (this.buffs.frenzyTimer > 0) this.buffs.frenzyTimer = Math.max(0, this.buffs.frenzyTimer - dt);
    if (this.buffs.blessingTimer > 0) {
      this.buffs.blessingTimer = Math.max(0, this.buffs.blessingTimer - dt);
      for (const p of this.plots) { if (p.state === 'growing') p.watered = true; }
    }

    if (!this.merchant) {
      this.merchantCooldown -= dt;
      if (this.merchantCooldown <= 0) {
        const offer = this.createMerchantOffer();
        this.merchant = {
          x: -36,
          y: 275,
          targetX: ZONES.well.x - 16,
          targetY: ZONES.well.y + 42,
          facingLeft: false,
          state: 'arrive',
          anim: 'walk',
          animTime: 0,
          stayTimer: 75,
          offer,
          bought: false
        };
        audio.playMerchantBell();
        if (this.callbacks.onToast) {
          this.callbacks.onToast('🛒 Mercador Viajante chegou perto do poço com oferta relâmpago!');
        }
        this.notifyStateChange();
      }
      return;
    }

    const m = this.merchant;
    m.animTime += dt;
    if (m.state === 'arrive') {
      const arrived = this.moveTowards(m, m.targetX, m.targetY, 76, dt);
      m.anim = arrived ? 'idle' : 'walk';
      if (arrived) {
        m.state = 'shop';
        m.facingLeft = false;
        this.notifyStateChange();
      }
    } else if (m.state === 'shop') {
      m.anim = 'idle';
      m.stayTimer -= dt;
      if (m.stayTimer <= 0) {
        m.state = 'leave';
        m.anim = 'walk';
        this.notifyStateChange();
      }
    } else if (m.state === 'leave') {
      const arrived = this.moveTowards(m, -46, 275, 84, dt);
      if (arrived) {
        this.merchant = null;
        this.merchantCooldown = 145 + Math.random() * 85;
        this.notifyStateChange();
      }
    }
  }

  buyMerchantOffer() {
    const m = this.merchant;
    if (!m || m.state !== 'shop' || m.bought) return false;
    const offer = m.offer;
    if (this.state.gold < offer.cost) return false;
    this.state.gold -= offer.cost;
    m.bought = true;
    m.stayTimer = Math.min(m.stayTimer, 4);

    if (offer.id === 'frenzy') {
      this.buffs.frenzyTimer = 120;
    } else if (offer.id === 'golden') {
      this.buffs.goldenCharges += 8;
    } else if (offer.id === 'blessing') {
      this.buffs.blessingTimer = 90;
    }

    audio.playGolden();
    this.vibrate([20, 30, 25]);
    this.spawnParticles(m.x, m.y - 20, '#ffe066', 18);
    if (this.callbacks.onToast) {
      this.callbacks.onToast(`${offer.title} ativado!`);
    }
    this.notifyStateChange();
    return true;
  }

  updateShootingStars(dt) {
    const night = this.getNightFactor();
    if (night > 0.42) {
      this.starCooldown -= dt;
      if (this.starCooldown <= 0 && this.shootingStars.length < 2) {
        this.starCooldown = 5.5 + Math.random() * 5.5;
        const startX = 240 + Math.random() * (WORLD_W - 320);
        const startY = 80 + Math.random() * 340;
        this.shootingStars.push({
          x: startX,
          y: startY,
          vx: -(145 + Math.random() * 65),
          vy: 75 + Math.random() * 45,
          life: 4.5,
          maxLife: 4.5,
          trail: []
        });
      }
    }

    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];
      s.life -= dt;
      s.trail.push({ x: s.x, y: s.y });
      if (s.trail.length > 14) s.trail.shift();
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.life <= 0 || s.x < -40 || s.y > WORLD_H + 40) {
        this.shootingStars.splice(i, 1);
      }
    }
  }

  catchShootingStar(index) {
    const s = this.shootingStars[index];
    if (!s) return;
    this.shootingStars.splice(index, 1);
    audio.playStarWish();
    this.vibrate([18, 24, 28]);
    this.spawnParticles(s.x, s.y, '#fff3a1', 16);
    this.spawnParticles(s.x, s.y, '#7ce8ff', 10);

    if (Math.random() < 0.65) {
      const bonus = Math.round((26 + this.state.level * 15) * this.getValueMultiplier());
      this.addGold(bonus, s.x, s.y - 12, true);
      this.addXp(16);
    } else {
      for (const p of this.plots) {
        if (p.state === 'growing') {
          p.progress = Math.min(1, p.progress + 0.25);
          if (p.progress >= 1) p.state = 'ready';
        }
      }
      this.addXp(24);
      this.spawnFloatingText('🌠 Desejo! +25% Safra', s.x, s.y - 14, '#7ce8ff');
    }
  }

  updateBirds(dt) {
    if (this.birds.length < 2 && Math.random() < dt * 0.08) {
      const fromLeft = Math.random() < 0.5;
      this.birds.push({ x: fromLeft ? -30 : WORLD_W + 30, y: 120 + Math.random() * 620, vx: fromLeft ? 54 : -54, animTime: 0 });
    }
    for (let i = this.birds.length - 1; i >= 0; i--) {
      const b = this.birds[i];
      b.animTime += dt;
      b.x += b.vx * dt;
      b.y += Math.sin(this.time * 4 + i) * 10 * dt;
      if (b.x < -60 || b.x > WORLD_W + 60) this.birds.splice(i, 1);
    }
  }

  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.vy += 140 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }

  updateFloatingTexts(dt) {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const t = this.floatingTexts[i];
      t.life -= dt;
      t.y += t.vy * dt;
      if (t.life <= 0) this.floatingTexts.splice(i, 1);
    }
  }

  // --- Tap Interaction ---
  handleTap(screenX, screenY) {
    const { x, y } = this.screenToWorld(screenX, screenY);

    // 0. Shooting stars first (generous touch radius!)
    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];
      if (Math.hypot(x - s.x, y - s.y) < 46) {
        this.catchShootingStar(i);
        return true;
      }
    }

    // 0.5. Traveling Merchant click opens offer modal
    if (this.merchant && this.merchant.state === 'shop' && !this.merchant.bought) {
      if (Math.hypot(x - this.merchant.x, y - (this.merchant.y - 14)) < 44) {
        if (this.callbacks.onOpenMerchant) this.callbacks.onOpenMerchant();
        return true;
      }
    }

    for (const v of this.visitors) {
      if (v.state === 'flee') continue;
      if (Math.hypot(x - v.x, y - (v.y - 16)) < (v.isBoss ? 44 : 34)) {
        this.damageVisitor(v, this.getClickDamage(), true);
        return true;
      }
    }

    // Tap a damaged structure after raiders are gone to help repair faster!
    if (!this.hasActiveRaiders()) {
      for (const s of Object.values(this.damagedStructures)) {
        if (Math.hypot(x - s.x, y - (s.y - 18)) < 46) {
          s.hp = Math.min(100, s.hp + 28);
          this.spawnParticles(s.x, s.y - 18, '#ffd166', 8);
          audio.playPlant();
          this.vibrate(14);
          if (s.hp >= 100) this.finishStructureRepair(s);
          else this.spawnFloatingText('🔨 +28%', s.x, s.y - 44, '#a7f3d0');
          return true;
        }
      }
    }

    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      if (Math.hypot(x - d.x, y - (d.y - 6)) < 28) {
        this.collectDrop(i, true);
        return true;
      }
    }

    if (this.state.upgrades.pond) {
      const dx = (x - ZONES.pond.x) / (ZONES.pond.rx + 25);
      const dy = (y - ZONES.pond.y) / (ZONES.pond.ry + 25);
      if (dx * dx + dy * dy <= 1 || Math.hypot(x - ZONES.pier.x, y - ZONES.pier.y) < 42) {
        if (this.fisher.state === 'reeling') this.finishFishCatch(true);
        else if (this.fisher.state === 'waiting') {
          this.fisher.timer = Math.max(0.2, this.fisher.timer - 3);
          this.spawnParticles(ZONES.pier.x + 28, ZONES.pier.y, '#7ce8ff', 5);
          audio.playWater();
        }
        return true;
      }
    }

    for (const p of this.plots) {
      if (Math.abs(x - p.x) < 28 && Math.abs(y - (p.y - 6)) < 26) {
        if (p.state === 'weed') {
          p.state = 'empty'; this.addXp(2);
          this.spawnParticles(p.x, p.y - 4, '#52b788', 7);
          audio.playWeedPull();
          return true;
        }
        if (p.state === 'empty') {
          const cropId = this.pickNextCropId();
          this.paySeedCost(cropId);
          p.cropId = cropId; p.state = 'growing'; p.progress = 0.08; p.watered = true; p.isGolden = this.rollGolden();
          this.spawnParticles(p.x, p.y - 4, p.isGolden ? '#ffe066' : '#b07d4f', 6);
          audio.playPlant();
          return true;
        }
        if (p.state === 'growing') {
          p.watered = true; p.progress = Math.min(1, p.progress + 0.34);
          if (p.progress >= 1) p.state = 'ready';
          this.spawnParticles(p.x, p.y - 8, '#64c8ff', 7);
          audio.playWater();
          return true;
        }
        if (p.state === 'ready') {
          const crop = getCropById(p.cropId);
          const wasGolden = p.isGolden;
          const mult = (wasGolden ? 2.5 : 1) * this.getCropMarketMultiplier(crop.id);
          const gold = Math.max(1, Math.round(crop.value * this.getValueMultiplier() * 1.15 * mult));
          p.state = 'empty'; p.progress = 0; p.watered = false; p.isGolden = false;
          this.state.harvests += 1;
          if (wasGolden) this.state.goldenHarvests = (this.state.goldenHarvests || 0) + 1;
          this.addGold(gold, p.x, p.y - 26, wasGolden);
          this.addXp(crop.xp + (wasGolden ? 10 : 2));
          this.recordQuestProgress('harvest', 1);
          this.spawnParticles(p.x, p.y - 8, wasGolden ? '#fff07c' : '#ffe066', 9);
          if (wasGolden) { audio.playGolden(); this.vibrate([18, 25, 22]); }
          else audio.playHarvest();
          return true;
        }
      }
    }

    // Tap-to-chop ready trees in Bosque do Lenhador!
    for (const n of this.woodNodes) {
      if (n.state === 'ready' && Math.hypot(x - n.x, y - (n.y - 24)) < 36) {
        n.hp -= 38;
        n.shake = 1;
        this.spawnParticles(n.x, n.y - 20, '#c68b59', 6);
        audio.playGoblinBonk();
        this.vibrate(10);
        if (n.hp <= 0) this.harvestWoodNode(n, true);
        return true;
      }
    }

    // Tap-to-mine ready boulders in Pedreira / Mina!
    for (const r of this.stoneNodes) {
      if (r.state === 'ready' && Math.hypot(x - r.x, y - (r.y - 10)) < 34) {
        r.hp -= 38;
        r.shake = 1;
        this.spawnParticles(r.x, r.y - 10, r.isRich ? '#ffe066' : '#adb5bd', 6);
        audio.playGoblinBonk();
        this.vibrate(10);
        if (r.hp <= 0) this.harvestStoneNode(r, true);
        return true;
      }
    }

    for (const a of this.animals) {
      if (Math.hypot(x - a.x, y - (a.y - 12)) < 30) {
        a.loveTimer = 1.4;
        a.dropTimer = Math.max(0.5, a.dropTimer - 8);
        this.spawnParticles(a.x, a.y - 18, '#ff8fab', 6);
        audio.playPet();
        return true;
      }
    }

    for (const w of this.workers) {
      if (!w.resting && Math.hypot(x - w.x, y - (w.y - 16)) < 28) {
        w.expression = 'expr_love'; w.expressionTimer = 1.2;
        this.spawnParticles(w.x, w.y - 24, '#ffe066', 5);
        audio.playPet();
        return true;
      }
    }

    return false;
  }

  // --- Fullscreen 2D Top-Down Rendering with Night Lighting ---
  render() {
    const ctx = this.ctx;
    const season = this.getSeason();
    const night = this.getNightFactor();

    let meadowA = '#63c74d';
    let meadowB = '#59ba44';
    let grassBlade = '#8be067';
    if (season.id === 'autumn') { meadowA = '#cca554'; meadowB = '#bf9748'; grassBlade = '#e3c072'; }
    else if (season.id === 'winter') { meadowA = '#dcecf4'; meadowB = '#cfe2ed'; grassBlade = '#ffffff'; }
    else if (season.id === 'summer') { meadowA = '#6fd14b'; meadowB = '#64c242'; grassBlade = '#99eb6e'; }

    ctx.fillStyle = meadowA;
    ctx.fillRect(0, 0, this.viewW, this.viewH);

    ctx.save();
    ctx.scale(this.zoom, this.zoom);
    ctx.translate(-Math.round(this.camX), -Math.round(this.camY));
    ctx.imageSmoothingEnabled = false;

    // 1. Official 16px Sunnyside World seasonal tilemap (grass + seamless autotiled dirt roads & garden!)
    const tile = 32;
    const startCol = Math.max(0, Math.floor(this.camX / tile));
    const endCol = Math.min(GRID_COLS, Math.ceil((this.camX + this.viewW / this.zoom) / tile) + 1);
    const startRow = Math.max(0, Math.floor(this.camY / tile));
    const endRow = Math.min(GRID_ROWS, Math.ceil((this.camY + this.viewH / this.zoom) / tile) + 1);

    const seasonalTs = this.getSeasonalTileset(season.id);
    const dirtPebbles = [[9, 7], [10, 7], [11, 7], [9, 8], [10, 8]];

    for (let r = startRow; r < endRow; r++) {
      for (let c = startCol; c < endCol; c++) {
        const dx = c * tile;
        const dy = r * tile;
        if (!seasonalTs) {
          ctx.fillStyle = isDirtTile(c, r) ? (season.id === 'winter' ? '#c9d7e0' : '#d8a06e') : ((r + c) % 2 === 0 ? meadowA : meadowB);
          ctx.fillRect(dx, dy, tile, tile);
          continue;
        }

        if (isDirtTile(c, r)) {
          // Base dirt tile: ~78% clean plain dirt, ~22% subtle pebbles
          const hash = (c * 37 + r * 73) % 23;
          if (hash < 5) {
            const pick = dirtPebbles[hash];
            this.drawTile(ctx, pick[0], pick[1], dx, dy, 1, 1, 2, seasonalTs);
          } else {
            this.drawTile(ctx, 3, 1, dx, dy, 1, 1, 2, seasonalTs);
          }

          // Official 90-degree Sunnyside grass-overhang edge & inner-corner overlays!
          const gN = !isDirtTile(c, r - 1);
          const gS = !isDirtTile(c, r + 1);
          const gW = !isDirtTile(c - 1, r);
          const gE = !isDirtTile(c + 1, r);

          if (gN) this.drawTile(ctx, 5, 8, dx, dy, 1, 1, 2, seasonalTs);
          if (gS) this.drawTile(ctx, 4, 7, dx, dy, 1, 1, 2, seasonalTs);
          if (gW) this.drawTile(ctx, 3, 8, dx, dy, 1, 1, 2, seasonalTs);
          if (gE) this.drawTile(ctx, 6, 7, dx, dy, 1, 1, 2, seasonalTs);

          if (!gN && !gW && !isDirtTile(c - 1, r - 1)) this.drawTile(ctx, 7, 8, dx, dy, 1, 1, 2, seasonalTs);
          if (!gN && !gE && !isDirtTile(c + 1, r - 1)) this.drawTile(ctx, 6, 8, dx, dy, 1, 1, 2, seasonalTs);
          if (!gS && !gW && !isDirtTile(c - 1, r + 1)) this.drawTile(ctx, 4, 8, dx, dy, 1, 1, 2, seasonalTs);
          if (!gS && !gE && !isDirtTile(c + 1, r + 1)) this.drawTile(ctx, 8, 7, dx, dy, 1, 1, 2, seasonalTs);
        } else {
          // Seasonal checkerboard grass + occasional tufted grass
          const hash = (c * 31 + r * 17) % 19;
          if (hash === 0) this.drawTile(ctx, 1, 2, dx, dy, 1, 1, 2, seasonalTs);
          else if (hash === 7) this.drawTile(ctx, 4, 2, dx, dy, 1, 1, 2, seasonalTs);
          else this.drawTile(ctx, (r + c) % 2 === 0 ? 1 : 2, 1, dx, dy, 1, 1, 2, seasonalTs);
        }
      }
    }

    // Official daisies & grass details (skip dirt roads, garden, and pond!)
    const pond = ZONES.pond;
    for (const fl of MEADOW_FLOWERS) {
      if (season.id === 'winter') continue;
      if (isDirtTile(Math.floor(fl.x / 32), Math.floor(fl.y / 32))) continue;
      if (Math.abs(fl.x - pond.x) < 145 && Math.abs(fl.y - pond.y) < 115) continue;
      if (seasonalTs) {
        if (fl.kind === 0) this.drawTile(ctx, 31, 3, fl.x, fl.y, 1, 1, 1.7, seasonalTs);
        else if (fl.kind === 1) this.drawTile(ctx, 33, 3, fl.x, fl.y, 1, 1, 1.7, seasonalTs);
        else this.drawTile(ctx, 34, 3, fl.x, fl.y, 1, 1, 1.7, seasonalTs);
      }
    }

    // Decorative official stone wall along the north village edge
    this.drawStoneWall(ctx, 192, 128, 576, 288, 64);

    // 3. Dedicated Animal Sectors (seasonal grounds + fences + mud/hay details)
    this.drawAnimalSectorsGround(ctx, season);

    // 4. Fenced 4x4 Garden
    this.drawFieldBorder(ctx, season);

    // 5. Pond water & Quarry mine tracks/minecart
    this.drawPondWater(ctx, season);
    this.drawQuarryDecor(ctx, season);

    // 6. Plots
    this.drawPlots(ctx);

    // 7. Y-Sorted World Entities
    const renderList = [];

    const treeFrame = this.time * (this.isRaining ? 3.8 : 2.2);
    for (let i = 0; i < BORDER_TREES.length; i++) {
      const tr = BORDER_TREES[i];
      renderList.push({
        y: tr.y,
        draw: () => {
          ctx.fillStyle = 'rgba(0,0,0,0.16)';
          ctx.beginPath();
          ctx.ellipse(tr.x, tr.y - 2, 22, 8, 0, 0, Math.PI * 2);
          ctx.fill();
          drawStripFrame(ctx, assets.get(tr.type), treeFrame + i * 0.7, 4, tr.x, tr.y + 4, tr.scale, i % 2 === 1);
        }
      });
    }

    for (let i = 0; i < DECOR_MUSHROOMS.length; i++) {
      const m = DECOR_MUSHROOMS[i];
      renderList.push({
        y: m.y,
        draw: () => drawStripFrame(ctx, assets.get(m.key), this.time * 2.4 + i, 4, m.x, m.y + 4, 1.7, false)
      });
    }

    for (const pr of DECOR_PROPS) {
      renderList.push({
        y: pr.y,
        draw: () => {
          const img = assets.get(pr.key);
          if (!img) return;
          const w = img.width * pr.scale;
          const h = img.height * pr.scale;
          ctx.drawImage(img, Math.round(pr.x - w / 2), Math.round(pr.y - h), Math.round(w), Math.round(h));
        }
      });
    }

    // Berry bushes & wooden tree stumps (Sunnyside World signature props!)
    for (const bush of BERRY_BUSHES) {
      renderList.push({ y: bush.y, draw: () => this.drawBerryBush(ctx, bush.x, bush.y, season) });
    }
    for (const st of TREE_STUMPS) {
      renderList.push({ y: st.y, draw: () => this.drawTreeStump(ctx, st.x, st.y, season) });
    }

    // Animal sector shelters (Coop, Barn, Sheep Shelter, Pig Trough)
    renderList.push({ y: ZONES.animalZones.chicken.y + 38, draw: () => this.drawCoopShelter(ctx, ZONES.animalZones.chicken, season) });
    renderList.push({ y: ZONES.animalZones.cow.y + 42, draw: () => this.drawCowShelter(ctx, ZONES.animalZones.cow, season) });
    renderList.push({ y: ZONES.animalZones.sheep.y + 38, draw: () => this.drawSheepShelter(ctx, ZONES.animalZones.sheep, season) });
    renderList.push({ y: ZONES.animalZones.pig.y + 38, draw: () => this.drawPigShelter(ctx, ZONES.animalZones.pig, season) });

    // Village Cottages (always 1 cozy farmhouse + 2nd cabin when cottage upgrade or 3+ helpers!)
    const restingAt1 = this.workers.some((w) => w.resting && w.home === ZONES.cottage1) || this.keepers.some((k) => k.resting && k.home === ZONES.cottage1);
    const restingAt2 = this.workers.some((w) => w.resting && w.home === ZONES.cottage2) || this.keepers.some((k) => k.resting && k.home === ZONES.cottage2);

    renderList.push({
      y: ZONES.cottage1.y + 10,
      draw: () => this.drawCottage(ctx, ZONES.cottage1.x, ZONES.cottage1.y, night, season, restingAt1, true, 'blue')
    });
    if (this.state.upgrades.cottage || this.state.helperCount >= 3) {
      renderList.push({
        y: ZONES.cottage2.y + 10,
        draw: () => this.drawCottage(ctx, ZONES.cottage2.x, ZONES.cottage2.y, night, season, restingAt2, Boolean(this.state.upgrades.cottage), 'red')
      });
    }

    // Well, Windmill, Campfire, Crate
    renderList.push({ y: ZONES.well.y + 6, draw: () => this.drawWell(ctx, ZONES.well.x, ZONES.well.y, season) });
    if (this.state.upgrades.windmill) {
      renderList.push({ y: ZONES.windmill.y + 10, draw: () => this.drawWindmill(ctx, ZONES.windmill.x, ZONES.windmill.y, season) });
    }
    renderList.push({ y: ZONES.campfire.y, draw: () => this.drawCampfire(ctx, ZONES.campfire.x, ZONES.campfire.y, night, season) });
    renderList.push({ y: ZONES.crate.y, draw: () => this.drawCrate(ctx, ZONES.crate.x, ZONES.crate.y) });

    // Wooden Lampposts across the map
    for (const lamp of LAMPS) {
      renderList.push({
        y: lamp.y,
        draw: () => this.drawLamppost(ctx, lamp.x, lamp.y, night)
      });
    }

    // Pond boat, ducks & fisher
    if (this.state.upgrades.pond) {
      renderList.push({
        y: ZONES.pond.y + 28,
        draw: () => {
          const bob = Math.sin(this.time * 2.6) * 2;
          drawStripFrame(ctx, assets.get('coracle'), this.time * 4, 4, ZONES.pond.x + 36, ZONES.pond.y + 38 + bob, 1.4, false);
        }
      });
      for (const d of this.ducks) {
        renderList.push({ y: d.y, draw: () => drawStripFrame(ctx, assets.get('animal_duck'), d.animTime * 5, 4, d.x, d.y + 4, 1.85, !d.facingLeft) });
      }
      renderList.push({ y: ZONES.pier.y + 2, draw: () => this.drawFisher(ctx, ZONES.pier.x - 10, ZONES.pier.y) });
    }

    // Animals
    // Tap-to-chop ready trees in Bosque do Lenhador!
    for (const n of this.woodNodes) {
      if (n.state === 'ready' && Math.hypot(x - n.x, y - (n.y - 24)) < 36) {
        n.hp -= 38;
        n.shake = 1;
        this.spawnParticles(n.x, n.y - 20, '#c68b59', 6);
        audio.playGoblinBonk();
        this.vibrate(10);
        if (n.hp <= 0) this.harvestWoodNode(n, true);
        return true;
      }
    }

    // Tap-to-mine ready boulders in Pedreira / Mina!
    for (const r of this.stoneNodes) {
      if (r.state === 'ready' && Math.hypot(x - r.x, y - (r.y - 10)) < 34) {
        r.hp -= 38;
        r.shake = 1;
        this.spawnParticles(r.x, r.y - 10, r.isRich ? '#ffe066' : '#adb5bd', 6);
        audio.playGoblinBonk();
        this.vibrate(10);
        if (r.hp <= 0) this.harvestStoneNode(r, true);
        return true;
      }
    }

    for (const a of this.animals) {
      renderList.push({
        y: a.y,
        draw: () => {
          const img = assets.get(`animal_${a.type}`);
          const frame = a.targetX !== null ? a.animTime * 6 : a.animTime * 2.2;
          drawStripFrame(ctx, img, frame, a.def.frames, a.x, a.y + 6, 1.7, !a.facingLeft);
          if (a.loveTimer > 0) {
            const love = assets.get('expr_love');
            if (love) ctx.drawImage(love, Math.round(a.x - love.width), Math.round(a.y - 42 - (1.4 - a.loveTimer) * 8), love.width * 2, love.height * 2);
          }
        }
      });
    }

    // Workers (hidden while resting inside cottage)
    for (const w of this.workers) {
      if (w.resting) continue;
      renderList.push({
        y: w.y,
        draw: () => this.drawHuman(ctx, w.x, w.y, w.anim, w.animTime, w.hair, w.facingLeft, 2.0, w.carryingCrop, w.expression, w.carryingGolden)
      });
    }

    // Dedicated Sector Keepers (hidden while resting inside cottage)
    for (const k of this.keepers) {
      if (k.resting) continue;
      renderList.push({
        y: k.y,
        draw: () => this.drawHuman(ctx, k.x, k.y, k.anim, k.animTime, k.hair, k.facingLeft, 1.95, null, k.expression)
      });
    }

    // Harvestable Bosque trees (tree -> stump -> sapling regeneration!)
    for (const n of this.woodNodes) {
      renderList.push({
        y: n.y,
        draw: () => this.drawWoodNode(ctx, n, treeFrame, season)
      });
    }

    // Mineable Quarry boulders (4 rock sizes + golden glint on rich ore!)
    for (const r of this.stoneNodes) {
      renderList.push({
        y: r.y,
        draw: () => this.drawStoneNode(ctx, r, season)
      });
    }

    // Lumberjack & Miner workers (with official sweat/confused expressions!)
    if ((this.state.upgrades.lumberjack || 0) > 0 && !this.lumberjack.resting) {
      const l = this.lumberjack;
      const lumExpr = l.anim === 'axe' ? 'expr_stress' : (l.anim === 'idle' ? 'expr_confused' : null);
      renderList.push({
        y: l.y,
        draw: () => this.drawHuman(ctx, l.x, l.y, l.anim, l.animTime, 'mophair', l.facingLeft, 2.0, null, lumExpr)
      });
    }
    if ((this.state.upgrades.miner || 0) > 0 && !this.miner.resting) {
      const m = this.miner;
      const minExpr = m.anim === 'mining' ? 'expr_stress' : (m.anim === 'idle' ? 'expr_confused' : null);
      renderList.push({
        y: m.y,
        draw: () => this.drawHuman(ctx, m.x, m.y, m.anim, m.animTime, 'bowlhair', m.facingLeft, 2.0, null, minExpr)
      });
    }

    // Guard (shows official anger/attack expression when chasing/fighting raiders!)
    if ((this.state.upgrades.guard || 0) > 0) {
      const guardExpr = (this.guard.anim === 'attack' || this.guard.anim === 'run') ? 'expr_attack' : null;
      renderList.push({
        y: this.guard.y,
        draw: () => this.drawHuman(ctx, this.guard.x, this.guard.y, this.guard.anim, this.guard.animTime, 'spikeyhair', this.guard.facingLeft, 2.05, null, guardExpr)
      });
    }

    // Visitors
    for (const v of this.visitors) {
      renderList.push({ y: v.y, draw: () => this.drawVisitor(ctx, v) });
    }

    // Traveling Merchant & cozy stall
    if (this.merchant) {
      renderList.push({
        y: this.merchant.y,
        draw: () => this.drawMerchant(ctx, this.merchant)
      });
    }

    // Drops
    for (const d of this.drops) {
      renderList.push({ y: d.floorY + 2, draw: () => this.drawDrop(ctx, d) });
    }

    renderList.sort((a, b) => a.y - b.y);
    for (const item of renderList) item.draw();

    // 8. Construction overlays (selectbox corners + official greenbar progress!)
    for (const c of this.constructions) {
      this.drawConstructionOverlay(ctx, c);
    }

    // 8.2 Damaged structure smoke, broken splinters, redbar/greenbar & official repair hammer badge!
    this.drawDamagedStructuresOverlay(ctx);

    // 8.5 Arcing harvested crops tossed into the wooden shipping crate
    for (const t of this.crateTosses) {
      const icon = assets.get(`crop_${t.cropId}_5`);
      if (!icon) continue;
      const p = Math.min(1, t.t);
      const px = t.sx + (t.ex - t.sx) * p;
      const arc = Math.sin(p * Math.PI) * 28;
      const py = t.sy + (t.ey - t.sy) * p - arc;
      const s = 1.65 * (1 - p * 0.15);
      if (t.isGolden) {
        ctx.fillStyle = 'rgba(255, 232, 102, 0.45)';
        ctx.beginPath(); ctx.arc(px, py, 12, 0, Math.PI * 2); ctx.fill();
      }
      ctx.drawImage(icon, Math.round(px - (icon.width * s) / 2), Math.round(py - (icon.height * s) / 2), Math.round(icon.width * s), Math.round(icon.height * s));
    }

    // 9. Flying Birds & Weather VFX
    const birdImg = assets.get('animal_bird');
    for (const b of this.birds) this.drawFlyingBird(ctx, birdImg, b);
    this.drawWeatherVfx(ctx);
    this.drawParticles(ctx);
    this.drawFloatingTexts(ctx);

    ctx.restore();

    // 9. Atmospheric Night Tint + Warm Glowing Lantern Halos on top!
    if (night > 0.05) {
      ctx.fillStyle = night > 0.55
        ? `rgba(14, 22, 54, ${(night - 0.3) * 0.48})`
        : `rgba(218, 120, 56, ${night * 0.22})`;
      ctx.fillRect(0, 0, this.viewW, this.viewH);

      if (night > 0.25) {
        ctx.save();
        ctx.scale(this.zoom, this.zoom);
        ctx.translate(-Math.round(this.camX), -Math.round(this.camY));
        ctx.globalCompositeOperation = 'lighter';

        const drawLightHalo = (lx, ly, radius, intensity) => {
          const g = ctx.createRadialGradient(lx, ly, 2, lx, ly, radius);
          g.addColorStop(0, `rgba(255, 210, 110, ${0.42 * intensity})`);
          g.addColorStop(0.5, `rgba(255, 175, 70, ${0.18 * intensity})`);
          g.addColorStop(1, 'rgba(255, 160, 50, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(lx, ly, radius, 0, Math.PI * 2);
          ctx.fill();
        };

        const flicker = 0.92 + 0.08 * Math.sin(this.time * 9);
        for (const lamp of LAMPS) {
          drawLightHalo(lamp.x, lamp.y - 26, 72, night * flicker);
        }
        drawLightHalo(ZONES.campfire.x, ZONES.campfire.y - 6, 86, night * flicker);
        drawLightHalo(ZONES.cottage1.x + 16, ZONES.cottage1.y - 22, 52, night);
        if (this.state.upgrades.cottage || this.state.helperCount >= 3) {
          drawLightHalo(ZONES.cottage2.x + 16, ZONES.cottage2.y - 22, 52, night);
        }
        ctx.restore();
      }
    }

    // 10. Shooting Stars drawn bright ABOVE night tint!
    if (this.shootingStars.length > 0) {
      ctx.save();
      ctx.scale(this.zoom, this.zoom);
      ctx.translate(-Math.round(this.camX), -Math.round(this.camY));
      this.drawShootingStars(ctx);
      ctx.restore();
    }
  }

  getSeasonalTileset(seasonId) {
    const base = assets.get('tileset');
    if (!base) return null;
    if (seasonId === 'spring') return base;

    if (!this.seasonalTilesets) this.seasonalTilesets = {};
    if (this.seasonalTilesets[seasonId]) return this.seasonalTilesets[seasonId];

    const off = document.createElement('canvas');
    off.width = base.width;
    off.height = base.height;
    const octx = off.getContext('2d');
    octx.drawImage(base, 0, 0);

    try {
      const imgData = octx.getImageData(0, 0, off.width, off.height);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        const a = d[i + 3];
        if (a === 0) continue;
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];

        const isGreen = g > r + 10 && g > b + 10;
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        if (seasonId === 'summer') {
          if (isGreen) {
            d[i] = Math.min(255, Math.round(r * 1.14 + 12));
            d[i + 1] = Math.min(255, Math.round(g * 1.05 + 6));
            d[i + 2] = Math.max(0, Math.round(b * 0.78));
          }
        } else if (seasonId === 'autumn') {
          if (isGreen) {
            d[i] = Math.min(255, Math.round(lum * 232 + 24));
            d[i + 1] = Math.min(255, Math.round(lum * 172 + 16));
            d[i + 2] = Math.min(255, Math.round(lum * 68 + 8));
          }
        } else if (seasonId === 'winter') {
          if (isGreen) {
            d[i] = Math.min(255, Math.round(168 + lum * 86));
            d[i + 1] = Math.min(255, Math.round(188 + lum * 68));
            d[i + 2] = Math.min(255, Math.round(206 + lum * 52));
          } else if (r > 165 && g > 110 && b < 135 && r > g && g > b) {
            // Soften warm tan dirt into frosty winter earth
            d[i] = Math.min(255, Math.round(r * 0.78 + 42));
            d[i + 1] = Math.min(255, Math.round(g * 0.88 + 42));
            d[i + 2] = Math.min(255, Math.round(b * 1.05 + 62));
          }
        }
      }
      octx.putImageData(imgData, 0, 0);
    } catch {
      return base;
    }

    this.seasonalTilesets[seasonId] = off;
    return off;
  }

  drawTile(ctx, col, row, dx, dy, wTiles = 1, hTiles = 1, scale = 2, customSheet = null) {
    const ts = customSheet || assets.get('tileset');
    if (!ts) return;
    ctx.drawImage(
      ts,
      col * 16,
      row * 16,
      wTiles * 16,
      hTiles * 16,
      Math.round(dx),
      Math.round(dy),
      Math.round(wTiles * 16 * scale),
      Math.round(hTiles * 16 * scale)
    );
  }

  drawConstructionOverlay(ctx, c) {
    const pad = 6 + Math.sin(this.time * 6) * 2;
    const x1 = Math.round(c.x - c.w / 2 - pad);
    const y1 = Math.round(c.y - c.h / 2 - pad);
    const x2 = Math.round(c.x + c.w / 2 + pad);
    const y2 = Math.round(c.y + c.h / 2 + pad);

    // Subtle green translucent blueprint glow
    ctx.fillStyle = 'rgba(105, 219, 124, 0.22)';
    ctx.fillRect(x1 + 6, y1 + 6, x2 - x1 - 12, y2 - y1 - 12);

    // Official 4 wooden selectbox corners!
    const s = 2;
    const tl = assets.get('selectbox_tl');
    const tr = assets.get('selectbox_tr');
    const bl = assets.get('selectbox_bl');
    const br = assets.get('selectbox_br');
    if (tl) ctx.drawImage(tl, x1, y1, tl.width * s, tl.height * s);
    if (tr) ctx.drawImage(tr, x2 - tr.width * s, y1, tr.width * s, tr.height * s);
    if (bl) ctx.drawImage(bl, x1, y2 - bl.height * s, bl.width * s, bl.height * s);
    if (br) ctx.drawImage(br, x2 - br.width * s, y2 - br.height * s, br.width * s, br.height * s);

    // Official pixel-art greenbar progress indicator below the build
    const barIdx = Math.min(6, Math.max(0, Math.floor(c.progress * 6.99)));
    const barImg = assets.get(`greenbar_${barIdx}`);
    if (barImg) {
      const bs = 2.6;
      const bw = barImg.width * bs;
      const bh = barImg.height * bs;
      ctx.drawImage(barImg, Math.round(c.x - bw / 2), Math.round(y2 + 6), Math.round(bw), Math.round(bh));
    }
  }

  drawDamagedStructuresOverlay(ctx) {
    const entries = Object.values(this.damagedStructures);
    if (entries.length === 0) return;

    const disc = assets.get('ui_itemdisc');
    const hammer = assets.get('icon_hammer');
    const wood = assets.get('drop_wood');
    const smoke = assets.get('smoke');
    const fireSmall = assets.get('fire_small');

    for (const s of entries) {
      const ratio = Math.max(0, Math.min(1, s.hp / 100));
      const topY = Math.round(s.y - s.h * 0.72);

      // Broken wood splinters & scorch marks around the damaged area
      ctx.fillStyle = 'rgba(38, 22, 14, 0.34)';
      ctx.beginPath();
      ctx.ellipse(s.x, s.y - 6, s.w * 0.36, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      if (wood) {
        ctx.drawImage(wood, Math.round(s.x - 22), Math.round(s.y - 10), Math.round(wood.width * 1.4), Math.round(wood.height * 1.4));
        ctx.drawImage(wood, Math.round(s.x + 8), Math.round(s.y - 6), Math.round(wood.width * 1.25), Math.round(wood.height * 1.25));
      }

      // Billowing smoke & small fire on heavily damaged structures
      if (smoke && s.hp < 75) {
        drawStripFrame(ctx, smoke, this.time * 10, 30, s.x, topY + 12, 1.55, false);
      }
      if (fireSmall && s.hp < 45 && !s.repairing) {
        drawStripFrame(ctx, fireSmall, this.time * 8, 4, s.x - 8, s.y - 14, 1.65, false);
      }

      // Official redbar (damaged) or greenbar (actively being repaired by farmer!)
      const barIdx = Math.min(6, Math.max(0, Math.round(ratio * 6)));
      const barImg = assets.get(s.repairing ? `greenbar_${barIdx}` : `redbar_${barIdx}`);
      if (barImg) {
        const bs = 2.4;
        const bw = barImg.width * bs;
        const bh = barImg.height * bs;
        ctx.drawImage(barImg, Math.round(s.x - bw / 2), Math.round(topY - 8), Math.round(bw), Math.round(bh));
      }

      // Official Sunnyside floating repair hammer badge (itemdisc + hammer!)
      const bob = Math.sin(this.time * 5 + s.x) * 3;
      const badgeY = Math.round(topY - 28 + bob);
      if (disc) {
        const ds = 1.6;
        ctx.drawImage(disc, Math.round(s.x - (disc.width * ds) / 2), Math.round(badgeY - (disc.height * ds) / 2), Math.round(disc.width * ds), Math.round(disc.height * ds));
      }
      if (hammer) {
        const hs = 1.6;
        ctx.drawImage(hammer, Math.round(s.x - (hammer.width * hs) / 2), Math.round(badgeY - (hammer.height * hs) / 2), Math.round(hammer.width * hs), Math.round(hammer.height * hs));
      }
    }
  }

  drawDirtTilePatch(ctx, x, y, cols, rows, season) {
    const T = 32;
    const ts = assets.get('tileset');
    const isWinter = season.id === 'winter';
    const dirtInterior = [
      [3, 1], [3, 1], [9, 7], [10, 7], [11, 7], [9, 8], [10, 8]
    ];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const dx = x + c * T;
        const dy = y + r * T;
        if (ts && !isWinter) {
          const isTop = r === 0;
          const isBot = r === rows - 1;
          const isLeft = c === 0;
          const isRight = c === cols - 1;

          if (isTop && isLeft) this.drawTile(ctx, 5, 34, dx, dy);
          else if (isTop && isRight) this.drawTile(ctx, 7, 34, dx, dy);
          else if (isBot && isLeft) this.drawTile(ctx, 5, 36, dx, dy);
          else if (isBot && isRight) this.drawTile(ctx, 7, 36, dx, dy);
          else if (isTop) this.drawTile(ctx, 6, 34, dx, dy);
          else if (isBot) this.drawTile(ctx, 6, 36, dx, dy);
          else if (isLeft) this.drawTile(ctx, 5, 35, dx, dy);
          else if (isRight) this.drawTile(ctx, 7, 35, dx, dy);
          else {
            const pick = dirtInterior[(c * 5 + r * 11) % dirtInterior.length];
            this.drawTile(ctx, pick[0], pick[1], dx, dy);
          }
        } else {
          ctx.fillStyle = isWinter ? '#c9d7e0' : '#d8a06e';
          ctx.fillRect(dx, dy, T, T);
        }
      }
    }
  }

  drawDirtPaths(ctx, season) {
    // Official Sunnyside World tile-based dirt roads with notched grassy edges & pebbles!
    this.drawDirtTilePatch(ctx, 128, 256, 27, 2, season);
    this.drawDirtTilePatch(ctx, 224, 288, 2, 2, season);
    this.drawDirtTilePatch(ctx, 384, 288, 2, 12, season);
    this.drawDirtTilePatch(ctx, 224, 608, 6, 2, season);
    this.drawDirtTilePatch(ctx, 384, 640, 17, 2, season);
    this.drawDirtTilePatch(ctx, 928, 288, 2, 6, season);
    this.drawDirtTilePatch(ctx, 960, 416, 2, 2, season);
  }

  drawStoneWall(ctx, x, y, width, gateOffset, gateW) {
    const ts = assets.get('tileset');
    if (ts) {
      let idx = 0;
      for (let bx = x; bx < x + width; bx += 32) {
        if (bx >= x + gateOffset - gateW / 2 && bx < x + gateOffset + gateW / 2) {
          this.drawTile(ctx, 46, 2, bx, y);
        } else {
          const tileCol = 44 + (idx % 4);
          this.drawTile(ctx, tileCol, 1, bx, y);
        }
        idx++;
      }
    }
  }

  drawBerryBush(ctx, x, y, season) {
    const ts = this.getSeasonalTileset(season.id);
    if (ts) {
      const row = (x + y) % 2 === 0 ? 3 : 5;
      this.drawTile(ctx, 49, row, x - 24, y - 36, 2, 2, 1.5, ts);
    }
  }

  drawTreeStump(ctx, x, y, _season) {
    const ts = assets.get('tileset');
    if (ts) {
      this.drawTile(ctx, (x % 2 === 0) ? 31 : 32, 5, x - 16, y - 24, 1, 1, 2);
    }
  }

  drawWoodenFenceBox(ctx, x, y, w, h, gateX = null, gateW = 46) {
    const ts = assets.get('tileset');
    if (ts) {
      const T = 32;
      for (let px = x; px < x + w - 12; px += T) {
        if (gateX === null || Math.abs(px + 16 - gateX) >= gateW / 2) {
          this.drawTile(ctx, 39, 2, px, y - 16);
        }
        this.drawTile(ctx, 39, 2, px, y + h - 16);
      }
      for (let py = y; py < y + h - 12; py += T) {
        this.drawTile(ctx, 40, 2, x - 14, py - 8);
        this.drawTile(ctx, 40, 2, x + w - 18, py - 8);
      }
    }
  }

  drawAnimalSectorsGround(ctx, season) {
    const isWinter = season.id === 'winter';
    const isAutumn = season.id === 'autumn';

    // 1. Galinheiro (straw & warm dirt)
    const ch = ZONES.animalZones.chicken;
    ctx.fillStyle = isWinter ? 'rgba(210, 224, 232, 0.72)' : 'rgba(214, 184, 118, 0.45)';
    ctx.beginPath(); ctx.roundRect(ch.x, ch.y, ch.w, ch.h, 12); ctx.fill();
    // Little straw flecks
    ctx.fillStyle = '#e9c46a';
    for (let i = 0; i < 8; i++) {
      ctx.fillRect(ch.x + 28 + (i * 23) % (ch.w - 50), ch.y + 58 + (i * 37) % (ch.h - 75), 9, 3);
    }
    this.drawWoodenFenceBox(ctx, ch.x, ch.y, ch.w, ch.h, ch.x + ch.w / 2, 64);

    // 2. Pasto das Vacas (seasonal lush grass / autumn / snow!)
    const cw = ZONES.animalZones.cow;
    ctx.fillStyle = isWinter
      ? 'rgba(226, 240, 248, 0.85)'
      : isAutumn
        ? 'rgba(186, 148, 72, 0.45)'
        : 'rgba(104, 174, 80, 0.42)';
    ctx.beginPath(); ctx.roundRect(cw.x, cw.y, cw.w, cw.h, 12); ctx.fill();
    this.drawWoodenFenceBox(ctx, cw.x, cw.y, cw.w, cw.h, cw.x + cw.w / 2, 64);

    // 3. Aprisco das Ovelhas (soft clover / winter frost)
    const sh = ZONES.animalZones.sheep;
    ctx.fillStyle = isWinter
      ? 'rgba(224, 238, 246, 0.85)'
      : isAutumn
        ? 'rgba(194, 160, 88, 0.42)'
        : 'rgba(116, 184, 92, 0.4)';
    ctx.beginPath(); ctx.roundRect(sh.x, sh.y, sh.w, sh.h, 12); ctx.fill();
    this.drawWoodenFenceBox(ctx, sh.x, sh.y, sh.w, sh.h, sh.x + sh.w / 2, 64);

    // 4. Curral dos Porcos (dirt + cozy mud puddle!)
    const pg = ZONES.animalZones.pig;
    ctx.fillStyle = isWinter ? 'rgba(188, 198, 206, 0.65)' : 'rgba(156, 114, 72, 0.45)';
    ctx.beginPath(); ctx.roundRect(pg.x, pg.y, pg.w, pg.h, 12); ctx.fill();
    // Mud puddle
    ctx.fillStyle = '#7c5334';
    ctx.beginPath(); ctx.ellipse(pg.x + 150, pg.y + 115, 42, 24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#946542';
    ctx.beginPath(); ctx.ellipse(pg.x + 146, pg.y + 112, 28, 15, 0, 0, Math.PI * 2); ctx.fill();
    this.drawWoodenFenceBox(ctx, pg.x, pg.y, pg.w, pg.h, pg.x + pg.w / 2, 64);
  }

  drawCoopShelter(ctx, z, season) {
    const x = z.x + 48;
    const y = z.y + 38;
    ctx.fillStyle = '#c89660';
    ctx.fillRect(x - 22, y - 22, 44, 24);
    ctx.fillStyle = '#5c381c';
    ctx.fillRect(x - 6, y - 10, 12, 12); // chicken door
    ctx.fillStyle = season.id === 'winter' ? '#e8f4fa' : '#b84a39';
    ctx.beginPath();
    ctx.moveTo(x - 27, y - 20);
    ctx.lineTo(x, y - 36);
    ctx.lineTo(x + 27, y - 20);
    ctx.closePath();
    ctx.fill();
  }

  drawCowShelter(ctx, z, season) {
    const x = z.x + 56;
    const y = z.y + 42;
    // Open wooden barn shelter + water trough
    ctx.fillStyle = '#8b5a2b';
    ctx.fillRect(x - 26, y - 26, 6, 28);
    ctx.fillRect(x + 20, y - 26, 6, 28);
    ctx.fillStyle = '#a06a38';
    ctx.fillRect(x - 26, y - 26, 52, 8);
    ctx.fillStyle = season.id === 'winter' ? '#e8f4fa' : '#a83c2d';
    ctx.beginPath();
    ctx.moveTo(x - 32, y - 22);
    ctx.lineTo(x, y - 40);
    ctx.lineTo(x + 32, y - 22);
    ctx.closePath();
    ctx.fill();
    // Official water trough from tileset (37..38, 17)
    const ts = assets.get('tileset');
    if (ts) {
      this.drawTile(ctx, 37, 17, z.x + 148, z.y + 22, 2, 1, 1.8);
    }
  }

  drawSheepShelter(ctx, z, season) {
    // Golden hay bales + small shelter
    const x = z.x + 52;
    const y = z.y + 38;
    ctx.fillStyle = '#e0b34c';
    ctx.fillRect(x - 22, y - 14, 24, 16);
    ctx.fillRect(x + 6, y - 12, 22, 14);
    ctx.strokeStyle = '#9c711c';
    ctx.lineWidth = 2;
    ctx.strokeRect(x - 22, y - 14, 24, 16);
    ctx.strokeRect(x + 6, y - 12, 22, 14);
    if (season.id === 'winter') {
      ctx.fillStyle = '#edf6fa';
      ctx.fillRect(x - 22, y - 14, 24, 4);
      ctx.fillRect(x + 6, y - 12, 22, 4);
    }
  }

  drawPigShelter(ctx, z, _season) {
    // Wooden feeding trough
    const x = z.x + 54;
    const y = z.y + 34;
    ctx.fillStyle = '#6b4322';
    ctx.fillRect(x - 22, y - 8, 44, 15);
    ctx.fillStyle = '#c89b62';
    ctx.fillRect(x - 18, y - 5, 36, 9);
  }

  drawLamppost(ctx, x, y, night) {
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.ellipse(x, y + 2, 6, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wooden post
    ctx.fillStyle = '#5c381c';
    ctx.fillRect(x - 2, y - 28, 4, 30);
    ctx.fillStyle = '#8b5e34';
    ctx.fillRect(x - 1, y - 27, 2, 28);
    // Cross arm & lantern box
    ctx.fillStyle = '#5c381c';
    ctx.fillRect(x - 6, y - 28, 12, 3);
    ctx.fillStyle = '#3d2817';
    ctx.fillRect(x - 4, y - 25, 8, 9);
    // Glowing amber lantern at night/sunset
    ctx.fillStyle = night > 0.2 ? '#ffe066' : '#c9d6df';
    ctx.fillRect(x - 2, y - 23, 4, 5);
  }

  drawFieldBorder(ctx, _season) {
    // Grid-snapped 8x7 tile garden fence (c16..c23, r11..r17) with 64px gate aligned to road spur (c19..c20)!
    this.drawWoodenFenceBox(ctx, 512, 352, 256, 224, 640, 64);
  }

  drawPondWater(ctx, season) {
    const pond = ZONES.pond;
    const ts = this.getSeasonalTileset(season ? season.id : 'spring');
    const building = this.getConstruction('pond');

    if (!this.state.upgrades.pond) {
      if (ts) {
        this.drawTile(ctx, 11, 18, pond.x - 32, pond.y - 32, 2, 2, 2, ts);
        this.drawTile(ctx, 5, 8, pond.x - 32, pond.y - 32, 1, 1, 2, ts);
        this.drawTile(ctx, 5, 8, pond.x, pond.y - 32, 1, 1, 2, ts);
        this.drawTile(ctx, 4, 7, pond.x - 32, pond.y, 1, 1, 2, ts);
        this.drawTile(ctx, 4, 7, pond.x, pond.y, 1, 1, 2, ts);
      }
      return;
    }

    ctx.save();
    if (building) ctx.globalAlpha = 0.55;

    // Authentic Sunnyside World tiled lake (8x6 tiles = 256x192px) with seasonal grassy overhang edges,
    // earthy north bank, animated water sparkles & official wooden pier!
    const cols = 8;
    const rows = 6;
    const T = 32;
    const lx = 1024;
    const ly = 352;
    const isWinter = season && season.id === 'winter';

    if (ts) {
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const dx = lx + c * T;
          const dy = ly + r * T;
          const wc = 11 + (c % 4);
          const wr = 18 + (r % 4);
          this.drawTile(ctx, wc, wr, dx, dy, 1, 1, 2, ts);
        }
      }

      // Earthy cliff wall on the north shoreline + animated white foam
      ctx.fillStyle = isWinter ? '#9fb3c2' : '#b06c41';
      ctx.fillRect(lx + 4, ly + 4, cols * T - 8, 12);
      ctx.fillStyle = isWinter ? '#7d93a3' : '#8b4e2b';
      ctx.fillRect(lx + 4, ly + 13, cols * T - 8, 3);
      const foamWave = Math.sin(this.time * 3) * 1.5;
      ctx.fillStyle = 'rgba(235, 249, 255, 0.85)';
      ctx.fillRect(lx + 8, ly + 16 + foamWave * 0.5, cols * T - 16, 3);

      // Subtle animated water sparkle glints from tileset (11..14, 22)
      const glintFrame = Math.floor(this.time * 4) % 4;
      this.drawTile(ctx, 11 + glintFrame, 22, lx + 56, ly + 52, 1, 1, 1.5, ts);
      this.drawTile(ctx, 11 + ((glintFrame + 2) % 4), 22, lx + 178, ly + 118, 1, 1, 1.5, ts);

      if (isWinter) {
        // Cozy frosted ice sheen along pond rim in winter
        ctx.strokeStyle = 'rgba(225, 244, 255, 0.48)';
        ctx.lineWidth = 6;
        ctx.strokeRect(lx + 6, ly + 18, cols * T - 12, rows * T - 24);
      }

      // Seasonal notched grass-overhang edges around all 4 sides of the lake!
      for (let c = 0; c < cols; c++) {
        this.drawTile(ctx, 5, 8, lx + c * T, ly, 1, 1, 2, ts);
        this.drawTile(ctx, 4, 7, lx + c * T, ly + (rows - 1) * T, 1, 1, 2, ts);
      }
      for (let r = 0; r < rows; r++) {
        this.drawTile(ctx, 3, 8, lx, ly + r * T, 1, 1, 2, ts);
        this.drawTile(ctx, 6, 7, lx + (cols - 1) * T, ly + r * T, 1, 1, 2, ts);
      }

      // Official wooden bridge/pier from tileset (39..41, 5..6)
      this.drawTile(ctx, 39, 5, ZONES.pier.x - 36, ZONES.pier.y - 26, 3, 2, 1.8, ts);
    }
    ctx.restore();
  }

  drawQuarryDecor(ctx, season) {
    const ts = this.getSeasonalTileset(season ? season.id : 'spring');
    if (!ts) return;
    // Gravel quarry floor patch (SE below lake)
    ctx.fillStyle = season.id === 'winter' ? 'rgba(182, 196, 208, 0.45)' : 'rgba(130, 126, 122, 0.28)';
    ctx.beginPath();
    ctx.roundRect(1038, 608, 276, 198, 22);
    ctx.fill();
    // Official Sunnyside mine railway tracks (45..47, 7..8) & minecart (44, 7)!
    this.drawTile(ctx, 45, 7, 1110, 682, 3, 2, 2, ts);
    this.drawTile(ctx, 44, 7, 1126, 680, 1, 1, 2, ts);
  }

  drawWoodNode(ctx, n, treeFrame, season) {
    const ts = this.getSeasonalTileset(season.id);
    const sx = n.shake > 0 ? Math.sin(this.time * 48) * 3 * n.shake : 0;
    if (n.state === 'ready') {
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.beginPath();
      ctx.ellipse(n.x, n.y - 2, 20, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      drawStripFrame(ctx, assets.get(n.type), treeFrame + n.id * 0.9, 4, n.x + sx, n.y + 4, 2.15, n.id % 2 === 1);
      if (n.hp < 100) {
        const barIdx = Math.min(6, Math.max(0, Math.round((n.hp / 100) * 6)));
        const barImg = assets.get(`greenbar_${barIdx}`);
        if (barImg) ctx.drawImage(barImg, Math.round(n.x - barImg.width), Math.round(n.y + 6), barImg.width * 2, barImg.height * 2);
      }
    } else if (n.state === 'stump' && ts) {
      this.drawTile(ctx, 31 + (n.id % 2), 5, n.x - 16, n.y - 24, 1, 1, 2, ts);
    } else if (n.state === 'sapling' && ts) {
      this.drawTile(ctx, 51, 4, n.x - 16, n.y - 24, 1, 1, 2, ts);
    }
  }

  drawStoneNode(ctx, r, season) {
    const ts = this.getSeasonalTileset(season.id);
    if (!ts) return;
    const sx = r.shake > 0 ? Math.sin(this.time * 48) * 2.5 * r.shake : 0;
    if (r.state === 'ready') {
      const col = r.hp > 66 ? 31 : (r.hp > 33 ? 32 : 33);
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.beginPath();
      ctx.ellipse(r.x, r.y + 2, 16, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      this.drawTile(ctx, col, 4, r.x - 18 + sx, r.y - 24, 1, 1, 2.3, ts);
      if (r.isRich) {
        const glint = assets.get('glint');
        if (glint) drawStripFrame(ctx, glint, this.time * 5 + r.id, 6, r.x + 6, r.y - 12, 1.8, false);
      }
      if (r.hp < 100) {
        const barIdx = Math.min(6, Math.max(0, Math.round((r.hp / 100) * 6)));
        const barImg = assets.get(`greenbar_${barIdx}`);
        if (barImg) ctx.drawImage(barImg, Math.round(r.x - barImg.width), Math.round(r.y + 6), barImg.width * 2, barImg.height * 2);
      }
    } else {
      // Regenerating small pebbles (34, 4)
      ctx.save();
      ctx.globalAlpha = 0.65;
      this.drawTile(ctx, 34, 4, r.x - 14, r.y - 18, 1, 1, 1.8, ts);
      ctx.restore();
    }
  }

  drawPlots(ctx) {
    const soilDry = assets.get('soil_dry');
    const soilWet = assets.get('soil_wet');
    const glint = assets.get('glint');

    for (const p of this.plots) {
      const soilImg = p.watered ? soilWet : soilDry;
      if (soilImg) {
        const sw = soilImg.width * 2.8;
        const sh = soilImg.height * 2.8;
        ctx.drawImage(soilImg, Math.round(p.x - sw / 2), Math.round(p.y - sh / 2), sw, sh);
      }

      if (p.state === 'weed') {
        ctx.fillStyle = '#2d6a4f';
        ctx.fillRect(Math.round(p.x - 9), Math.round(p.y - 10), 4, 10);
        ctx.fillRect(Math.round(p.x - 2), Math.round(p.y - 14), 4, 14);
        ctx.fillRect(Math.round(p.x + 4), Math.round(p.y - 9), 4, 9);
        ctx.fillStyle = '#52b788';
        ctx.fillRect(Math.round(p.x - 6), Math.round(p.y - 12), 3, 6);
        continue;
      }

      if (p.state === 'growing' || p.state === 'ready') {
        const stage = p.state === 'ready' ? 4 : Math.min(3, Math.floor(p.progress * 4));
        const cropImg = assets.get(`crop_${p.cropId}_${stage}`);
        if (p.isGolden) {
          const glow = ctx.createRadialGradient(p.x, p.y - 6, 2, p.x, p.y - 6, 22);
          glow.addColorStop(0, 'rgba(255, 232, 102, 0.6)');
          glow.addColorStop(1, 'rgba(255, 232, 102, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath(); ctx.arc(p.x, p.y - 6, 22, 0, Math.PI * 2); ctx.fill();
        }
        if (cropImg) {
          const scale = 2.5;
          const cw = cropImg.width * scale;
          const ch = cropImg.height * scale;
          const sway = p.state === 'ready' ? Math.sin(this.time * 4 + p.id) * 1.5 : 0;
          ctx.drawImage(cropImg, Math.round(p.x - cw / 2 + sway), Math.round(p.y - ch + 8), Math.round(cw), Math.round(ch));
        }
        if ((p.state === 'ready' || p.isGolden) && glint) {
          drawStripFrame(ctx, glint, this.time * 6 + p.id, 6, p.x + 10, p.y - 14, 2.2, false);
        } else if (p.state === 'growing') {
          const bw = 30;
          ctx.fillStyle = 'rgba(20, 20, 20, 0.45)';
          ctx.fillRect(Math.round(p.x - bw / 2), Math.round(p.y + 14), bw, 4);
          ctx.fillStyle = p.isGolden ? '#ffe066' : p.watered ? '#6ee787' : '#e9c46a';
          ctx.fillRect(Math.round(p.x - bw / 2), Math.round(p.y + 14), Math.round(bw * p.progress), 4);
        }
      }
    }
  }

  drawWell(ctx, wx, wy, _season) {
    const ts = assets.get('tileset');
    if (ts) {
      this.drawTile(ctx, 40, 19, wx - 24, wy - 34, 2, 2, 1.6);
    }
  }

  drawCottage(ctx, cx, cy, night, season, someoneResting, hasSmoke, roofStyle = 'blue') {
    const isBuilding = roofStyle === 'red' && Boolean(this.getConstruction('cottage'));
    ctx.save();
    if (isBuilding) ctx.globalAlpha = 0.55;
    // Authentic Sunnyside World house: dark pixel outline, wooden plank walls, cream corner trim, tiled colored roof & stone chimney!
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(cx, cy + 8, 42, 13, 0, 0, Math.PI * 2); ctx.fill();

    const roofMain = season.id === 'winter' ? '#d8eef8' : roofStyle === 'blue' ? '#0096d6' : '#e63946';
    const roofDark = season.id === 'winter' ? '#a9cbe0' : roofStyle === 'blue' ? '#006da8' : '#b82433';
    const roofHi = season.id === 'winter' ? '#ffffff' : roofStyle === 'blue' ? '#4cc9f0' : '#ff6b78';

    // Outer pixel border for walls
    ctx.fillStyle = '#3b251e';
    ctx.fillRect(cx - 34, cy - 38, 68, 44);
    // Horizontal wooden planks
    ctx.fillStyle = '#d99b66';
    ctx.fillRect(cx - 32, cy - 36, 64, 40);
    ctx.fillStyle = '#b87644';
    for (let py = cy - 30; py < cy + 4; py += 7) {
      ctx.fillRect(cx - 32, py, 64, 2);
    }
    // Cream corner pillars (Sunnyside World signature!)
    ctx.fillStyle = '#f5dfc0';
    ctx.fillRect(cx - 32, cy - 36, 5, 40);
    ctx.fillRect(cx + 27, cy - 36, 5, 40);

    // Door
    ctx.fillStyle = '#3b251e';
    ctx.fillRect(cx - 10, cy - 18, 20, 22);
    ctx.fillStyle = roofStyle === 'blue' ? '#1c4d7a' : '#7b3e24';
    ctx.fillRect(cx - 8, cy - 16, 16, 20);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(cx + 4, cy - 7, 3, 3);

    // Glowing Window
    ctx.fillStyle = '#3b251e';
    ctx.fillRect(cx + 12, cy - 26, 13, 13);
    ctx.fillStyle = night > 0.3 || someoneResting ? '#ffe066' : '#66d2ff';
    ctx.fillRect(cx + 14, cy - 24, 9, 9);
    ctx.fillStyle = '#3b251e';
    ctx.fillRect(cx + 18, cy - 24, 1, 9);
    ctx.fillRect(cx + 14, cy - 20, 9, 1);

    // Tiled Roof with cream ridge & dark pixel outline
    ctx.fillStyle = '#3b251e';
    ctx.fillRect(cx - 38, cy - 66, 76, 32);
    ctx.fillStyle = roofMain;
    ctx.fillRect(cx - 36, cy - 64, 72, 28);
    // Shingle rows
    ctx.fillStyle = roofDark;
    for (let ry = cy - 56; ry < cy - 36; ry += 7) {
      ctx.fillRect(cx - 36, ry, 72, 2);
    }
    // Bright top ridge + side trim
    ctx.fillStyle = roofHi;
    ctx.fillRect(cx - 34, cy - 63, 68, 6);
    ctx.fillStyle = '#f5dfc0';
    ctx.fillRect(cx - 36, cy - 64, 4, 28);
    ctx.fillRect(cx + 32, cy - 64, 4, 28);
    ctx.fillRect(cx - 36, cy - 38, 72, 3);

    // Stone Chimney + animated smoke
    ctx.fillStyle = '#3b251e';
    ctx.fillRect(cx + 14, cy - 74, 14, 16);
    ctx.fillStyle = '#8d99ae';
    ctx.fillRect(cx + 16, cy - 72, 10, 12);
    ctx.fillStyle = '#edf2f4';
    ctx.fillRect(cx + 15, cy - 73, 12, 4);
    if (hasSmoke || someoneResting) {
      drawStripFrame(ctx, assets.get('smoke'), this.time * 9, 30, cx + 21, cy - 70, 1.4, false);
    }

    if (someoneResting) {
      const bob = Math.sin(this.time * 3) * 4;
      ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff9d6';
      ctx.fillText('💤', Math.round(cx - 12), Math.round(cy - 76 + bob));
    }
    ctx.restore();
  }

  drawWindmill(ctx, mx, my, season) {
    const isBuilding = Boolean(this.getConstruction('windmill'));
    ctx.save();
    if (isBuilding) ctx.globalAlpha = 0.55;
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(mx, my + 8, 26, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3b251e'; ctx.fillRect(mx - 19, my - 64, 38, 68);
    ctx.fillStyle = '#d99b66'; ctx.fillRect(mx - 17, my - 62, 34, 64);
    ctx.fillStyle = '#f5dfc0';
    ctx.fillRect(mx - 17, my - 62, 4, 64);
    ctx.fillRect(mx + 13, my - 62, 4, 64);
    ctx.fillStyle = '#b87644';
    for (let py = my - 54; py < my; py += 8) ctx.fillRect(mx - 13, py, 26, 2);
    ctx.fillStyle = '#3b251e'; ctx.fillRect(mx - 7, my - 20, 14, 22);
    ctx.fillStyle = '#6b3e22'; ctx.fillRect(mx - 5, my - 18, 10, 20);
    ctx.fillStyle = '#3b251e';
    ctx.beginPath(); ctx.moveTo(mx - 23, my - 58); ctx.lineTo(mx, my - 80); ctx.lineTo(mx + 23, my - 58); ctx.closePath(); ctx.fill();
    ctx.fillStyle = season.id === 'winter' ? '#e8f4fa' : '#f48c06';
    ctx.beginPath(); ctx.moveTo(mx - 20, my - 60); ctx.lineTo(mx, my - 77); ctx.lineTo(mx + 20, my - 60); ctx.closePath(); ctx.fill();
    const windmillBroken = Boolean(this.damagedStructures.windmill && this.damagedStructures.windmill.broken);
    const bladeFrame = windmillBroken ? 0 : this.time * (this.isRaining ? 9 : 6);
    drawStripFrame(ctx, assets.get('windmill'), bladeFrame, 9, mx, my - 12, 1.02, false);
    ctx.restore();
  }

  drawCampfire(ctx, fx, fy, _night, _season) {
    const ts = assets.get('tileset');
    if (ts) {
      this.drawTile(ctx, 37, 21, fx - 24, fy - 14, 2, 1, 1.5);
    }
    drawStripFrame(ctx, assets.get('fire'), this.time * 7, 4, fx, fy + 4, 2.2, false);
  }

  drawCrate(ctx, x, y) {
    const base = assets.get('crate_base');
    const top = assets.get('crate_top');
    const bounce = Math.sin(this.crateBounce * Math.PI);
    const sx = 2.25 * (1 + bounce * 0.1);
    const sy = 2.25 * (1 - bounce * 0.08);

    // 1. Back/inside of wooden crate
    if (base) {
      const bw = Math.round(base.width * sx);
      const bh = Math.round(base.height * sy);
      ctx.drawImage(base, Math.round(x - bw / 2), Math.round(y - bh + 6), bw, bh);
    }

    // 2. Freshly delivered crops piled neatly INSIDE the crate!
    const slots = [
      { ox: -7, oy: -18 },
      { ox: 7, oy: -18 },
      { ox: 0, oy: -15 }
    ];
    for (let i = 0; i < this.crateContents.length; i++) {
      const item = this.crateContents[i];
      const icon = assets.get(`crop_${item.cropId}_5`);
      if (!icon) continue;
      const slot = slots[i % slots.length];
      const s = 1.45;
      const iw = Math.round(icon.width * s);
      const ih = Math.round(icon.height * s);
      if (item.isGolden) {
        ctx.fillStyle = 'rgba(255, 232, 102, 0.4)';
        ctx.beginPath(); ctx.arc(x + slot.ox, y + slot.oy, 9, 0, Math.PI * 2); ctx.fill();
      }
      ctx.drawImage(icon, Math.round(x + slot.ox - iw / 2), Math.round(y + slot.oy - ih / 2 + bounce * 2), iw, ih);
    }

    // 3. Front rim of wooden crate layered over the crops
    if (top) {
      const tw = Math.round(top.width * sx);
      const th = Math.round(top.height * sy);
      ctx.drawImage(top, Math.round(x - tw / 2), Math.round(y - th - 10), tw, th);
    }
  }

  drawFisher(ctx, fx, fy) {
    const f = this.fisher;
    const cfg = HUMAN_ANIMS[f.anim] || HUMAN_ANIMS.waiting;
    const frame = f.animTime * cfg.fps;
    const drawY = fy + 25.5 * 1.95;
    drawStripFrame(ctx, assets.get(`human_base_${f.anim}`), frame, cfg.frames, fx, drawY, 1.95, false);
    drawStripFrame(ctx, assets.get(`human_mophair_${f.anim}`), frame, cfg.frames, fx, drawY, 1.95, false);
    drawStripFrame(ctx, assets.get(`human_tools_${f.anim}`), frame, cfg.frames, fx, drawY, 1.95, false);
    if (f.biteBonusWindow) {
      const alert = assets.get('expr_alerted');
      if (alert) {
        const bob = Math.sin(this.time * 14) * 2.5;
        ctx.drawImage(alert, Math.round(fx - alert.width), Math.round(fy - 40 + bob), alert.width * 2, alert.height * 2);
      }
    }
  }

  drawHuman(ctx, x, y, anim, animTime, hair, facingLeft, scale, carryingCrop, expression, carryingGolden = false) {
    const cfg = HUMAN_ANIMS[anim] || HUMAN_ANIMS.idle;
    const frame = animTime * cfg.fps;
    const drawY = y + 25.5 * scale;

    ctx.fillStyle = 'rgba(0,0,0,0.24)';
    ctx.beginPath(); ctx.ellipse(x, y, 8.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();

    drawStripFrame(ctx, assets.get(`human_base_${anim}`), frame, cfg.frames, x, drawY, scale, facingLeft);
    drawStripFrame(ctx, assets.get(`human_${hair}_${anim}`), frame, cfg.frames, x, drawY, scale, facingLeft);
    drawStripFrame(ctx, assets.get(`human_tools_${anim}`), frame, cfg.frames, x, drawY, scale, facingLeft);

    if (carryingCrop) {
      const icon = assets.get(`crop_${carryingCrop}_5`);
      if (icon) {
        const s = 0.58 * scale;
        const iw = Math.round(icon.width * s);
        const ih = Math.round(icon.height * s);
        const crateCenterY = y - 21.5 * scale;
        const bob = Math.sin(animTime * cfg.fps * 0.8) * 1.1;
        if (carryingGolden) {
          ctx.fillStyle = 'rgba(255, 232, 102, 0.45)';
          ctx.beginPath();
          ctx.arc(x, crateCenterY + bob, 11, 0, Math.PI * 2);
          ctx.fill();
        }
        const bundle = [
          { ox: -4.5, oy: -1.5 },
          { ox: 4.5, oy: -1.5 },
          { ox: 0, oy: 1.5 }
        ];
        for (const b of bundle) {
          ctx.drawImage(icon, Math.round(x + b.ox - iw / 2), Math.round(crateCenterY + b.oy - ih / 2 + bob), iw, ih);
        }
      }
    }
    if (expression) {
      const exprImg = assets.get(expression);
      if (exprImg) ctx.drawImage(exprImg, Math.round(x - exprImg.width), Math.round(y - 40), exprImg.width * 2, exprImg.height * 2);
    }
  }

  drawFlyingBird(ctx, img, b) {
    if (!img) return;
    const totalFrames = 4;
    const fw = img.width / totalFrames;
    const cropH = Math.max(1, img.height - 3);
    const fi = Math.floor(b.animTime * 9) % totalFrames;
    const scale = 1.75;
    const dw = fw * scale;
    const dh = cropH * scale;
    const hover = Math.sin(this.time * 8 + b.x * 0.04) * 5;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
    ctx.beginPath(); ctx.ellipse(b.x, b.y + 42, 8, 3, 0, 0, Math.PI * 2); ctx.fill();

    ctx.save();
    ctx.translate(Math.round(b.x), Math.round(b.y + hover));
    if (b.vx > 0) ctx.scale(-1, 1);
    ctx.rotate(-0.12);
    ctx.drawImage(img, Math.floor(fi * fw), 0, Math.floor(fw), cropH, Math.round(-dw / 2), Math.round(-dh / 2), Math.round(dw), Math.round(dh));
    ctx.restore();
  }

  drawMerchant(ctx, m) {
    // Cozy striped merchant stall when parked
    if (m.state === 'shop') {
      const sx = m.x - 24;
      const sy = m.y - 6;
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.beginPath(); ctx.ellipse(sx, sy + 4, 24, 8, 0, 0, Math.PI * 2); ctx.fill();
      // Wooden counter
      ctx.fillStyle = '#8b5a2b';
      ctx.fillRect(sx - 20, sy - 14, 40, 16);
      ctx.fillStyle = '#c4925c';
      ctx.fillRect(sx - 22, sy - 16, 44, 5);
      // Poles & striped awning
      ctx.fillStyle = '#5c381c';
      ctx.fillRect(sx - 18, sy - 38, 3, 24);
      ctx.fillRect(sx + 15, sy - 38, 3, 24);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#7b2cbf' : '#ffd166';
        ctx.fillRect(sx - 21 + i * 7, sy - 42, 7, 10);
      }
    }

    this.drawHuman(ctx, m.x, m.y, m.anim, m.animTime, 'mophair', m.facingLeft, 2.05, null, null);

    if (m.state === 'shop' && !m.bought) {
      const bob = Math.sin(this.time * 6) * 3;
      const chat = assets.get('expr_chat');
      const ind = assets.get('ui_indicator');
      if (chat) {
        ctx.drawImage(chat, Math.round(m.x - chat.width), Math.round(m.y - 54 + bob), chat.width * 2, chat.height * 2);
      }
      if (ind) {
        ctx.drawImage(ind, Math.round(m.x - ind.width), Math.round(m.y - 72 + bob * 1.4), ind.width * 2, ind.height * 2);
      }
    }
  }

  drawShootingStars(ctx) {
    for (const s of this.shootingStars) {
      if (s.trail.length > 1) {
        for (let i = 1; i < s.trail.length; i++) {
          const p0 = s.trail[i - 1];
          const p1 = s.trail[i];
          const alpha = (i / s.trail.length) * 0.85;
          ctx.strokeStyle = `rgba(255, 244, 175, ${alpha})`;
          ctx.lineWidth = (i / s.trail.length) * 4.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
      }
      // Glowing star head
      const glow = ctx.createRadialGradient(s.x, s.y, 2, s.x, s.y, 18);
      glow.addColorStop(0, 'rgba(255, 255, 230, 1)');
      glow.addColorStop(0.4, 'rgba(255, 224, 102, 0.75)');
      glow.addColorStop(1, 'rgba(124, 232, 255, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(s.x - 3), Math.round(s.y - 3), 6, 6);
    }
  }

  drawVisitor(ctx, v) {
    const animSet = v.kind === 'skeleton' ? SKELETON_ANIMS : GOBLIN_ANIMS;
    const cfg = animSet[v.anim] || animSet.walk;
    const img = assets.get(`${v.kind}_${v.anim}`);
    if (v.isBoss) {
      const aura = ctx.createRadialGradient(v.x, v.y - 14, 4, v.x, v.y - 14, 32);
      aura.addColorStop(0, 'rgba(199, 125, 255, 0.5)');
      aura.addColorStop(1, 'rgba(199, 125, 255, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath(); ctx.arc(v.x, v.y - 14, 32, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.24)';
    ctx.beginPath(); ctx.ellipse(v.x, v.y, v.isBoss ? 13 : 8.5, v.isBoss ? 4.5 : 3.2, 0, 0, Math.PI * 2); ctx.fill();
    drawStripFrame(ctx, img, v.animTime * cfg.fps, cfg.frames, v.x, v.y + 25.5 * v.scale, v.scale, v.facingLeft);
    if (v.state !== 'flee') {
      const bw = v.isBoss ? 46 : 30;
      const bh = v.isBoss ? 6 : 4;
      const barY = v.y - (v.isBoss ? 56 : 42);
      ctx.fillStyle = 'rgba(20,12,12,0.8)';
      ctx.fillRect(Math.round(v.x - bw / 2 - 1), Math.round(barY - 1), bw + 2, bh + 2);
      ctx.fillStyle = v.isBoss ? '#c77dff' : '#ef476f';
      ctx.fillRect(Math.round(v.x - bw / 2), Math.round(barY), Math.round(bw * (v.hp / v.maxHp)), bh);
      if (v.state === 'sabotaging') {
        const atk = assets.get('expr_attack');
        if (atk) ctx.drawImage(atk, Math.round(v.x + bw / 2 + 2), Math.round(barY - 10), atk.width * 1.8, atk.height * 1.8);
      }
    }
  }

  drawDrop(ctx, d) {
    const img = assets.get(d.spriteKey);
    if (!img) return;
    const bob = Math.sin(this.time * 5 + d.bobOffset) * 2.5;
    const s = 2.2;
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(d.x, d.floorY + 2, 9, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.drawImage(img, Math.round(d.x - (img.width * s) / 2), Math.round(d.y - img.height * s + bob), img.width * s, img.height * s);
  }

  drawWeatherVfx(ctx) {
    if (this.raindrops.length > 0) {
      ctx.strokeStyle = 'rgba(165, 224, 255, 0.58)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (const r of this.raindrops) { ctx.moveTo(r.x, r.y); ctx.lineTo(r.x - 2.5, r.y + r.len); }
      ctx.stroke();
    }
    if (this.snowflakes.length > 0) {
      ctx.fillStyle = 'rgba(245, 250, 255, 0.85)';
      for (const s of this.snowflakes) { ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2); ctx.fill(); }
    }
    if (this.fireflies.length > 0) {
      for (const f of this.fireflies) {
        const pulse = 0.45 + 0.55 * Math.sin(this.time * 5 + f.phase);
        ctx.fillStyle = `rgba(255, 243, 130, ${pulse})`;
        ctx.beginPath(); ctx.arc(f.x, f.y, 2.8, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  drawParticles(ctx) {
    for (const p of this.particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), Math.round(p.size), Math.round(p.size));
    }
    ctx.globalAlpha = 1;
  }

  drawFloatingTexts(ctx) {
    ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    for (const t of this.floatingTexts) {
      ctx.globalAlpha = Math.max(0, t.life / t.maxLife);
      ctx.fillStyle = 'rgba(20, 14, 8, 0.88)';
      ctx.fillText(t.text, Math.round(t.x) + 1, Math.round(t.y) + 1);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, Math.round(t.x), Math.round(t.y));
    }
    ctx.globalAlpha = 1;
  }
}

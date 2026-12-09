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

const MAX_PLOTS = 14;
const BASE_MAX_HELPERS = 6;
const PLOT_SPACING = 46;

export const DIFFICULTIES = {
  zen: {
    id: 'zen',
    label: 'Zen',
    desc: 'Sem invasões nem ervas daninhas',
    raidInterval: [9999, 9999],
    groupSize: [0, 0],
    hpMult: 1,
    rewardMult: 0.9,
    weedRate: 0,
    seedFeeRate: 0,
    dryRate: 0
  },
  normal: {
    id: 'normal',
    label: 'Padrão',
    desc: 'Invasões equilibradas e chefes',
    raidInterval: [52, 84],
    groupSize: [1, 2],
    hpMult: 1,
    rewardMult: 1.0,
    weedRate: 0.012,
    seedFeeRate: 0,
    dryRate: 0.012
  },
  challenge: {
    id: 'challenge',
    label: 'Desafio',
    desc: 'Grupos fortes, ervas daninhas, taxa de semente e +35% ouro',
    raidInterval: [32, 52],
    groupSize: [2, 3],
    hpMult: 1.6,
    rewardMult: 1.35,
    weedRate: 0.042,
    seedFeeRate: 0.12,
    dryRate: 0.036
  }
};

export const SEASONS = [
  {
    id: 'spring',
    name: 'Primavera',
    icon: '🌸',
    desc: 'Clima equilibrado e chuvas frequentes',
    growthMult: 1.0,
    animalMult: 1.0,
    goldenBonus: 0,
    raidMult: 1.0,
    dryMult: 0.75,
    bonusCrops: [],
    bonusCropMult: 1.0
  },
  {
    id: 'summer',
    name: 'Verão',
    icon: '☀️',
    desc: 'Solo seca rápido • Girassol/Abóbora +40%',
    growthMult: 1.1,
    animalMult: 1.0,
    goldenBonus: 0,
    raidMult: 1.05,
    dryMult: 2.1,
    bonusCrops: ['sunflower', 'pumpkin'],
    bonusCropMult: 1.4
  },
  {
    id: 'autumn',
    name: 'Outono',
    icon: '🍂',
    desc: '+8% Colheita Dourada • Mais invasões',
    growthMult: 1.0,
    animalMult: 1.0,
    goldenBonus: 0.08,
    raidMult: 1.35,
    dryMult: 1.0,
    bonusCrops: [],
    bonusCropMult: 1.0
  },
  {
    id: 'winter',
    name: 'Inverno',
    icon: '❄️',
    desc: 'Plantações -25% • Animais e Pesca +50%',
    growthMult: 0.75,
    animalMult: 1.5,
    goldenBonus: 0,
    raidMult: 1.15,
    dryMult: 0.5,
    bonusCrops: [],
    bonusCropMult: 1.0
  }
];

export const UPGRADE_DEFS = [
  {
    id: 'growthSpeed',
    name: 'Solo Fértil',
    desc: '+12% velocidade de crescimento',
    baseCost: 95,
    mult: 1.85,
    max: 10
  },
  {
    id: 'harvestValue',
    name: 'Colheita Premium',
    desc: '+15% ouro por venda',
    baseCost: 120,
    mult: 1.9,
    max: 10
  },
  {
    id: 'workerSpeed',
    name: 'Botas Ágeis',
    desc: '+10% rapidez dos fazendeiros',
    baseCost: 100,
    mult: 1.8,
    max: 8
  },
  {
    id: 'autoCollect',
    name: 'Coleta Automática',
    desc: 'Recolhe ovos, leite e peixes sozinho',
    baseCost: 450,
    mult: 2.2,
    max: 1
  },
  {
    id: 'guard',
    name: 'Guarda da Fazenda',
    desc: 'Patrulha e ataca invasores/chefes com espada',
    baseCost: 520,
    mult: 2.5,
    max: 3,
    woodCost: 6,
    stoneCost: 8
  },
  {
    id: 'lumberjack',
    name: 'Lenhador do Bosque',
    desc: 'Corta árvores no bosque e coleta Lenha sozinho',
    baseCost: 340,
    mult: 2.3,
    max: 3
  },
  {
    id: 'miner',
    name: 'Mineiro da Pedreira',
    desc: 'Minera rochas na pedreira (Pedra + Ouro raro!)',
    baseCost: 480,
    mult: 2.35,
    max: 3,
    woodCost: 8
  },
  {
    id: 'windmill',
    name: 'Moinho de Vento',
    desc: 'Moinho animado +20% produção global',
    baseCost: 1200,
    mult: 2.5,
    max: 1,
    woodCost: 14,
    stoneCost: 8
  },
  {
    id: 'cottage',
    name: 'Casinha da Fazenda',
    desc: '2ª cabana, +2 ajudantes e +30% offline',
    baseCost: 2200,
    mult: 2.5,
    max: 1,
    woodCost: 24,
    stoneCost: 16
  },
  {
    id: 'pond',
    name: 'Laguinho & Pesca',
    desc: 'Pescador automático + patinho e barco',
    baseCost: 3600,
    mult: 2.5,
    max: 1,
    woodCost: 16,
    stoneCost: 22
  },
  {
    id: 'keeperChicken',
    name: 'Cuidador do Galinheiro',
    desc: 'Cuida das galinhas, colhe ovos e +35% produção',
    baseCost: 650,
    mult: 2.2,
    max: 1,
    woodCost: 8
  },
  {
    id: 'keeperCow',
    name: 'Cuidador das Vacas',
    desc: 'Cuida do pasto, colhe leite e +35% produção',
    baseCost: 1800,
    mult: 2.2,
    max: 1,
    woodCost: 14,
    stoneCost: 6
  },
  {
    id: 'keeperSheep',
    name: 'Cuidador das Ovelhas',
    desc: 'Cuida do aprisco, colhe lã e +35% produção',
    baseCost: 4200,
    mult: 2.2,
    max: 1,
    woodCost: 20,
    stoneCost: 10
  },
  {
    id: 'keeperPig',
    name: 'Cuidador dos Porcos',
    desc: 'Cuida do curral, colhe trufas e +35% produção',
    baseCost: 8500,
    mult: 2.2,
    max: 1,
    woodCost: 26,
    stoneCost: 16
  }
];

export function getUpgradeCost(def, currentLevel, prestigeCount = 0) {
  const seasonScale = 1 + prestigeCount * 0.35;
  return Math.round(def.baseCost * Math.pow(def.mult, currentLevel) * seasonScale);
}

export function getPlotCost(currentPlots, prestigeCount = 0) {
  const seasonScale = 1 + prestigeCount * 0.3;
  return Math.round(75 * Math.pow(1.62, Math.max(0, currentPlots - 5)) * seasonScale);
}

export function getHelperCost(currentHelpers, prestigeCount = 0) {
  const seasonScale = 1 + prestigeCount * 0.32;
  return Math.round(220 * Math.pow(2.35, Math.max(0, currentHelpers - 1)) * seasonScale);
}

export function getAnimalCost(typeDef, owned, prestigeCount = 0) {
  const seasonScale = 1 + prestigeCount * 0.32;
  return Math.round(typeDef.cost * Math.pow(1.85, owned) * seasonScale);
}

export function getCropById(id) {
  return CROPS_DATA.find((c) => c.id === id) || CROPS_DATA[0];
}

export class FarmGame {
  constructor(canvas, state, callbacks = {}, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.state = state;
    this.callbacks = callbacks;
    this.mobileMode = Boolean(options.mobileMode);

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.groundY = this.height - 16;
    this.cameraX = 0;

    this.clouds = [
      { x: 60, y: 38, scale: 1.0, speed: 6 },
      { x: 260, y: 26, scale: 1.25, speed: 4.5 },
      { x: 520, y: 46, scale: 0.9, speed: 5.5 },
      { x: 780, y: 32, scale: 1.15, speed: 5 }
    ];
    this.stars = Array.from({ length: 28 }, (_, i) => ({
      x: (i * 97) % 900,
      y: 12 + ((i * 53) % 90),
      phase: i * 1.1
    }));

    this.time = 0;
    this.plots = [];
    this.workers = [];
    this.animals = [];
    this.drops = [];
    this.particles = [];
    this.floatingTexts = [];
    this.birds = [];
    this.fireflies = [];
    this.raindrops = [];
    this.snowflakes = [];

    // Multi-enemy raiders (goblins, skeletons, bosses)
    this.visitors = [];
    this.raidCooldown = 44;

    // Resource stock, crate visuals, sabotage/repair & shooting stars
    this.state.wood = this.state.wood || 0;
    this.state.stone = this.state.stone || 0;
    this.crateContents = [];
    this.crateTosses = [];
    this.crateBounce = 0;
    this.damagedStructures = {};
    this.shootingStars = [];
    this.starCooldown = 8;

    // Compact taskbar wood & stone nodes (left tree & right boulder)
    this.woodNode = { hp: 100, state: 'ready', regenTimer: 0, regenDuration: 26, shake: 0 };
    this.stoneNode = { hp: 100, state: 'ready', regenTimer: 0, regenDuration: 30, shake: 0 };
    this.lumberjack = { anim: 'idle', animTime: 0, hitFxTimer: 0 };
    this.miner = { anim: 'idle', animTime: 0, hitFxTimer: 0 };

    // Dedicated Farm Guard (when upgrades.guard > 0)
    this.guard = {
      x: 215,
      y: this.groundY - 2,
      facingLeft: false,
      anim: 'idle',
      animTime: 0,
      patrolTargetX: null,
      waitTimer: 1.2,
      attackCooldown: 0
    };

    // Weather, Day/Night & Seasons
    this.dayTime = 45;
    this.seasonTimer = 200;
    this.isRaining = false;
    this.rainTimer = 95 + Math.random() * 65;

    // Dynamic Market
    this.market = {
      hotCropId: null,
      coldCropId: null,
      timer: 120
    };

    // Pond & Fisher state
    this.fisher = {
      state: 'casting',
      anim: 'casting',
      animTime: 0,
      timer: 1.4,
      biteBonusWindow: false
    };
    this.duck = {
      offsetX: 0,
      dir: 1,
      animTime: 0
    };

    this.cottageBuildTimer = 0;

    // Pomodoro focus mode
    this.pomodoro = {
      active: false,
      remainingSec: 0,
      totalSec: 0
    };

    this.windmillX = this.mobileMode ? 66 : 252;
    this.cottageX = this.mobileMode ? 68 : 316;
    this.crateX = this.mobileMode ? 132 : 408;
    this.plotStartX = this.mobileMode ? 182 : 462;

    this.rollMarket();
    this.ensureQuest();
    this.resize();
    this.syncEntitiesFromState();
  }

  getDifficulty() {
    return DIFFICULTIES[this.state.difficulty] || DIFFICULTIES.normal;
  }

  getSeason() {
    const idx = ((this.state.seasonIndex || 0) % SEASONS.length + SEASONS.length) % SEASONS.length;
    return SEASONS[idx];
  }

  setDifficulty(diffId) {
    if (!DIFFICULTIES[diffId]) return;
    this.state.difficulty = diffId;
    if (diffId === 'zen') {
      this.visitors.forEach((v) => {
        v.state = 'flee';
        v.anim = v.kind === 'goblin' ? 'run' : 'walk';
      });
      this.plots.forEach((p) => {
        if (p.state === 'weed') p.state = 'empty';
      });
    } else {
      const [minR, maxR] = DIFFICULTIES[diffId].raidInterval;
      this.raidCooldown = Math.min(this.raidCooldown, minR + Math.random() * (maxR - minR));
    }
    this.notifyStateChange();
  }

  rollMarket() {
    const pool = this.state.unlockedCrops.length >= 2
      ? [...this.state.unlockedCrops]
      : CROPS_DATA.slice(0, 4).map((c) => c.id);
    const hotIdx = Math.floor(Math.random() * pool.length);
    const hotCropId = pool[hotIdx];
    const remaining = pool.filter((id) => id !== hotCropId);
    const coldCropId = remaining.length > 0
      ? remaining[Math.floor(Math.random() * remaining.length)]
      : null;

    this.market.hotCropId = hotCropId;
    this.market.coldCropId = coldCropId;
    this.market.timer = 135;
  }

  getCropMarketMultiplier(cropId) {
    let mult = 1.0;
    if (this.market.hotCropId === cropId) mult *= 1.5;
    else if (this.market.coldCropId === cropId) mult *= 0.8;

    const season = this.getSeason();
    if (season.bonusCrops.includes(cropId)) {
      mult *= season.bonusCropMult;
    }
    return mult;
  }

  getSeedPlantCost(cropId) {
    const diff = this.getDifficulty();
    if (diff.seedFeeRate <= 0) return 0;
    const crop = getCropById(cropId);
    if (crop.id === 'wheat') return 0; // Trigo sempre grátis para nunca travar!
    return Math.max(1, Math.round(crop.value * diff.seedFeeRate));
  }

  getClickDamage() {
    return (
      2 +
      Math.floor((this.state.level - 1) / 2) +
      (this.state.upgrades.guard || 0) +
      (this.state.prestigeCount || 0)
    );
  }

  getPrestigeStarsPreview() {
    const earned = this.state.totalGoldEarned || 0;
    const lvl = this.state.level || 1;
    if (lvl < 12 && earned < 45000) return 0;
    const raw = Math.floor(Math.sqrt(earned / 22000) + Math.max(0, lvl - 10) * 0.4);
    return Math.max(1, raw);
  }

  canPrestige() {
    return this.getPrestigeStarsPreview() > 0;
  }

  getPrestigeGoldMultiplier() {
    return 1 + (this.state.prestigeStars || 0) * 0.2;
  }

  getPrestigeGrowthMultiplier() {
    return 1 + (this.state.prestigeStars || 0) * 0.08;
  }

  performPrestige() {
    const gainedStars = this.getPrestigeStarsPreview();
    if (gainedStars <= 0) return false;

    const nextPrestige = (this.state.prestigeCount || 0) + 1;
    const nextStars = (this.state.prestigeStars || 0) + gainedStars;
    const startingPlots = Math.min(9, 5 + Math.min(4, nextPrestige));
    const startingGold = 35 + nextPrestige * 25;

    // Reset seasonal progress while keeping permanent bonuses & stats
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
      growthSpeed: 0,
      harvestValue: 0,
      workerSpeed: 0,
      autoCollect: 0,
      windmill: 0,
      cottage: 0,
      pond: 0,
      guard: 0
    };
    this.state.animals = {
      chicken: 1,
      cow: 0,
      sheep: 0,
      pig: 0
    };
    this.state.quest = null;

    // Rebuild live entities cleanly
    this.plots = [];
    this.workers = [];
    this.animals = [];
    this.drops = [];
    this.visitors = [];
    this.raidCooldown = 38;
    this.ensureQuest();
    this.rollMarket();
    this.syncEntitiesFromState();

    audio.playGolden();
    this.spawnParticles(this.crateX, this.groundY - 30, '#ffe066', 24);
    this.spawnFloatingText(`⭐ Temporada ${nextPrestige + 1}!`, this.crateX, this.groundY - 62, '#fff07c');
    if (this.callbacks.onLayoutExpand) this.callbacks.onLayoutExpand();
    if (this.callbacks.onToast) {
      this.callbacks.onToast(
        `⭐ Nova Temporada ${nextPrestige + 1}! +${gainedStars}⭐ (Total: ${nextStars}⭐ • Inimigos mais fortes!)`
      );
    }
    this.notifyStateChange();
    return true;
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = this.canvas.parentElement
      ? this.canvas.parentElement.getBoundingClientRect()
      : { width: window.innerWidth, height: window.innerHeight };
    this.width = Math.max(240, Math.round(this.mobileMode ? rect.width : window.innerWidth));
    this.height = Math.max(180, Math.round(this.mobileMode ? rect.height : window.innerHeight));
    this.groundY = this.mobileMode ? this.height - 34 : this.height - 16;

    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;

    this.guard.y = this.groundY - 2;
    this.recomputePlotPositions();
    this.clampCamera();
  }

  getWorldWidth() {
    const pondExtra = this.state.upgrades.pond ? 120 : 0;
    return Math.max(this.width, this.plotStartX + this.plots.length * PLOT_SPACING + 72 + pondExtra);
  }

  clampCamera() {
    if (!this.mobileMode) {
      this.cameraX = 0;
      return;
    }
    const maxCam = Math.max(0, this.getWorldWidth() - this.width);
    this.cameraX = Math.max(0, Math.min(maxCam, this.cameraX));
  }

  panCamera(deltaX) {
    if (!this.mobileMode) return;
    this.cameraX += deltaX;
    this.clampCamera();
  }

  vibrate(pattern) {
    if (this.mobileMode && navigator.vibrate) {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore on unsupported browsers
      }
    }
  }

  getMaxPlotsForWidth() {
    return MAX_PLOTS;
  }

  getMaxHelpers() {
    return BASE_MAX_HELPERS + (this.state.upgrades.cottage ? 2 : 0);
  }

  getPondX() {
    return this.plotStartX + this.plots.length * PLOT_SPACING + 68;
  }

  getRequiredWidth() {
    const pondExtra = this.state.upgrades.pond ? 130 : 0;
    return Math.max(960, this.plotStartX + this.state.plotCount * PLOT_SPACING + 135 + pondExtra);
  }

  recomputePlotPositions() {
    this.plots.forEach((plot, idx) => {
      plot.x = this.plotStartX + idx * PLOT_SPACING;
      plot.y = this.groundY - 4;
    });
  }

  pickNextCropId() {
    let chosen = this.state.selectedCropId || 'wheat';
    if (this.state.mixMode && this.state.unlockedCrops.length > 1) {
      const list = this.state.unlockedCrops;
      chosen = list[Math.floor(Math.random() * list.length)];
    }
    const fee = this.getSeedPlantCost(chosen);
    if (fee > 0 && this.state.gold < fee) {
      return 'wheat'; // Fallback gratuito no modo Desafio se ficar sem ouro
    }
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
    const base = this.pomodoro.active ? 0.11 : 0.06;
    const seasonBonus = this.getSeason().goldenBonus || 0;
    const prestigeBonus = Math.min(0.2, (this.state.prestigeCount || 0) * 0.03);
    return Math.random() < base + seasonBonus + prestigeBonus;
  }

  syncEntitiesFromState() {
    const targetPlots = Math.min(this.state.plotCount, this.getMaxPlotsForWidth());
    while (this.plots.length < targetPlots) {
      const idx = this.plots.length;
      this.plots.push({
        id: idx,
        x: this.plotStartX + idx * PLOT_SPACING,
        y: this.groundY - 4,
        state: idx < 2 ? 'growing' : 'empty',
        cropId: 'wheat',
        progress: idx < 2 ? 0.35 + idx * 0.25 : 0,
        watered: idx < 2,
        isGolden: false,
        claimedBy: null
      });
    }
    this.recomputePlotPositions();

    const targetHelpers = Math.min(this.state.helperCount, this.getMaxHelpers());
    while (this.workers.length < targetHelpers) {
      const idx = this.workers.length;
      this.workers.push({
        id: idx,
        hair: HAIR_STYLES[idx % HAIR_STYLES.length],
        x: this.crateX + 36 + idx * 32,
        y: this.groundY - 2,
        facingLeft: false,
        state: 'idle',
        anim: 'idle',
        animTime: Math.random() * 5,
        targetPlot: null,
        actionTimer: 0,
        carryingCrop: null,
        carryingGolden: false,
        idleWanderX: null,
        idleTimer: 0.4 + Math.random() * 1.2,
        expression: null,
        expressionTimer: 0
      });
    }

    for (const def of ANIMAL_TYPES) {
      const targetCount = this.state.animals[def.id] || 0;
      const existing = this.animals.filter((a) => a.type === def.id).length;
      for (let i = existing; i < targetCount; i++) {
        const minX = 195;
        const maxX = Math.max(
          minX + 160,
          Math.min(this.width - 70, this.plotStartX + this.plots.length * PLOT_SPACING + 20)
        );
        this.animals.push({
          id: `${def.id}_${i}_${Math.random().toString(36).slice(2, 6)}`,
          type: def.id,
          def,
          x: minX + Math.random() * (maxX - minX),
          y: this.groundY - 1,
          facingLeft: Math.random() < 0.5,
          targetX: null,
          waitTimer: 1 + Math.random() * 3,
          dropTimer: def.interval * (0.4 + Math.random() * 0.6),
          animTime: Math.random() * 4,
          loveTimer: 0
        });
      }
    }
  }

  // --- Quests ---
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
      const target = 6 + Math.min(20, lvl * 2);
      return { type, title: `Colete ${target} Lenha`, progress: 0, target, rewardGold: Math.round(70 * rewardMult), rewardXp: Math.round(32 * rewardMult) };
    }
    if (type === 'stone') {
      const target = 6 + Math.min(20, lvl * 2);
      return { type, title: `Minere ${target} Pedra`, progress: 0, target, rewardGold: Math.round(80 * rewardMult), rewardXp: Math.round(36 * rewardMult) };
    }

    if (type === 'harvest') {
      const target = 6 + Math.min(18, lvl * 2);
      return {
        type,
        title: `Colha ${target} plantações`,
        progress: 0,
        target,
        rewardGold: Math.round(55 * rewardMult),
        rewardXp: Math.round(28 * rewardMult)
      };
    }
    if (type === 'drops') {
      const target = 3 + Math.min(8, Math.floor(lvl / 2));
      return {
        type,
        title: `Recolha ${target} drops`,
        progress: 0,
        target,
        rewardGold: Math.round(65 * rewardMult),
        rewardXp: Math.round(30 * rewardMult)
      };
    }
    if (type === 'fish') {
      const target = 3 + Math.min(6, Math.floor(lvl / 2));
      return {
        type,
        title: `Pesque ${target} peixes`,
        progress: 0,
        target,
        rewardGold: Math.round(85 * rewardMult),
        rewardXp: Math.round(38 * rewardMult)
      };
    }
    if (type === 'scare') {
      const target = this.state.difficulty === 'challenge' ? 2 : 1;
      return {
        type,
        title: `Derrote ${target} invasor${target > 1 ? 'es' : ''}`,
        progress: 0,
        target,
        rewardGold: Math.round(80 * rewardMult),
        rewardXp: Math.round(38 * rewardMult)
      };
    }
    const targetGold = Math.round(90 * rewardMult);
    return {
      type: 'gold',
      title: `Ganhe ${targetGold}g na fazenda`,
      progress: 0,
      target: targetGold,
      rewardGold: Math.round(60 * rewardMult),
      rewardXp: Math.round(30 * rewardMult)
    };
  }

  recordQuestProgress(type, amount = 1) {
    const q = this.state.quest;
    if (!q || q.type !== type || q.progress >= q.target) return;
    const wasReady = q.progress >= q.target;
    q.progress = Math.min(q.target, q.progress + amount);
    if (!wasReady && q.progress >= q.target) {
      audio.playQuestComplete();
      if (this.callbacks.onToast) {
        this.callbacks.onToast(`Pedido concluído! Abra o menu para resgatar +${q.rewardGold}g.`);
      }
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
    this.addGold(q.rewardGold, this.crateX, this.groundY - 52);
    this.addXp(q.rewardXp);
    this.state.quest = this.generateQuest();
    audio.playUpgrade();
    this.notifyStateChange();
    return true;
  }

  // --- Pomodoro ---
  startPomodoro(minutes = 25) {
    this.pomodoro.active = true;
    this.pomodoro.totalSec = minutes * 60;
    this.pomodoro.remainingSec = minutes * 60;
    audio.playUpgrade();
    if (this.callbacks.onToast) {
      this.callbacks.onToast(`Modo Foco (${minutes} min): produção 2× ativada!`);
    }
    this.notifyStateChange();
  }

  stopPomodoro() {
    if (!this.pomodoro.active) return;
    this.pomodoro.active = false;
    this.pomodoro.remainingSec = 0;
    this.notifyStateChange();
  }

  // --- Offline ---
  applyOfflineProgress() {
    const now = Date.now();
    const last = this.state.lastSavedAt || now;
    const elapsedSec = Math.min(8 * 3600, Math.max(0, (now - last) / 1000));
    if (elapsedSec < 45) return null;

    const crop = getCropById(this.state.selectedCropId);
    const growthMult = this.getGrowthMultiplier();
    const valueMult = this.getValueMultiplier();
    const cottageBonus = this.state.upgrades.cottage ? 1.3 : 1;
    const cyclesPerPlot = (elapsedSec * growthMult) / (crop.growTime + 5);
    const efficiency = Math.min(1, 0.35 + this.state.helperCount * 0.16);
    const goldGained = Math.max(
      1,
      Math.round(cyclesPerPlot * this.state.plotCount * crop.value * valueMult * efficiency * 0.55 * cottageBonus)
    );
    const xpGained = Math.max(1, Math.round(goldGained * 0.45));

    this.addGold(goldGained);
    this.addXp(xpGained);
    return { elapsedSec: Math.round(elapsedSec), goldGained, xpGained };
  }

  getGrowthMultiplier() {
    const base = 1 + (this.state.upgrades.growthSpeed || 0) * 0.12;
    const mill = this.state.upgrades.windmill ? 1.2 : 1;
    const rain = this.isRaining ? 1.3 : 1;
    const focus = this.pomodoro.active ? 1.6 : 1;
    const season = this.getSeason().growthMult;
    const prestige = this.getPrestigeGrowthMultiplier();
    return base * mill * rain * focus * season * prestige;
  }

  getValueMultiplier() {
    const base = 1 + (this.state.upgrades.harvestValue || 0) * 0.15;
    const mill = this.state.upgrades.windmill ? 1.2 : 1;
    const levelBonus = 1 + (this.state.level - 1) * 0.03;
    const focus = this.pomodoro.active ? 1.6 : 1;
    const diff = this.getDifficulty().rewardMult;
    const prestige = this.getPrestigeGoldMultiplier();
    return base * mill * levelBonus * focus * diff * prestige;
  }

  getWorkerSpeed() {
    const focus = this.pomodoro.active ? 1.2 : 1;
    return 70 * (1 + (this.state.upgrades.workerSpeed || 0) * 0.1) * focus;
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

  addGold(amount, x = null, y = null, isGolden = false) {
    if (amount <= 0) return;
    this.state.gold += amount;
    this.state.totalGoldEarned += amount;
    this.state.lifetimeGold = (this.state.lifetimeGold || 0) + amount;
    if (x !== null && y !== null) {
      this.spawnFloatingText(
        isGolden ? `★ +${amount}g` : `+${amount}g`,
        x,
        y,
        isGolden ? '#fff07c' : '#ffd966'
      );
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
      this.spawnFloatingText(`Nível ${this.state.level}!`, this.crateX, this.groundY - 54, '#a8f084');
      if (bossMilestone && this.state.difficulty !== 'zen' && this.state.settings.goblinEnabled) {
        this.spawnBossRaid();
      }
    }
    this.notifyStateChange();
  }

  notifyStateChange() {
    if (this.callbacks.onStateChange) {
      this.callbacks.onStateChange(this.state);
    }
  }

  spawnFloatingText(text, x, y, color = '#fff7d6') {
    this.floatingTexts.push({
      text,
      x,
      y,
      vy: -26,
      life: 1.3,
      maxLife: 1.3,
      color
    });
  }

  spawnParticles(x, y, color, count = 6) {
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI * (0.15 + Math.random() * 0.7);
      const speed = 26 + Math.random() * 44;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 2.5,
        color,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8
      });
    }
  }

  spawnDrop(x, y, spriteKey, value, dropKind = 'animal') {
    this.drops.push({
      x,
      y: y - 10,
      vx: (Math.random() - 0.5) * 30,
      vy: -65 - Math.random() * 22,
      floorY: this.groundY - 6,
      spriteKey,
      value,
      dropKind,
      age: 0,
      bobOffset: Math.random() * Math.PI * 2
    });
  }

  // --- Actions ---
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
    this.addGold(total, this.crateX, this.groundY - 40, false);
    audio.playCoin();
    this.notifyStateChange();
    return true;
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

    if (upgradeId === 'windmill') {
      this.spawnParticles(this.windmillX, this.groundY - 56, '#fff3b0', 14);
    } else if (upgradeId === 'cottage') {
      this.cottageBuildTimer = 3.2;
      this.spawnParticles(this.cottageX, this.groundY - 40, '#f4d58d', 16);
    } else if (upgradeId === 'pond') {
      this.spawnParticles(this.getPondX(), this.groundY - 14, '#70d6ff', 16);
      if (this.callbacks.onLayoutExpand) this.callbacks.onLayoutExpand();
    } else if (upgradeId === 'guard') {
      this.spawnParticles(this.guard.x, this.guard.y - 24, '#a8dadc', 14);
    } else if (upgradeId === 'lumberjack') {
      this.spawnParticles(this.getWoodNodeX(), this.groundY - 24, '#c68b59', 14);
    } else if (upgradeId === 'miner') {
      this.spawnParticles(this.getStoneNodeX(), this.groundY - 16, '#adb5bd', 14);
    }
    this.notifyStateChange();
    return true;
  }

  buyPlot() {
    const maxAllowed = this.getMaxPlotsForWidth();
    if (this.state.plotCount >= maxAllowed) return false;
    const cost = getPlotCost(this.state.plotCount, this.state.prestigeCount || 0);
    if (this.state.gold < cost) return false;
    this.state.gold -= cost;
    this.state.plotCount += 1;
    this.syncEntitiesFromState();
    const newest = this.plots[this.plots.length - 1];
    if (newest) this.spawnParticles(newest.x, newest.y - 8, '#c58c58', 10);
    audio.playUpgrade();
    if (this.callbacks.onLayoutExpand) this.callbacks.onLayoutExpand();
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
    if (newest) this.spawnParticles(newest.x, newest.y - 24, '#ffd966', 12);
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

  setGoblinEnabled(enabled) {
    this.state.settings.goblinEnabled = Boolean(enabled);
    if (!enabled) {
      this.visitors.forEach((v) => {
        v.state = 'flee';
        v.anim = v.kind === 'goblin' ? 'run' : 'walk';
      });
    }
    this.notifyStateChange();
  }

  setWeatherEnabled(enabled) {
    this.state.settings.weatherEnabled = Boolean(enabled);
    if (!enabled) {
      this.isRaining = false;
      this.raindrops = [];
      this.snowflakes = [];
      this.fireflies = [];
    }
    this.notifyStateChange();
  }

  // --- Update Loop ---
  update(dt) {
    const clampedDt = Math.min(dt, 0.1);
    this.time += clampedDt;
    if (this.cottageBuildTimer > 0) this.cottageBuildTimer = Math.max(0, this.cottageBuildTimer - clampedDt);

    this.updatePomodoro(clampedDt);
    this.updateSeasonAndMarket(clampedDt);
    this.updateWeather(clampedDt);
    this.updatePlots(clampedDt);
    this.updateWorkers(clampedDt);
    this.updateCrateTosses(clampedDt);
    this.updateResourceGatherers(clampedDt);
    this.updateGuard(clampedDt);
    this.updateAnimals(clampedDt);
    this.updatePond(clampedDt);
    this.updateDrops(clampedDt);
    this.updateVisitors(clampedDt);
    this.updateShootingStars(clampedDt);
    this.updateBirds(clampedDt);
    this.updateParticles(clampedDt);
    this.updateFloatingTexts(clampedDt);
  }

  updateSeasonAndMarket(dt) {
    this.market.timer -= dt;
    if (this.market.timer <= 0) {
      this.rollMarket();
      const hot = getCropById(this.market.hotCropId);
      if (this.callbacks.onToast) {
        this.callbacks.onToast(`Mercado: ${hot.name} em alta (+50% valor)!`);
      }
      this.notifyStateChange();
    }

    this.seasonTimer -= dt;
    if (this.seasonTimer <= 0) {
      this.seasonTimer = 210;
      this.state.seasonIndex = ((this.state.seasonIndex || 0) + 1) % SEASONS.length;
      const season = this.getSeason();
      if (this.callbacks.onToast) {
        this.callbacks.onToast(`${season.icon} Chegou o ${season.name}! ${season.desc}`);
      }
      this.notifyStateChange();
    }
  }

  updatePomodoro(dt) {
    if (!this.pomodoro.active) return;
    this.pomodoro.remainingSec -= dt;
    if (this.pomodoro.remainingSec <= 0) {
      this.pomodoro.active = false;
      this.pomodoro.remainingSec = 0;
      this.state.pomodorosCompleted = (this.state.pomodorosCompleted || 0) + 1;
      const bonus = Math.round((80 + this.state.level * 25) * this.getValueMultiplier());
      this.addGold(bonus, this.crateX, this.groundY - 58, true);
      this.addXp(45);
      audio.playPomodoroBell();
      if (this.callbacks.onToast) {
        this.callbacks.onToast(`Ciclo de Foco concluído! Bônus +${bonus}g!`);
      }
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
      const rainBase = season.id === 'spring' ? 75 : 115;
      this.rainTimer = this.isRaining ? 32 + Math.random() * 14 : rainBase + Math.random() * 65;
      if (this.isRaining && this.callbacks.onToast) {
        this.callbacks.onToast('Chuvinha suave! Todos os canteiros regados (+40% crescimento).');
      }
    }

    const leftBound = 98;
    const rightBound = this.state.upgrades.pond
      ? this.getPondX() + 45
      : Math.min(this.width - 14, this.plotStartX + this.plots.length * PLOT_SPACING + 32);

    if (this.isRaining) {
      for (const p of this.plots) {
        if (p.state === 'growing') p.watered = true;
      }
      if (this.raindrops.length < 36) {
        this.raindrops.push({
          x: leftBound + Math.random() * (rightBound - leftBound),
          y: this.groundY - 95 - Math.random() * 35,
          vy: 170 + Math.random() * 55,
          len: 6 + Math.random() * 5
        });
      }
    }

    for (let i = this.raindrops.length - 1; i >= 0; i--) {
      const r = this.raindrops[i];
      r.y += r.vy * dt;
      r.x -= 22 * dt;
      if (r.y >= this.groundY) this.raindrops.splice(i, 1);
    }

    // Winter gentle snowflakes
    if (isWinter && this.snowflakes.length < 24 && Math.random() < dt * 8) {
      this.snowflakes.push({
        x: leftBound + Math.random() * (rightBound - leftBound),
        y: this.groundY - 95 - Math.random() * 30,
        vy: 26 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        size: 1.8 + Math.random() * 1.4
      });
    }
    for (let i = this.snowflakes.length - 1; i >= 0; i--) {
      const s = this.snowflakes[i];
      s.y += s.vy * dt;
      s.x += Math.sin(this.time * 2 + s.phase) * 12 * dt;
      if (s.y >= this.groundY || !isWinter) this.snowflakes.splice(i, 1);
    }

    const night = this.getNightFactor();
    if (night > 0.35 && this.fireflies.length < 10 && Math.random() < dt * 1.5) {
      this.fireflies.push({
        x: leftBound + Math.random() * (rightBound - leftBound),
        y: this.groundY - 22 - Math.random() * 52,
        phase: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 14,
        life: 4 + Math.random() * 4
      });
    }
    for (let i = this.fireflies.length - 1; i >= 0; i--) {
      const f = this.fireflies[i];
      f.life -= dt;
      f.x += f.vx * dt;
      f.y += Math.sin(this.time * 2.5 + f.phase) * 8 * dt;
      if (f.life <= 0 || night < 0.2) this.fireflies.splice(i, 1);
    }
  }

  updatePlots(dt) {
    const growthMult = this.getGrowthMultiplier();
    const diff = this.getDifficulty();
    const season = this.getSeason();
    const prestigePressure = 1 + (this.state.prestigeCount || 0) * 0.28;

    for (const plot of this.plots) {
      if (plot.state === 'growing') {
        const crop = getCropById(plot.cropId);
        const waterBoost = plot.watered ? 1.55 : 0.65;
        plot.progress += (dt * growthMult * waterBoost) / crop.growTime;

        // Soil drying over time (faster in Summer, Challenge mode and higher Seasons)
        if (plot.watered && !this.isRaining && diff.dryRate > 0) {
          if (Math.random() < dt * diff.dryRate * season.dryMult * prestigePressure) {
            plot.watered = false;
          }
        }

        if (plot.progress >= 1) {
          plot.progress = 1;
          plot.state = 'ready';
        }
      } else if (plot.state === 'empty' && !plot.claimedBy && diff.weedRate > 0) {
        // Weeds sprout occasionally in empty plots (more often in higher Seasons)
        if (Math.random() < dt * diff.weedRate * prestigePressure) {
          plot.state = 'weed';
        }
      }
    }
  }

  pickTaskForWorker(worker) {
    // 1. Ready plot to harvest
    let best = null;
    let bestDist = Infinity;
    for (const p of this.plots) {
      if (p.state === 'ready' && (!p.claimedBy || p.claimedBy === worker.id)) {
        const d = Math.abs(p.x - worker.x);
        if (d < bestDist) {
          bestDist = d;
          best = p;
        }
      }
    }
    if (best) return { plot: best, task: 'harvest' };

    // 2. Dry growing plot to water
    best = null;
    bestDist = Infinity;
    for (const p of this.plots) {
      if (p.state === 'growing' && !p.watered && (!p.claimedBy || p.claimedBy === worker.id)) {
        const d = Math.abs(p.x - worker.x);
        if (d < bestDist) {
          bestDist = d;
          best = p;
        }
      }
    }
    if (best) return { plot: best, task: 'water' };

    // 3. Weed to clear
    best = null;
    bestDist = Infinity;
    for (const p of this.plots) {
      if (p.state === 'weed' && (!p.claimedBy || p.claimedBy === worker.id)) {
        const d = Math.abs(p.x - worker.x);
        if (d < bestDist) {
          bestDist = d;
          best = p;
        }
      }
    }
    if (best) return { plot: best, task: 'weed' };

    // 4. Empty plot to plant
    best = null;
    bestDist = Infinity;
    for (const p of this.plots) {
      if (p.state === 'empty' && (!p.claimedBy || p.claimedBy === worker.id)) {
        const d = Math.abs(p.x - worker.x);
        if (d < bestDist) {
          bestDist = d;
          best = p;
        }
      }
    }
    if (best) return { plot: best, task: 'plant' };

    return null;
  }

  releasePlotClaim(worker) {
    if (worker.targetPlot && worker.targetPlot.claimedBy === worker.id) {
      worker.targetPlot.claimedBy = null;
    }
    worker.targetPlot = null;
  }

  updateWorkers(dt) {
    const speed = this.getWorkerSpeed();

    for (const w of this.workers) {
      w.animTime += dt;
      if (w.expressionTimer > 0) {
        w.expressionTimer -= dt;
        if (w.expressionTimer <= 0) w.expression = null;
      }

      if (w.id === 0 && this.cottageBuildTimer > 0 && w.state !== 'carry_to_crate') {
        this.releasePlotClaim(w);
        const dx = this.cottageX + 24 - w.x;
        if (Math.abs(dx) > 6) {
          w.facingLeft = dx < 0;
          w.anim = 'run';
          w.x += Math.sign(dx) * speed * 1.2 * dt;
        } else {
          w.facingLeft = true;
          w.anim = 'hammering';
        }
        continue;
      }

      // Repair sabotaged structures after raiders are dispersed!
      const activeRaiders = this.hasActiveRaiders();
      if (!activeRaiders && w.state !== 'carry_to_crate') {
        const repairTarget = this.pickDamagedStructureForWorker(w);
        if (repairTarget) {
          this.releasePlotClaim(w);
          repairTarget.claimedBy = w.id;
          const dx = (repairTarget.x + 22) - w.x;
          if (Math.abs(dx) > 6) {
            w.facingLeft = dx < 0;
            w.anim = 'run';
            w.x += Math.sign(dx) * speed * 1.15 * dt;
            repairTarget.repairing = false;
          } else {
            w.facingLeft = true;
            w.anim = 'hammering';
            w.expression = 'expr_working';
            w.expressionTimer = 0.5;
            repairTarget.repairing = true;
            const hasMat = (this.state.wood || 0) >= 1 || (this.state.stone || 0) >= 1;
            repairTarget.hp = Math.min(100, repairTarget.hp + dt * (hasMat ? 40 : 20));
            if (Math.random() < dt * 7) {
              this.spawnParticles(repairTarget.x, this.groundY - 22, '#ffd166', 1);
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
        for (const s of Object.values(this.damagedStructures)) {
          if (s.claimedBy === w.id) { s.claimedBy = null; s.repairing = false; }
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
          if (w.idleWanderX !== null) {
            const dx = w.idleWanderX - w.x;
            if (Math.abs(dx) > 4) {
              w.facingLeft = dx < 0;
              w.anim = 'walk';
              w.x += Math.sign(dx) * (speed * 0.55) * dt;
            } else {
              w.idleWanderX = null;
              w.anim = 'idle';
              w.idleTimer = 1.6 + Math.random() * 2.2;
            }
          } else if (w.idleTimer <= 0) {
            const maxX = Math.max(260, this.plotStartX + this.plots.length * PLOT_SPACING);
            w.idleWanderX = this.crateX + 16 + Math.random() * (maxX - this.crateX - 16);
          } else {
            w.anim = 'idle';
          }
        }
      } else if (w.state === 'move_to_plot') {
        const p = w.targetPlot;
        if (!p) {
          w.state = 'idle';
          continue;
        }
        const targetX = p.x - 14;
        const dx = targetX - w.x;
        if (Math.abs(dx) > 4) {
          w.facingLeft = dx < 0;
          w.anim = 'walk';
          w.x += Math.sign(dx) * speed * dt;
        } else {
          w.facingLeft = false;
          w.state = 'working';
          w.animTime = 0;
          if (w.taskType === 'plant') {
            w.anim = 'dig';
            w.actionTimer = 0.95;
          } else if (w.taskType === 'weed') {
            w.anim = 'dig';
            w.actionTimer = 1.15;
          } else if (w.taskType === 'water') {
            w.anim = 'watering';
            w.actionTimer = 0.8;
            w.expression = 'expr_working';
            w.expressionTimer = 0.8;
          } else {
            w.anim = 'doing';
            w.actionTimer = 0.72;
          }
        }
      } else if (w.state === 'working') {
        w.actionTimer -= dt;
        const p = w.targetPlot;
        if (w.taskType === 'water' && Math.random() < 0.25 && p) {
          this.spawnParticles(p.x, p.y - 8, '#6ec6ff', 1);
        }
        if (w.actionTimer <= 0) {
          if (p) {
            if (w.taskType === 'weed' && p.state === 'weed') {
              p.state = 'empty';
              this.spawnParticles(p.x, p.y - 6, '#52b788', 6);
              audio.playWeedPull();
              this.releasePlotClaim(w);
              w.state = 'idle';
              w.anim = 'idle';
            } else if (w.taskType === 'plant' && p.state === 'empty') {
              const cropId = this.pickNextCropId();
              this.paySeedCost(cropId);
              p.cropId = cropId;
              p.state = 'growing';
              p.progress = 0.04;
              p.watered = this.isRaining;
              p.isGolden = this.rollGolden();
              this.spawnParticles(p.x, p.y - 6, p.isGolden ? '#ffe066' : '#b07d4f', 5);
              audio.playPlant();
              this.releasePlotClaim(w);
              w.state = 'idle';
              w.anim = 'idle';
            } else if (w.taskType === 'water' && p.state === 'growing') {
              p.watered = true;
              p.progress = Math.min(0.99, p.progress + 0.08);
              this.spawnParticles(p.x, p.y - 10, '#64c8ff', 6);
              audio.playWater();
              this.releasePlotClaim(w);
              w.state = 'idle';
              w.anim = 'idle';
            } else if (w.taskType === 'harvest' && p.state === 'ready') {
              const cropId = p.cropId;
              const wasGolden = p.isGolden;
              p.state = 'empty';
              p.progress = 0;
              p.watered = false;
              p.isGolden = false;
              this.releasePlotClaim(w);
              w.carryingCrop = cropId;
              w.carryingGolden = wasGolden;
              w.state = 'carry_to_crate';
              w.anim = 'carry';
              if (wasGolden) audio.playGolden();
              else audio.playHarvest();
            } else {
              this.releasePlotClaim(w);
              w.state = 'idle';
              w.anim = 'idle';
            }
          } else {
            w.state = 'idle';
            w.anim = 'idle';
          }
        }
      } else if (w.state === 'carry_to_crate') {
        const dx = this.crateX + 18 - w.x;
        if (Math.abs(dx) > 5) {
          w.facingLeft = dx < 0;
          w.anim = 'carry';
          w.x += Math.sign(dx) * (speed * 0.92) * dt;
        } else {
          const crop = getCropById(w.carryingCrop);
          const goldMult = (w.carryingGolden ? 2.5 : 1) * this.getCropMarketMultiplier(crop.id);
          const gold = Math.max(1, Math.round(crop.value * this.getValueMultiplier() * goldMult));
          this.state.harvests += 1;
          if (w.carryingGolden) this.state.goldenHarvests = (this.state.goldenHarvests || 0) + 1;
          this.addGold(gold, this.crateX, this.groundY - 40, w.carryingGolden);
          this.addXp(crop.xp * (w.carryingGolden ? 2 : 1));
          this.recordQuestProgress('harvest', 1);
          this.crateTosses.push({
            cropId: w.carryingCrop,
            isGolden: w.carryingGolden,
            sx: w.x,
            sy: w.y - 44,
            ex: this.crateX,
            ey: this.groundY - 20,
            t: 0,
            dur: 0.34
          });
          audio.playCoin();
          w.carryingCrop = null;
          w.carryingGolden = false;
          w.state = 'idle';
          w.anim = 'idle';
        }
      }
    }
  }

  updateGuard(dt) {
    const guardLvl = this.state.upgrades.guard || 0;
    if (guardLvl <= 0) return;

    const g = this.guard;
    g.animTime += dt;
    if (g.attackCooldown > 0) g.attackCooldown -= dt;

    // Find closest active raider
    let target = null;
    let bestDist = Infinity;
    for (const v of this.visitors) {
      if (v.state === 'flee') continue;
      const d = Math.abs(v.x - g.x);
      if (d < bestDist) {
        bestDist = d;
        target = v;
      }
    }

    const moveSpeed = 108 + guardLvl * 18;
    if (target) {
      const dx = target.x - g.x;
      g.facingLeft = dx < 0;
      if (Math.abs(dx) > 26) {
        g.anim = 'run';
        g.x += Math.sign(dx) * moveSpeed * dt;
      } else {
        g.anim = 'attack';
        if (g.attackCooldown <= 0) {
          g.attackCooldown = Math.max(0.55, 1.15 - guardLvl * 0.2);
          const dmg = 2 + guardLvl * 2;
          this.damageVisitor(target, dmg, false);
        }
      }
      return;
    }

    // Patrol peacefully when no raiders
    const minX = 195;
    const maxX = Math.max(280, this.plotStartX + this.plots.length * PLOT_SPACING + 16);
    if (g.patrolTargetX !== null) {
      const dx = g.patrolTargetX - g.x;
      if (Math.abs(dx) > 4) {
        g.facingLeft = dx < 0;
        g.anim = 'walk';
        g.x += Math.sign(dx) * 44 * dt;
      } else {
        g.patrolTargetX = null;
        g.anim = 'idle';
        g.waitTimer = 1.6 + Math.random() * 2.4;
      }
    } else {
      g.waitTimer -= dt;
      g.anim = 'idle';
      if (g.waitTimer <= 0) {
        g.patrolTargetX = minX + Math.random() * (maxX - minX);
      }
    }
  }

  updateAnimals(dt) {
    const minX = 195;
    const maxX = Math.max(
      minX + 160,
      Math.min(this.width - 70, this.plotStartX + this.plots.length * PLOT_SPACING + 20)
    );
    const seasonAnimalMult = this.getSeason().animalMult;

    for (const a of this.animals) {
      a.animTime += dt;
      if (a.loveTimer > 0) a.loveTimer -= dt;

      if (a.targetX !== null) {
        const dx = a.targetX - a.x;
        if (Math.abs(dx) > 3) {
          a.facingLeft = dx < 0;
          a.x += Math.sign(dx) * 24 * dt;
        } else {
          a.targetX = null;
          a.waitTimer = 2 + Math.random() * 4;
        }
      } else {
        a.waitTimer -= dt;
        if (a.waitTimer <= 0) {
          a.targetX = minX + Math.random() * (maxX - minX);
        }
      }

      a.dropTimer -= dt;
      if (a.dropTimer <= 0 && this.drops.length < 18) {
        a.dropTimer = a.def.interval * (0.85 + Math.random() * 0.3);
        const value = Math.max(1, Math.round(a.def.dropValue * this.getValueMultiplier() * seasonAnimalMult));
        this.spawnDrop(a.x, a.y - 12, `drop_${a.def.dropId}`, value, 'animal');
      }
    }
  }

  updatePond(dt) {
    if (!this.state.upgrades.pond) return;

    this.duck.animTime += dt;
    this.duck.offsetX += this.duck.dir * 11 * dt;
    if (this.duck.offsetX > 22) this.duck.dir = -1;
    if (this.duck.offsetX < -16) this.duck.dir = 1;

    const f = this.fisher;
    f.animTime += dt;
    f.timer -= dt;

    if (f.state === 'casting' && f.timer <= 0) {
      f.state = 'waiting';
      f.anim = 'waiting';
      f.animTime = 0;
      f.timer = (this.pomodoro.active ? 5 : 9) + Math.random() * 5;
      f.biteBonusWindow = false;
    } else if (f.state === 'waiting' && f.timer <= 0) {
      f.state = 'reeling';
      f.anim = 'reeling';
      f.animTime = 0;
      f.timer = 2.6;
      f.biteBonusWindow = true;
      audio.playSplash();
    } else if (f.state === 'reeling' && f.timer <= 0) {
      this.finishFishCatch(false);
    } else if (f.state === 'caught' && f.timer <= 0) {
      f.state = 'casting';
      f.anim = 'casting';
      f.animTime = 0;
      f.timer = 1.3;
    }
  }

  finishFishCatch(clickedBonus) {
    const f = this.fisher;
    f.state = 'caught';
    f.anim = 'caught';
    f.animTime = 0;
    f.timer = 1.1;
    f.biteBonusWindow = false;

    const pondX = this.getPondX();
    const baseFishValue = 45 + this.state.level * 14;
    const seasonMult = this.getSeason().animalMult;
    const val = Math.round(baseFishValue * this.getValueMultiplier() * seasonMult * (clickedBonus ? 2 : 1));
    this.state.fishCaught = (this.state.fishCaught || 0) + 1;
    this.recordQuestProgress('fish', 1);
    this.spawnDrop(pondX - 10, this.groundY - 16, 'drop_fish', val, 'fish');
    this.spawnParticles(pondX + 12, this.groundY - 12, '#7ce8ff', 10);
    if (clickedBonus) {
      this.spawnFloatingText('Pesca Perfeita!', pondX, this.groundY - 52, '#7ce8ff');
      audio.playGolden();
    } else {
      audio.playSplash();
    }
  }

  updateDrops(dt) {
    const autoCollect = Boolean(this.state.upgrades.autoCollect);
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.age += dt;
      d.vy += 260 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.y >= d.floorY) {
        d.y = d.floorY;
        d.vy *= -0.35;
        d.vx *= 0.6;
        if (Math.abs(d.vy) < 12) d.vy = 0;
      }

      if (autoCollect && d.age > 2.4) {
        this.collectDrop(i, false);
      } else if (d.age > 45) {
        this.collectDrop(i, false);
      }
    }
  }

  collectDrop(index, clickedBonus = true) {
    const d = this.drops[index];
    if (!d) return;
    this.drops.splice(index, 1);
    const amount = clickedBonus ? Math.round(d.value * 1.2) : d.value;
    this.addGold(amount, d.x, d.y - 14);
    this.addXp(Math.max(2, Math.round(amount * 0.25)));
    if (d.dropKind === 'animal') this.recordQuestProgress('drops', 1);
    this.spawnParticles(d.x, d.y - 6, '#ffe066', 6);
    audio.playCoin();
  }

  // --- Raiders & Bosses ---
  spawnRaider(kind, targetPlot, offsetX = 0, isBoss = false) {
    const diff = this.getDifficulty();
    const prestigeHpScale = 1 + (this.state.prestigeCount || 0) * 0.45;
    const baseHp = (isBoss ? 18 : 4) + Math.floor(this.state.level * (isBoss ? 3.2 : 0.9));
    const maxHp = Math.max(2, Math.round(baseHp * diff.hpMult * prestigeHpScale));
    this.visitors.push({
      id: Math.random().toString(36).slice(2, 8),
      kind,
      isBoss,
      hp: maxHp,
      maxHp,
      scale: isBoss ? 2.45 : 1.9,
      x: this.width + 36 + offsetX,
      y: this.groundY - 2,
      facingLeft: true,
      state: 'enter',
      anim: kind === 'goblin' ? 'run' : 'walk',
      animTime: 0,
      targetPlot,
      targetStructure: this.pickSabotageTargetForRaider(isBoss),
      stealTimer: 0,
      sabotageFxTimer: 0,
      hurtTimer: 0
    });
    for (const w of this.workers) {
      w.expression = 'expr_alerted';
      w.expressionTimer = 1.8;
    }
  }

  hasActiveRaiders() {
    return this.visitors.some((v) => v.state !== 'flee');
  }

  getWoodNodeX() {
    return this.mobileMode ? 36 : 176;
  }

  getStoneNodeX() {
    const stripRight = this.state.upgrades.pond
      ? this.getPondX() + 68
      : Math.min(this.width - 64, this.plotStartX + this.plots.length * PLOT_SPACING + 24);
    return Math.min(this.width - 34, stripRight + 48);
  }

  getSabotageTargets() {
    const list = [
      { id: 'crate', name: 'Caixa da Fazenda', x: this.crateX, h: 42 }
    ];
    if (this.state.upgrades.cottage) {
      list.push({ id: 'cottage', name: 'Casinha', x: this.cottageX, h: 64 });
    }
    if (this.state.upgrades.windmill) {
      list.push({ id: 'windmill', name: 'Moinho', x: this.windmillX, h: 72 });
    }
    return list;
  }

  pickSabotageTargetForRaider(isBoss) {
    const list = this.getSabotageTargets();
    if (!list.length) return null;
    if (Math.random() < (isBoss ? 0.55 : 0.35)) {
      return list[Math.floor(Math.random() * list.length)];
    }
    return null;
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
      this.spawnParticles(entry.x, this.groundY - 20, '#b07d4f', 12);
      this.spawnFloatingText('💥 Quebrou!', entry.x, this.groundY - 46, '#ff7b7b');
    }
    return entry;
  }

  pickDamagedStructureForWorker(worker) {
    const entries = Object.values(this.damagedStructures);
    if (!entries.length) return null;
    return entries.find((s) => s.claimedBy === worker.id) || entries.find((s) => s.claimedBy === null) || null;
  }

  finishStructureRepair(entry, turbo = false) {
    delete this.damagedStructures[entry.id];
    this.addXp(turbo ? 18 : 14);
    this.spawnParticles(entry.x, this.groundY - 22, '#ffe066', 12);
    this.spawnFloatingText(turbo ? '⚡ Reparado!' : '🔨 Reparado!', entry.x, this.groundY - 46, '#a7f3d0');
    audio.playPlant();
    this.notifyStateChange();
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
        this.spawnParticles(this.crateX, this.groundY - 22, t.isGolden ? '#fff07c' : '#ffd966', 6);
        this.crateTosses.splice(i, 1);
      }
    }
  }

  harvestWoodNode(byPlayer = false) {
    const lvl = this.state.upgrades.lumberjack || 0;
    const yieldAmt = byPlayer ? 2 : 2 + Math.floor(lvl * 0.8);
    this.woodNode.hp = 0;
    this.woodNode.state = 'stump';
    this.woodNode.regenTimer = this.woodNode.regenDuration;
    this.state.wood = (this.state.wood || 0) + yieldAmt;
    this.recordQuestProgress('wood', yieldAmt);
    this.addXp(byPlayer ? 5 : 4);
    const wx = this.getWoodNodeX();
    this.spawnParticles(wx, this.groundY - 24, '#c68b59', 10);
    this.spawnFloatingText(`+${yieldAmt} 🪵`, wx, this.groundY - 46, '#f4d3a1');
    audio.playPlant();
    this.notifyStateChange();
  }

  harvestStoneNode(byPlayer = false) {
    const lvl = this.state.upgrades.miner || 0;
    const yieldAmt = byPlayer ? 2 : 2 + Math.floor(lvl * 0.8);
    this.stoneNode.hp = 0;
    this.stoneNode.state = 'depleted';
    this.stoneNode.regenTimer = this.stoneNode.regenDuration;
    this.state.stone = (this.state.stone || 0) + yieldAmt;
    this.recordQuestProgress('stone', yieldAmt);
    this.addXp(byPlayer ? 6 : 5);
    const sx = this.getStoneNodeX();
    this.spawnParticles(sx, this.groundY - 14, '#adb5bd', 10);
    this.spawnFloatingText(`+${yieldAmt} 🪨`, sx, this.groundY - 36, '#dbe4ec');
    if (Math.random() < 0.25 + lvl * 0.06) {
      const oreGold = Math.round((22 + this.state.level * 12) * this.getValueMultiplier());
      this.addGold(oreGold, sx, this.groundY - 54, true);
      audio.playGolden();
    } else {
      audio.playGoblinBonk();
    }
    this.notifyStateChange();
  }

  updateResourceGatherers(dt) {
    // Regenerate wood tree & stone boulder
    if (this.woodNode.shake > 0) this.woodNode.shake = Math.max(0, this.woodNode.shake - dt * 6);
    if (this.woodNode.state !== 'ready') {
      this.woodNode.regenTimer -= dt;
      if (this.woodNode.regenTimer <= 0) {
        this.woodNode.state = 'ready';
        this.woodNode.hp = 100;
      } else if (this.woodNode.regenTimer < this.woodNode.regenDuration * 0.5) {
        this.woodNode.state = 'sapling';
      }
    }

    if (this.stoneNode.shake > 0) this.stoneNode.shake = Math.max(0, this.stoneNode.shake - dt * 6);
    if (this.stoneNode.state !== 'ready') {
      this.stoneNode.regenTimer -= dt;
      if (this.stoneNode.regenTimer <= 0) {
        this.stoneNode.state = 'ready';
        this.stoneNode.hp = 100;
      }
    }

    const lumLvl = this.state.upgrades.lumberjack || 0;
    if (lumLvl > 0) {
      this.lumberjack.animTime += dt;
      if (this.woodNode.state === 'ready') {
        this.lumberjack.anim = 'axe';
        this.woodNode.hp -= (22 + lumLvl * 11) * dt;
        this.lumberjack.hitFxTimer -= dt;
        if (this.lumberjack.hitFxTimer <= 0) {
          this.lumberjack.hitFxTimer = 0.52;
          this.woodNode.shake = 1;
          this.spawnParticles(this.getWoodNodeX(), this.groundY - 20, '#c68b59', 3);
        }
        if (this.woodNode.hp <= 0) this.harvestWoodNode(false);
      } else {
        this.lumberjack.anim = 'idle';
      }
    }

    const minLvl = this.state.upgrades.miner || 0;
    if (minLvl > 0) {
      this.miner.animTime += dt;
      if (this.stoneNode.state === 'ready') {
        this.miner.anim = 'mining';
        this.stoneNode.hp -= (20 + minLvl * 11) * dt;
        this.miner.hitFxTimer -= dt;
        if (this.miner.hitFxTimer <= 0) {
          this.miner.hitFxTimer = 0.52;
          this.stoneNode.shake = 1;
          this.spawnParticles(this.getStoneNodeX(), this.groundY - 12, '#ffe066', 2);
        }
        if (this.stoneNode.hp <= 0) this.harvestStoneNode(false);
      } else {
        this.miner.anim = 'idle';
      }
    }
  }

  updateShootingStars(dt) {
    const night = this.getNightFactor();
    if (night > 0.4) {
      this.starCooldown -= dt;
      if (this.starCooldown <= 0 && this.shootingStars.length < 1) {
        this.starCooldown = 8 + Math.random() * 8;
        const startX = Math.min(this.width - 40, this.getStoneNodeX() + 40);
        this.shootingStars.push({
          x: startX,
          y: 16 + Math.random() * 44,
          vx: -(120 + Math.random() * 45),
          vy: 28 + Math.random() * 18,
          life: 4.2,
          trail: []
        });
      }
    }
    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];
      s.life -= dt;
      s.trail.push({ x: s.x, y: s.y });
      if (s.trail.length > 12) s.trail.shift();
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.life <= 0 || s.x < -30 || s.y > this.groundY) this.shootingStars.splice(i, 1);
    }
  }

  spawnBossRaid() {
    const candidates = this.plots.filter((p) => p.state === 'growing' || p.state === 'ready');
    const targetPlot = candidates.length > 0
      ? candidates[Math.floor(Math.random() * candidates.length)]
      : this.plots[0];
    if (!targetPlot) return;

    const kind = this.getNightFactor() > 0.4 ? 'skeleton' : 'goblin';
    this.spawnRaider(kind, targetPlot, 0, true);
    audio.playBossAlert();
    const bossName = kind === 'skeleton' ? 'Esqueleto Chefe' : 'Goblin Rei';
    this.spawnFloatingText(`👑 ${bossName}!`, Math.min(this.width - 90, targetPlot.x), this.groundY - 72, '#ff8fab');
    if (this.callbacks.onToast) {
      this.callbacks.onToast(`👑 ${bossName} invadiu a fazenda! Clique nele para derrotar!`);
    }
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

          if (Math.random() < bossChance) {
            this.spawnBossRaid();
          } else {
            for (let i = 0; i < count; i++) {
              const targetPlot = candidates[Math.floor(Math.random() * candidates.length)];
              const kind = isNight && Math.random() < 0.55 ? 'skeleton' : 'goblin';
              this.spawnRaider(kind, targetPlot, i * 38, false);
            }
            audio.playGoblinAlert();
            this.spawnFloatingText(
              count > 1 ? `Invasão (${count})!` : isNight ? 'Esqueleto!' : 'Goblin!',
              Math.min(this.width - 80, candidates[0].x),
              this.groundY - 62,
              '#ff7b7b'
            );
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
        const goalX = v.targetStructure ? v.targetStructure.x + 18 : v.targetPlot.x + 14;
        const dx = goalX - v.x;
        v.facingLeft = dx < 0;
        const baseSpeed = v.kind === 'skeleton' ? 58 : 88;
        const moveSpeed = v.isBoss ? baseSpeed * 0.72 : baseSpeed;
        if (Math.abs(dx) > 6) {
          v.anim = v.kind === 'goblin' ? 'run' : 'walk';
          v.x += Math.sign(dx) * moveSpeed * dt;
        } else if (v.targetStructure) {
          v.state = 'sabotaging';
          v.facingLeft = true;
          v.anim = v.kind === 'goblin' ? 'axe' : 'attack';
          v.sabotageFxTimer = 0;
        } else {
          v.state = 'stealing';
          v.anim = v.kind === 'goblin' ? 'doing' : 'attack';
          v.stealTimer = 0;
        }
      } else if (v.state === 'sabotaging') {
        const st = v.targetStructure;
        if (!st) { v.state = 'flee'; continue; }
        v.facingLeft = st.x < v.x;
        v.anim = v.kind === 'goblin' ? 'axe' : 'attack';
        const entry = this.damageStructure(st, (v.isBoss ? 24 : 15) * dt);
        v.sabotageFxTimer = (v.sabotageFxTimer || 0) - dt;
        if (v.sabotageFxTimer <= 0) {
          v.sabotageFxTimer = 0.48;
          this.spawnParticles(st.x, this.groundY - 20, '#c68b59', 3);
        }
        if (entry.hp <= 0) {
          v.state = 'flee';
          v.anim = v.kind === 'goblin' ? 'run' : 'walk';
        }
      } else if (v.state === 'stealing') {
        v.stealTimer += dt;
        const stealLimit = v.isBoss ? 11 : 7.5;
        if (v.stealTimer >= stealLimit) {
          if (v.targetPlot && v.targetPlot.state !== 'empty' && v.targetPlot.state !== 'weed') {
            v.targetPlot.state = 'growing';
            v.targetPlot.progress = Math.max(0.1, v.targetPlot.progress - (v.isBoss ? 0.65 : 0.42));
            this.spawnFloatingText('Saqueou!', v.targetPlot.x, v.targetPlot.y - 34, '#ff9e7d');
          }
          v.state = 'flee';
          v.anim = v.kind === 'goblin' ? 'run' : 'walk';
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
        v.facingLeft = false;
        v.x += 165 * dt;
        if (v.x > this.width + 72) {
          this.visitors.splice(i, 1);
        }
      }
    }
  }

  damageVisitor(v, amount, byPlayer = true) {
    if (!v || v.state === 'flee') return;
    v.hp = Math.max(0, v.hp - amount);
    v.state = 'hurt';
    v.anim = 'hurt';
    v.animTime = 0;
    v.hurtTimer = 0.28;

    this.spawnFloatingText(`-${amount}`, v.x, v.y - (v.isBoss ? 56 : 42), byPlayer ? '#ffadad' : '#a8dadc');
    this.spawnParticles(v.x, v.y - 20, v.isBoss ? '#c77dff' : '#ffcf56', 6);
    if (byPlayer) audio.playGoblinBonk();
    else audio.playSwordHit();

    if (v.hp <= 0) {
      this.state.goblinsScared += 1;
      if (v.isBoss) this.state.bossesDefeated = (this.state.bossesDefeated || 0) + 1;
      const mult = (v.isBoss ? 4.5 : 1) * (v.kind === 'skeleton' ? 1.35 : 1);
      const bonus = Math.round((24 + this.state.level * 12) * this.getValueMultiplier() * mult);
      this.addGold(byPlayer ? bonus : Math.round(bonus * 0.8), v.x, v.y - 52, v.isBoss);
      this.addXp(v.isBoss ? 75 : 18);
      this.recordQuestProgress('scare', 1);
      this.spawnParticles(v.x, v.y - 24, '#ffe066', v.isBoss ? 18 : 10);
      if (v.isBoss) {
        audio.playGolden();
        this.vibrate([25, 35, 45]);
      } else {
        this.vibrate(15);
      }
    }
  }

  updateBirds(dt) {
    if (this.birds.length < 1 && Math.random() < dt * 0.05) {
      const fromLeft = Math.random() < 0.5;
      this.birds.push({
        x: fromLeft ? -24 : this.width + 24,
        y: this.groundY - 76 - Math.random() * 28,
        vx: fromLeft ? 48 + Math.random() * 22 : -(48 + Math.random() * 22),
        animTime: 0
      });
    }
    for (let i = this.birds.length - 1; i >= 0; i--) {
      const b = this.birds[i];
      b.animTime += dt;
      b.x += b.vx * dt;
      b.y += Math.sin(this.time * 4 + i) * 8 * dt;
      if (b.x < -50 || b.x > this.width + 50) {
        this.birds.splice(i, 1);
      }
    }
  }

  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.vy += 150 * dt;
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

  // --- Hit Testing & Interaction ---
  isPointInteractive(screenX, y) {
    const x = screenX + this.cameraX;
    for (const s of this.shootingStars) {
      if (Math.hypot(x - s.x, y - s.y) < 34) return true;
    }
    for (const v of this.visitors) {
      const r = v.isBoss ? 36 : 28;
      if (Math.abs(x - v.x) < r && y >= v.y - (v.isBoss ? 64 : 48) && y <= v.y + 8) return true;
    }
    if (this.woodNode.state === 'ready' && Math.abs(x - this.getWoodNodeX()) < 28 && y >= this.groundY - 64 && y <= this.groundY + 8) return true;
    if (this.stoneNode.state === 'ready' && Math.abs(x - this.getStoneNodeX()) < 26 && y >= this.groundY - 40 && y <= this.groundY + 8) return true;
    for (const s of Object.values(this.damagedStructures)) {
      if (Math.abs(x - s.x) < 36 && y >= this.groundY - 80 && y <= this.groundY + 8) return true;
    }
    for (const d of this.drops) {
      if (Math.abs(x - d.x) < 20 && Math.abs(y - (d.y - 8)) < 20) return true;
    }
    if (this.state.upgrades.pond) {
      const px = this.getPondX();
      if (Math.abs(x - px) < 52 && y >= this.groundY - 52 && y <= this.groundY + 10) return true;
    }
    for (const p of this.plots) {
      if (Math.abs(x - p.x) < 22 && y >= p.y - 42 && y <= p.y + 14) return true;
    }
    for (const a of this.animals) {
      if (Math.abs(x - a.x) < 24 && y >= a.y - 36 && y <= a.y + 8) return true;
    }
    for (const w of this.workers) {
      if (Math.abs(x - w.x) < 22 && y >= w.y - 44 && y <= w.y + 8) return true;
    }
    if ((this.state.upgrades.guard || 0) > 0 && Math.abs(x - this.guard.x) < 22 && y >= this.guard.y - 44 && y <= this.guard.y + 8) {
      return true;
    }
    if (Math.abs(x - this.crateX) < 26 && y >= this.groundY - 40 && y <= this.groundY + 8) {
      return true;
    }
    if ((this.state.upgrades.windmill || this.state.upgrades.cottage) && Math.abs(x - this.windmillX) < 38 && y >= this.groundY - 108 && y <= this.groundY + 8) {
      return true;
    }
    return false;
  }

  handleClick(screenX, y) {
    const x = screenX + this.cameraX;
    // 0. Shooting stars at night!
    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];
      if (Math.hypot(x - s.x, y - s.y) < 34) {
        this.shootingStars.splice(i, 1);
        audio.playStarWish();
        this.spawnParticles(s.x, s.y, '#fff3a1', 14);
        if (Math.random() < 0.65) {
          const bonus = Math.round((26 + this.state.level * 15) * this.getValueMultiplier());
          this.addGold(bonus, s.x, s.y, true);
          this.addXp(16);
        } else {
          for (const p of this.plots) {
            if (p.state === 'growing') {
              p.progress = Math.min(1, p.progress + 0.25);
              if (p.progress >= 1) p.state = 'ready';
            }
          }
          this.spawnFloatingText('🌠 +25% Safra!', s.x, s.y, '#7ce8ff');
        }
        return true;
      }
    }

    // 1. Raiders / Bosses first!
    for (const v of this.visitors) {
      if (v.state === 'flee') continue;
      const r = v.isBoss ? 36 : 30;
      if (Math.abs(x - v.x) < r && y >= v.y - (v.isBoss ? 64 : 48) && y <= v.y + 8) {
        this.damageVisitor(v, this.getClickDamage(), true);
        return true;
      }
    }

    // 1.5 Tap damaged structure to help repair!
    if (!this.hasActiveRaiders()) {
      for (const s of Object.values(this.damagedStructures)) {
        if (Math.abs(x - s.x) < 36 && y >= this.groundY - 80 && y <= this.groundY + 8) {
          s.hp = Math.min(100, s.hp + 28);
          this.spawnParticles(s.x, this.groundY - 24, '#ffd166', 8);
          audio.playPlant();
          if (s.hp >= 100) this.finishStructureRepair(s, false);
          else this.spawnFloatingText('🔨 +28%', s.x, this.groundY - 50, '#a7f3d0');
          return true;
        }
      }
    }

    // 1.6 Tap-to-chop wood tree & tap-to-mine stone boulder!
    if (this.woodNode.state === 'ready' && Math.abs(x - this.getWoodNodeX()) < 28 && y >= this.groundY - 64 && y <= this.groundY + 8) {
      this.woodNode.hp -= 38;
      this.woodNode.shake = 1;
      this.spawnParticles(this.getWoodNodeX(), this.groundY - 22, '#c68b59', 6);
      audio.playGoblinBonk();
      if (this.woodNode.hp <= 0) this.harvestWoodNode(true);
      return true;
    }
    if (this.stoneNode.state === 'ready' && Math.abs(x - this.getStoneNodeX()) < 26 && y >= this.groundY - 40 && y <= this.groundY + 8) {
      this.stoneNode.hp -= 38;
      this.stoneNode.shake = 1;
      this.spawnParticles(this.getStoneNodeX(), this.groundY - 14, '#ffe066', 6);
      audio.playGoblinBonk();
      if (this.stoneNode.hp <= 0) this.harvestStoneNode(true);
      return true;
    }

    // 2. Drops
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      if (Math.abs(x - d.x) < 22 && Math.abs(y - (d.y - 8)) < 22) {
        this.collectDrop(i, true);
        return true;
      }
    }

    // 3. Pond / Fisher
    if (this.state.upgrades.pond) {
      const px = this.getPondX();
      if (Math.abs(x - px) < 52 && y >= this.groundY - 52 && y <= this.groundY + 10) {
        if (this.fisher.state === 'reeling') {
          this.finishFishCatch(true);
        } else if (this.fisher.state === 'waiting') {
          this.fisher.timer = Math.max(0.2, this.fisher.timer - 3);
          this.spawnParticles(px + 14, this.groundY - 8, '#7ce8ff', 4);
          audio.playWater();
        }
        return true;
      }
    }

    // 4. Plots (clear weed, plant, water/boost, harvest)
    for (const p of this.plots) {
      if (Math.abs(x - p.x) < 22 && y >= p.y - 42 && y <= p.y + 14) {
        if (p.state === 'weed') {
          p.state = 'empty';
          this.addXp(2);
          this.spawnParticles(p.x, p.y - 8, '#52b788', 7);
          audio.playWeedPull();
          return true;
        }
        if (p.state === 'empty') {
          const cropId = this.pickNextCropId();
          this.paySeedCost(cropId);
          p.cropId = cropId;
          p.state = 'growing';
          p.progress = 0.08;
          p.watered = true;
          p.isGolden = this.rollGolden();
          this.spawnParticles(p.x, p.y - 8, p.isGolden ? '#ffe066' : '#b07d4f', 6);
          audio.playPlant();
          return true;
        }
        if (p.state === 'growing') {
          p.watered = true;
          p.progress = Math.min(1, p.progress + 0.34);
          if (p.progress >= 1) p.state = 'ready';
          this.spawnParticles(p.x, p.y - 12, '#64c8ff', 7);
          audio.playWater();
          return true;
        }
        if (p.state === 'ready') {
          const crop = getCropById(p.cropId);
          const wasGolden = p.isGolden;
          const mult = (wasGolden ? 2.5 : 1) * this.getCropMarketMultiplier(crop.id);
          const gold = Math.max(1, Math.round(crop.value * this.getValueMultiplier() * 1.15 * mult));
          p.state = 'empty';
          p.progress = 0;
          p.watered = false;
          p.isGolden = false;
          this.state.harvests += 1;
          if (wasGolden) this.state.goldenHarvests = (this.state.goldenHarvests || 0) + 1;
          this.addGold(gold, p.x, p.y - 34, wasGolden);
          this.addXp(crop.xp + (wasGolden ? 10 : 2));
          this.recordQuestProgress('harvest', 1);
          this.spawnParticles(p.x, p.y - 12, wasGolden ? '#fff07c' : '#ffe066', 9);
          if (wasGolden) {
            audio.playGolden();
            this.vibrate([18, 25, 22]);
          } else {
            audio.playHarvest();
          }
          return true;
        }
      }
    }

    // 5. Animals
    for (const a of this.animals) {
      if (Math.abs(x - a.x) < 24 && y >= a.y - 36 && y <= a.y + 8) {
        a.loveTimer = 1.4;
        a.dropTimer = Math.max(0.5, a.dropTimer - 8);
        this.spawnParticles(a.x, a.y - 24, '#ff8fab', 5);
        audio.playPet();
        return true;
      }
    }

    // 6. Workers
    for (const w of this.workers) {
      if (Math.abs(x - w.x) < 22 && y >= w.y - 44 && y <= w.y + 8) {
        w.expression = 'expr_love';
        w.expressionTimer = 1.2;
        this.spawnParticles(w.x, w.y - 30, '#ffe066', 5);
        audio.playPet();
        return true;
      }
    }

    return false;
  }

  // --- Rendering ---
  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.imageSmoothingEnabled = false;

    if (this.mobileMode) {
      this.drawMobileBackdrop(ctx);
    }

    ctx.save();
    if (this.mobileMode && this.cameraX !== 0) {
      ctx.translate(-Math.round(this.cameraX), 0);
    }

    this.drawScenery(ctx);
    this.drawResourceNodesAndGatherers(ctx);
    this.drawPlots(ctx);
    this.drawPond(ctx);
    this.drawCrate(ctx);
    this.drawAnimals(ctx);
    this.drawWorkers(ctx);
    this.drawGuard(ctx);
    this.drawVisitors(ctx);
    this.drawDamagedStructuresOverlay(ctx);
    this.drawCrateTosses(ctx);
    this.drawDrops(ctx);
    this.drawBirds(ctx);
    this.drawShootingStars(ctx);
    this.drawWeatherVfx(ctx);
    this.drawParticles(ctx);
    this.drawFloatingTexts(ctx);

    ctx.restore();
  }

  drawMobileBackdrop(ctx) {
    const night = this.getNightFactor();
    const season = this.getSeason();
    const w = this.width;
    const h = this.height;
    const gy = this.groundY;

    // Sky gradient based on day / sunset / night
    const sky = ctx.createLinearGradient(0, 0, 0, gy);
    if (night > 0.65) {
      sky.addColorStop(0, '#131d3b');
      sky.addColorStop(1, '#2a3d66');
    } else if (night > 0.2) {
      sky.addColorStop(0, '#5d4b7a');
      sky.addColorStop(0.55, '#d97a54');
      sky.addColorStop(1, '#f4b860');
    } else if (season.id === 'winter') {
      sky.addColorStop(0, '#8db9d6');
      sky.addColorStop(1, '#d8eef8');
    } else if (season.id === 'autumn') {
      sky.addColorStop(0, '#6aa9d4');
      sky.addColorStop(1, '#f5d9a6');
    } else {
      sky.addColorStop(0, '#5fb5e8');
      sky.addColorStop(1, '#c9eefc');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Twinkling stars at night
    if (night > 0.35) {
      for (const s of this.stars) {
        const sx = s.x % w;
        const alpha = night * (0.45 + 0.55 * Math.sin(this.time * 2.5 + s.phase));
        ctx.fillStyle = `rgba(255, 250, 220, ${alpha})`;
        ctx.fillRect(Math.round(sx), Math.round(s.y), 2, 2);
      }
      // Crescent moon
      ctx.fillStyle = `rgba(255, 245, 200, ${Math.min(1, night * 1.1)})`;
      ctx.beginPath();
      ctx.arc(w - 52, 42, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1b284d';
      ctx.beginPath();
      ctx.arc(w - 46, 38, 13, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Warm sun
      const sunGrad = ctx.createRadialGradient(w - 54, 42, 6, w - 54, 42, 34);
      sunGrad.addColorStop(0, 'rgba(255, 244, 170, 0.95)');
      sunGrad.addColorStop(0.5, 'rgba(255, 220, 120, 0.45)');
      sunGrad.addColorStop(1, 'rgba(255, 220, 120, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(w - 54, 42, 34, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft parallax clouds
    ctx.fillStyle = night > 0.5 ? 'rgba(180, 195, 230, 0.22)' : 'rgba(255, 255, 255, 0.72)';
    for (const c of this.clouds) {
      const cx = ((c.x + this.time * c.speed - this.cameraX * 0.2) % (w + 160) + (w + 160)) % (w + 160) - 80;
      const r = 14 * c.scale;
      ctx.beginPath();
      ctx.arc(cx, c.y, r, 0, Math.PI * 2);
      ctx.arc(cx + r * 0.95, c.y - r * 0.25, r * 0.85, 0, Math.PI * 2);
      ctx.arc(cx + r * 1.85, c.y + r * 0.05, r * 0.75, 0, Math.PI * 2);
      ctx.fill();
    }

    // Distant rolling hills
    ctx.fillStyle =
      season.id === 'winter'
        ? '#b8d7e6'
        : season.id === 'autumn'
          ? '#a88c4b'
          : night > 0.5
            ? '#2d5740'
            : '#68b058';
    ctx.beginPath();
    ctx.moveTo(0, gy);
    for (let x = 0; x <= w + 20; x += 20) {
      const hillY = gy - 26 - Math.sin((x + this.cameraX * 0.35) * 0.012) * 14;
      ctx.lineTo(x, hillY);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Solid soil/meadow base below groundY
    ctx.fillStyle =
      season.id === 'winter'
        ? '#cfe6f2'
        : season.id === 'autumn'
          ? '#8c693a'
          : night > 0.5
            ? '#2c5433'
            : '#529443';
    ctx.fillRect(0, gy - 4, w, h - gy + 4);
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
        if (d[i + 3] === 0) continue;
        const r = d[i], g = d[i + 1], b = d[i + 2];
        const isGreen = g > r + 10 && g > b + 10;
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        if (seasonId === 'summer' && isGreen) {
          d[i] = Math.min(255, Math.round(r * 1.14 + 12));
          d[i + 1] = Math.min(255, Math.round(g * 1.05 + 6));
          d[i + 2] = Math.max(0, Math.round(b * 0.78));
        } else if (seasonId === 'autumn' && isGreen) {
          d[i] = Math.min(255, Math.round(lum * 232 + 24));
          d[i + 1] = Math.min(255, Math.round(lum * 172 + 16));
          d[i + 2] = Math.min(255, Math.round(lum * 68 + 8));
        } else if (seasonId === 'winter' && isGreen) {
          d[i] = Math.min(255, Math.round(168 + lum * 86));
          d[i + 1] = Math.min(255, Math.round(188 + lum * 68));
          d[i + 2] = Math.min(255, Math.round(206 + lum * 52));
        }
      }
      octx.putImageData(imgData, 0, 0);
    } catch {
      return base;
    }
    this.seasonalTilesets[seasonId] = off;
    return off;
  }

  drawTile(ctx, col, row, dx, dy, wTiles = 1, hTiles = 1, scale = 1.5, customSheet = null) {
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

  drawScenery(ctx) {
    const gy = this.groundY;
    const night = this.getNightFactor();
    const season = this.getSeason();
    const seasonalTs = this.getSeasonalTileset(season.id);
    const stripLeft = this.mobileMode ? 12 : 148;
    const stripRight = Math.min(this.width - 10, this.getStoneNodeX() + 28);

    // 1. Floating Pixel-Art Meadow Diorama Ground Strip (real seasonal 16px tiles!)
    const stripW = Math.max(200, stripRight - stripLeft);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(stripLeft, gy - 10, stripW, 18, 7);
    ctx.clip();
    if (seasonalTs) {
      const T = 24;
      for (let tx = stripLeft, idx = 0; tx < stripRight + T; tx += T, idx++) {
        const col = idx % 5 === 0 ? 1 : (idx % 2 === 0 ? 1 : 2);
        const row = idx % 5 === 0 ? 2 : 1;
        this.drawTile(ctx, col, row, tx, gy - 12, 1, 1, 1.5, seasonalTs);
      }
    } else {
      ctx.fillStyle = '#63c74d';
      ctx.fillRect(stripLeft, gy - 10, stripW, 18);
    }
    ctx.fillStyle = season.id === 'winter' ? 'rgba(130, 158, 178, 0.72)' : 'rgba(116, 72, 42, 0.65)';
    ctx.fillRect(stripLeft, gy + 4, stripW, 5);
    ctx.restore();

    ctx.strokeStyle = 'rgba(46, 28, 16, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(stripLeft, gy - 10, stripW, 18, 7);
    ctx.stroke();

    // 2. Wooden fence backdrop behind the garden plots + daisies & berry bushes!
    if (seasonalTs) {
      const fenceStart = this.plotStartX - 24;
      const fenceEnd = this.plotStartX + this.plots.length * PLOT_SPACING - 6;
      for (let fx = fenceStart; fx < fenceEnd; fx += 24) {
        this.drawTile(ctx, 39, 2, fx, gy - 24, 1, 1, 1.5, seasonalTs);
      }
      if (season.id !== 'winter') {
        this.drawTile(ctx, 31, 3, this.crateX - 30, gy - 14, 1, 1, 1.15, seasonalTs);
        this.drawTile(ctx, 33, 3, fenceEnd + 6, gy - 14, 1, 1, 1.15, seasonalTs);
        this.drawTile(ctx, 49, 3, this.windmillX - 36, gy - 26, 2, 2, 0.95, seasonalTs);
      }
    }

    // 3. Background trees & mushrooms placed cleanly without overlapping village buildings
    const tree1 = assets.get('tree_01');
    const treeFrame = this.time * (this.isRaining ? 3.8 : 2.2);
    if (!this.state.upgrades.cottage && !this.state.upgrades.windmill) {
      drawStripFrame(ctx, tree1, treeFrame + 1.5, 4, this.cottageX, gy + 1, 1.75, false);
    }
    drawStripFrame(ctx, assets.get('mushroom_red'), this.time * 2.5, 4, this.windmillX - 18, gy + 1, 1.35, false);
    drawStripFrame(ctx, assets.get('mushroom_blue'), this.time * 2.5 + 1, 4, this.crateX - 22, gy + 1, 1.3, false);

    // 4. Pixel-Art Village Cottage (dark outline, shingle roof, glowing night window, chimney smoke!)
    if (this.state.upgrades.cottage) {
      const cx = this.cottageX;
      const roofMain = season.id === 'winter' ? '#e8f4fa' : '#d64545';
      const roofDark = season.id === 'winter' ? '#b8d4e3' : '#a83030';
      const roofHi = season.id === 'winter' ? '#ffffff' : '#ee6b6b';

      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath(); ctx.ellipse(cx, gy - 2, 26, 5, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#3b251e'; ctx.fillRect(cx - 24, gy - 38, 48, 34);
      ctx.fillStyle = '#d99b66'; ctx.fillRect(cx - 22, gy - 36, 44, 30);
      ctx.fillStyle = '#f5dfc0';
      ctx.fillRect(cx - 22, gy - 36, 4, 30);
      ctx.fillRect(cx + 18, gy - 36, 4, 30);
      ctx.fillStyle = '#b87644';
      for (let py = gy - 30; py < gy - 8; py += 6) ctx.fillRect(cx - 18, py, 36, 1.5);

      ctx.fillStyle = '#3b251e'; ctx.fillRect(cx - 13, gy - 22, 11, 16);
      ctx.fillStyle = '#7b4f2e'; ctx.fillRect(cx - 11, gy - 20, 7, 14);
      ctx.fillStyle = '#3b251e'; ctx.fillRect(cx + 4, gy - 25, 11, 11);
      ctx.fillStyle = night > 0.3 ? '#ffe066' : '#7ec8e3';
      ctx.fillRect(cx + 6, gy - 23, 7, 7);
      if (night > 0.3) {
        const grad = ctx.createRadialGradient(cx + 9, gy - 19, 2, cx + 9, gy - 19, 24);
        grad.addColorStop(0, `rgba(255, 209, 102, ${0.45 * night})`);
        grad.addColorStop(1, 'rgba(255, 209, 102, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(cx + 9, gy - 19, 24, 0, Math.PI * 2); ctx.fill();
      }

      ctx.fillStyle = '#3b251e'; ctx.fillRect(cx - 27, gy - 58, 54, 24);
      ctx.fillStyle = roofMain; ctx.fillRect(cx - 25, gy - 56, 50, 20);
      ctx.fillStyle = roofDark;
      for (let ry = gy - 50; ry < gy - 36; ry += 6) ctx.fillRect(cx - 25, ry, 50, 2);
      ctx.fillStyle = roofHi; ctx.fillRect(cx - 24, gy - 55, 48, 4);
      ctx.fillStyle = '#f5dfc0';
      ctx.fillRect(cx - 25, gy - 56, 3, 20);
      ctx.fillRect(cx + 22, gy - 56, 3, 20);

      ctx.fillStyle = '#3b251e'; ctx.fillRect(cx + 10, gy - 66, 11, 12);
      ctx.fillStyle = '#8d99ae'; ctx.fillRect(cx + 12, gy - 64, 7, 9);
      drawStripFrame(ctx, assets.get('smoke'), this.time * 9, 30, cx + 15, gy - 62, 1.25, false);
    }

    // 5. Pixel-Art Windmill (cleanly separated from Cottage!)
    if (this.state.upgrades.windmill) {
      const mx = this.windmillX;
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath(); ctx.ellipse(mx, gy - 2, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3b251e'; ctx.fillRect(mx - 15, gy - 54, 30, 50);
      ctx.fillStyle = '#d99b66'; ctx.fillRect(mx - 13, gy - 52, 26, 46);
      ctx.fillStyle = '#f5dfc0';
      ctx.fillRect(mx - 13, gy - 52, 3, 46);
      ctx.fillRect(mx + 10, gy - 52, 3, 46);
      ctx.fillStyle = '#3b251e'; ctx.fillRect(mx - 6, gy - 20, 12, 14);
      ctx.fillStyle = '#6b3e22'; ctx.fillRect(mx - 4, gy - 18, 8, 12);
      ctx.fillStyle = '#3b251e';
      ctx.beginPath(); ctx.moveTo(mx - 19, gy - 49); ctx.lineTo(mx, gy - 67); ctx.lineTo(mx + 19, gy - 49); ctx.closePath(); ctx.fill();
      ctx.fillStyle = season.id === 'winter' ? '#e8f4fa' : '#f48c06';
      ctx.beginPath(); ctx.moveTo(mx - 16, gy - 51); ctx.lineTo(mx, gy - 64); ctx.lineTo(mx + 16, gy - 51); ctx.closePath(); ctx.fill();
      const windmillBroken = Boolean(this.damagedStructures.windmill && this.damagedStructures.windmill.broken);
      drawStripFrame(ctx, assets.get('windmill'), windmillBroken ? 0 : this.time * (this.isRaining ? 9 : 6), 9, mx, gy - 14, 0.88, false);
    }

    // 6. Campfire neatly placed between Cottage and Shipping Crate
    const fireX = this.mobileMode ? 104 : 364;
    if (seasonalTs) {
      this.drawTile(ctx, 37, 21, fireX - 18, gy - 14, 2, 1, 1.15, seasonalTs);
    }
    if (night > 0.2 || season.id === 'winter') {
      const strength = Math.max(night, season.id === 'winter' ? 0.5 : 0);
      const glow = ctx.createRadialGradient(fireX, gy - 8, 3, fireX, gy - 8, 34);
      glow.addColorStop(0, `rgba(255, 165, 60, ${0.45 * strength})`);
      glow.addColorStop(1, 'rgba(255, 165, 60, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(fireX, gy - 8, 34, 0, Math.PI * 2); ctx.fill();
    }
    drawStripFrame(ctx, assets.get('fire'), this.time * 7, 4, fireX, gy + 1, 1.8, false);
  }

  drawPond(ctx) {
    if (!this.state.upgrades.pond) return;
    const px = this.getPondX();
    const gy = this.groundY;
    const season = this.getSeason();
    const ts = this.getSeasonalTileset(season.id);

    const pw = 96;
    const ph = 20;
    const lx = Math.round(px - 36);
    const ly = Math.round(gy - 12);

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(lx, ly, pw, ph, 6);
    ctx.clip();
    if (ts) {
      for (let i = 0; i < 4; i++) {
        this.drawTile(ctx, 11 + i, 18, lx + i * 24, ly, 1, 1, 1.5, ts);
      }
    } else {
      ctx.fillStyle = '#3b95c4';
      ctx.fillRect(lx, ly, pw, ph);
    }
    ctx.fillStyle = season.id === 'winter' ? '#9fb3c2' : '#9c5a32';
    ctx.fillRect(lx, ly, pw, 4);
    ctx.fillStyle = 'rgba(235, 249, 255, 0.85)';
    ctx.fillRect(lx + 4, ly + 4 + Math.sin(this.time * 3) * 0.6, pw - 8, 2);
    ctx.restore();

    ctx.strokeStyle = 'rgba(46, 28, 16, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(lx, ly, pw, ph, 6);
    ctx.stroke();

    if (ts) {
      const gf = Math.floor(this.time * 4) % 4;
      this.drawTile(ctx, 11 + gf, 22, lx + 46, ly + 4, 1, 1, 0.9, ts);
      this.drawTile(ctx, 39, 5, lx - 14, ly - 10, 3, 2, 1.05, ts);
    }

    drawStripFrame(
      ctx,
      assets.get('animal_duck'),
      this.duck.animTime * 5,
      4,
      px + 18 + this.duck.offsetX,
      gy + 1,
      1.65,
      this.duck.dir > 0
    );

    const f = this.fisher;
    const cfg = HUMAN_ANIMS[f.anim] || HUMAN_ANIMS.waiting;
    const frame = f.animTime * cfg.fps;
    const fx = lx - 2;
    const fy = gy + 30;
    drawStripFrame(ctx, assets.get(`human_base_${f.anim}`), frame, cfg.frames, fx, fy, 1.85, false);
    drawStripFrame(ctx, assets.get(`human_mophair_${f.anim}`), frame, cfg.frames, fx, fy, 1.85, false);
    drawStripFrame(ctx, assets.get(`human_tools_${f.anim}`), frame, cfg.frames, fx, fy, 1.85, false);

    if (f.biteBonusWindow) {
      const alert = assets.get('expr_alerted');
      if (alert) {
        const bob = Math.sin(this.time * 14) * 2.5;
        ctx.drawImage(alert, Math.round(fx - alert.width), Math.round(gy - 52 + bob), alert.width * 2, alert.height * 2);
      }
    }
  }

  drawCrate(ctx) {
    const base = assets.get('crate_base');
    const top = assets.get('crate_top');
    const bounce = Math.sin(this.crateBounce * Math.PI);
    const sx = 2.05 * (1 + bounce * 0.1);
    const sy = 2.05 * (1 - bounce * 0.08);
    if (base) {
      const w = Math.round(base.width * sx);
      const h = Math.round(base.height * sy);
      ctx.drawImage(base, Math.round(this.crateX - w / 2), Math.round(this.groundY - h + 4), w, h);
    }
    const slots = [{ ox: -6, oy: -18 }, { ox: 6, oy: -18 }, { ox: 0, oy: -15 }];
    for (let i = 0; i < this.crateContents.length; i++) {
      const item = this.crateContents[i];
      const icon = assets.get(`crop_${item.cropId}_5`);
      if (!icon) continue;
      const slot = slots[i % slots.length];
      const s = 1.35;
      ctx.drawImage(icon, Math.round(this.crateX + slot.ox - (icon.width * s) / 2), Math.round(this.groundY + slot.oy - (icon.height * s) / 2 + bounce * 2), Math.round(icon.width * s), Math.round(icon.height * s));
    }
    if (top) {
      const w = Math.round(top.width * sx);
      const h = Math.round(top.height * sy);
      ctx.drawImage(top, Math.round(this.crateX - w / 2), Math.round(this.groundY - h - 9), w, h);
    }
  }

  drawResourceNodesAndGatherers(ctx) {
    const gy = this.groundY;
    const ts = assets.get('tileset');
    const treeFrame = this.time * (this.isRaining ? 3.8 : 2.2);

    // 1. Left choppable tree + Lumberjack
    const wx = this.getWoodNodeX();
    const wsx = this.woodNode.shake > 0 ? Math.sin(this.time * 48) * 3 * this.woodNode.shake : 0;
    if (this.woodNode.state === 'ready') {
      drawStripFrame(ctx, assets.get('tree_02'), treeFrame, 4, wx + wsx, gy + 2, 1.85, false);
      if (this.woodNode.hp < 100) {
        const bi = Math.min(6, Math.max(0, Math.round((this.woodNode.hp / 100) * 6)));
        const bar = assets.get(`greenbar_${bi}`);
        if (bar) ctx.drawImage(bar, Math.round(wx - bar.width), Math.round(gy + 4), bar.width * 2, bar.height * 2);
      }
    } else if (ts) {
      const col = this.woodNode.state === 'sapling' ? 51 : 31;
      const row = this.woodNode.state === 'sapling' ? 4 : 5;
      ctx.drawImage(ts, col * 16, row * 16, 16, 16, Math.round(wx - 14), Math.round(gy - 22), 28, 28);
    }

    if ((this.state.upgrades.lumberjack || 0) > 0) {
      const l = this.lumberjack;
      const cfg = HUMAN_ANIMS[l.anim] || HUMAN_ANIMS.idle;
      const frame = l.animTime * cfg.fps;
      const lx = wx + 22;
      const ly = gy + 32;
      drawStripFrame(ctx, assets.get(`human_base_${l.anim}`), frame, cfg.frames, lx, ly, 1.85, true);
      drawStripFrame(ctx, assets.get(`human_mophair_${l.anim}`), frame, cfg.frames, lx, ly, 1.85, true);
      drawStripFrame(ctx, assets.get(`human_tools_${l.anim}`), frame, cfg.frames, lx, ly, 1.85, true);
      const expr = assets.get(l.anim === 'axe' ? 'expr_stress' : 'expr_confused');
      if (expr) ctx.drawImage(expr, Math.round(lx - expr.width), Math.round(gy - 52), expr.width * 2, expr.height * 2);
    }

    // 2. Right mineable rock boulder + mine rail & minecart + Miner
    const sx = this.getStoneNodeX();
    const ssx = this.stoneNode.shake > 0 ? Math.sin(this.time * 48) * 2.5 * this.stoneNode.shake : 0;
    if (ts) {
      this.drawTile(ctx, 47, 7, sx - 28, gy - 12, 1, 1, 1.4, ts);
      this.drawTile(ctx, 47, 7, sx - 6, gy - 12, 1, 1, 1.4, ts);
      this.drawTile(ctx, 44, 7, sx - 26, gy - 22, 1, 1, 1.25, ts);

      const col = this.stoneNode.state !== 'ready' ? 34 : (this.stoneNode.hp > 66 ? 31 : (this.stoneNode.hp > 33 ? 32 : 33));
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.beginPath(); ctx.ellipse(sx, gy - 1, 14, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.drawImage(ts, col * 16, 4 * 16, 16, 16, Math.round(sx - 16 + ssx), Math.round(gy - 24), 32, 32);
      if (this.stoneNode.state === 'ready') {
        const glint = assets.get('glint');
        if (glint) drawStripFrame(ctx, glint, this.time * 5, 6, sx + 4, gy - 14, 1.6, false);
        if (this.stoneNode.hp < 100) {
          const bi = Math.min(6, Math.max(0, Math.round((this.stoneNode.hp / 100) * 6)));
          const bar = assets.get(`greenbar_${bi}`);
          if (bar) ctx.drawImage(bar, Math.round(sx - bar.width), Math.round(gy + 4), bar.width * 2, bar.height * 2);
        }
      }
    }

    if ((this.state.upgrades.miner || 0) > 0) {
      const m = this.miner;
      const cfg = HUMAN_ANIMS[m.anim] || HUMAN_ANIMS.idle;
      const frame = m.animTime * cfg.fps;
      const mx = sx - 22;
      const my = gy + 32;
      drawStripFrame(ctx, assets.get(`human_base_${m.anim}`), frame, cfg.frames, mx, my, 1.85, false);
      drawStripFrame(ctx, assets.get(`human_bowlhair_${m.anim}`), frame, cfg.frames, mx, my, 1.85, false);
      drawStripFrame(ctx, assets.get(`human_tools_${m.anim}`), frame, cfg.frames, mx, my, 1.85, false);
      const expr = assets.get(m.anim === 'mining' ? 'expr_stress' : 'expr_confused');
      if (expr) ctx.drawImage(expr, Math.round(mx - expr.width), Math.round(gy - 52), expr.width * 2, expr.height * 2);
    }
  }

  drawDamagedStructuresOverlay(ctx) {
    const entries = Object.values(this.damagedStructures);
    if (!entries.length) return;
    const disc = assets.get('ui_itemdisc');
    const hammer = assets.get('icon_hammer');
    const smoke = assets.get('smoke');
    for (const s of entries) {
      const ratio = Math.max(0, Math.min(1, s.hp / 100));
      const topY = Math.round(this.groundY - s.h);
      if (smoke && s.hp < 75) drawStripFrame(ctx, smoke, this.time * 10, 30, s.x, topY + 12, 1.35, false);
      const bi = Math.min(6, Math.max(0, Math.round(ratio * 6)));
      const bar = assets.get(s.repairing ? `greenbar_${bi}` : `redbar_${bi}`);
      if (bar) ctx.drawImage(bar, Math.round(s.x - bar.width), Math.round(topY - 8), bar.width * 2, bar.height * 2);
      const bob = Math.sin(this.time * 5 + s.x) * 2.5;
      const by = Math.round(topY - 24 + bob);
      if (disc) ctx.drawImage(disc, Math.round(s.x - disc.width * 0.75), Math.round(by - disc.height * 0.75), Math.round(disc.width * 1.5), Math.round(disc.height * 1.5));
      if (hammer) ctx.drawImage(hammer, Math.round(s.x - hammer.width * 0.75), Math.round(by - hammer.height * 0.75), Math.round(hammer.width * 1.5), Math.round(hammer.height * 1.5));
    }
  }

  drawCrateTosses(ctx) {
    for (const t of this.crateTosses) {
      const icon = assets.get(`crop_${t.cropId}_5`);
      if (!icon) continue;
      const p = Math.min(1, t.t);
      const px = t.sx + (t.ex - t.sx) * p;
      const py = t.sy + (t.ey - t.sy) * p - Math.sin(p * Math.PI) * 24;
      const s = 1.45;
      ctx.drawImage(icon, Math.round(px - (icon.width * s) / 2), Math.round(py - (icon.height * s) / 2), Math.round(icon.width * s), Math.round(icon.height * s));
    }
  }

  drawShootingStars(ctx) {
    for (const s of this.shootingStars) {
      for (let i = 1; i < s.trail.length; i++) {
        const p0 = s.trail[i - 1];
        const p1 = s.trail[i];
        ctx.strokeStyle = `rgba(255, 244, 175, ${(i / s.trail.length) * 0.85})`;
        ctx.lineWidth = (i / s.trail.length) * 4;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      }
      ctx.fillStyle = '#fff9d6';
      ctx.fillRect(Math.round(s.x - 3), Math.round(s.y - 3), 6, 6);
    }
  }

  drawPlots(ctx) {
    const soilDry = assets.get('soil_dry');
    const soilWet = assets.get('soil_wet');
    const glint = assets.get('glint');

    for (const p of this.plots) {
      const soilImg = p.watered ? soilWet : soilDry;
      if (soilImg) {
        const sw = soilImg.width * 2.4;
        const sh = soilImg.height * 2.4;
        ctx.drawImage(soilImg, Math.round(p.x - sw / 2), Math.round(p.y - sh + 10), sw, sh);
      }

      if (p.state === 'weed') {
        // Cozy pixel-art weed tuft
        ctx.fillStyle = '#2d6a4f';
        ctx.fillRect(Math.round(p.x - 8), Math.round(p.y - 8), 4, 8);
        ctx.fillRect(Math.round(p.x - 2), Math.round(p.y - 12), 4, 12);
        ctx.fillRect(Math.round(p.x + 4), Math.round(p.y - 7), 4, 7);
        ctx.fillStyle = '#52b788';
        ctx.fillRect(Math.round(p.x - 6), Math.round(p.y - 10), 3, 5);
        ctx.fillRect(Math.round(p.x + 2), Math.round(p.y - 10), 3, 6);
        continue;
      }

      if (p.state === 'growing' || p.state === 'ready') {
        const stage = p.state === 'ready' ? 4 : Math.min(3, Math.floor(p.progress * 4));
        const cropImg = assets.get(`crop_${p.cropId}_${stage}`);

        if (p.isGolden) {
          const glow = ctx.createRadialGradient(p.x, p.y - 10, 2, p.x, p.y - 10, 18);
          glow.addColorStop(0, 'rgba(255, 232, 102, 0.55)');
          glow.addColorStop(1, 'rgba(255, 232, 102, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y - 10, 18, 0, Math.PI * 2);
          ctx.fill();
        }

        if (cropImg) {
          const scale = 2.25;
          const cw = cropImg.width * scale;
          const ch = cropImg.height * scale;
          const sway = p.state === 'ready' ? Math.sin(this.time * 4 + p.id) * 1.5 : 0;
          ctx.drawImage(
            cropImg,
            Math.round(p.x - cw / 2 + sway),
            Math.round(p.y - ch + 2),
            Math.round(cw),
            Math.round(ch)
          );
        }

        if ((p.state === 'ready' || p.isGolden) && glint) {
          drawStripFrame(ctx, glint, this.time * 6 + p.id, 6, p.x + 8, p.y - 20, 2, false);
        } else if (p.state === 'growing') {
          const bw = 26;
          ctx.fillStyle = 'rgba(20, 20, 20, 0.45)';
          ctx.fillRect(Math.round(p.x - bw / 2), Math.round(p.y + 8), bw, 3);
          ctx.fillStyle = p.isGolden ? '#ffe066' : p.watered ? '#6ee787' : '#e9c46a';
          ctx.fillRect(Math.round(p.x - bw / 2), Math.round(p.y + 8), Math.round(bw * p.progress), 3);
        }
      }
    }
  }

  drawWorkers(ctx) {
    for (const w of this.workers) {
      const cfg = HUMAN_ANIMS[w.anim] || HUMAN_ANIMS.idle;
      const frame = w.animTime * cfg.fps;
      const scale = 1.9;
      const laneOffset = (w.id % 3) * 2;
      const footY = w.y + laneOffset;
      const drawY = footY + 25.5 * scale;

      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath(); ctx.ellipse(w.x, footY, 8.5, 3, 0, 0, Math.PI * 2); ctx.fill();

      drawStripFrame(ctx, assets.get(`human_base_${w.anim}`), frame, cfg.frames, w.x, drawY, scale, w.facingLeft);
      drawStripFrame(ctx, assets.get(`human_${w.hair}_${w.anim}`), frame, cfg.frames, w.x, drawY, scale, w.facingLeft);
      drawStripFrame(ctx, assets.get(`human_tools_${w.anim}`), frame, cfg.frames, w.x, drawY, scale, w.facingLeft);

      if (w.carryingCrop) {
        const icon = assets.get(`crop_${w.carryingCrop}_5`);
        if (icon) {
          const s = 1.1;
          const iw = Math.round(icon.width * s);
          const ih = Math.round(icon.height * s);
          const crateCenterY = w.y - 43;
          const bob = Math.sin(w.animTime * cfg.fps * 0.8) * 1.1;
          if (w.carryingGolden) {
            ctx.fillStyle = 'rgba(255, 232, 102, 0.45)';
            ctx.beginPath(); ctx.arc(w.x, crateCenterY + bob, 10, 0, Math.PI * 2); ctx.fill();
          }
          for (const b of [{ ox: -4, oy: -1.5 }, { ox: 4, oy: -1.5 }, { ox: 0, oy: 1.5 }]) {
            ctx.drawImage(icon, Math.round(w.x + b.ox - iw / 2), Math.round(crateCenterY + b.oy - ih / 2 + bob), iw, ih);
          }
        }
      }

      if (w.expression) {
        const exprImg = assets.get(w.expression);
        if (exprImg) {
          ctx.drawImage(
            exprImg,
            Math.round(w.x - exprImg.width),
            Math.round(w.y - 52),
            exprImg.width * 2,
            exprImg.height * 2
          );
        }
      }
    }
  }

  drawGuard(ctx) {
    if ((this.state.upgrades.guard || 0) <= 0) return;
    const g = this.guard;
    const cfg = HUMAN_ANIMS[g.anim] || HUMAN_ANIMS.idle;
    const frame = g.animTime * cfg.fps;
    const scale = 1.95;
    const drawY = g.y + 25.5 * scale;
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(g.x, g.y, 9, 3, 0, 0, Math.PI * 2); ctx.fill();

    drawStripFrame(ctx, assets.get(`human_base_${g.anim}`), frame, cfg.frames, g.x, drawY, scale, g.facingLeft);
    drawStripFrame(ctx, assets.get(`human_spikeyhair_${g.anim}`), frame, cfg.frames, g.x, drawY, scale, g.facingLeft);
    drawStripFrame(ctx, assets.get(`human_tools_${g.anim}`), frame, cfg.frames, g.x, drawY, scale, g.facingLeft);
    if (g.anim === 'attack' || g.anim === 'run') {
      const atk = assets.get('expr_attack');
      if (atk) ctx.drawImage(atk, Math.round(g.x - atk.width), Math.round(g.y - 52), atk.width * 2, atk.height * 2);
    }
  }

  drawAnimals(ctx) {
    for (const a of this.animals) {
      const img = assets.get(`animal_${a.type}`);
      const frame = a.targetX !== null ? a.animTime * 6 : a.animTime * 2.2;
      drawStripFrame(ctx, img, frame, a.def.frames, a.x, a.y + 6, 1.55, !a.facingLeft);

      if (a.loveTimer > 0) {
        const love = assets.get('expr_love');
        if (love) {
          ctx.drawImage(
            love,
            Math.round(a.x - love.width),
            Math.round(a.y - 42 - (1.4 - a.loveTimer) * 8),
            love.width * 2,
            love.height * 2
          );
        }
      }
    }
  }

  drawVisitors(ctx) {
    for (const v of this.visitors) {
      const animSet = v.kind === 'skeleton' ? SKELETON_ANIMS : GOBLIN_ANIMS;
      const cfg = animSet[v.anim] || animSet.walk;
      const img = assets.get(`${v.kind}_${v.anim}`);
      const yOffset = v.isBoss ? 44 : 34;

      if (v.isBoss) {
        const aura = ctx.createRadialGradient(v.x, v.y - 16, 4, v.x, v.y - 16, 28);
        aura.addColorStop(0, 'rgba(199, 125, 255, 0.45)');
        aura.addColorStop(1, 'rgba(199, 125, 255, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(v.x, v.y - 16, 28, 0, Math.PI * 2);
        ctx.fill();
      }

      drawStripFrame(ctx, img, v.animTime * cfg.fps, cfg.frames, v.x, v.y + yOffset, v.scale, v.facingLeft);

      if (v.state !== 'flee') {
        // HP Bar above raider/boss
        const bw = v.isBoss ? 42 : 28;
        const bh = v.isBoss ? 5 : 4;
        const barY = v.y - (v.isBoss ? 54 : 42);
        ctx.fillStyle = 'rgba(20, 12, 12, 0.78)';
        ctx.fillRect(Math.round(v.x - bw / 2 - 1), Math.round(barY - 1), bw + 2, bh + 2);
        ctx.fillStyle = v.isBoss ? '#c77dff' : '#ef476f';
        ctx.fillRect(Math.round(v.x - bw / 2), Math.round(barY), Math.round(bw * (v.hp / v.maxHp)), bh);
      }
    }
  }

  drawDrops(ctx) {
    for (const d of this.drops) {
      const img = assets.get(d.spriteKey);
      if (!img) continue;
      const bob = Math.sin(this.time * 5 + d.bobOffset) * 2.5;
      const scale = 2;
      const w = img.width * scale;
      const h = img.height * scale;

      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.ellipse(d.x, d.floorY + 2, 8, 3, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.drawImage(img, Math.round(d.x - w / 2), Math.round(d.y - h + bob), w, h);
    }
  }

  drawBirds(ctx) {
    const birdImg = assets.get('animal_bird');
    for (const b of this.birds) {
      drawStripFrame(ctx, birdImg, b.animTime * 8, 4, b.x, b.y, 1.7, b.vx > 0);
    }
  }

  drawWeatherVfx(ctx) {
    if (this.raindrops.length > 0) {
      ctx.strokeStyle = 'rgba(155, 220, 255, 0.62)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (const r of this.raindrops) {
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - 2, r.y + r.len);
      }
      ctx.stroke();
    }

    if (this.snowflakes.length > 0) {
      ctx.fillStyle = 'rgba(240, 248, 255, 0.85)';
      for (const s of this.snowflakes) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (this.fireflies.length > 0) {
      for (const f of this.fireflies) {
        const pulse = 0.45 + 0.55 * Math.sin(this.time * 5 + f.phase);
        ctx.fillStyle = `rgba(255, 243, 130, ${pulse})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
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
    ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    for (const t of this.floatingTexts) {
      ctx.globalAlpha = Math.max(0, t.life / t.maxLife);
      ctx.fillStyle = 'rgba(20, 14, 8, 0.85)';
      ctx.fillText(t.text, Math.round(t.x) + 1, Math.round(t.y) + 1);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, Math.round(t.x), Math.round(t.y));
    }
    ctx.globalAlpha = 1;
  }
}

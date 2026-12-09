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

    this.windmillX = this.mobileMode ? 66 : 126;
    this.cottageX = this.mobileMode ? 68 : 128;
    this.crateX = this.mobileMode ? 132 : 192;
    this.plotStartX = this.mobileMode ? 182 : 242;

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
    return this.plotStartX + this.plots.length * PLOT_SPACING + 58;
  }

  getRequiredWidth() {
    const pondExtra = this.state.upgrades.pond ? 115 : 0;
    return Math.max(780, this.plotStartX + this.state.plotCount * PLOT_SPACING + 72 + pondExtra);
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
    const pool = ['harvest', 'drops', 'gold'];
    if (this.state.upgrades.pond) pool.push('fish');
    if (this.state.settings.goblinEnabled && this.state.difficulty !== 'zen') pool.push('scare');

    const type = pool[Math.floor(Math.random() * pool.length)];
    const rewardMult = (1 + (lvl - 1) * 0.35) * this.getDifficulty().rewardMult;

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

  buyUpgrade(upgradeId) {
    const def = UPGRADE_DEFS.find((u) => u.id === upgradeId);
    if (!def) return false;
    const cur = this.state.upgrades[upgradeId] || 0;
    if (cur >= def.max) return false;
    const cost = getUpgradeCost(def, cur, this.state.prestigeCount || 0);
    if (this.state.gold < cost) return false;
    this.state.gold -= cost;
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
    this.updateGuard(clampedDt);
    this.updateAnimals(clampedDt);
    this.updatePond(clampedDt);
    this.updateDrops(clampedDt);
    this.updateVisitors(clampedDt);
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
          this.spawnParticles(this.crateX, this.groundY - 22, w.carryingGolden ? '#fff07c' : '#ffd966', 7);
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
      stealTimer: 0,
      hurtTimer: 0
    });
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
        const dx = v.targetPlot.x + 14 - v.x;
        v.facingLeft = dx < 0;
        const baseSpeed = v.kind === 'skeleton' ? 58 : 88;
        const moveSpeed = v.isBoss ? baseSpeed * 0.72 : baseSpeed;
        if (Math.abs(dx) > 6) {
          v.anim = v.kind === 'goblin' ? 'run' : 'walk';
          v.x += Math.sign(dx) * moveSpeed * dt;
        } else {
          v.state = 'stealing';
          v.anim = v.kind === 'goblin' ? 'doing' : 'attack';
          v.stealTimer = 0;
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
    for (const v of this.visitors) {
      const r = v.isBoss ? 36 : 28;
      if (Math.abs(x - v.x) < r && y >= v.y - (v.isBoss ? 64 : 48) && y <= v.y + 8) return true;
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
    // 1. Raiders / Bosses first!
    for (const v of this.visitors) {
      if (v.state === 'flee') continue;
      const r = v.isBoss ? 36 : 30;
      if (Math.abs(x - v.x) < r && y >= v.y - (v.isBoss ? 64 : 48) && y <= v.y + 8) {
        this.damageVisitor(v, this.getClickDamage(), true);
        return true;
      }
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
    this.drawPlots(ctx);
    this.drawPond(ctx);
    this.drawCrate(ctx);
    this.drawAnimals(ctx);
    this.drawWorkers(ctx);
    this.drawGuard(ctx);
    this.drawVisitors(ctx);
    this.drawDrops(ctx);
    this.drawBirds(ctx);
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

  drawScenery(ctx) {
    const gy = this.groundY;
    const night = this.getNightFactor();
    const season = this.getSeason();

    const stripLeft = this.mobileMode ? 18 : 98;
    const stripRight = this.state.upgrades.pond
      ? this.getPondX() + 48
      : Math.max(this.width - 14, this.plotStartX + this.plots.length * PLOT_SPACING + 32);

    let baseGrass = 'rgba(72, 134, 62, 0.74)';
    let topGrass = 'rgba(116, 179, 86, 0.86)';
    if (season.id === 'autumn') {
      baseGrass = 'rgba(138, 102, 48, 0.78)';
      topGrass = 'rgba(196, 142, 62, 0.88)';
    } else if (season.id === 'winter') {
      baseGrass = 'rgba(128, 166, 184, 0.82)';
      topGrass = 'rgba(226, 242, 250, 0.92)';
    } else if (night > 0.5) {
      baseGrass = 'rgba(46, 92, 54, 0.78)';
      topGrass = 'rgba(78, 128, 72, 0.85)';
    }

    ctx.fillStyle = baseGrass;
    ctx.beginPath();
    ctx.roundRect(stripLeft, gy - 6, stripRight - stripLeft, 12, 6);
    ctx.fill();

    ctx.fillStyle = topGrass;
    ctx.beginPath();
    ctx.roundRect(stripLeft + 4, gy - 6, stripRight - stripLeft - 8, 5, 3);
    ctx.fill();

    const tree1 = assets.get('tree_01');
    const tree2 = assets.get('tree_02');
    const treeFrame = this.time * (this.isRaining ? 3.8 : 2.2);
    const leftTreeX = this.mobileMode ? 36 : 108;
    const midTreeX = this.mobileMode ? 96 : 160;
    const redShroomX = this.mobileMode ? 48 : 118;
    drawStripFrame(ctx, tree2, treeFrame, 4, leftTreeX, gy + 2, 1.85, false);
    if (!this.state.upgrades.cottage) {
      drawStripFrame(ctx, tree1, treeFrame + 1.5, 4, midTreeX, gy + 2, 1.8, false);
    }
    if (!this.state.upgrades.pond) {
      drawStripFrame(ctx, tree1, treeFrame + 2.3, 4, stripRight - 14, gy + 2, 1.8, true);
    }

    drawStripFrame(ctx, assets.get('mushroom_red'), this.time * 2.5, 4, redShroomX, gy + 2, 1.5, false);
    drawStripFrame(ctx, assets.get('mushroom_blue'), this.time * 2.5 + 1, 4, stripRight - 34, gy + 2, 1.4, false);

    if (this.state.upgrades.cottage) {
      const cx = this.cottageX + (this.state.upgrades.windmill ? 28 : 8);
      ctx.fillStyle = '#8b6f5c';
      ctx.fillRect(cx + 9, gy - 58, 7, 16);
      drawStripFrame(ctx, assets.get('smoke'), this.time * 9, 30, cx + 13, gy - 55, 1.25, false);

      ctx.fillStyle = '#ecd7b0';
      ctx.fillRect(cx - 20, gy - 36, 40, 34);
      ctx.fillStyle = '#c8a878';
      ctx.fillRect(cx - 20, gy - 36, 5, 34);
      ctx.fillStyle = '#7b4f2e';
      ctx.fillRect(cx - 5, gy - 18, 10, 16);
      ctx.fillStyle = night > 0.35 ? '#ffd166' : '#7ec8e3';
      ctx.fillRect(cx + 8, gy - 26, 8, 8);
      ctx.strokeStyle = '#6b4322';
      ctx.lineWidth = 1;
      ctx.strokeRect(cx + 8, gy - 26, 8, 8);
      if (night > 0.35) {
        const grad = ctx.createRadialGradient(cx + 12, gy - 22, 2, cx + 12, gy - 22, 22);
        grad.addColorStop(0, `rgba(255, 209, 102, ${0.42 * night})`);
        grad.addColorStop(1, 'rgba(255, 209, 102, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx + 12, gy - 22, 22, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = season.id === 'winter' ? '#e8f4fa' : '#c44d3c';
      ctx.beginPath();
      ctx.moveTo(cx - 25, gy - 34);
      ctx.lineTo(cx, gy - 54);
      ctx.lineTo(cx + 25, gy - 34);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = season.id === 'winter' ? '#b8d4e3' : '#a33b2c';
      ctx.fillRect(cx - 24, gy - 36, 48, 3);
    }

    if (this.state.upgrades.windmill) {
      const mx = this.windmillX - (this.state.upgrades.cottage ? 14 : 0);
      ctx.fillStyle = '#d9c5a0';
      ctx.fillRect(mx - 12, gy - 52, 24, 50);
      ctx.fillStyle = '#b99d73';
      ctx.fillRect(mx - 12, gy - 52, 5, 50);
      ctx.fillStyle = '#7b5539';
      ctx.fillRect(mx - 5, gy - 18, 10, 16);
      ctx.fillStyle = season.id === 'winter' ? '#e8f4fa' : '#c44d3c';
      ctx.beginPath();
      ctx.moveTo(mx - 16, gy - 50);
      ctx.lineTo(mx, gy - 64);
      ctx.lineTo(mx + 16, gy - 50);
      ctx.closePath();
      ctx.fill();

      drawStripFrame(ctx, assets.get('windmill'), this.time * (this.isRaining ? 9 : 6), 9, mx, gy - 12, 0.88, false);
    }

    const fireX = this.mobileMode ? 104 : 168;
    if (night > 0.2 || season.id === 'winter') {
      const strength = Math.max(night, season.id === 'winter' ? 0.5 : 0);
      const glow = ctx.createRadialGradient(fireX, gy - 8, 3, fireX, gy - 8, 34);
      glow.addColorStop(0, `rgba(255, 165, 60, ${0.45 * strength})`);
      glow.addColorStop(1, 'rgba(255, 165, 60, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(fireX, gy - 8, 34, 0, Math.PI * 2);
      ctx.fill();
    }
    drawStripFrame(ctx, assets.get('fire'), this.time * 7, 4, fireX, gy + 1, 1.85, false);
  }

  drawPond(ctx) {
    if (!this.state.upgrades.pond) return;
    const px = this.getPondX();
    const gy = this.groundY;

    ctx.fillStyle = '#3b95c4';
    ctx.beginPath();
    ctx.ellipse(px + 8, gy - 2, 40, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#66c2eb';
    ctx.beginPath();
    ctx.ellipse(px + 8, gy - 3, 34, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    const shimmerX = px + 6 + Math.sin(this.time * 2.4) * 8;
    ctx.fillRect(Math.round(shimmerX), gy - 5, 10, 2);

    ctx.fillStyle = '#8b5e34';
    ctx.fillRect(px - 36, gy - 7, 22, 6);
    ctx.fillStyle = '#b07d4f';
    ctx.fillRect(px - 36, gy - 7, 22, 3);

    drawStripFrame(
      ctx,
      assets.get('animal_duck'),
      this.duck.animTime * 5,
      4,
      px + 14 + this.duck.offsetX,
      gy + 1,
      1.7,
      this.duck.dir > 0
    );

    const f = this.fisher;
    const cfg = HUMAN_ANIMS[f.anim] || HUMAN_ANIMS.waiting;
    const frame = f.animTime * cfg.fps;
    const fx = px - 24;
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
    const scale = 2.05;
    if (base) {
      const w = base.width * scale;
      const h = base.height * scale;
      ctx.drawImage(base, Math.round(this.crateX - w / 2), Math.round(this.groundY - h + 4), w, h);
    }
    if (top) {
      const w = top.width * scale;
      const h = top.height * scale;
      ctx.drawImage(top, Math.round(this.crateX - w / 2), Math.round(this.groundY - h - 9), w, h);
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
      const drawY = w.y + 34;

      drawStripFrame(ctx, assets.get(`human_base_${w.anim}`), frame, cfg.frames, w.x, drawY, scale, w.facingLeft);
      drawStripFrame(ctx, assets.get(`human_${w.hair}_${w.anim}`), frame, cfg.frames, w.x, drawY, scale, w.facingLeft);
      drawStripFrame(ctx, assets.get(`human_tools_${w.anim}`), frame, cfg.frames, w.x, drawY, scale, w.facingLeft);

      if (w.carryingCrop) {
        const icon = assets.get(`crop_${w.carryingCrop}_5`);
        if (icon) {
          const s = 1.75;
          ctx.drawImage(
            icon,
            Math.round(w.x - (icon.width * s) / 2),
            Math.round(w.y - 46 + Math.sin(this.time * 10) * 1.5),
            Math.round(icon.width * s),
            Math.round(icon.height * s)
          );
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
    const drawY = g.y + 34;

    drawStripFrame(ctx, assets.get(`human_base_${g.anim}`), frame, cfg.frames, g.x, drawY, scale, g.facingLeft);
    drawStripFrame(ctx, assets.get(`human_spikeyhair_${g.anim}`), frame, cfg.frames, g.x, drawY, scale, g.facingLeft);
    drawStripFrame(ctx, assets.get(`human_tools_${g.anim}`), frame, cfg.frames, g.x, drawY, scale, g.facingLeft);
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

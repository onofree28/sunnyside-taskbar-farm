const LOCAL_KEY = 'sunnyside_taskbar_farm_save_v1';

export function createDefaultState() {
  return {
    version: 3,
    gold: 25,
    totalGoldEarned: 25,
    lifetimeGold: 25,
    prestigeCount: 0,
    prestigeStars: 0,
    xp: 0,
    level: 1,
    harvests: 0,
    goblinsScared: 0,
    fishCaught: 0,
    goldenHarvests: 0,
    questsCompleted: 0,
    pomodorosCompleted: 0,
    selectedCropId: 'wheat',
    mixMode: false,
    unlockedCrops: ['wheat'],
    plotCount: 5,
    helperCount: 1,
    upgrades: {
      growthSpeed: 0,
      harvestValue: 0,
      workerSpeed: 0,
      autoCollect: 0,
      windmill: 0,
      cottage: 0,
      pond: 0,
      guard: 0,
      keeperChicken: 0,
      keeperCow: 0,
      keeperSheep: 0,
      keeperPig: 0
    },
    animals: {
      chicken: 1,
      cow: 0,
      sheep: 0,
      pig: 0
    },
    quest: null,
    difficulty: 'normal',
    seasonIndex: 0,
    bossesDefeated: 0,
    settings: {
      muted: false,
      goblinEnabled: true,
      weatherEnabled: true
    },
    lastSavedAt: Date.now()
  };
}

export async function loadGameState() {
  let saved = null;
  if (window.desktopAPI && typeof window.desktopAPI.loadSave === 'function') {
    saved = await window.desktopAPI.loadSave();
  }
  if (!saved) {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch {
      saved = null;
    }
  }
  const base = createDefaultState();
  if (!saved || typeof saved !== 'object') return base;

  return {
    ...base,
    ...saved,
    upgrades: { ...base.upgrades, ...(saved.upgrades || {}) },
    animals: { ...base.animals, ...(saved.animals || {}) },
    settings: { ...base.settings, ...(saved.settings || {}) },
    unlockedCrops: Array.isArray(saved.unlockedCrops) && saved.unlockedCrops.length
      ? saved.unlockedCrops
      : ['wheat']
  };
}

export async function saveGameState(state) {
  const payload = {
    ...state,
    lastSavedAt: Date.now()
  };
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota issues
  }
  if (window.desktopAPI && typeof window.desktopAPI.writeSave === 'function') {
    await window.desktopAPI.writeSave(payload);
  }
}

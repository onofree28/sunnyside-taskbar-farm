const ASSET_ROOT = 'Sunnyside_World_ASSET_PACK_V2.1/Sunnyside_World_ASSET_PACK_V2.1/Sunnyside_World_Assets';

export const HAIR_STYLES = [
  'shorthair',
  'curlyhair',
  'longhair',
  'bowlhair',
  'mophair',
  'spikeyhair'
];

export const HUMAN_ANIMS = {
  idle: { folder: 'IDLE', suffix: 'idle_strip9', frames: 9, fps: 8 },
  walk: { folder: 'WALKING', suffix: 'walk_strip8', frames: 8, fps: 10 },
  run: { folder: 'RUN', suffix: 'run_strip8', frames: 8, fps: 12 },
  dig: { folder: 'DIG', suffix: 'dig_strip13', frames: 13, fps: 13 },
  doing: { folder: 'DOING', suffix: 'doing_strip8', frames: 8, fps: 10 },
  watering: { folder: 'WATERING', suffix: 'watering_strip5', frames: 5, fps: 8 },
  carry: { folder: 'CARRY', suffix: 'carry_strip8', frames: 8, fps: 10 },
  attack: { folder: 'ATTACK', suffix: 'attack_strip10', frames: 10, fps: 14 },
  axe: { folder: 'AXE', suffix: 'axe_strip10', frames: 10, fps: 12 },
  mining: { folder: 'MINING', suffix: 'mining_strip10', frames: 10, fps: 12 },
  hammering: { folder: 'HAMMERING', suffix: 'hamering_strip23', frames: 23, fps: 14 },
  casting: { folder: 'CASTING', suffix: 'casting_strip15', frames: 15, fps: 12 },
  waiting: { folder: 'WAITING', suffix: 'waiting_strip9', frames: 9, fps: 6 },
  reeling: { folder: 'REELING', suffix: 'reeling_strip13', frames: 13, fps: 12 },
  caught: { folder: 'CAUGHT', suffix: 'caught_strip10', frames: 10, fps: 11 }
};

export const GOBLIN_ANIMS = {
  idle: { file: 'spr_idle_strip9.png', frames: 9, fps: 8, frameW: 96, frameH: 64 },
  walk: { file: 'spr_walk_strip8.png', frames: 8, fps: 10, frameW: 96, frameH: 64 },
  run: { file: 'spr_run_strip8.png', frames: 8, fps: 13, frameW: 96, frameH: 64 },
  doing: { file: 'spr_doing_strip8.png', frames: 8, fps: 11, frameW: 96, frameH: 64 },
  axe: { file: 'spr_axe_strip10.png', frames: 10, fps: 11, frameW: 96, frameH: 64 },
  hurt: { file: 'spr_hurt_strip8.png', frames: 8, fps: 14, frameW: 96, frameH: 64 },
  jump: { file: 'spr_jump_strip9.png', frames: 9, fps: 12, frameW: 96, frameH: 64 }
};

export const SKELETON_ANIMS = {
  idle: { file: 'skeleton_idle_strip6.png', frames: 6, fps: 7 },
  walk: { file: 'skeleton_walk_strip8.png', frames: 8, fps: 9 },
  attack: { file: 'skeleton_attack_strip7.png', frames: 7, fps: 10 },
  hurt: { file: 'skeleton_hurt_strip7.png', frames: 7, fps: 13 }
};

export const CROPS_DATA = [
  { id: 'wheat', name: 'Trigo', growTime: 18, value: 5, xp: 3, unlockCost: 0 },
  { id: 'radish', name: 'Rabanete', growTime: 26, value: 10, xp: 5, unlockCost: 90 },
  { id: 'carrot', name: 'Cenoura', growTime: 36, value: 18, xp: 8, unlockCost: 260 },
  { id: 'potato', name: 'Batata', growTime: 48, value: 30, xp: 12, unlockCost: 620 },
  { id: 'parsnip', name: 'Pastinaca', growTime: 62, value: 48, xp: 17, unlockCost: 1350 },
  { id: 'cabbage', name: 'Repolho', growTime: 80, value: 75, xp: 24, unlockCost: 2800 },
  { id: 'kale', name: 'Couve', growTime: 96, value: 112, xp: 32, unlockCost: 5200 },
  { id: 'beetroot', name: 'Beterraba', growTime: 118, value: 165, xp: 42, unlockCost: 9500 },
  { id: 'cauliflower', name: 'Couve-flor', growTime: 145, value: 240, xp: 55, unlockCost: 17500 },
  { id: 'pumpkin', name: 'Abóbora', growTime: 180, value: 360, xp: 75, unlockCost: 32000 },
  { id: 'sunflower', name: 'Girassol', growTime: 220, value: 540, xp: 105, unlockCost: 60000 }
];

export const ANIMAL_TYPES = [
  {
    id: 'chicken',
    name: 'Galinha',
    sprite: 'Elements/Animals/spr_deco_chicken_01_strip4.png',
    frames: 4,
    dropId: 'egg',
    dropSprite: 'Elements/Crops/egg.png',
    dropValue: 16,
    interval: 42,
    cost: 320
  },
  {
    id: 'cow',
    name: 'Vaca',
    sprite: 'Elements/Animals/spr_deco_cow_strip4.png',
    frames: 4,
    dropId: 'milk',
    dropSprite: 'Elements/Crops/milk.png',
    dropValue: 48,
    interval: 56,
    cost: 1100
  },
  {
    id: 'sheep',
    name: 'Ovelha',
    sprite: 'Elements/Animals/spr_deco_sheep_01_strip4.png',
    frames: 4,
    dropId: 'wool',
    dropSprite: 'Elements/Crops/seeds_generic.png',
    dropValue: 95,
    interval: 68,
    cost: 2800
  },
  {
    id: 'pig',
    name: 'Porco',
    sprite: 'Elements/Animals/spr_deco_pig_01_strip4.png',
    frames: 4,
    dropId: 'truffle',
    dropSprite: 'Elements/Crops/potato_05.png',
    dropValue: 190,
    interval: 78,
    cost: 6500
  }
];

class AssetStore {
  constructor() {
    this.images = new Map();
  }

  loadImage(key, relPath) {
    if (this.images.has(key)) return Promise.resolve(this.images.get(key));
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        this.images.set(key, img);
        resolve(img);
      };
      img.onerror = () => {
        console.warn('Could not load asset:', relPath);
        resolve(null);
      };
      img.src = `${ASSET_ROOT}/${relPath}`;
    });
  }

  get(key) {
    return this.images.get(key) || null;
  }

  async loadAll() {
    const tasks = [];

    // Human animations (base + all hairs + tools)
    for (const [animName, cfg] of Object.entries(HUMAN_ANIMS)) {
      tasks.push(
        this.loadImage(
          `human_base_${animName}`,
          `Characters/Human/${cfg.folder}/base_${cfg.suffix}.png`
        )
      );
      tasks.push(
        this.loadImage(
          `human_tools_${animName}`,
          `Characters/Human/${cfg.folder}/tools_${cfg.suffix}.png`
        )
      );
      for (const hair of HAIR_STYLES) {
        tasks.push(
          this.loadImage(
            `human_${hair}_${animName}`,
            `Characters/Human/${cfg.folder}/${hair}_${cfg.suffix}.png`
          )
        );
      }
    }

    // Goblin animations
    for (const [animName, cfg] of Object.entries(GOBLIN_ANIMS)) {
      tasks.push(
        this.loadImage(`goblin_${animName}`, `Characters/Goblin/PNG/${cfg.file}`)
      );
    }

    // Skeleton animations
    for (const [animName, cfg] of Object.entries(SKELETON_ANIMS)) {
      tasks.push(
        this.loadImage(`skeleton_${animName}`, `Characters/Skeleton/PNG/${cfg.file}`)
      );
    }

    // Crops (stages 00..05)
    for (const crop of CROPS_DATA) {
      for (let s = 0; s <= 5; s++) {
        const idx = String(s).padStart(2, '0');
        tasks.push(
          this.loadImage(`crop_${crop.id}_${s}`, `Elements/Crops/${crop.id}_${idx}.png`)
        );
      }
    }

    // Soil, crate & drops
    tasks.push(this.loadImage('soil_dry', 'Elements/Crops/soil_00.png'));
    tasks.push(this.loadImage('soil_wet', 'Elements/Crops/soil_01.png'));
    tasks.push(this.loadImage('soil_tilled', 'Elements/Crops/soil_03.png'));
    tasks.push(this.loadImage('crate_base', 'Elements/Crops/crate_base.png'));
    tasks.push(this.loadImage('crate_top', 'Elements/Crops/crate_top.png'));
    tasks.push(this.loadImage('drop_egg', 'Elements/Crops/egg.png'));
    tasks.push(this.loadImage('drop_milk', 'Elements/Crops/milk.png'));
    tasks.push(this.loadImage('drop_seeds', 'Elements/Crops/seeds_generic.png'));
    tasks.push(this.loadImage('drop_wood', 'Elements/Crops/wood.png'));
    tasks.push(this.loadImage('drop_rock', 'Elements/Crops/rock.png'));
    tasks.push(this.loadImage('drop_fish', 'Elements/Crops/fish.png'));

    // Animals
    for (const animal of ANIMAL_TYPES) {
      tasks.push(this.loadImage(`animal_${animal.id}`, animal.sprite));
      tasks.push(this.loadImage(`drop_${animal.dropId}`, animal.dropSprite));
    }
    tasks.push(this.loadImage('animal_bird', 'Elements/Animals/spr_deco_bird_01_strip4.png'));
    tasks.push(this.loadImage('animal_duck', 'Elements/Animals/spr_deco_duck_01_strip4.png'));

    // Scenery & VFX
    tasks.push(this.loadImage('tileset', 'Tileset/spr_tileset_sunnysideworld_16px.png'));
    tasks.push(this.loadImage('windmill', 'Elements/Other/spr_deco_windmill_withshadow_strip9.png'));
    tasks.push(this.loadImage('coracle', 'Elements/Other/spr_deco_coracle_strip4.png'));
    tasks.push(this.loadImage('tree_01', 'Elements/Plants/spr_deco_tree_01_strip4.png'));
    tasks.push(this.loadImage('tree_02', 'Elements/Plants/spr_deco_tree_02_strip4.png'));
    tasks.push(this.loadImage('mushroom_red', 'Elements/Plants/spr_deco_mushroom_red_01_strip4.png'));
    tasks.push(this.loadImage('mushroom_blue', 'Elements/Plants/spr_deco_mushroom_blue_01_strip4.png'));
    tasks.push(this.loadImage('mushroom_blue2', 'Elements/Plants/spr_deco_mushroom_blue_02_strip4.png'));
    tasks.push(this.loadImage('mushroom_blue3', 'Elements/Plants/spr_deco_mushroom_blue_03_strip4.png'));
    tasks.push(this.loadImage('glint', 'Elements/VFX/Glint/spr_deco_glint_01_strip6.png'));
    tasks.push(this.loadImage('fire', 'Elements/VFX/Fire/spr_deco_fire_02_strip4.png'));
    tasks.push(this.loadImage('smoke', 'Elements/VFX/Chimney Smoke/chimneysmoke_01_strip30.png'));

    // UI expressions, construction corners, progress bars & icons
    tasks.push(this.loadImage('selectbox_tl', 'UI/selectbox_tl.png'));
    tasks.push(this.loadImage('selectbox_tr', 'UI/selectbox_tr.png'));
    tasks.push(this.loadImage('selectbox_bl', 'UI/selectbox_bl.png'));
    tasks.push(this.loadImage('selectbox_br', 'UI/selectbox_br.png'));
    for (let g = 0; g <= 6; g++) {
      tasks.push(this.loadImage(`greenbar_${g}`, `UI/greenbar_0${g}.png`));
      tasks.push(this.loadImage(`redbar_${g}`, `UI/redbar_0${g}.png`));
    }
    tasks.push(this.loadImage('ui_itemdisc', 'UI/itemdisc_01.png'));
    tasks.push(this.loadImage('ui_indicator', 'UI/indicator.png'));
    tasks.push(this.loadImage('fire_small', 'Elements/VFX/Fire/spr_deco_fire_02_strip4.png'));
    tasks.push(this.loadImage('expr_love', 'UI/expression_love.png'));
    tasks.push(this.loadImage('expr_working', 'UI/expression_working.png'));
    tasks.push(this.loadImage('expr_alerted', 'UI/expression_alerted.png'));
    tasks.push(this.loadImage('expr_attack', 'UI/expression_attack.png'));
    tasks.push(this.loadImage('expr_stress', 'UI/expression_stress.png'));
    tasks.push(this.loadImage('expr_chat', 'UI/expression_chat.png'));
    tasks.push(this.loadImage('expr_confused', 'UI/expression_confused.png'));
    tasks.push(this.loadImage('icon_water', 'UI/water.png'));
    tasks.push(this.loadImage('icon_plant', 'UI/plant.png'));
    tasks.push(this.loadImage('icon_basket', 'UI/basket.png'));
    tasks.push(this.loadImage('icon_shovel', 'UI/shovel.png'));
    tasks.push(this.loadImage('icon_hammer', 'UI/hammer.png'));
    tasks.push(this.loadImage('icon_axe', 'UI/axe.png'));
    tasks.push(this.loadImage('icon_pickaxe', 'UI/pickaxe.png'));

    await Promise.all(tasks);
  }
}

export const assets = new AssetStore();

export function getCropIconPath(cropId) {
  return `${ASSET_ROOT}/Elements/Crops/${cropId}_05.png`;
}

export function getUiIconPath(file) {
  return `${ASSET_ROOT}/UI/${file}`;
}

export function drawStripFrame(ctx, img, frameIndex, totalFrames, dx, dy, scale = 2, flipX = false) {
  if (!img) return;
  const fw = img.width / totalFrames;
  const fh = img.height;
  const fi = ((Math.floor(frameIndex) % totalFrames) + totalFrames) % totalFrames;
  const dw = fw * scale;
  const dh = fh * scale;

  ctx.save();
  ctx.translate(Math.round(dx), Math.round(dy));
  if (flipX) {
    ctx.scale(-1, 1);
  }
  ctx.drawImage(
    img,
    Math.floor(fi * fw),
    0,
    Math.floor(fw),
    fh,
    Math.round(-dw / 2),
    Math.round(-dh),
    Math.round(dw),
    Math.round(dh)
  );
  ctx.restore();
}

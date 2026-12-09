import {
  assets,
  ANIMAL_TYPES,
  CROPS_DATA,
  getCropIconPath,
  getUiIconPath
} from './assets.js';
import { audio } from './audio.js';
import {
  DIFFICULTIES,
  MobileFarmGame,
  UPGRADE_DEFS,
  getAnimalCost,
  getHelperCost,
  getPlotCost,
  getUpgradeCost
} from './mobileGame.js';
import { loadGameState, saveGameState } from './storage.js';

const stageEl = document.getElementById('stage');
const canvas = document.getElementById('game-canvas');
const sheetEl = document.getElementById('sheet');
const sheetTitleEl = document.getElementById('sheet-title');
const panelContentEl = document.getElementById('panel-content');
const panHintEl = document.getElementById('pan-hint');
const toastEl = document.getElementById('toast');

const statGoldEl = document.getElementById('stat-gold');
const statWoodEl = document.getElementById('stat-wood');
const statStoneEl = document.getElementById('stat-stone');
const statMoodImg = document.getElementById('stat-mood-img');
const statMoodEl = document.getElementById('stat-mood');
const statLevelEl = document.getElementById('stat-level');
const statSeasonEl = document.getElementById('stat-season');
const statPrestigeEl = document.getElementById('stat-prestige');
const statXpFillEl = document.getElementById('stat-xp-fill');
const pomoPillEl = document.getElementById('pomo-pill');
const buffPillEl = document.getElementById('buff-pill');
const btnMerchantAlert = document.getElementById('btn-merchant-alert');
const merchantModalEl = document.getElementById('merchant-modal');
const merchantTitleEl = document.getElementById('merchant-title');
const merchantDescEl = document.getElementById('merchant-desc');
const merchantTimerEl = document.getElementById('merchant-timer');
const btnBuyMerchant = document.getElementById('btn-buy-merchant');
const btnCloseMerchant = document.getElementById('btn-close-merchant');
const questDotEl = document.getElementById('quest-dot');

const btnWeather = document.getElementById('btn-weather');
const btnGoblin = document.getElementById('btn-goblin');
const btnMute = document.getElementById('btn-mute');
const btnZoomIn = document.getElementById('btn-zoom-in');
const btnZoomOut = document.getElementById('btn-zoom-out');
const btnCenter = document.getElementById('btn-center');
const btnCloseSheet = document.getElementById('btn-close-sheet');

const TAB_TITLES = {
  crops: '🌱 Sementes & Mercado',
  upgrades: '⚒️ Melhorias & Construções',
  farm: '🏡 Canteiros, Ajudantes & Animais',
  quests: '📋 Pedidos, Foco & Prestígio'
};

let game = null;
let openTab = null;
let toastTimer = null;
let prestigeConfirmArmed = false;

function formatTimer(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function showToast(msg, durationMs = 3600) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, durationMs);
}

function updateLiveBadges() {
  if (!game) return;
  if (game.pomodoro.active) {
    pomoPillEl.textContent = `🍅 ${formatTimer(game.pomodoro.remainingSec)}`;
    pomoPillEl.classList.remove('hidden');
  } else {
    pomoPillEl.classList.add('hidden');
  }

  const parts = [];
  if (game.buffs.frenzyTimer > 0) parts.push(`🔥3× ${formatTimer(game.buffs.frenzyTimer)}`);
  if (game.buffs.blessingTimer > 0) parts.push(`🌧️2.5× ${formatTimer(game.buffs.blessingTimer)}`);
  if (game.buffs.goldenCharges > 0) parts.push(`✨${game.buffs.goldenCharges}★`);
  if (parts.length > 0) {
    buffPillEl.textContent = parts.join(' • ');
    buffPillEl.classList.remove('hidden');
  } else {
    buffPillEl.classList.add('hidden');
  }

  const m = game.merchant;
  const merchantAvailable = Boolean(m && m.state === 'shop' && !m.bought);
  btnMerchantAlert.classList.toggle('hidden', !merchantAvailable);

  if (!merchantModalEl.classList.contains('hidden')) {
    if (!merchantAvailable) {
      merchantModalEl.classList.add('hidden');
    } else {
      merchantTimerEl.textContent = `Sai em ${Math.ceil(m.stayTimer)}s`;
      btnBuyMerchant.disabled = game.state.gold < m.offer.cost;
    }
  }
}

function openMerchantModal() {
  if (!game || !game.merchant || game.merchant.state !== 'shop' || game.merchant.bought) return;
  const m = game.merchant;
  merchantTitleEl.textContent = m.offer.title;
  merchantDescEl.textContent = m.offer.desc;
  merchantTimerEl.textContent = `Sai em ${Math.ceil(m.stayTimer)}s`;
  btnBuyMerchant.textContent = `Comprar (${m.offer.cost}g)`;
  btnBuyMerchant.disabled = game.state.gold < m.offer.cost;
  merchantModalEl.classList.remove('hidden');
}

function updateHud() {
  if (!game) return;
  const s = game.state;
  statGoldEl.textContent = Math.floor(s.gold).toLocaleString('pt-BR');
  if (statWoodEl) statWoodEl.textContent = Math.floor(s.wood || 0).toLocaleString('pt-BR');
  if (statStoneEl) statStoneEl.textContent = Math.floor(s.stone || 0).toLocaleString('pt-BR');
  statLevelEl.textContent = s.level;

  const season = game.getSeason();
  statSeasonEl.textContent = season.icon;
  statSeasonEl.title = `${season.name}: ${season.desc}`;

  // Official Sunnyside farm mood face (happiness_01..04)
  if (statMoodImg && statMoodEl) {
    const damagedCount = Object.keys(game.damagedStructures || {}).length;
    const activeRaid = game.hasActiveRaiders();
    const weedsOrDry = game.plots.filter((p) => p.state === 'weed' || (p.state === 'growing' && !p.watered)).length;
    let moodFile = 'happiness_01.png';
    let moodLabel = 'Fazenda feliz e produtiva!';
    if (activeRaid) {
      moodFile = 'happiness_04.png';
      moodLabel = 'Invasão ativa na fazenda!';
    } else if (damagedCount >= 2) {
      moodFile = 'happiness_03.png';
      moodLabel = `${damagedCount} estruturas precisam de reparo`;
    } else if (damagedCount === 1 || weedsOrDry >= 6) {
      moodFile = 'happiness_02.png';
      moodLabel = damagedCount === 1 ? '1 estrutura danificada' : 'Alguns canteiros precisam de atenção';
    }
    const nextSrc = getUiIconPath(moodFile);
    if (!statMoodImg.src.endsWith(moodFile)) statMoodImg.src = nextSrc;
    statMoodEl.title = moodLabel;
  }

  if ((s.prestigeCount || 0) > 0) {
    statPrestigeEl.textContent = `⭐T${s.prestigeCount + 1}`;
    statPrestigeEl.classList.remove('hidden');
  } else {
    statPrestigeEl.classList.add('hidden');
  }

  const pct = Math.min(100, Math.round((s.xp / game.getXpForNextLevel()) * 100));
  statXpFillEl.style.width = `${pct}%`;

  questDotEl.classList.toggle('hidden', !game.isQuestReady());
  updateLiveBadges();

  btnWeather.classList.toggle('active', Boolean(s.settings.weatherEnabled));
  btnGoblin.classList.toggle('active', Boolean(s.settings.goblinEnabled));
  btnMute.textContent = s.settings.muted ? '🔇' : '🔊';
  btnMute.classList.toggle('active', !s.settings.muted);

  if (openTab) renderPanel();
}

function setOpenTab(tab) {
  openTab = openTab === tab ? null : tab;
  sheetEl.classList.toggle('hidden', !openTab);
  document.querySelectorAll('.dock-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === openTab);
  });
  if (openTab) {
    sheetTitleEl.textContent = TAB_TITLES[openTab] || '';
    renderPanel();
  }
}

function renderPanel() {
  if (!game || !openTab) return;
  const s = game.state;
  const pCount = s.prestigeCount || 0;
  panelContentEl.innerHTML = '';

  if (openTab === 'crops') {
    const mixCard = document.createElement('div');
    mixCard.className = `card full-span${s.mixMode ? ' selected' : ''}`;
    mixCard.innerHTML = `
      <img class="card-icon" src="${getUiIconPath('plant.png')}" alt="" />
      <div class="card-info">
        <div class="card-title">Mix Colorido (Aleatório)</div>
        <div class="card-sub">Planta variedade entre as sementes desbloqueadas</div>
      </div>
    `;
    const mixBtn = document.createElement('button');
    mixBtn.className = `buy-btn${s.mixMode ? '' : ' secondary'}`;
    mixBtn.textContent = s.mixMode ? 'Ativo' : 'Ativar';
    mixBtn.disabled = s.unlockedCrops.length < 2;
    mixBtn.addEventListener('click', () => {
      game.setMixMode(!s.mixMode);
      renderPanel();
    });
    mixCard.appendChild(mixBtn);
    panelContentEl.appendChild(mixCard);

    for (const crop of CROPS_DATA) {
      const unlocked = s.unlockedCrops.includes(crop.id);
      const selected = !s.mixMode && s.selectedCropId === crop.id;
      const valueNow = Math.round(crop.value * game.getValueMultiplier() * game.getCropMarketMultiplier(crop.id));
      const seedFee = game.getSeedPlantCost(crop.id);
      let marketTag = '';
      if (game.market.hotCropId === crop.id) marketTag = ' <span class="market-hot">▲+50%</span>';
      else if (game.market.coldCropId === crop.id) marketTag = ' <span class="market-cold">▼-20%</span>';
      const feeTag = seedFee > 0 ? ` • -${seedFee}g` : '';

      const card = document.createElement('div');
      card.className = `card${selected ? ' selected' : ''}`;
      card.innerHTML = `
        <img class="card-icon" src="${getCropIconPath(crop.id)}" alt="${crop.name}" />
        <div class="card-info">
          <div class="card-title">${crop.name}${marketTag}</div>
          <div class="card-sub">${valueNow}g • ${crop.growTime}s${feeTag}</div>
        </div>
      `;

      const btn = document.createElement('button');
      if (unlocked) {
        btn.className = `buy-btn${selected ? '' : ' secondary'}`;
        btn.textContent = selected ? 'Ativo' : 'Plantar';
        btn.disabled = selected;
        btn.addEventListener('click', () => {
          game.selectCrop(crop.id);
          renderPanel();
        });
      } else {
        btn.className = 'buy-btn';
        btn.textContent = `${crop.unlockCost}g`;
        btn.disabled = s.gold < crop.unlockCost;
        btn.addEventListener('click', () => {
          if (game.unlockCrop(crop.id)) renderPanel();
        });
      }
      card.appendChild(btn);
      panelContentEl.appendChild(card);
    }
    return;
  }

  if (openTab === 'upgrades') {
    const iconMap = {
      growthSpeed: getUiIconPath('water.png'),
      harvestValue: getUiIconPath('basket.png'),
      workerSpeed: getUiIconPath('stopwatch.png'),
      autoCollect: getUiIconPath('hand_open_01.png'),
      guard: getUiIconPath('sword.png'),
      lumberjack: getUiIconPath('axe.png'),
      miner: getUiIconPath('pickaxe.png'),
      windmill: getUiIconPath('hammer.png'),
      cottage: getUiIconPath('hammer.png'),
      pond: getUiIconPath('rod.png'),
      keeperChicken: getUiIconPath('playercount.png'),
      keeperCow: getUiIconPath('playercount.png'),
      keeperSheep: getUiIconPath('playercount.png'),
      keeperPig: getUiIconPath('playercount.png')
    };

    for (const def of UPGRADE_DEFS) {
      const lvl = s.upgrades[def.id] || 0;
      const maxed = lvl >= def.max;
      const cost = getUpgradeCost(def, lvl, pCount);
      const mat = game.getUpgradeMaterialCost(def, lvl);
      const matParts = [];
      if (mat.wood > 0) matParts.push(`${mat.wood}🪵`);
      if (mat.stone > 0) matParts.push(`${mat.stone}🪨`);
      const matNote = !maxed && matParts.length ? ` • Requer ${matParts.join(' ')}` : '';
      const canAfford = s.gold >= cost && (s.wood || 0) >= mat.wood && (s.stone || 0) >= mat.stone;

      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img class="card-icon" src="${iconMap[def.id]}" alt="" />
        <div class="card-info">
          <div class="card-title">${def.name} (${lvl}/${def.max})</div>
          <div class="card-sub">${def.desc}${matNote}</div>
        </div>
      `;
      const btn = document.createElement('button');
      btn.className = 'buy-btn';
      if (maxed) {
        btn.innerHTML = `<img class="px-icon sm" src="${getUiIconPath('confirm.png')}" alt="Máx" />`;
      } else {
        btn.textContent = `${cost}g`;
      }
      btn.disabled = maxed || !canAfford;
      btn.addEventListener('click', () => {
        if (game.buyUpgrade(def.id)) renderPanel();
      });
      card.appendChild(btn);
      panelContentEl.appendChild(card);
    }
    return;
  }

  if (openTab === 'farm') {
    const maxPlots = game.getMaxPlotsForWidth();
    const plotCost = getPlotCost(s.plotCount, pCount);
    const plotCard = document.createElement('div');
    plotCard.className = 'card';
    plotCard.innerHTML = `
      <img class="card-icon" src="${getUiIconPath('shovel.png')}" alt="" />
      <div class="card-info">
        <div class="card-title">Canteiro (${s.plotCount}/${maxPlots})</div>
        <div class="card-sub">Expande a horta 4×4</div>
      </div>
    `;
    const plotBtn = document.createElement('button');
    plotBtn.className = 'buy-btn';
    plotBtn.textContent = s.plotCount >= maxPlots ? 'Máx' : `${plotCost}g`;
    plotBtn.disabled = s.plotCount >= maxPlots || s.gold < plotCost;
    plotBtn.addEventListener('click', () => {
      if (game.buyPlot()) renderPanel();
    });
    plotCard.appendChild(plotBtn);
    panelContentEl.appendChild(plotCard);

    const maxHelpers = game.getMaxHelpers();
    const helperCost = getHelperCost(s.helperCount, pCount);
    const helperCard = document.createElement('div');
    helperCard.className = 'card';
    helperCard.innerHTML = `
      <img class="card-icon" src="${getUiIconPath('playercount.png')}" alt="" />
      <div class="card-info">
        <div class="card-title">Ajudante (${s.helperCount}/${maxHelpers})</div>
        <div class="card-sub">Caminha pela horta cuidando de tudo</div>
      </div>
    `;
    const helperBtn = document.createElement('button');
    helperBtn.className = 'buy-btn';
    helperBtn.textContent = s.helperCount >= maxHelpers ? 'Máx' : `${helperCost}g`;
    helperBtn.disabled = s.helperCount >= maxHelpers || s.gold < helperCost;
    helperBtn.addEventListener('click', () => {
      if (game.buyHelper()) renderPanel();
    });
    helperCard.appendChild(helperBtn);
    panelContentEl.appendChild(helperCard);

    for (const def of ANIMAL_TYPES) {
      const owned = s.animals[def.id] || 0;
      const cost = getAnimalCost(def, owned, pCount);
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img class="card-icon" src="Sunnyside_World_ASSET_PACK_V2.1/Sunnyside_World_ASSET_PACK_V2.1/Sunnyside_World_Assets/${def.dropSprite}" alt="${def.name}" />
        <div class="card-info">
          <div class="card-title">${def.name} (${owned}/4)</div>
          <div class="card-sub">Vive no pasto • ~${Math.round(def.dropValue * game.getValueMultiplier())}g</div>
        </div>
      `;
      const btn = document.createElement('button');
      btn.className = 'buy-btn';
      btn.textContent = owned >= 4 ? 'Máx' : `${cost}g`;
      btn.disabled = owned >= 4 || s.gold < cost;
      btn.addEventListener('click', () => {
        if (game.buyAnimal(def.id)) renderPanel();
      });
      card.appendChild(btn);
      panelContentEl.appendChild(card);
    }

    // Armazém de Recursos (vender excedentes de Lenha & Pedra)
    const woodPrice = game.getResourceSellPrice('wood');
    const stonePrice = game.getResourceSellPrice('stone');
    const resCard = document.createElement('div');
    resCard.className = 'card full-span';
    resCard.innerHTML = `
      <img class="card-icon" src="${getUiIconPath('axe.png')}" alt="" />
      <div class="card-info">
        <div class="card-title">Armazém: 🪵 ${s.wood || 0} Lenha • 🪨 ${s.stone || 0} Pedra</div>
        <div class="card-sub">Use em obras/reparos 2× ou venda excedentes (${woodPrice}g/🪵 • ${stonePrice}g/🪨)</div>
      </div>
    `;
    const sellGroup = document.createElement('div');
    sellGroup.className = 'btn-group';
    const sellWoodBtn = document.createElement('button');
    sellWoodBtn.className = 'buy-btn secondary';
    sellWoodBtn.textContent = 'Vender 10🪵';
    sellWoodBtn.disabled = (s.wood || 0) < 1;
    sellWoodBtn.addEventListener('click', () => {
      if (game.sellResource('wood', 10)) renderPanel();
    });
    const sellStoneBtn = document.createElement('button');
    sellStoneBtn.className = 'buy-btn secondary';
    sellStoneBtn.textContent = 'Vender 10🪨';
    sellStoneBtn.disabled = (s.stone || 0) < 1;
    sellStoneBtn.addEventListener('click', () => {
      if (game.sellResource('stone', 10)) renderPanel();
    });
    sellGroup.appendChild(sellWoodBtn);
    sellGroup.appendChild(sellStoneBtn);
    resCard.appendChild(sellGroup);
    panelContentEl.appendChild(resCard);
    return;
  }

  if (openTab === 'quests') {
    const q = s.quest;
    if (q) {
      const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
      const ready = q.progress >= q.target;
      const qCard = document.createElement('div');
      qCard.className = `card full-span${ready ? ' selected' : ''}`;
      qCard.innerHTML = `
        <img class="card-icon" src="${getUiIconPath('basket.png')}" alt="" />
        <div class="card-info">
          <div class="card-title">Pedido: ${q.title}</div>
          <div class="card-sub">${q.progress}/${q.target} • +${q.rewardGold}g e +${q.rewardXp} XP</div>
          <div class="quest-bar"><span style="width:${pct}%"></span></div>
        </div>
      `;
      const claimBtn = document.createElement('button');
      claimBtn.className = 'buy-btn';
      claimBtn.textContent = ready ? 'Resgatar' : `${pct}%`;
      claimBtn.disabled = !ready;
      claimBtn.addEventListener('click', () => {
        if (game.claimQuest()) renderPanel();
      });
      qCard.appendChild(claimBtn);
      panelContentEl.appendChild(qCard);
    }

    const pCard = document.createElement('div');
    pCard.className = `card full-span${game.pomodoro.active ? ' selected' : ''}`;
    pCard.innerHTML = `
      <img class="card-icon" src="${getUiIconPath('sandtimer.png')}" alt="" />
      <div class="card-info">
        <div class="card-title">Modo Foco (Pomodoro 1.6×)</div>
        <div class="card-sub">${
          game.pomodoro.active
            ? `Faltam ${formatTimer(game.pomodoro.remainingSec)} • Produção 1.6×!`
            : 'Ganhe 1.6× velocidade e ouro enquanto foca'
        }</div>
      </div>
    `;
    const pomoBtns = document.createElement('div');
    pomoBtns.className = 'btn-group';
    if (game.pomodoro.active) {
      const stopBtn = document.createElement('button');
      stopBtn.className = 'buy-btn secondary';
      stopBtn.textContent = 'Parar';
      stopBtn.addEventListener('click', () => { game.stopPomodoro(); renderPanel(); });
      pomoBtns.appendChild(stopBtn);
    } else {
      for (const mins of [5, 15, 25]) {
        const b = document.createElement('button');
        b.className = 'buy-btn';
        b.textContent = `${mins}m`;
        b.addEventListener('click', () => { game.startPomodoro(mins); renderPanel(); });
        pomoBtns.appendChild(b);
      }
    }
    pCard.appendChild(pomoBtns);
    panelContentEl.appendChild(pCard);

    const curDiff = game.getDifficulty();
    const diffCard = document.createElement('div');
    diffCard.className = 'card full-span';
    diffCard.innerHTML = `
      <img class="card-icon" src="${getUiIconPath('sword.png')}" alt="" />
      <div class="card-info">
        <div class="card-title">Dificuldade: ${curDiff.label}</div>
        <div class="card-sub">${curDiff.desc}</div>
      </div>
    `;
    const diffBtns = document.createElement('div');
    diffBtns.className = 'btn-group';
    for (const d of Object.values(DIFFICULTIES)) {
      const b = document.createElement('button');
      const active = s.difficulty === d.id;
      b.className = `buy-btn${active ? '' : ' secondary'}`;
      b.textContent = d.label;
      b.disabled = active;
      b.addEventListener('click', () => {
        game.setDifficulty(d.id);
        showToast(`Modo ${d.label} ativado!`, 2200);
        renderPanel();
      });
      diffBtns.appendChild(b);
    }
    diffCard.appendChild(diffBtns);
    panelContentEl.appendChild(diffCard);

    const starsGain = game.getPrestigeStarsPreview();
    const canP = game.canPrestige();
    const curStars = s.prestigeStars || 0;
    const curTemp = (s.prestigeCount || 0) + 1;
    const prCard = document.createElement('div');
    prCard.className = 'card full-span prestige-card';
    prCard.innerHTML = `
      <img class="card-icon" src="${getCropIconPath('sunflower')}" alt="" />
      <div class="card-info">
        <div class="card-title">⭐ Prestígio (Temp. ${curTemp} • ${curStars}⭐)</div>
        <div class="card-sub">${
          canP
            ? `Reseta por +${starsGain}⭐ (+${starsGain * 20}% ouro, +${starsGain * 8}% crescimento).`
            : 'Alcance Nível 12 ou 45.000g para renascer com bônus.'
        }</div>
      </div>
    `;
    const prBtn = document.createElement('button');
    prBtn.className = `buy-btn ${prestigeConfirmArmed ? 'prestige-confirm' : 'prestige-btn'}`;
    prBtn.textContent = !canP ? 'Bloqueado' : prestigeConfirmArmed ? 'Confirmar?' : `+${starsGain}⭐`;
    prBtn.disabled = !canP;
    prBtn.addEventListener('click', () => {
      if (!prestigeConfirmArmed) {
        prestigeConfirmArmed = true;
        renderPanel();
        setTimeout(() => {
          if (prestigeConfirmArmed) {
            prestigeConfirmArmed = false;
            if (openTab === 'quests') renderPanel();
          }
        }, 4000);
      } else {
        prestigeConfirmArmed = false;
        if (game.performPrestige()) {
          saveGameState(game.state);
          renderPanel();
        }
      }
    });
    prCard.appendChild(prBtn);
    panelContentEl.appendChild(prCard);
  }
}

// --- Pan 2D livre + Pinch-to-zoom + Tap no mapa ---
const activePointers = new Map();
let startX = 0;
let startY = 0;
let lastX = 0;
let lastY = 0;
let didMove = false;
let lastPinchDist = null;

stageEl.addEventListener('pointerdown', (e) => {
  if (!game) return;
  stageEl.setPointerCapture(e.pointerId);
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (activePointers.size === 1) {
    startX = lastX = e.clientX;
    startY = lastY = e.clientY;
    didMove = false;
    lastPinchDist = null;
  } else if (activePointers.size === 2) {
    didMove = true;
    const pts = [...activePointers.values()];
    lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
  }
});

stageEl.addEventListener('pointermove', (e) => {
  if (!game || !activePointers.has(e.pointerId)) return;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (activePointers.size === 2) {
    const pts = [...activePointers.values()];
    const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    const midX = (pts[0].x + pts[1].x) / 2;
    const midY = (pts[0].y + pts[1].y) / 2;
    if (lastPinchDist) {
      game.setZoom(game.zoom * (dist / lastPinchDist), midX, midY);
    }
    lastPinchDist = dist;
    panHintEl.classList.add('fade');
    return;
  }

  const dx = lastX - e.clientX;
  const dy = lastY - e.clientY;
  lastX = e.clientX;
  lastY = e.clientY;
  if (Math.hypot(e.clientX - startX, e.clientY - startY) > 8) {
    didMove = true;
    panHintEl.classList.add('fade');
  }
  if (didMove) {
    game.panCamera(dx, dy);
  }
});

function handlePointerEnd(e) {
  if (!activePointers.has(e.pointerId)) return;
  const wasSingle = activePointers.size === 1;
  activePointers.delete(e.pointerId);
  lastPinchDist = null;
  if (wasSingle && !didMove && game) {
    if (openTab) {
      setOpenTab(null);
      return;
    }
    const rect = canvas.getBoundingClientRect();
    game.handleTap(e.clientX - rect.left, e.clientY - rect.top);
  }
}

stageEl.addEventListener('pointerup', handlePointerEnd);
stageEl.addEventListener('pointercancel', handlePointerEnd);

// Mouse wheel zoom para quem testar no navegador do PC
stageEl.addEventListener('wheel', (e) => {
  if (!game) return;
  e.preventDefault();
  const factor = e.deltaY < 0 ? 1.1 : 0.9;
  game.setZoom(game.zoom * factor, e.clientX, e.clientY);
}, { passive: false });

// Controles da UI
document.querySelectorAll('.dock-btn').forEach((btn) => {
  btn.addEventListener('click', () => setOpenTab(btn.dataset.tab));
});
btnCloseSheet.addEventListener('click', () => setOpenTab(null));
btnZoomIn.addEventListener('click', () => game && game.setZoom(game.zoom + 0.18));
btnZoomOut.addEventListener('click', () => game && game.setZoom(game.zoom - 0.18));
btnCenter.addEventListener('click', () => game && game.centerCamera());

btnMerchantAlert.addEventListener('click', () => openMerchantModal());
btnCloseMerchant.addEventListener('click', () => merchantModalEl.classList.add('hidden'));
merchantModalEl.addEventListener('click', (e) => {
  if (e.target === merchantModalEl) merchantModalEl.classList.add('hidden');
});
btnBuyMerchant.addEventListener('click', () => {
  if (game && game.buyMerchantOffer()) {
    merchantModalEl.classList.add('hidden');
  }
});

btnWeather.addEventListener('click', () => {
  if (!game) return;
  const next = !game.state.settings.weatherEnabled;
  game.setWeatherEnabled(next);
  showToast(next ? 'Clima e Dia/Noite ativados!' : 'Clima desativado.', 2000);
});

btnGoblin.addEventListener('click', () => {
  if (!game) return;
  const next = !game.state.settings.goblinEnabled;
  game.setGoblinEnabled(next);
  showToast(next ? 'Visitantes ativados!' : 'Modo 100% zen ativado.', 2000);
});

btnMute.addEventListener('click', () => {
  if (!game) return;
  game.state.settings.muted = !game.state.settings.muted;
  audio.setMuted(game.state.settings.muted);
  updateHud();
});

window.addEventListener('resize', () => game && game.resize());

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && game) saveGameState(game.state);
});
window.addEventListener('pagehide', () => {
  if (game) saveGameState(game.state);
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

async function bootstrap() {
  const [state] = await Promise.all([loadGameState(), assets.loadAll()]);
  audio.setMuted(state.settings.muted);

  game = new MobileFarmGame(canvas, state, {
    onStateChange: () => updateHud(),
    onToast: (msg) => showToast(msg),
    onOpenMerchant: () => openMerchantModal()
  });

  const offline = game.applyOfflineProgress();
  if (offline) {
    const mins = Math.max(1, Math.round(offline.elapsedSec / 60));
    showToast(`Bem-vindo de volta! (${mins}m offline: +${offline.goldGained}g)`, 4500);
  }

  updateHud();

  setInterval(() => {
    if (game) {
      updateLiveBadges();
      if (game.pomodoro.active && openTab === 'quests') renderPanel();
    }
  }, 1000);

  setInterval(() => {
    if (game) saveGameState(game.state);
  }, 15000);

  let lastTs = performance.now();
  function frame(ts) {
    const dt = (ts - lastTs) / 1000;
    lastTs = ts;
    game.update(dt);
    game.render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

bootstrap();

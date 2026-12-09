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
  FarmGame,
  UPGRADE_DEFS,
  getAnimalCost,
  getHelperCost,
  getPlotCost,
  getUpgradeCost
} from './game.js';
import { loadGameState, saveGameState } from './storage.js';

const canvas = document.getElementById('game-canvas');
const farmDockEl = document.getElementById('farm-dock');
const drawerEl = document.getElementById('drawer');
const drawerContentEl = document.getElementById('drawer-content');
const toastEl = document.getElementById('toast');

const statGoldEl = document.getElementById('stat-gold');
const statWoodEl = document.getElementById('stat-wood');
const statStoneEl = document.getElementById('stat-stone');
const statMoodImg = document.getElementById('stat-mood-img');
const statLevelEl = document.getElementById('stat-level');
const statSeasonEl = document.getElementById('stat-season');
const statPrestigeEl = document.getElementById('stat-prestige');
const statXpFillEl = document.getElementById('stat-xp-fill');
const dockPomoEl = document.getElementById('dock-pomo');
const dockQuestDotEl = document.getElementById('dock-quest-dot');

const btnDrag = document.getElementById('btn-drag');
const btnShop = document.getElementById('btn-shop');
const btnWeather = document.getElementById('btn-weather');
const btnGoblin = document.getElementById('btn-goblin');
const btnPin = document.getElementById('btn-pin');
const btnMute = document.getElementById('btn-mute');
const btnMin = document.getElementById('btn-min');
const btnQuit = document.getElementById('btn-quit');
const iconShop = document.getElementById('icon-shop');

iconShop.src = getUiIconPath('plant.png');

let game = null;
let activeTab = 'crops';
let isDrawerOpen = false;
let lastIgnoreState = true;
let toastTimer = null;
let prestigeConfirmArmed = false;

let isDraggingWindow = false;
let dragStartScreenX = 0;
let dragStartScreenY = 0;
let dragStartWinX = 0;
let dragStartWinY = 0;

function formatTimer(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function showToast(msg, durationMs = 3800) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, durationMs);
}

function setIgnoreMouse(ignore) {
  if (isDraggingWindow) ignore = false;
  if (ignore === lastIgnoreState) return;
  lastIgnoreState = ignore;
  if (window.desktopAPI && typeof window.desktopAPI.setIgnoreMouse === 'function') {
    window.desktopAPI.setIgnoreMouse(ignore);
  }
}

function isCursorOverUI(clientX, clientY) {
  const uiBoxes = [farmDockEl];
  if (isDrawerOpen) uiBoxes.push(drawerEl);
  for (const el of uiBoxes) {
    const r = el.getBoundingClientRect();
    if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
      return true;
    }
  }
  return false;
}

function syncWindowWidth() {
  if (!game || !window.desktopAPI || typeof window.desktopAPI.setWindowWidth !== 'function') return;
  window.desktopAPI.setWindowWidth(game.getRequiredWidth());
}

function updatePomodoroBadge() {
  if (!game) return;
  if (game.pomodoro.active) {
    dockPomoEl.textContent = `🍅 ${formatTimer(game.pomodoro.remainingSec)}`;
    dockPomoEl.classList.remove('hidden');
  } else {
    dockPomoEl.classList.add('hidden');
  }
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
  if (statMoodImg) {
    const damagedCount = Object.keys(game.damagedStructures || {}).length;
    const moodFile = game.hasActiveRaiders()
      ? 'happiness_04.png'
      : damagedCount >= 2
        ? 'happiness_03.png'
        : damagedCount === 1
          ? 'happiness_02.png'
          : 'happiness_01.png';
    if (!statMoodImg.src.endsWith(moodFile)) statMoodImg.src = getUiIconPath(moodFile);
  }
  if ((s.prestigeCount || 0) > 0) {
    statPrestigeEl.textContent = `⭐T${s.prestigeCount + 1}`;
    statPrestigeEl.title = `Temporada ${s.prestigeCount + 1} • ${s.prestigeStars}⭐ (+${Math.round((game.getPrestigeGoldMultiplier() - 1) * 100)}% ouro, +${Math.round((game.getPrestigeGrowthMultiplier() - 1) * 100)}% crescimento)`;
    statPrestigeEl.classList.remove('hidden');
  } else {
    statPrestigeEl.classList.add('hidden');
  }
  const pct = Math.min(100, Math.round((s.xp / game.getXpForNextLevel()) * 100));
  statXpFillEl.style.width = `${pct}%`;

  dockQuestDotEl.classList.toggle('hidden', !game.isQuestReady());
  updatePomodoroBadge();

  btnWeather.classList.toggle('active', Boolean(s.settings.weatherEnabled));
  btnWeather.title = s.settings.weatherEnabled
    ? 'Clima e Dia/Noite: Ativado'
    : 'Clima e Dia/Noite: Desativado (Sempre dia ensolarado)';

  btnGoblin.classList.toggle('active', Boolean(s.settings.goblinEnabled));
  btnGoblin.title = s.settings.goblinEnabled
    ? 'Visitantes (Goblin/Esqueleto): Ativado'
    : 'Visitantes: Desativado (Modo 100% Zen)';

  btnMute.textContent = s.settings.muted ? '🔇' : '🔊';
  btnMute.classList.toggle('active', !s.settings.muted);
  btnMute.title = s.settings.muted ? 'Som: Mutado' : 'Som: Ligado';

  if (isDrawerOpen) {
    renderDrawer();
  }
}

function renderDrawer() {
  if (!game) return;
  const s = game.state;
  drawerContentEl.innerHTML = '';

  if (activeTab === 'crops') {
    // Modo Mix Colorido
    const mixCard = document.createElement('div');
    mixCard.className = `card full-span${s.mixMode ? ' selected' : ''}`;
    mixCard.innerHTML = `
      <img class="card-icon" src="${getUiIconPath('plant.png')}" alt="" />
      <div class="card-info">
        <div class="card-title">Mix Colorido (Aleatório)</div>
        <div class="card-sub">Planta variedade entre todas as sementes desbloqueadas</div>
      </div>
    `;
    const mixBtn = document.createElement('button');
    mixBtn.className = `buy-btn${s.mixMode ? '' : ' secondary'}`;
    mixBtn.textContent = s.mixMode ? 'Ativo' : 'Ativar';
    mixBtn.disabled = s.unlockedCrops.length < 2;
    mixBtn.title = s.unlockedCrops.length < 2 ? 'Desbloqueie ao menos 2 sementes' : '';
    mixBtn.addEventListener('click', () => {
      game.setMixMode(!s.mixMode);
      renderDrawer();
    });
    mixCard.appendChild(mixBtn);
    drawerContentEl.appendChild(mixCard);

    for (const crop of CROPS_DATA) {
      const unlocked = s.unlockedCrops.includes(crop.id);
      const selected = !s.mixMode && s.selectedCropId === crop.id;
      const card = document.createElement('div');
      card.className = `card${selected ? ' selected' : ''}`;

      const valueNow = Math.round(crop.value * game.getValueMultiplier() * game.getCropMarketMultiplier(crop.id));
      const seedFee = game.getSeedPlantCost(crop.id);
      let marketTag = '';
      if (game.market.hotCropId === crop.id) marketTag = ' <span class="market-hot">▲+50%</span>';
      else if (game.market.coldCropId === crop.id) marketTag = ' <span class="market-cold">▼-20%</span>';
      const feeTag = seedFee > 0 ? ` • -${seedFee}g` : '';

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
          renderDrawer();
        });
      } else {
        btn.className = 'buy-btn';
        btn.textContent = `${crop.unlockCost}g`;
        btn.disabled = s.gold < crop.unlockCost;
        btn.addEventListener('click', () => {
          if (game.unlockCrop(crop.id)) renderDrawer();
        });
      }

      card.appendChild(btn);
      drawerContentEl.appendChild(card);
    }
    return;
  }

  if (activeTab === 'upgrades') {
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
      pond: getUiIconPath('rod.png')
    };

    const pCount = s.prestigeCount || 0;
    for (const def of UPGRADE_DEFS) {
      if (def.id.startsWith('keeper')) continue; // 2D mobile pens only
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
        if (game.buyUpgrade(def.id)) renderDrawer();
      });

      card.appendChild(btn);
      drawerContentEl.appendChild(card);
    }
    return;
  }

  if (activeTab === 'farm') {
    const pCount = s.prestigeCount || 0;
    const maxPlots = game.getMaxPlotsForWidth();
    const plotCost = getPlotCost(s.plotCount, pCount);
    const plotCard = document.createElement('div');
    plotCard.className = 'card';
    plotCard.innerHTML = `
      <img class="card-icon" src="${getUiIconPath('shovel.png')}" alt="" />
      <div class="card-info">
        <div class="card-title">Canteiro (${s.plotCount}/${maxPlots})</div>
        <div class="card-sub">Expande a plantação</div>
      </div>
    `;
    const plotBtn = document.createElement('button');
    plotBtn.className = 'buy-btn';
    plotBtn.textContent = s.plotCount >= maxPlots ? 'Máx' : `${plotCost}g`;
    plotBtn.disabled = s.plotCount >= maxPlots || s.gold < plotCost;
    plotBtn.addEventListener('click', () => {
      if (game.buyPlot()) renderDrawer();
    });
    plotCard.appendChild(plotBtn);
    drawerContentEl.appendChild(plotCard);

    const maxHelpers = game.getMaxHelpers();
    const helperCost = getHelperCost(s.helperCount, pCount);
    const helperCard = document.createElement('div');
    helperCard.className = 'card';
    helperCard.innerHTML = `
      <img class="card-icon" src="${getUiIconPath('playercount.png')}" alt="" />
      <div class="card-info">
        <div class="card-title">Ajudante (${s.helperCount}/${maxHelpers})</div>
        <div class="card-sub">Planta, rega e colhe</div>
      </div>
    `;
    const helperBtn = document.createElement('button');
    helperBtn.className = 'buy-btn';
    helperBtn.textContent = s.helperCount >= maxHelpers ? 'Máx' : `${helperCost}g`;
    helperBtn.disabled = s.helperCount >= maxHelpers || s.gold < helperCost;
    helperBtn.addEventListener('click', () => {
      if (game.buyHelper()) renderDrawer();
    });
    helperCard.appendChild(helperBtn);
    drawerContentEl.appendChild(helperCard);

    for (const def of ANIMAL_TYPES) {
      const owned = s.animals[def.id] || 0;
      const cost = getAnimalCost(def, owned, pCount);
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img class="card-icon" src="Sunnyside_World_ASSET_PACK_V2.1/Sunnyside_World_ASSET_PACK_V2.1/Sunnyside_World_Assets/${def.dropSprite}" alt="${def.name}" />
        <div class="card-info">
          <div class="card-title">${def.name} (${owned}/4)</div>
          <div class="card-sub">Drops de ~${Math.round(def.dropValue * game.getValueMultiplier())}g</div>
        </div>
      `;
      const btn = document.createElement('button');
      btn.className = 'buy-btn';
      btn.textContent = owned >= 4 ? 'Máx' : `${cost}g`;
      btn.disabled = owned >= 4 || s.gold < cost;
      btn.addEventListener('click', () => {
        if (game.buyAnimal(def.id)) renderDrawer();
      });
      card.appendChild(btn);
      drawerContentEl.appendChild(card);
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
        <div class="card-sub">Obras/reparos 2× ou venda excedentes (${woodPrice}g/🪵 • ${stonePrice}g/🪨)</div>
      </div>
    `;
    const sellGroup = document.createElement('div');
    sellGroup.className = 'btn-group';
    const sellWoodBtn = document.createElement('button');
    sellWoodBtn.className = 'buy-btn secondary';
    sellWoodBtn.textContent = 'Vender 10🪵';
    sellWoodBtn.disabled = (s.wood || 0) < 1;
    sellWoodBtn.addEventListener('click', () => {
      if (game.sellResource('wood', 10)) renderDrawer();
    });
    const sellStoneBtn = document.createElement('button');
    sellStoneBtn.className = 'buy-btn secondary';
    sellStoneBtn.textContent = 'Vender 10🪨';
    sellStoneBtn.disabled = (s.stone || 0) < 1;
    sellStoneBtn.addEventListener('click', () => {
      if (game.sellResource('stone', 10)) renderDrawer();
    });
    sellGroup.appendChild(sellWoodBtn);
    sellGroup.appendChild(sellStoneBtn);
    resCard.appendChild(sellGroup);
    drawerContentEl.appendChild(resCard);
    return;
  }

  if (activeTab === 'quests') {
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
          <div class="card-sub">${q.progress}/${q.target} • Recompensa: +${q.rewardGold}g e +${q.rewardXp} XP</div>
          <div class="quest-bar"><span style="width:${pct}%"></span></div>
        </div>
      `;
      const claimBtn = document.createElement('button');
      claimBtn.className = 'buy-btn';
      claimBtn.textContent = ready ? 'Resgatar' : `${pct}%`;
      claimBtn.disabled = !ready;
      claimBtn.addEventListener('click', () => {
        if (game.claimQuest()) renderDrawer();
      });
      qCard.appendChild(claimBtn);
      drawerContentEl.appendChild(qCard);
    }

    // Modo Foco (Pomodoro)
    const pCard = document.createElement('div');
    pCard.className = `card full-span${game.pomodoro.active ? ' selected' : ''}`;
    pCard.innerHTML = `
      <img class="card-icon" src="${getUiIconPath('sandtimer.png')}" alt="" />
      <div class="card-info">
        <div class="card-title">Modo Foco (Pomodoro 1.6×)</div>
        <div class="card-sub">${
          game.pomodoro.active
            ? `Faltam ${formatTimer(game.pomodoro.remainingSec)} • Produção 1.6× ativa!`
            : 'Foque no trabalho e ganhe 1.6× crescimento/ouro'
        }</div>
      </div>
    `;
    const actions = document.createElement('div');
    actions.className = 'pomo-actions';
    if (game.pomodoro.active) {
      const stopBtn = document.createElement('button');
      stopBtn.className = 'buy-btn secondary';
      stopBtn.textContent = 'Parar';
      stopBtn.addEventListener('click', () => {
        game.stopPomodoro();
        renderDrawer();
      });
      actions.appendChild(stopBtn);
    } else {
      for (const mins of [5, 15, 25]) {
        const b = document.createElement('button');
        b.className = 'buy-btn';
        b.textContent = `${mins}m`;
        b.addEventListener('click', () => {
          game.startPomodoro(mins);
          renderDrawer();
        });
        actions.appendChild(b);
      }
    }
    pCard.appendChild(actions);
    drawerContentEl.appendChild(pCard);

    // Seletor de Dificuldade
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
    const diffGroup = document.createElement('div');
    diffGroup.className = 'diff-group';
    for (const d of Object.values(DIFFICULTIES)) {
      const b = document.createElement('button');
      const active = s.difficulty === d.id;
      b.className = `buy-btn${active ? '' : ' secondary'}`;
      b.textContent = d.label;
      b.disabled = active;
      b.addEventListener('click', () => {
        game.setDifficulty(d.id);
        showToast(`Modo ${d.label} ativado!`, 2400);
        renderDrawer();
      });
      diffGroup.appendChild(b);
    }
    diffCard.appendChild(diffGroup);
    drawerContentEl.appendChild(diffCard);

    // Prestígio / Nova Temporada
    const starsGain = game.getPrestigeStarsPreview();
    const canP = game.canPrestige();
    const curStars = s.prestigeStars || 0;
    const curTemp = (s.prestigeCount || 0) + 1;
    const pCardEl = document.createElement('div');
    pCardEl.className = 'card full-span prestige-card';
    pCardEl.innerHTML = `
      <img class="card-icon" src="${getCropIconPath('sunflower')}" alt="" />
      <div class="card-info">
        <div class="card-title">⭐ Prestígio (Temporada ${curTemp} • ${curStars}⭐)</div>
        <div class="card-sub">${
          canP
            ? `Reseta a fazenda por +${starsGain}⭐ (+${starsGain * 20}% ouro, +${starsGain * 8}% crescimento). Próxima temporada mais difícil!`
            : `Alcance Nível 12 ou 45.000g na temporada para renascer com bônus permanentes.`
        }</div>
      </div>
    `;
    const pBtn = document.createElement('button');
    pBtn.className = `buy-btn ${prestigeConfirmArmed ? 'prestige-confirm' : 'prestige-btn'}`;
    pBtn.textContent = !canP
      ? 'Bloqueado'
      : prestigeConfirmArmed
        ? 'Confirmar?'
        : `+${starsGain}⭐`;
    pBtn.disabled = !canP;
    pBtn.addEventListener('click', () => {
      if (!prestigeConfirmArmed) {
        prestigeConfirmArmed = true;
        renderDrawer();
        setTimeout(() => {
          if (prestigeConfirmArmed) {
            prestigeConfirmArmed = false;
            if (isDrawerOpen && activeTab === 'quests') renderDrawer();
          }
        }, 4000);
      } else {
        prestigeConfirmArmed = false;
        if (game.performPrestige()) {
          saveGameState(game.state);
          renderDrawer();
        }
      }
    });
    pCardEl.appendChild(pBtn);
    drawerContentEl.appendChild(pCardEl);

    // Mini resumo da fazenda
    const season = game.getSeason();
    const statsCard = document.createElement('div');
    statsCard.className = 'card full-span';
    statsCard.innerHTML = `
      <div class="card-info">
        <div class="card-title">${season.icon} ${season.name} • Resumo</div>
        <div class="card-sub">
          Colheitas: ${s.harvests} (★ ${s.goldenHarvests || 0}) • Peixes: ${s.fishCaught || 0} • Chefes: ${s.bossesDefeated || 0}
        </div>
      </div>
    `;
    drawerContentEl.appendChild(statsCard);
  }
}

function toggleDrawer(force) {
  isDrawerOpen = typeof force === 'boolean' ? force : !isDrawerOpen;
  drawerEl.classList.toggle('hidden', !isDrawerOpen);
  btnShop.classList.toggle('open', isDrawerOpen);
  if (isDrawerOpen) renderDrawer();
}

async function startWindowDrag(e) {
  if (!window.desktopAPI || typeof window.desktopAPI.getWindowPos !== 'function') return;
  const pos = await window.desktopAPI.getWindowPos();
  isDraggingWindow = true;
  dragStartScreenX = e.screenX;
  dragStartScreenY = e.screenY;
  dragStartWinX = pos.x;
  dragStartWinY = pos.y;
  setIgnoreMouse(false);
}

async function finishWindowDrag() {
  if (!isDraggingWindow) return;
  isDraggingWindow = false;
  if (game && window.desktopAPI && typeof window.desktopAPI.getWindowPos === 'function') {
    game.state.windowPos = await window.desktopAPI.getWindowPos();
    saveGameState(game.state);
  }
}

btnDrag.addEventListener('mousedown', (e) => {
  if (e.button !== 0) return;
  e.preventDefault();
  startWindowDrag(e);
});

window.addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('mousedown', (e) => {
  if (e.button === 2 && game) {
    if (isCursorOverUI(e.clientX, e.clientY) || game.isPointInteractive(e.clientX, e.clientY)) {
      e.preventDefault();
      startWindowDrag(e);
    }
  }
});

btnShop.addEventListener('click', () => toggleDrawer());

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeTab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderDrawer();
  });
});

btnWeather.addEventListener('click', () => {
  if (!game) return;
  const next = !game.state.settings.weatherEnabled;
  game.setWeatherEnabled(next);
  showToast(next ? 'Clima e Dia/Noite ativados!' : 'Clima desativado (sempre ensolarado).', 2200);
});

btnGoblin.addEventListener('click', () => {
  if (!game) return;
  const next = !game.state.settings.goblinEnabled;
  game.setGoblinEnabled(next);
  showToast(next ? 'Visitantes (Goblin/Esqueleto) ativados!' : 'Modo 100% zen ativado.', 2200);
});

btnPin.addEventListener('click', async () => {
  if (!window.desktopAPI) return;
  const pinned = await window.desktopAPI.toggleAlwaysOnTop();
  btnPin.classList.toggle('active', pinned);
  btnPin.title = pinned ? 'Sempre no topo: Ativado' : 'Sempre no topo: Desativado';
  showToast(pinned ? 'Fixado acima das janelas' : 'Modo normal', 2000);
});

btnMute.addEventListener('click', () => {
  if (!game) return;
  game.state.settings.muted = !game.state.settings.muted;
  audio.setMuted(game.state.settings.muted);
  updateHud();
});

btnMin.addEventListener('click', () => {
  if (window.desktopAPI) window.desktopAPI.minimize();
});

btnQuit.addEventListener('click', async () => {
  if (game) await saveGameState(game.state);
  if (window.desktopAPI) window.desktopAPI.quit();
});

window.addEventListener('mousemove', (e) => {
  if (isDraggingWindow) {
    const newX = dragStartWinX + (e.screenX - dragStartScreenX);
    const newY = dragStartWinY + (e.screenY - dragStartScreenY);
    window.desktopAPI.setWindowPos(newX, newY);
    return;
  }
  if (!game) return;
  const overUI = isCursorOverUI(e.clientX, e.clientY);
  const overGame = overUI ? false : game.isPointInteractive(e.clientX, e.clientY);
  setIgnoreMouse(!(overUI || overGame));
});

window.addEventListener('mouseup', () => {
  finishWindowDrag();
});

window.addEventListener('mouseleave', () => {
  if (!isDraggingWindow) setIgnoreMouse(true);
});

window.addEventListener('mousedown', (e) => {
  if (e.button !== 0 || !game || isDraggingWindow) return;
  if (isCursorOverUI(e.clientX, e.clientY)) return;
  game.handleClick(e.clientX, e.clientY);
});

window.addEventListener('resize', () => {
  if (game) game.resize();
});

window.addEventListener('beforeunload', () => {
  if (game) {
    saveGameState(game.state);
  }
});

async function bootstrap() {
  const [state] = await Promise.all([loadGameState(), assets.loadAll()]);
  audio.setMuted(state.settings.muted);

  game = new FarmGame(canvas, state, {
    onStateChange: () => updateHud(),
    onToast: (msg) => showToast(msg),
    onLayoutExpand: () => syncWindowWidth()
  });

  syncWindowWidth();

  if (window.desktopAPI && typeof window.desktopAPI.getAlwaysOnTop === 'function') {
    const pinned = await window.desktopAPI.getAlwaysOnTop();
    btnPin.classList.toggle('active', pinned);
  }

  const offline = game.applyOfflineProgress();
  if (offline) {
    const mins = Math.max(1, Math.round(offline.elapsedSec / 60));
    showToast(`Bem-vindo de volta! (${mins} min offline: +${offline.goldGained}g)`, 4800);
  }

  updateHud();

  // Atualiza contador do Pomodoro 1x por segundo
  setInterval(() => {
    if (game && game.pomodoro.active) {
      updatePomodoroBadge();
      if (isDrawerOpen && activeTab === 'quests') renderDrawer();
    }
  }, 1000);

  // Auto-save a cada 30 segundos
  setInterval(() => {
    if (game) saveGameState(game.state);
  }, 30000);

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

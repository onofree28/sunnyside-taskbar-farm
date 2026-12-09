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

const stageEl = document.getElementById('stage');
const canvas = document.getElementById('game-canvas');
const panelContentEl = document.getElementById('panel-content');
const panHintEl = document.getElementById('pan-hint');
const toastEl = document.getElementById('toast');

const statGoldEl = document.getElementById('stat-gold');
const statLevelEl = document.getElementById('stat-level');
const statSeasonEl = document.getElementById('stat-season');
const statPrestigeEl = document.getElementById('stat-prestige');
const statXpFillEl = document.getElementById('stat-xp-fill');
const pomoPillEl = document.getElementById('pomo-pill');
const questDotEl = document.getElementById('quest-dot');

const btnWeather = document.getElementById('btn-weather');
const btnGoblin = document.getElementById('btn-goblin');
const btnMute = document.getElementById('btn-mute');

let game = null;
let activeTab = 'crops';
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

function updatePomodoroBadge() {
  if (!game) return;
  if (game.pomodoro.active) {
    pomoPillEl.textContent = `🍅 ${formatTimer(game.pomodoro.remainingSec)}`;
    pomoPillEl.classList.remove('hidden');
  } else {
    pomoPillEl.classList.add('hidden');
  }
}

function updateHud() {
  if (!game) return;
  const s = game.state;
  statGoldEl.textContent = Math.floor(s.gold).toLocaleString('pt-BR');
  statLevelEl.textContent = s.level;

  const season = game.getSeason();
  statSeasonEl.textContent = season.icon;
  statSeasonEl.title = `${season.name}: ${season.desc}`;

  if ((s.prestigeCount || 0) > 0) {
    statPrestigeEl.textContent = `⭐T${s.prestigeCount + 1}`;
    statPrestigeEl.classList.remove('hidden');
  } else {
    statPrestigeEl.classList.add('hidden');
  }

  const pct = Math.min(100, Math.round((s.xp / game.getXpForNextLevel()) * 100));
  statXpFillEl.style.width = `${pct}%`;

  questDotEl.classList.toggle('hidden', !game.isQuestReady());
  updatePomodoroBadge();

  btnWeather.classList.toggle('active', Boolean(s.settings.weatherEnabled));
  btnGoblin.classList.toggle('active', Boolean(s.settings.goblinEnabled));
  btnMute.textContent = s.settings.muted ? '🔇' : '🔊';
  btnMute.classList.toggle('active', !s.settings.muted);

  renderPanel();
}

function renderPanel() {
  if (!game) return;
  const s = game.state;
  const pCount = s.prestigeCount || 0;
  panelContentEl.innerHTML = '';

  if (activeTab === 'crops') {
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

  if (activeTab === 'upgrades') {
    const iconMap = {
      growthSpeed: getUiIconPath('water.png'),
      harvestValue: getUiIconPath('basket.png'),
      workerSpeed: getUiIconPath('stopwatch.png'),
      autoCollect: getUiIconPath('hand_open_01.png'),
      guard: getUiIconPath('sword.png'),
      windmill: getUiIconPath('hammer.png'),
      cottage: getUiIconPath('hammer.png'),
      pond: getUiIconPath('rod.png')
    };

    for (const def of UPGRADE_DEFS) {
      const lvl = s.upgrades[def.id] || 0;
      const maxed = lvl >= def.max;
      const cost = getUpgradeCost(def, lvl, pCount);
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img class="card-icon" src="${iconMap[def.id]}" alt="" />
        <div class="card-info">
          <div class="card-title">${def.name} (${lvl}/${def.max})</div>
          <div class="card-sub">${def.desc}</div>
        </div>
      `;
      const btn = document.createElement('button');
      btn.className = 'buy-btn';
      btn.textContent = maxed ? 'Máx' : `${cost}g`;
      btn.disabled = maxed || s.gold < cost;
      btn.addEventListener('click', () => {
        if (game.buyUpgrade(def.id)) renderPanel();
      });
      card.appendChild(btn);
      panelContentEl.appendChild(card);
    }
    return;
  }

  if (activeTab === 'farm') {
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
        <div class="card-sub">Planta, rega e colhe por você</div>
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
          <div class="card-sub">Drops de ~${Math.round(def.dropValue * game.getValueMultiplier())}g</div>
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

    // Pomodoro
    const pCard = document.createElement('div');
    pCard.className = `card full-span${game.pomodoro.active ? ' selected' : ''}`;
    pCard.innerHTML = `
      <img class="card-icon" src="${getUiIconPath('sandtimer.png')}" alt="" />
      <div class="card-info">
        <div class="card-title">Modo Foco (Pomodoro 2×)</div>
        <div class="card-sub">${
          game.pomodoro.active
            ? `Faltam ${formatTimer(game.pomodoro.remainingSec)} • Produção 2×!`
            : 'Ganhe 2× velocidade e ouro enquanto foca'
        }</div>
      </div>
    `;
    const pomoBtns = document.createElement('div');
    pomoBtns.className = 'btn-group';
    if (game.pomodoro.active) {
      const stopBtn = document.createElement('button');
      stopBtn.className = 'buy-btn secondary';
      stopBtn.textContent = 'Parar';
      stopBtn.addEventListener('click', () => {
        game.stopPomodoro();
        renderPanel();
      });
      pomoBtns.appendChild(stopBtn);
    } else {
      for (const mins of [5, 15, 25]) {
        const b = document.createElement('button');
        b.className = 'buy-btn';
        b.textContent = `${mins}m`;
        b.addEventListener('click', () => {
          game.startPomodoro(mins);
          renderPanel();
        });
        pomoBtns.appendChild(b);
      }
    }
    pCard.appendChild(pomoBtns);
    panelContentEl.appendChild(pCard);

    // Dificuldade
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

    // Prestígio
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
            ? `Reseta por +${starsGain}⭐ (+${starsGain * 35}% ouro, +${starsGain * 15}% crescimento).`
            : 'Alcance Nível 8 ou 4.500g para renascer com bônus.'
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
            if (activeTab === 'quests') renderPanel();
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

// Controles de toque + pan na fazenda
let pointerActive = false;
let pointerStartX = 0;
let pointerLastX = 0;
let didPan = false;

stageEl.addEventListener('pointerdown', (e) => {
  if (!game) return;
  pointerActive = true;
  pointerStartX = e.clientX;
  pointerLastX = e.clientX;
  didPan = false;
  stageEl.setPointerCapture(e.pointerId);
});

stageEl.addEventListener('pointermove', (e) => {
  if (!pointerActive || !game) return;
  const dx = pointerLastX - e.clientX;
  pointerLastX = e.clientX;
  if (Math.abs(e.clientX - pointerStartX) > 8) {
    didPan = true;
    panHintEl.classList.add('fade');
  }
  if (didPan) {
    game.panCamera(dx);
  }
});

stageEl.addEventListener('pointerup', (e) => {
  if (!pointerActive || !game) return;
  pointerActive = false;
  if (!didPan) {
    const rect = canvas.getBoundingClientRect();
    game.handleClick(e.clientX - rect.left, e.clientY - rect.top);
  }
});

stageEl.addEventListener('pointercancel', () => {
  pointerActive = false;
});

// Abas e botões superiores
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeTab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderPanel();
  });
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

window.addEventListener('resize', () => {
  if (game) game.resize();
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && game) {
    saveGameState(game.state);
  }
});

window.addEventListener('pagehide', () => {
  if (game) saveGameState(game.state);
});

// Registra Service Worker para instalação PWA / offline
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

async function bootstrap() {
  const [state] = await Promise.all([loadGameState(), assets.loadAll()]);
  audio.setMuted(state.settings.muted);

  game = new FarmGame(
    canvas,
    state,
    {
      onStateChange: () => updateHud(),
      onToast: (msg) => showToast(msg),
      onLayoutExpand: () => game && game.clampCamera()
    },
    { mobileMode: true }
  );

  const offline = game.applyOfflineProgress();
  if (offline) {
    const mins = Math.max(1, Math.round(offline.elapsedSec / 60));
    showToast(`Bem-vindo de volta! (${mins} min offline: +${offline.goldGained}g)`, 4500);
  }

  updateHud();

  setInterval(() => {
    if (game && game.pomodoro.active) {
      updatePomodoroBadge();
      if (activeTab === 'quests') renderPanel();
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

const DEFAULT_TRANSITION_CLIENT = {
  enabled: true,
  duration: 0.95,
  hold: 0.5,
  wave: 75,
  direction: 'down',
  logo: true,
  fadeEdge: 0.35,
};

const DEFAULT_BADGE3D_CLIENT = {
  autoStars: true,
  shade: 50,
  amp: 25,
  period: 3.5,
  count: 0,
  duration: 0.92,
  ease: 'smooth',
  depth: 10,
  shine: 34,
  size: 90,
};

const DEFAULT_CHAMPION_CLIENT = {
  badge3d: {
    autoStars: true,
    shade: 50,
    amp: 25,
    period: 3.0,
    count: 2,
    duration: 0.95,
    ease: 'smooth',
    depth: 11,
    shine: 38,
    size: 92,
    posX: 50,
    posY: 340,
    namePosY: 1380,
    teamFontSize: 168,
    playerFontSize: 82,
  },
  logo3d: {
    shade: 45,
    amp: 14,
    period: 4.0,
    depth: 5,
    shine: 28,
    size: 92,
    dropDuration: 1.1,
    posX: 50,
    posY: 28,
  },
  burstBehind: {
    enabled: true,
    loop: true,
    duration: 15,
    intervalMs: 1400,
    angleMin: 55,
    angleMax: 125,
    spreadMin: 50,
    spreadMax: 70,
    countMin: 50,
    countMax: 100,
    originX: 0.5,
    originY: 0.46,
    scalar: 2.1,
  },
  sideCannons: {
    enabled: true,
    loop: false,
    duration: 15,
    particleCount: 2,
    angle: 60,
    spread: 55,
    originX: 0,
    originY: 0.65,
    scalar: 2.0,
    color1: '#bb0000',
    color2: '#ffffff',
  },
  rainRibbons: {
    enabled: true,
    loop: false,
    duration: 6,
    particleCount: 8,
    intervalMs: 50,
    spread: 70,
    gravity: 1.2,
    originY: 0,
    scalar: 2.0,
    ribbonsEnabled: true,
    ribbonDelay: 2.0,
    ribbonInterval: 2.0,
    colors: ['#FFD700', '#FF69B4', '#00CED1', '#FF4500'],
  },
};

function cloneChampionSettings(raw = {}) {
  const b = raw.badge3d || {};
  const l = raw.logo3d || {};
  const bb = raw.burstBehind || {};
  const sc = raw.sideCannons || {};
  const rr = raw.rainRibbons || {};
  const defB = DEFAULT_CHAMPION_CLIENT.badge3d;
  const defL = DEFAULT_CHAMPION_CLIENT.logo3d;
  const defBB = DEFAULT_CHAMPION_CLIENT.burstBehind;
  const defSC = DEFAULT_CHAMPION_CLIENT.sideCannons;
  const defRR = DEFAULT_CHAMPION_CLIENT.rainRibbons;
  const cols = Array.isArray(rr.colors) ? rr.colors : defRR.colors;

  return {
    badge3d: {
      autoStars: typeof b.autoStars === 'boolean' ? b.autoStars : defB.autoStars,
      shade: typeof b.shade === 'number' ? b.shade : defB.shade,
      amp: typeof b.amp === 'number' ? b.amp : defB.amp,
      period: Number(b.period) || defB.period,
      count: typeof b.count === 'number' ? b.count : defB.count,
      duration: Number(b.duration) || defB.duration,
      ease: b.ease || defB.ease,
      depth: typeof b.depth === 'number' ? b.depth : defB.depth,
      shine: typeof b.shine === 'number' ? b.shine : defB.shine,
      size: typeof b.size === 'number' ? b.size : defB.size,
      posX: typeof b.posX === 'number' ? b.posX : defB.posX,
      posY: typeof b.posY === 'number' ? b.posY : defB.posY,
      namePosY: typeof b.namePosY === 'number' ? b.namePosY : defB.namePosY,
      teamFontSize: Number(b.teamFontSize) || defB.teamFontSize,
      playerFontSize: Number(b.playerFontSize) || defB.playerFontSize,
    },
    logo3d: {
      shade: typeof l.shade === 'number' ? l.shade : defL.shade,
      amp: typeof l.amp === 'number' ? l.amp : defL.amp,
      period: Number(l.period) || defL.period,
      depth: typeof l.depth === 'number' ? l.depth : defL.depth,
      shine: typeof l.shine === 'number' ? l.shine : defL.shine,
      size: typeof l.size === 'number' ? l.size : defL.size,
      dropDuration: Number(l.dropDuration) || defL.dropDuration,
      posX: typeof l.posX === 'number' ? l.posX : defL.posX,
      posY: typeof l.posY === 'number' ? l.posY : defL.posY,
    },
    burstBehind: {
      enabled: typeof bb.enabled === 'boolean' ? bb.enabled : defBB.enabled,
      loop: typeof bb.loop === 'boolean' ? bb.loop : defBB.loop,
      duration: Number(bb.duration) || defBB.duration,
      intervalMs: Number(bb.intervalMs) || defBB.intervalMs,
      angleMin: Number(bb.angleMin) || defBB.angleMin,
      angleMax: Number(bb.angleMax) || defBB.angleMax,
      spreadMin: Number(bb.spreadMin) || defBB.spreadMin,
      spreadMax: Number(bb.spreadMax) || defBB.spreadMax,
      countMin: Number(bb.countMin) || defBB.countMin,
      countMax: Number(bb.countMax) || defBB.countMax,
      originX: typeof bb.originX === 'number' ? bb.originX : defBB.originX,
      originY: typeof bb.originY === 'number' ? bb.originY : defBB.originY,
      scalar: typeof bb.scalar === 'number' ? bb.scalar : defBB.scalar,
    },
    sideCannons: {
      enabled: typeof sc.enabled === 'boolean' ? sc.enabled : defSC.enabled,
      loop: typeof sc.loop === 'boolean' ? sc.loop : defSC.loop,
      duration: Number(sc.duration) || defSC.duration,
      particleCount: Number(sc.particleCount) || defSC.particleCount,
      angle: Number(sc.angle) || defSC.angle,
      spread: Number(sc.spread) || defSC.spread,
      originX: typeof sc.originX === 'number' ? sc.originX : defSC.originX,
      originY: typeof sc.originY === 'number' ? sc.originY : defSC.originY,
      scalar: typeof sc.scalar === 'number' ? sc.scalar : defSC.scalar,
      color1: sc.color1 || defSC.color1,
      color2: sc.color2 || defSC.color2,
    },
    rainRibbons: {
      enabled: typeof rr.enabled === 'boolean' ? rr.enabled : defRR.enabled,
      loop: typeof rr.loop === 'boolean' ? rr.loop : defRR.loop,
      duration: Number(rr.duration) || defRR.duration,
      particleCount: Number(rr.particleCount) || defRR.particleCount,
      intervalMs: Number(rr.intervalMs) || defRR.intervalMs,
      spread: Number(rr.spread) || defRR.spread,
      gravity: Number(rr.gravity) || defRR.gravity,
      originY: typeof rr.originY === 'number' ? rr.originY : defRR.originY,
      scalar: typeof rr.scalar === 'number' ? rr.scalar : defRR.scalar,
      ribbonsEnabled: typeof rr.ribbonsEnabled === 'boolean' ? rr.ribbonsEnabled : defRR.ribbonsEnabled,
      ribbonDelay: typeof rr.ribbonDelay === 'number' ? rr.ribbonDelay : defRR.ribbonDelay,
      ribbonInterval: Number(rr.ribbonInterval) || defRR.ribbonInterval,
      colors: defRR.colors.map((f, i) => cols[i] || f),
    },
  };
}

const DEFAULT_SETTINGS_CLIENT = {
  dimEliminated: true,
  eliminatedOpacity: 0.36,
  showTeamInQualified: true,
  playerColor: '#576574',
  logoSize: 80,
  confettiEnabled: true,
  confettiCount: 200,
  goalAnimEnabled: true,
  goalColor: '#22c55e',
  damageColor: '#e11d48',
  startFlashEnabled: true,
  loadingEnabled: true,
  loadingDuration: 1.2,
  soundEnabled: true,
  soundUrl: '',
  soundVolume: 0.8,
  transition: { ...DEFAULT_TRANSITION_CLIENT },
  badge3d: { ...DEFAULT_BADGE3D_CLIENT },
  champion: cloneChampionSettings(DEFAULT_CHAMPION_CLIENT),
};

function cloneSettings(raw = {}) {
  const tr = raw.transition || {};
  const b3d = raw.badge3d || {};
  return {
    dimEliminated: typeof raw.dimEliminated === 'boolean' ? raw.dimEliminated : DEFAULT_SETTINGS_CLIENT.dimEliminated,
    eliminatedOpacity:
      typeof raw.eliminatedOpacity === 'number' ? raw.eliminatedOpacity : DEFAULT_SETTINGS_CLIENT.eliminatedOpacity,
    showTeamInQualified:
      typeof raw.showTeamInQualified === 'boolean'
        ? raw.showTeamInQualified
        : DEFAULT_SETTINGS_CLIENT.showTeamInQualified,
    playerColor: raw.playerColor || DEFAULT_SETTINGS_CLIENT.playerColor,
    logoSize: Number(raw.logoSize) || DEFAULT_SETTINGS_CLIENT.logoSize,
    confettiEnabled:
      typeof raw.confettiEnabled === 'boolean' ? raw.confettiEnabled : DEFAULT_SETTINGS_CLIENT.confettiEnabled,
    confettiCount: Number(raw.confettiCount) || DEFAULT_SETTINGS_CLIENT.confettiCount,
    goalAnimEnabled:
      typeof raw.goalAnimEnabled === 'boolean' ? raw.goalAnimEnabled : DEFAULT_SETTINGS_CLIENT.goalAnimEnabled,
    goalColor: raw.goalColor || DEFAULT_SETTINGS_CLIENT.goalColor,
    damageColor: raw.damageColor || DEFAULT_SETTINGS_CLIENT.damageColor,
    startFlashEnabled:
      typeof raw.startFlashEnabled === 'boolean' ? raw.startFlashEnabled : DEFAULT_SETTINGS_CLIENT.startFlashEnabled,
    loadingEnabled:
      typeof raw.loadingEnabled === 'boolean' ? raw.loadingEnabled : DEFAULT_SETTINGS_CLIENT.loadingEnabled,
    loadingDuration:
      typeof raw.loadingDuration === 'number' ? raw.loadingDuration : DEFAULT_SETTINGS_CLIENT.loadingDuration,
    soundEnabled: typeof raw.soundEnabled === 'boolean' ? raw.soundEnabled : DEFAULT_SETTINGS_CLIENT.soundEnabled,
    soundUrl: typeof raw.soundUrl === 'string' ? raw.soundUrl : DEFAULT_SETTINGS_CLIENT.soundUrl,
    soundVolume: typeof raw.soundVolume === 'number' ? raw.soundVolume : DEFAULT_SETTINGS_CLIENT.soundVolume,
    transition: {
      enabled: typeof tr.enabled === 'boolean' ? tr.enabled : DEFAULT_TRANSITION_CLIENT.enabled,
      duration: Number(tr.duration) || DEFAULT_TRANSITION_CLIENT.duration,
      hold: Number(tr.hold) || DEFAULT_TRANSITION_CLIENT.hold,
      wave: typeof tr.wave === 'number' ? tr.wave : DEFAULT_TRANSITION_CLIENT.wave,
      direction: tr.direction || DEFAULT_TRANSITION_CLIENT.direction,
      logo: typeof tr.logo === 'boolean' ? tr.logo : DEFAULT_TRANSITION_CLIENT.logo,
      fadeEdge: typeof tr.fadeEdge === 'number' ? tr.fadeEdge : DEFAULT_TRANSITION_CLIENT.fadeEdge,
    },
    badge3d: {
      autoStars: typeof b3d.autoStars === 'boolean' ? b3d.autoStars : DEFAULT_BADGE3D_CLIENT.autoStars,
      shade: typeof b3d.shade === 'number' ? b3d.shade : DEFAULT_BADGE3D_CLIENT.shade,
      amp: typeof b3d.amp === 'number' ? b3d.amp : DEFAULT_BADGE3D_CLIENT.amp,
      period: Number(b3d.period) || DEFAULT_BADGE3D_CLIENT.period,
      count: typeof b3d.count === 'number' ? b3d.count : DEFAULT_BADGE3D_CLIENT.count,
      duration: Number(b3d.duration) || DEFAULT_BADGE3D_CLIENT.duration,
      ease: b3d.ease || DEFAULT_BADGE3D_CLIENT.ease,
      depth: typeof b3d.depth === 'number' ? b3d.depth : DEFAULT_BADGE3D_CLIENT.depth,
      shine: typeof b3d.shine === 'number' ? b3d.shine : DEFAULT_BADGE3D_CLIENT.shine,
      size: typeof b3d.size === 'number' ? b3d.size : DEFAULT_BADGE3D_CLIENT.size,
    },
    champion: cloneChampionSettings(raw.champion),
  };
}

const DEFAULT_SOUNDPAD_CLIENT = {
  enabledInPanel: true,
  globalVolume: 0.85,
  mutePanel: false,
  muteLive: false,
  overlap: true,
  eventMode: 'all',
  padColumns: 2,
  previewPadColumns: 3,
  squarePads: true,
};

function cloneSoundpadSettings(raw = {}) {
  return {
    enabledInPanel:
      typeof raw.enabledInPanel === 'boolean' ? raw.enabledInPanel : DEFAULT_SOUNDPAD_CLIENT.enabledInPanel,
    globalVolume:
      typeof raw.globalVolume === 'number' ? raw.globalVolume : DEFAULT_SOUNDPAD_CLIENT.globalVolume,
    mutePanel: typeof raw.mutePanel === 'boolean' ? raw.mutePanel : DEFAULT_SOUNDPAD_CLIENT.mutePanel,
    muteLive: typeof raw.muteLive === 'boolean' ? raw.muteLive : DEFAULT_SOUNDPAD_CLIENT.muteLive,
    overlap: typeof raw.overlap === 'boolean' ? raw.overlap : DEFAULT_SOUNDPAD_CLIENT.overlap,
    eventMode: raw.eventMode === 'random' ? 'random' : DEFAULT_SOUNDPAD_CLIENT.eventMode,
    padColumns: Number(raw.padColumns) || DEFAULT_SOUNDPAD_CLIENT.padColumns,
    previewPadColumns: Math.min(
      4,
      Math.max(1, Number(raw.previewPadColumns) || DEFAULT_SOUNDPAD_CLIENT.previewPadColumns)
    ),
    squarePads: typeof raw.squarePads === 'boolean' ? raw.squarePads : DEFAULT_SOUNDPAD_CLIENT.squarePads,
  };
}

let appState = {
  activePhase: 1,
  settings: cloneSettings(DEFAULT_SETTINGS_CLIENT),
  soundpad: { ...cloneSoundpadSettings(DEFAULT_SOUNDPAD_CLIENT), items: [] },
  matches: [],
  phase2: { oitavas: [], quartas: [], semis: [] },
  phase3: {
    left: { player: '', team: '', logo: '' },
    right: { player: '', team: '', logo: '' },
    scoreLeft: null,
    scoreRight: null,
    winner: null,
    started: false,
    ended: false,
  },
  logos: [],
};

let draftSettings = cloneSettings(DEFAULT_SETTINGS_CLIENT);
let draftSoundpad = cloneSoundpadSettings(DEFAULT_SOUNDPAD_CLIENT);
let activeSettingsTab = 'geral';

// Filter & Phase 2 Round Tab state persisted in localStorage
const P1_FILTER_KEY = 'tabela_p1_filter';
const P2_ROUND_KEY = 'tabela_p2_round';
const P2_FILTER_KEY = 'tabela_p2_filter';

function readStoredChoice(key, allowed, fallback) {
  try {
    const val = localStorage.getItem(key);
    if (val && allowed.includes(val)) return val;
  } catch {}
  return fallback;
}

function saveStoredChoice(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch {}
}

let currentFilter = readStoredChoice(P1_FILTER_KEY, ['open', 'qualified', 'all'], 'open');
let currentPhase2Round = readStoredChoice(P2_ROUND_KEY, ['oitavas', 'quartas', 'semis'], 'oitavas');
let currentPhase2Filter = readStoredChoice(P2_FILTER_KEY, ['open', 'qualified', 'all'], 'open');
let searchQuery = '';
let p2SearchQuery = '';
let activeLogoTarget = null;

const phase1ViewEl = document.getElementById('phase1-view');
const phase2ViewEl = document.getElementById('phase2-view');
const phase3ViewEl = document.getElementById('phase3-view');
const phase4ViewEl = document.getElementById('phase4-view');
const matchesListEl = document.getElementById('matches-list');
const phase2SectionsEl = document.getElementById('phase2-sections');
const phase3CardWrapEl = document.getElementById('phase3-card-wrap');
const phase4CardWrapEl = document.getElementById('phase4-card-wrap');
const searchInputEl = document.getElementById('search-input');
const p2SearchInputEl = document.getElementById('p2-search-input');
const summaryStatsEl = document.getElementById('summary-stats');
const importPhase1Btn = document.getElementById('btn-import-phase1');
const importPhase2Btn = document.getElementById('btn-import-phase2');
const sseBadgeEl = document.getElementById('sse-badge');
const toastEl = document.getElementById('toast');
const settingsModal = document.getElementById('settings-modal');
const dirtyBadgeEl = document.getElementById('settings-dirty-badge');

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

async function apiJson(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Erro ${res.status}`);
  }
  return res.json();
}

async function patchMatch(matchId, patch) {
  try {
    appState = await apiJson(`/api/matches/${matchId}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
    renderAll();
  } catch (err) {
    showToast(err.message);
  }
}

async function patchPhase2Match(round, matchId, patch) {
  try {
    appState = await apiJson(`/api/phase2/${round}/${matchId}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
    renderAll();
  } catch (err) {
    showToast(err.message);
  }
}

async function patchPhase3(patch) {
  try {
    appState = await apiJson('/api/phase3', {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
    renderAll();
  } catch (err) {
    showToast(err.message);
  }
}

function preserveFocus(containerEl, renderFn) {
  const activeField = document.activeElement?.dataset?.field || null;
  const selStart = document.activeElement?.selectionStart ?? null;
  const selEnd = document.activeElement?.selectionEnd ?? null;

  renderFn();

  if (activeField) {
    const restored = containerEl.querySelector(`[data-field="${activeField}"]`);
    if (restored) {
      restored.focus();
      if (selStart !== null && typeof restored.setSelectionRange === 'function') {
        try {
          restored.setSelectionRange(selStart, selEnd);
        } catch {}
      }
    }
  }
}

function syncFilterControlsUI() {
  const totalP1 = appState.matches.length || 16;
  const closedP1 = appState.matches.filter((m) => Boolean(m.qualified || m.ended)).length;
  const openP1 = Math.max(0, totalP1 - closedP1);

  document.querySelectorAll('.pill[data-filter]').forEach((btn) => {
    const f = btn.dataset.filter;
    btn.classList.toggle('active', f === currentFilter);
    if (f === 'open') btn.textContent = `Em aberto (${openP1})`;
    else if (f === 'qualified') btn.textContent = `Classificados/Encerrados (${closedP1})`;
    else if (f === 'all') btn.textContent = `Todos (${totalP1})`;
  });

  // Phase 2 Round Tabs
  for (const rKey of ['oitavas', 'quartas', 'semis']) {
    const list = appState.phase2?.[rKey] || [];
    const decided = list.filter((m) => Boolean(m.winner || m.ended)).length;
    const countEl = document.getElementById(`p2-tab-count-${rKey}`);
    if (countEl) countEl.textContent = `${decided}/${list.length}`;
  }

  document.querySelectorAll('.p2-round-tab[data-round]').forEach((btn) => {
    const active = btn.dataset.round === currentPhase2Round;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  const activeRoundList = appState.phase2?.[currentPhase2Round] || [];
  const rTotal = activeRoundList.length;
  const rClosed = activeRoundList.filter((m) => Boolean(m.winner || m.ended)).length;
  const rOpen = Math.max(0, rTotal - rClosed);

  document.querySelectorAll('.p2-status-pill[data-p2-filter]').forEach((btn) => {
    const f = btn.dataset.p2Filter;
    btn.classList.toggle('active', f === currentPhase2Filter);
    if (f === 'open') btn.textContent = `Em aberto (${rOpen})`;
    else if (f === 'qualified') btn.textContent = `Classificados/Encerrados (${rClosed})`;
    else if (f === 'all') btn.textContent = `Todos (${rTotal})`;
  });
}

function updateSummary() {
  const qualifiedCount = appState.matches.filter((m) => m.qualified === 'left' || m.qualified === 'right').length;
  const totalGoals = appState.matches.reduce(
    (sum, m) => sum + (Number(m.scoreLeft) || 0) + (Number(m.scoreRight) || 0),
    0
  );
  summaryStatsEl.innerHTML = `<span>${qualifiedCount}/16 classificados</span><span>${totalGoals} gols</span>`;
  importPhase1Btn.textContent = `Puxar Classificados da Fase 1 (${qualifiedCount}/16)`;
  const semisWinners = (appState.phase2?.semis || []).filter(
    (m) => m.winner === 'top' || m.winner === 'bottom'
  ).length;
  importPhase2Btn.textContent = `Puxar Finalistas da Fase 2 (${semisWinners}/2)`;
  syncFilterControlsUI();
}

function matchesFilter(match) {
  const isClosed = Boolean(match.qualified || match.ended);
  if (currentFilter === 'open' && isClosed) return false;
  if (currentFilter === 'qualified' && !isClosed) return false;
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    const hay = [
      match.left.player,
      match.left.team,
      match.right.player,
      match.right.team,
    ]
      .join(' ')
      .toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

function buildSideBlock(match, side) {
  const data = match[side];
  const block = document.createElement('div');
  block.className = `side-block ${side}`;

  const logoBtn = document.createElement('button');
  logoBtn.type = 'button';
  logoBtn.className = 'logo-btn';
  logoBtn.title = 'Alterar logo do time';
  if (data.logo) {
    const img = document.createElement('img');
    img.src = data.logo;
    img.alt = data.team || 'Logo';
    logoBtn.append(img);
  } else {
    logoBtn.textContent = '+ Logo';
  }
  logoBtn.addEventListener('click', () => openLogoModal({ phase: 1, matchId: match.id, side }));

  const inputs = document.createElement('div');
  inputs.className = 'side-inputs';

  const playerInput = document.createElement('input');
  playerInput.type = 'text';
  playerInput.value = data.player;
  playerInput.placeholder = 'Nome do jogador';
  playerInput.dataset.field = `m-${match.id}-${side}-player`;

  const teamInput = document.createElement('input');
  teamInput.type = 'text';
  teamInput.className = 'input-team';
  teamInput.value = data.team;
  teamInput.placeholder = 'Nome do time';
  teamInput.dataset.field = `m-${match.id}-${side}-team`;

  let debounceTimer = null;
  const scheduleSave = () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      patchMatch(match.id, {
        [side]: { player: playerInput.value, team: teamInput.value },
      });
    }, 350);
  };

  playerInput.addEventListener('input', scheduleSave);
  teamInput.addEventListener('input', scheduleSave);
  playerInput.addEventListener('blur', () => {
    clearTimeout(debounceTimer);
    if (playerInput.value !== match[side].player) {
      patchMatch(match.id, { [side]: { player: playerInput.value } });
    }
  });
  teamInput.addEventListener('blur', () => {
    clearTimeout(debounceTimer);
    if (teamInput.value !== match[side].team) {
      patchMatch(match.id, { [side]: { team: teamInput.value } });
    }
  });

  inputs.append(playerInput, teamInput);
  block.append(logoBtn, inputs);
  return block;
}

function buildScoreControl(current, fieldKey, disabled, onChange) {
  const group = document.createElement('div');
  group.className = `score-group ${disabled ? 'disabled' : ''}`;

  const minusBtn = document.createElement('button');
  minusBtn.type = 'button';
  minusBtn.className = 'score-btn';
  minusBtn.textContent = '−';
  minusBtn.title = disabled ? 'Inicie o jogo para editar gols' : 'Diminuir gol';
  minusBtn.disabled = disabled;
  minusBtn.addEventListener('click', () => {
    if (disabled || current === null || current === undefined) return;
    onChange(current <= 0 ? null : current - 1);
  });

  const input = document.createElement('input');
  input.type = 'number';
  input.min = '0';
  input.className = 'score-input';
  input.placeholder = '–';
  input.disabled = disabled;
  input.value = current === null || current === undefined ? '' : String(current);
  input.dataset.field = fieldKey;
  input.addEventListener('change', () => {
    if (disabled) return;
    const val = input.value.trim();
    onChange(val === '' ? null : Math.max(0, parseInt(val, 10) || 0));
  });

  const plusBtn = document.createElement('button');
  plusBtn.type = 'button';
  plusBtn.className = 'score-btn';
  plusBtn.textContent = '+';
  plusBtn.title = disabled ? 'Inicie o jogo para editar gols' : 'Adicionar gol';
  plusBtn.disabled = disabled;
  plusBtn.addEventListener('click', () => {
    if (disabled) return;
    onChange(current === null || current === undefined ? 1 : current + 1);
  });

  group.append(minusBtn, input, plusBtn);
  return group;
}

function renderMatches() {
  preserveFocus(matchesListEl, () => {
    const frag = document.createDocumentFragment();
    const visible = appState.matches.filter(matchesFilter);

    if (visible.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'match-card';
      empty.textContent = 'Nenhum confronto encontrado para este filtro.';
      frag.append(empty);
    }

    for (const match of visible) {
      const isEnded = Boolean(match.ended || match.qualified);
      const card = document.createElement('article');
      card.className = `match-card ${match.qualified ? 'is-qualified' : ''}`;

      const header = document.createElement('div');
      header.className = 'match-header';

      const title = document.createElement('span');
      title.className = 'match-title';
      title.textContent = `Jogo ${String(match.id).padStart(2, '0')}`;

      const headerActions = document.createElement('div');
      headerActions.className = 'match-header-actions';

      const startBtn = document.createElement('button');
      startBtn.type = 'button';
      startBtn.className = `start-btn ${match.started ? 'started' : ''}`;
      startBtn.textContent = match.started ? '■ Encerrar jogo' : '▶ Iniciar jogo';
      startBtn.hidden = isEnded;
      startBtn.addEventListener('click', () => {
        if (isEnded) return;
        patchMatch(match.id, { started: !match.started });
      });

      const status = document.createElement('span');
      status.className = `match-status ${match.qualified ? 'qualified' : ''}`;
      status.textContent = match.qualified
        ? `Classificado: ${match[match.qualified].team || match[match.qualified].player || '—'}`
        : match.started
          ? 'Em andamento'
          : isEnded
            ? 'Encerrado'
            : 'A definir';
      headerActions.append(startBtn, status);
      header.append(title, headerActions);

      const grid = document.createElement('div');
      grid.className = 'match-grid';

      const leftBlock = buildSideBlock(match, 'left');

      const scoreboard = document.createElement('div');
      scoreboard.className = 'scoreboard';

      // Only lock scores before the match starts; keep unlocked during AND after ending
      const scoreLocked = !match.started && !isEnded;
      const scoreControls = document.createElement('div');
      scoreControls.className = 'score-controls';
      const xEl = document.createElement('span');
      xEl.className = 'score-x';
      xEl.textContent = '×';
      scoreControls.append(
        buildScoreControl(match.scoreLeft, `m-${match.id}-scoreLeft`, scoreLocked, (val) =>
          patchMatch(match.id, { scoreLeft: val })
        ),
        xEl,
        buildScoreControl(match.scoreRight, `m-${match.id}-scoreRight`, scoreLocked, (val) =>
          patchMatch(match.id, { scoreRight: val })
        )
      );

      const hasScores = match.scoreLeft !== null || match.scoreRight !== null;
      const resetScoreBtn = document.createElement('button');
      resetScoreBtn.type = 'button';
      resetScoreBtn.className = 'btn btn-ghost btn-sm';
      resetScoreBtn.textContent = 'Resetar placar';
      resetScoreBtn.disabled = !match.started && !isEnded && !hasScores;
      resetScoreBtn.addEventListener('click', () => {
        patchMatch(match.id, { resetScore: true });
      });

      scoreboard.append(scoreControls, resetScoreBtn);

      const rightBlock = buildSideBlock(match, 'right');
      grid.append(leftBlock, scoreboard, rightBlock);

      const qualifyBar = document.createElement('div');
      qualifyBar.className = 'qualify-bar';

      const qLeft = document.createElement('button');
      qLeft.type = 'button';
      qLeft.className = `qualify-btn ${match.qualified === 'left' ? 'active' : ''}`;
      qLeft.textContent = `Classificar ${match.left.player || 'Esquerda'}`;
      qLeft.addEventListener('click', () => {
        patchMatch(match.id, { qualified: match.qualified === 'left' ? null : 'left' });
      });

      const qClear = document.createElement('button');
      qClear.type = 'button';
      qClear.className = 'btn btn-ghost btn-sm';
      qClear.textContent = 'Limpar';
      qClear.addEventListener('click', () => {
        patchMatch(match.id, { qualified: null });
      });

      const qRight = document.createElement('button');
      qRight.type = 'button';
      qRight.className = `qualify-btn ${match.qualified === 'right' ? 'active' : ''}`;
      qRight.textContent = `Classificar ${match.right.player || 'Direita'}`;
      qRight.addEventListener('click', () => {
        patchMatch(match.id, { qualified: match.qualified === 'right' ? null : 'right' });
      });

      qualifyBar.append(qLeft, qClear, qRight);

      card.append(header, grid, qualifyBar);
      frag.append(card);
    }

    matchesListEl.replaceChildren(frag);
  });
}

const ROUND_META = [
  { key: 'oitavas', title: 'Oitavas de Final', sub: '8 jogos • 16 times', prefix: 'Oitavas', nextName: 'Quartas' },
  { key: 'quartas', title: 'Quartas de Final', sub: '4 jogos • 8 times', prefix: 'Quartas', nextName: 'Semifinal' },
  { key: 'semis', title: 'Semifinais', sub: '2 jogos • 4 times', prefix: 'Semifinal', nextName: null },
];

function buildPhase2SideBlock(round, match, side, visualPos) {
  const data = match[side] || { player: '', team: '', logo: '' };
  const block = document.createElement('div');
  block.className = `side-block ${visualPos}`;

  const logoBtn = document.createElement('button');
  logoBtn.type = 'button';
  logoBtn.className = 'logo-btn';
  logoBtn.title = 'Alterar logo do time';
  if (data.logo) {
    const img = document.createElement('img');
    img.src = data.logo;
    img.alt = data.team || 'Logo';
    logoBtn.append(img);
  } else {
    logoBtn.textContent = '+ Logo';
  }
  logoBtn.addEventListener('click', () => openLogoModal({ phase: 2, round, matchId: match.id, side }));

  const inputs = document.createElement('div');
  inputs.className = 'side-inputs';

  const playerInput = document.createElement('input');
  playerInput.type = 'text';
  playerInput.value = data.player;
  playerInput.placeholder = 'Nome do jogador';
  playerInput.dataset.field = `p2-${round}-${match.id}-${side}-player`;

  const teamInput = document.createElement('input');
  teamInput.type = 'text';
  teamInput.className = 'input-team';
  teamInput.value = data.team;
  teamInput.placeholder = 'Nome do time';
  teamInput.dataset.field = `p2-${round}-${match.id}-${side}-team`;

  let timer = null;
  const scheduleSave = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      patchPhase2Match(round, match.id, {
        [side]: { player: playerInput.value, team: teamInput.value },
      });
    }, 350);
  };

  playerInput.addEventListener('input', scheduleSave);
  teamInput.addEventListener('input', scheduleSave);
  playerInput.addEventListener('blur', () => {
    clearTimeout(timer);
    if (playerInput.value !== data.player) {
      patchPhase2Match(round, match.id, { [side]: { player: playerInput.value } });
    }
  });
  teamInput.addEventListener('blur', () => {
    clearTimeout(timer);
    if (teamInput.value !== data.team) {
      patchPhase2Match(round, match.id, { [side]: { team: teamInput.value } });
    }
  });

  inputs.append(playerInput, teamInput);
  block.append(logoBtn, inputs);
  return block;
}

function renderPhase2() {
  preserveFocus(phase2SectionsEl, () => {
    const frag = document.createDocumentFragment();
    const meta = ROUND_META.find((r) => r.key === currentPhase2Round) || ROUND_META[0];
    const list = appState.phase2?.[meta.key] || [];

    const section = document.createElement('section');
    const secHeader = document.createElement('div');
    secHeader.className = 'p2-section-header';
    secHeader.innerHTML = `<h2 class="p2-section-title">${meta.title}</h2><span class="p2-section-sub">${meta.sub}</span>`;

    const entries = list
      .map((match, idx) => ({ match, idx }))
      .filter(({ match }) => {
        const isClosed = Boolean(match.winner || match.ended);
        if (currentPhase2Filter === 'open' && isClosed) return false;
        if (currentPhase2Filter === 'qualified' && !isClosed) return false;
        if (p2SearchQuery) {
          const q = p2SearchQuery.toLowerCase();
          const hay = [
            match.top?.player,
            match.top?.team,
            match.bottom?.player,
            match.bottom?.team,
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

    const grid = document.createElement('div');
    grid.className = 'p2-grid';

    if (entries.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'match-card';
      empty.textContent = 'Nenhum confronto nesta etapa para o filtro selecionado.';
      grid.append(empty);
    }

    for (const { match, idx } of entries) {
      const isEnded = Boolean(match.ended || match.winner);
      const card = document.createElement('article');
      card.className = `match-card ${match.winner ? 'is-qualified' : ''}`;

      const header = document.createElement('div');
      header.className = 'match-header';

      const title = document.createElement('span');
      title.className = 'match-title';
      if (meta.nextName) {
        const targetIdx = Math.floor(idx / 2) + 1;
        title.textContent = `${meta.prefix} ${String(match.id).padStart(2, '0')} • → ${meta.nextName} ${String(targetIdx).padStart(2, '0')}`;
      } else {
        title.textContent = `${meta.prefix} ${String(match.id).padStart(2, '0')} • → Final`;
      }

      const headerActions = document.createElement('div');
      headerActions.className = 'match-header-actions';

      const startBtn = document.createElement('button');
      startBtn.type = 'button';
      startBtn.className = `start-btn ${match.started ? 'started' : ''}`;
      startBtn.textContent = match.started ? '■ Encerrar jogo' : '▶ Iniciar jogo';
      startBtn.hidden = isEnded;
      startBtn.addEventListener('click', () => {
        if (isEnded) return;
        patchPhase2Match(meta.key, match.id, { started: !match.started });
      });

      const status = document.createElement('span');
      status.className = `match-status ${match.winner ? 'qualified' : ''}`;
      status.textContent = match.winner
        ? `Avançou: ${match[match.winner]?.team || match[match.winner]?.player || '—'}`
        : match.started
          ? 'Em andamento'
          : isEnded
            ? 'Encerrado'
            : 'A definir';
      headerActions.append(startBtn, status);
      header.append(title, headerActions);

      const matchGrid = document.createElement('div');
      matchGrid.className = 'match-grid';

      const leftBlock = buildPhase2SideBlock(meta.key, match, 'top', 'left');

      const scoreboard = document.createElement('div');
      scoreboard.className = 'scoreboard';

      const scoreLocked = !match.started && !isEnded;
      const scoreControls = document.createElement('div');
      scoreControls.className = 'score-controls';
      const xEl = document.createElement('span');
      xEl.className = 'score-x';
      xEl.textContent = '×';
      scoreControls.append(
        buildScoreControl(match.scoreTop, `p2-${meta.key}-${match.id}-scoreTop`, scoreLocked, (val) =>
          patchPhase2Match(meta.key, match.id, { scoreTop: val })
        ),
        xEl,
        buildScoreControl(match.scoreBottom, `p2-${meta.key}-${match.id}-scoreBottom`, scoreLocked, (val) =>
          patchPhase2Match(meta.key, match.id, { scoreBottom: val })
        )
      );

      const hasScores = match.scoreTop !== null || match.scoreBottom !== null;
      const resetScoreBtn = document.createElement('button');
      resetScoreBtn.type = 'button';
      resetScoreBtn.className = 'btn btn-ghost btn-sm';
      resetScoreBtn.textContent = 'Resetar placar';
      resetScoreBtn.disabled = !match.started && !isEnded && !hasScores;
      resetScoreBtn.addEventListener('click', () => {
        patchPhase2Match(meta.key, match.id, { resetScore: true });
      });

      scoreboard.append(scoreControls, resetScoreBtn);

      const rightBlock = buildPhase2SideBlock(meta.key, match, 'bottom', 'right');
      matchGrid.append(leftBlock, scoreboard, rightBlock);

      const qualifyBar = document.createElement('div');
      qualifyBar.className = 'qualify-bar';

      const qTop = document.createElement('button');
      qTop.type = 'button';
      qTop.className = `qualify-btn ${match.winner === 'top' ? 'active' : ''}`;
      qTop.textContent = `Avançar ${match.top?.team || match.top?.player || 'Topo'}`;
      qTop.addEventListener('click', () => {
        patchPhase2Match(meta.key, match.id, { winner: match.winner === 'top' ? null : 'top' });
      });

      const qClear = document.createElement('button');
      qClear.type = 'button';
      qClear.className = 'btn btn-ghost btn-sm';
      qClear.textContent = 'Limpar';
      qClear.addEventListener('click', () => {
        patchPhase2Match(meta.key, match.id, { winner: null });
      });

      const qBottom = document.createElement('button');
      qBottom.type = 'button';
      qBottom.className = `qualify-btn ${match.winner === 'bottom' ? 'active' : ''}`;
      qBottom.textContent = `Avançar ${match.bottom?.team || match.bottom?.player || 'Baixo'}`;
      qBottom.addEventListener('click', () => {
        patchPhase2Match(meta.key, match.id, { winner: match.winner === 'bottom' ? null : 'bottom' });
      });

      qualifyBar.append(qTop, qClear, qBottom);

      card.append(header, matchGrid, qualifyBar);
      grid.append(card);
    }

    section.append(secHeader, grid);
    frag.append(section);
    phase2SectionsEl.replaceChildren(frag);
  });
}

function buildPhase3SideBlock(m, side) {
  const data = m[side] || { player: '', team: '', logo: '' };
  const block = document.createElement('div');
  block.className = `side-block ${side}`;

  const logoBtn = document.createElement('button');
  logoBtn.type = 'button';
  logoBtn.className = 'logo-btn';
  logoBtn.title = 'Alterar logo do time';
  if (data.logo) {
    const img = document.createElement('img');
    img.src = data.logo;
    img.alt = data.team || 'Logo';
    logoBtn.append(img);
  } else {
    logoBtn.textContent = '+ Logo';
  }
  logoBtn.addEventListener('click', () => openLogoModal({ phase: 3, side }));

  const inputs = document.createElement('div');
  inputs.className = 'side-inputs';

  const playerInput = document.createElement('input');
  playerInput.type = 'text';
  playerInput.value = data.player;
  playerInput.placeholder = 'Nome do jogador';
  playerInput.dataset.field = `p3-${side}-player`;

  const teamInput = document.createElement('input');
  teamInput.type = 'text';
  teamInput.className = 'input-team';
  teamInput.value = data.team;
  teamInput.placeholder = 'Nome do time';
  teamInput.dataset.field = `p3-${side}-team`;

  let timer = null;
  const scheduleSave = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      patchPhase3({ [side]: { player: playerInput.value, team: teamInput.value } });
    }, 350);
  };

  playerInput.addEventListener('input', scheduleSave);
  teamInput.addEventListener('input', scheduleSave);
  playerInput.addEventListener('blur', () => {
    clearTimeout(timer);
    if (playerInput.value !== data.player) patchPhase3({ [side]: { player: playerInput.value } });
  });
  teamInput.addEventListener('blur', () => {
    clearTimeout(timer);
    if (teamInput.value !== data.team) patchPhase3({ [side]: { team: teamInput.value } });
  });

  inputs.append(playerInput, teamInput);
  block.append(logoBtn, inputs);
  return block;
}

function renderPhase3() {
  preserveFocus(phase3CardWrapEl, () => {
    const m = appState.phase3 || {
      left: { player: '', team: '', logo: '' },
      right: { player: '', team: '', logo: '' },
      scoreLeft: null,
      scoreRight: null,
      winner: null,
      started: false,
      ended: false,
    };

    const isEnded = Boolean(m.ended || m.winner);
    const card = document.createElement('article');
    card.className = `match-card ${m.winner ? 'is-qualified' : ''}`;

    const header = document.createElement('div');
    header.className = 'match-header';

    const title = document.createElement('span');
    title.className = 'match-title';
    title.textContent = 'Final • Copa Bomba Patch';

    const headerActions = document.createElement('div');
    headerActions.className = 'match-header-actions';

    const startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.className = `start-btn ${m.started ? 'started' : ''}`;
    startBtn.textContent = m.started ? '■ Encerrar jogo' : '▶ Iniciar jogo';
    startBtn.hidden = isEnded;
    startBtn.addEventListener('click', () => {
      if (isEnded) return;
      patchPhase3({ started: !m.started });
    });

    const status = document.createElement('span');
    status.className = `match-status ${m.winner ? 'qualified' : ''}`;
    status.textContent = m.winner
      ? `Campeão: ${m[m.winner]?.team || m[m.winner]?.player || '—'}`
      : m.started
        ? 'Em andamento'
        : isEnded
          ? 'Encerrado'
          : 'A definir';
    headerActions.append(startBtn, status);
    header.append(title, headerActions);

    const grid = document.createElement('div');
    grid.className = 'match-grid';

    const leftBlock = buildPhase3SideBlock(m, 'left');

    const scoreboard = document.createElement('div');
    scoreboard.className = 'scoreboard';
    const scoreLocked = !m.started && !isEnded;

    const scoreControls = document.createElement('div');
    scoreControls.className = 'score-controls';
    const xEl = document.createElement('span');
    xEl.className = 'score-x';
    xEl.textContent = '×';
    scoreControls.append(
      buildScoreControl(m.scoreLeft, 'p3-scoreLeft', scoreLocked, (val) =>
        patchPhase3({ scoreLeft: val })
      ),
      xEl,
      buildScoreControl(m.scoreRight, 'p3-scoreRight', scoreLocked, (val) =>
        patchPhase3({ scoreRight: val })
      )
    );

    const hasScores = m.scoreLeft !== null || m.scoreRight !== null;
    const resetScoreBtn = document.createElement('button');
    resetScoreBtn.type = 'button';
    resetScoreBtn.className = 'btn btn-ghost btn-sm';
    resetScoreBtn.textContent = 'Resetar placar';
    resetScoreBtn.disabled = !m.started && !isEnded && !hasScores;
    resetScoreBtn.addEventListener('click', () => {
      patchPhase3({ resetScore: true });
    });

    scoreboard.append(scoreControls, resetScoreBtn);
    const rightBlock = buildPhase3SideBlock(m, 'right');
    grid.append(leftBlock, scoreboard, rightBlock);

    const qualifyBar = document.createElement('div');
    qualifyBar.className = 'qualify-bar';

    const qLeft = document.createElement('button');
    qLeft.type = 'button';
    qLeft.className = `qualify-btn ${m.winner === 'left' ? 'active' : ''}`;
    qLeft.textContent = `Campeão ${m.left?.team || m.left?.player || 'Esquerda'}`;
    qLeft.addEventListener('click', () => {
      patchPhase3({ winner: m.winner === 'left' ? null : 'left' });
    });

    const qClear = document.createElement('button');
    qClear.type = 'button';
    qClear.className = 'btn btn-ghost btn-sm';
    qClear.textContent = 'Limpar';
    qClear.addEventListener('click', () => {
      patchPhase3({ winner: null });
    });

    const qRight = document.createElement('button');
    qRight.type = 'button';
    qRight.className = `qualify-btn ${m.winner === 'right' ? 'active' : ''}`;
    qRight.textContent = `Campeão ${m.right?.team || m.right?.player || 'Direita'}`;
    qRight.addEventListener('click', () => {
      patchPhase3({ winner: m.winner === 'right' ? null : 'right' });
    });

    qualifyBar.append(qLeft, qClear, qRight);
    card.append(header, grid, qualifyBar);
    phase3CardWrapEl.replaceChildren(card);
  });
}

function renderPhase4() {
  if (!phase4CardWrapEl) return;
  const p3 = appState.phase3 || {};
  const winner = p3.winner === 'left' || p3.winner === 'right' ? p3[p3.winner] : null;
  const card = document.createElement('div');
  card.className = 'p4-summary-card';

  const badge = document.createElement('span');
  badge.className = 'p4-summary-badge';
  badge.textContent = winner ? 'Grande Campeão Definido' : 'Aguardando Vencedor da Final';
  card.append(badge);

  if (winner?.logo) {
    const img = document.createElement('img');
    img.className = 'p4-summary-logo';
    img.src = winner.logo;
    img.alt = winner.team || 'Campeão';
    card.append(img);
  }

  const teamEl = document.createElement('h3');
  teamEl.className = 'p4-summary-team';
  teamEl.textContent = winner?.team || 'Nenhum campeão definido';

  const playerEl = document.createElement('p');
  playerEl.className = 'p4-summary-player';
  playerEl.textContent = winner?.player
    ? `Jogador: ${winner.player}`
    : 'Vá na aba Final (2) e clique no botão de Campeão para preencher esta tela automaticamente.';

  const actions = document.createElement('div');
  actions.className = 'p4-summary-actions';

  if (!winner) {
    const goFinalBtn = document.createElement('button');
    goFinalBtn.type = 'button';
    goFinalBtn.className = 'btn btn-primary';
    goFinalBtn.textContent = 'Ir para a Final (2)';
    goFinalBtn.addEventListener('click', () => {
      document.querySelector('.phase-btn[data-phase="3"]')?.click();
    });
    actions.append(goFinalBtn);
  } else {
    const replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = 'btn btn-primary';
    replayBtn.textContent = 'Reexecutar Entrada & Confetes';
    replayBtn.addEventListener('click', async () => {
      try {
        await apiJson('/api/phase4/replay', { method: 'POST' });
        showToast('Entrada e confetes reexecutados no OBS!');
      } catch (err) {
        showToast(err.message);
      }
    });
    actions.append(replayBtn);
  }

  card.append(teamEl, playerEl, actions);
  phase4CardWrapEl.replaceChildren(card);
}

function renderPhaseSwitcher() {
  const p = Number(appState.activePhase);
  const phase = p === 2 || p === 3 || p === 4 ? p : 1;
  document.querySelectorAll('.phase-btn').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.phase) === phase);
  });
  phase1ViewEl.hidden = phase !== 1;
  phase2ViewEl.hidden = phase !== 2;
  phase3ViewEl.hidden = phase !== 3;
  if (phase4ViewEl) phase4ViewEl.hidden = phase !== 4;
}

function syncSettingsUI(sourceSettings = draftSettings) {
  const s = cloneSettings(sourceSettings);

  // Tab 1: Geral & Overlay
  document.getElementById('setting-dim-eliminated').checked = s.dimEliminated;
  const elimPct = Math.round(s.eliminatedOpacity * 100);
  document.getElementById('setting-eliminated-opacity').value = String(elimPct);
  document.getElementById('eliminated-opacity-label').textContent = `${elimPct}%`;
  document.getElementById('setting-show-team').checked = s.showTeamInQualified;

  document.getElementById('setting-player-color').value = s.playerColor;
  document.getElementById('player-color-hex').textContent = s.playerColor;

  document.getElementById('setting-logo-size').value = String(s.logoSize);
  document.getElementById('logo-size-label').textContent = `${s.logoSize} px`;

  // Tab 2: Animações
  document.getElementById('setting-confetti-enabled').checked = s.confettiEnabled;
  document.getElementById('setting-confetti-count').value = String(s.confettiCount);
  document.getElementById('confetti-count-label').textContent = String(s.confettiCount);
  document.getElementById('setting-loading-enabled').checked = s.loadingEnabled;
  document.getElementById('setting-loading-duration').value = String(s.loadingDuration);
  document.getElementById('loading-duration-label').textContent = `${s.loadingDuration.toFixed(1)} s`;
  document.getElementById('setting-start-flash').checked = s.startFlashEnabled;
  document.getElementById('setting-goal-anim').checked = s.goalAnimEnabled;

  document.getElementById('setting-goal-color').value = s.goalColor;
  document.getElementById('goal-color-hex').textContent = s.goalColor;

  document.getElementById('setting-damage-color').value = s.damageColor;
  document.getElementById('damage-color-hex').textContent = s.damageColor;

  // Tab 3: Áudio
  document.getElementById('setting-sound-enabled').checked = s.soundEnabled;
  const soundUrl = s.soundUrl || '';
  const soundName = soundUrl ? decodeURIComponent(soundUrl.split('/').pop()) : 'Nenhum som enviado';
  document.getElementById('sound-filename').textContent = soundName;
  const volPct = Math.round(s.soundVolume * 100);
  document.getElementById('setting-sound-volume').value = String(volPct);
  document.getElementById('sound-volume-label').textContent = `${volPct}%`;

  // Tab 4: Transição
  const tr = s.transition;
  document.getElementById('setting-tr-enabled').checked = tr.enabled;
  document.getElementById('setting-tr-logo').checked = tr.logo;
  document.getElementById('setting-tr-duration').value = String(tr.duration);
  document.getElementById('tr-duration-label').textContent = `${tr.duration.toFixed(2)} s`;
  document.getElementById('setting-tr-hold').value = String(tr.hold);
  document.getElementById('tr-hold-label').textContent = `${tr.hold.toFixed(2)} s`;
  document.getElementById('setting-tr-wave').value = String(tr.wave);
  document.getElementById('tr-wave-label').textContent = `${tr.wave}%`;
  document.getElementById('setting-tr-fade').value = String(tr.fadeEdge);
  document.getElementById('tr-fade-label').textContent = `${tr.fadeEdge.toFixed(2)} s`;
  document.getElementById('setting-tr-direction').value = tr.direction;

  // Tab 5: Escudos 3D (Tuning)
  const b3d = s.badge3d;
  document.getElementById('setting-b3d-autostars').checked = b3d.autoStars;
  document.getElementById('setting-b3d-shade').value = String(b3d.shade);
  document.getElementById('b3d-shade-label').textContent = `${b3d.shade}%`;
  document.getElementById('setting-b3d-amp').value = String(b3d.amp);
  document.getElementById('b3d-amp-label').textContent = `${b3d.amp}°`;
  document.getElementById('setting-b3d-period').value = String(b3d.period);
  document.getElementById('b3d-period-label').textContent = `${b3d.period.toFixed(1)} s`;
  document.getElementById('setting-b3d-duration').value = String(b3d.duration);
  document.getElementById('b3d-duration-label').textContent = `${b3d.duration.toFixed(2)} s`;
  document.getElementById('setting-b3d-ease').value = b3d.ease;
  document.getElementById('setting-b3d-depth').value = String(b3d.depth);
  document.getElementById('b3d-depth-label').textContent = `${b3d.depth}%`;
  document.getElementById('setting-b3d-shine').value = String(b3d.shine);
  document.getElementById('b3d-shine-label').textContent = `${b3d.shine}%`;
  document.getElementById('setting-b3d-size').value = String(b3d.size);
  document.getElementById('b3d-size-label').textContent = `${b3d.size}%`;

  // Sub-tabs 2F/2G/2H: Campeão (Escudo 3D, Logo 3D, Confetes)
  const ch = s.champion || cloneChampionSettings();
  const cb = ch.badge3d;
  document.getElementById('setting-cb3d-autostars').checked = cb.autoStars;
  document.getElementById('setting-cb3d-shade').value = String(cb.shade);
  document.getElementById('cb3d-shade-label').textContent = `${cb.shade}%`;
  document.getElementById('setting-cb3d-amp').value = String(cb.amp);
  document.getElementById('cb3d-amp-label').textContent = `${cb.amp}°`;
  document.getElementById('setting-cb3d-period').value = String(cb.period);
  document.getElementById('cb3d-period-label').textContent = `${cb.period.toFixed(1)} s`;
  document.getElementById('setting-cb3d-count').value = String(cb.count);
  document.getElementById('cb3d-count-label').textContent = `${cb.count}×`;
  document.getElementById('setting-cb3d-duration').value = String(cb.duration);
  document.getElementById('cb3d-duration-label').textContent = `${cb.duration.toFixed(2)} s`;
  document.getElementById('setting-cb3d-ease').value = cb.ease;
  document.getElementById('setting-cb3d-depth').value = String(cb.depth);
  document.getElementById('cb3d-depth-label').textContent = `${cb.depth}%`;
  document.getElementById('setting-cb3d-shine').value = String(cb.shine);
  document.getElementById('cb3d-shine-label').textContent = `${cb.shine}%`;
  document.getElementById('setting-cb3d-size').value = String(cb.size);
  document.getElementById('cb3d-size-label').textContent = `${cb.size}%`;
  document.getElementById('setting-cb3d-posx').value = String(cb.posX);
  document.getElementById('cb3d-posx-label').textContent = `${cb.posX}%`;
  document.getElementById('setting-cb3d-posy').value = String(cb.posY);
  document.getElementById('cb3d-posy-label').textContent = `${cb.posY} px`;
  document.getElementById('setting-cb3d-namey').value = String(cb.namePosY);
  document.getElementById('cb3d-namey-label').textContent = `${cb.namePosY} px`;
  document.getElementById('setting-cb3d-teamsize').value = String(cb.teamFontSize);
  document.getElementById('cb3d-teamsize-label').textContent = `${cb.teamFontSize} px`;
  document.getElementById('setting-cb3d-playersize').value = String(cb.playerFontSize);
  document.getElementById('cb3d-playersize-label').textContent = `${cb.playerFontSize} px`;

  const cl = ch.logo3d;
  document.getElementById('setting-cl3d-drop').value = String(cl.dropDuration);
  document.getElementById('cl3d-drop-label').textContent = `${cl.dropDuration.toFixed(1)} s`;
  document.getElementById('setting-cl3d-amp').value = String(cl.amp);
  document.getElementById('cl3d-amp-label').textContent = `${cl.amp}°`;
  document.getElementById('setting-cl3d-period').value = String(cl.period);
  document.getElementById('cl3d-period-label').textContent = `${cl.period.toFixed(1)} s`;
  document.getElementById('setting-cl3d-depth').value = String(cl.depth);
  document.getElementById('cl3d-depth-label').textContent = `${cl.depth}%`;
  document.getElementById('setting-cl3d-shade').value = String(cl.shade);
  document.getElementById('cl3d-shade-label').textContent = `${cl.shade}%`;
  document.getElementById('setting-cl3d-shine').value = String(cl.shine);
  document.getElementById('cl3d-shine-label').textContent = `${cl.shine}%`;
  document.getElementById('setting-cl3d-size').value = String(cl.size);
  document.getElementById('cl3d-size-label').textContent = `${cl.size}%`;
  document.getElementById('setting-cl3d-posx').value = String(cl.posX);
  document.getElementById('cl3d-posx-label').textContent = `${cl.posX}%`;
  document.getElementById('setting-cl3d-posy').value = String(cl.posY);
  document.getElementById('cl3d-posy-label').textContent = `${cl.posY} px`;

  const bb = ch.burstBehind;
  document.getElementById('setting-cf-burst-enabled').checked = bb.enabled;
  document.getElementById('setting-cf-burst-loop').checked = bb.loop;
  document.getElementById('setting-cf-burst-interval').value = String(bb.intervalMs);
  document.getElementById('cf-burst-interval-label').textContent = `${(bb.intervalMs / 1000).toFixed(2)} s`;
  document.getElementById('setting-cf-burst-dur').value = String(bb.duration);
  document.getElementById('cf-burst-dur-label').textContent = `${bb.duration} s`;
  document.getElementById('setting-cf-burst-cmin').value = String(bb.countMin);
  document.getElementById('setting-cf-burst-cmax').value = String(bb.countMax);
  document.getElementById('cf-burst-count-label').textContent = `${bb.countMin}–${bb.countMax}`;
  const yPct = Math.round(bb.originY * 100);
  document.getElementById('setting-cf-burst-y').value = String(yPct);
  document.getElementById('cf-burst-y-label').textContent = `${yPct}%`;
  const xPct = Math.round((bb.originX ?? 0.5) * 100);
  document.getElementById('setting-cf-burst-x').value = String(xPct);
  document.getElementById('cf-burst-x-label').textContent = `${xPct}%`;
  document.getElementById('setting-cf-burst-scalar').value = String(bb.scalar ?? 2.1);
  document.getElementById('cf-burst-scalar-label').textContent = `${Number(bb.scalar ?? 2.1).toFixed(1)}×`;

  const sc = ch.sideCannons;
  document.getElementById('setting-cf-cannons-enabled').checked = sc.enabled;
  document.getElementById('setting-cf-cannons-loop').checked = sc.loop;
  document.getElementById('setting-cf-cannons-dur').value = String(sc.duration);
  document.getElementById('cf-cannons-dur-label').textContent = `${sc.duration} s`;
  document.getElementById('setting-cf-cannons-count').value = String(sc.particleCount);
  document.getElementById('cf-cannons-count-label').textContent = String(sc.particleCount);
  document.getElementById('setting-cf-cannons-angle').value = String(sc.angle);
  document.getElementById('cf-cannons-angle-label').textContent = `${sc.angle}°`;
  document.getElementById('setting-cf-cannons-spread').value = String(sc.spread);
  document.getElementById('cf-cannons-spread-label').textContent = `${sc.spread}°`;
  const scYPct = Math.round((sc.originY ?? 0.65) * 100);
  document.getElementById('setting-cf-cannons-y').value = String(scYPct);
  document.getElementById('cf-cannons-y-label').textContent = `${scYPct}%`;
  const scXPct = Math.round((sc.originX ?? 0) * 100);
  document.getElementById('setting-cf-cannons-x').value = String(scXPct);
  document.getElementById('cf-cannons-x-label').textContent = `${scXPct}%`;
  document.getElementById('setting-cf-cannons-scalar').value = String(sc.scalar ?? 2.0);
  document.getElementById('cf-cannons-scalar-label').textContent = `${Number(sc.scalar ?? 2.0).toFixed(1)}×`;
  document.getElementById('setting-cf-cannons-c1').value = sc.color1;
  document.getElementById('cf-cannons-c1-hex').textContent = sc.color1;
  document.getElementById('setting-cf-cannons-c2').value = sc.color2;
  document.getElementById('cf-cannons-c2-hex').textContent = sc.color2;

  const rr = ch.rainRibbons;
  document.getElementById('setting-cf-rain-enabled').checked = rr.enabled;
  document.getElementById('setting-cf-ribbons-enabled').checked = rr.ribbonsEnabled;
  document.getElementById('setting-cf-rain-loop').checked = rr.loop;
  document.getElementById('setting-cf-rain-dur').value = String(rr.duration);
  document.getElementById('cf-rain-dur-label').textContent = `${rr.duration} s`;
  document.getElementById('setting-cf-rain-count').value = String(rr.particleCount);
  document.getElementById('cf-rain-count-label').textContent = String(rr.particleCount);
  document.getElementById('setting-cf-rain-gravity').value = String(rr.gravity);
  document.getElementById('cf-rain-gravity-label').textContent = rr.gravity.toFixed(1);
  document.getElementById('setting-cf-ribbon-int').value = String(rr.ribbonInterval);
  document.getElementById('cf-ribbon-int-label').textContent = `${rr.ribbonInterval.toFixed(1)} s`;
  document.getElementById('setting-cf-ribbon-delay').value = String(rr.ribbonDelay);
  document.getElementById('cf-ribbon-delay-label').textContent = `${rr.ribbonDelay.toFixed(1)} s`;
  document.getElementById('setting-cf-rain-spread').value = String(rr.spread);
  document.getElementById('cf-rain-spread-label').textContent = `${rr.spread}°`;
  updateCfPreviewMarkers();
  const rrYPct = Math.round((rr.originY ?? 0) * 100);
  document.getElementById('setting-cf-rain-y').value = String(rrYPct);
  document.getElementById('cf-rain-y-label').textContent = `${rrYPct}%`;
  document.getElementById('setting-cf-rain-scalar').value = String(rr.scalar ?? 2.0);
  document.getElementById('cf-rain-scalar-label').textContent = `${Number(rr.scalar ?? 2.0).toFixed(1)}×`;
  for (let i = 0; i < 4; i++) {
    const el = document.getElementById(`setting-cf-rain-c${i}`);
    if (el) el.value = rr.colors[i] || DEFAULT_CHAMPION_CLIENT.rainRibbons.colors[i];
  }

  // Tab 4 (top-level): Soundpad
  const sp = cloneSoundpadSettings(draftSoundpad);
  document.getElementById('setting-sp-enabled-panel').checked = sp.enabledInPanel;
  document.getElementById('setting-sp-overlap').checked = sp.overlap;
  const spVolPct = Math.round(sp.globalVolume * 100);
  document.getElementById('setting-sp-global-volume').value = String(spVolPct);
  document.getElementById('sp-cfg-volume-label').textContent = `${spVolPct}%`;
  document.getElementById('setting-sp-mute-panel').checked = sp.mutePanel;
  document.getElementById('setting-sp-mute-live').checked = sp.muteLive;
  document.getElementById('setting-sp-event-mode').value = sp.eventMode;
  document.getElementById('setting-sp-square-pads').checked = sp.squarePads;
  document.getElementById('setting-sp-preview-columns').value = String(sp.previewPadColumns);
  document.getElementById('setting-sp-columns').value = String(sp.padColumns);

  syncGolPreviewColors();
}

function isDraftDirty() {
  const settingsChanged =
    JSON.stringify(cloneSettings(draftSettings)) !== JSON.stringify(cloneSettings(appState.settings));
  const soundpadChanged =
    JSON.stringify(cloneSoundpadSettings(draftSoundpad)) !==
    JSON.stringify(cloneSoundpadSettings(appState.soundpad));
  return settingsChanged || soundpadChanged;
}

const applySettingsBtn = document.getElementById('btn-settings-apply');
function updateDirtyBadge() {
  const dirty = isDraftDirty();
  if (dirtyBadgeEl) dirtyBadgeEl.hidden = !dirty;
  if (applySettingsBtn) applySettingsBtn.hidden = !dirty;
}

function renderAll() {
  renderPhaseSwitcher();
  updateSummary();
  renderMatches();
  renderPhase2();
  renderPhase3();
  renderPhase4();
  renderLogoGallery();
  renderSoundpad();
  populateBadgePreviewSelect();
  if (settingsModal.hidden) {
    draftSettings = cloneSettings(appState.settings);
    draftSoundpad = cloneSoundpadSettings(appState.soundpad);
    syncSettingsUI(draftSettings);
    updateDirtyBadge();
  }
}

// Phase Switcher
document.querySelectorAll('.phase-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const phase = Number(btn.dataset.phase);
    try {
      appState = await apiJson('/api/phase', {
        method: 'PATCH',
        body: JSON.stringify({ phase }),
      });
      renderAll();
      showToast(`Fase ${phase} ativada no painel e no OBS!`);
    } catch (err) {
      showToast(err.message);
    }
  });
});

// Phase 1 Filters & Search
searchInputEl.addEventListener('input', () => {
  searchQuery = searchInputEl.value.trim();
  renderMatches();
});

p2SearchInputEl?.addEventListener('input', () => {
  p2SearchQuery = p2SearchInputEl.value.trim();
  renderPhase2();
});

document.querySelectorAll('.pill[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    saveStoredChoice(P1_FILTER_KEY, currentFilter);
    syncFilterControlsUI();
    renderMatches();
  });
});

// Phase 2 Round Tabs & Per-Round Status Filters
document.querySelectorAll('.p2-round-tab[data-round]').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentPhase2Round = btn.dataset.round;
    saveStoredChoice(P2_ROUND_KEY, currentPhase2Round);
    syncFilterControlsUI();
    renderPhase2();
  });
});

document.querySelectorAll('.p2-status-pill[data-p2-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentPhase2Filter = btn.dataset.p2Filter;
    saveStoredChoice(P2_FILTER_KEY, currentPhase2Filter);
    syncFilterControlsUI();
    renderPhase2();
  });
});

importPhase1Btn.addEventListener('click', async () => {
  const hasAny = (appState.phase2?.oitavas || []).some(
    (m) => m.top?.team || m.top?.player || m.bottom?.team || m.bottom?.player
  );
  if (hasAny && !confirm('Substituir os confrontos atuais da Fase 2 pelos classificados da Fase 1?')) {
    return;
  }
  try {
    appState = await apiJson('/api/phase2/import-from-phase1', { method: 'POST' });
    renderAll();
    showToast('Classificados importados para as Oitavas!');
  } catch (err) {
    showToast(err.message);
  }
});

document.getElementById('btn-reset-phase2').addEventListener('click', async () => {
  if (!confirm('Limpar todos os times, placares e vencedores da Fase 2?')) return;
  try {
    appState = await apiJson('/api/phase2/reset', { method: 'POST' });
    renderAll();
    showToast('Fase 2 limpa!');
  } catch (err) {
    showToast(err.message);
  }
});

importPhase2Btn.addEventListener('click', async () => {
  const p3 = appState.phase3 || {};
  const hasAny = p3.left?.team || p3.left?.player || p3.right?.team || p3.right?.player;
  if (hasAny && !confirm('Substituir os times atuais da Final pelos vencedores das Semifinais?')) {
    return;
  }
  try {
    appState = await apiJson('/api/phase3/import-from-phase2', { method: 'POST' });
    renderAll();
    showToast('Finalistas importados das Semifinais!');
  } catch (err) {
    showToast(err.message);
  }
});

document.getElementById('btn-reset-phase3').addEventListener('click', async () => {
  if (!confirm('Limpar os times, placar e campeão da Final?')) return;
  try {
    appState = await apiJson('/api/phase3/reset', { method: 'POST' });
    renderAll();
    showToast('Final limpa!');
  } catch (err) {
    showToast(err.message);
  }
});

document.getElementById('btn-phase4-replay')?.addEventListener('click', async () => {
  try {
    await apiJson('/api/phase4/replay', { method: 'POST' });
    showToast('Entrada e confetes reexecutados no OBS!');
  } catch (err) {
    showToast(err.message);
  }
});

document.getElementById('btn-phase4-open-cfg')?.addEventListener('click', () => {
  draftSettings = cloneSettings(appState.settings);
  draftSoundpad = cloneSoundpadSettings(appState.soundpad);
  syncSettingsUI(draftSettings);
  updateDirtyBadge();
  populateBadgePreviewSelect();
  settingsModal.hidden = false;
  activateSettingsTab('anim-champ-confetti');
});

// Topbar actions
document.getElementById('btn-copy-obs').addEventListener('click', async () => {
  const url = `${window.location.origin}/`;
  try {
    await navigator.clipboard.writeText(url);
    showToast(`URL copiada: ${url}`);
  } catch {
    showToast(`URL do OBS: ${url}`);
  }
});

const PREVIEW_STORAGE_KEY = 'tabela_preview_open';
const previewDrawer = document.getElementById('preview-drawer');
const previewIframe = document.getElementById('preview-iframe');
const previewToggleBtn = document.getElementById('btn-toggle-preview');

function setPreviewOpen(open) {
  previewDrawer.hidden = !open;
  previewToggleBtn.classList.toggle('active', open);
  if (open && !previewIframe.src) {
    previewIframe.src = '/?noLoading=1&preview=1';
  }
  try {
    localStorage.setItem(PREVIEW_STORAGE_KEY, open ? '1' : '0');
  } catch {}
  renderSoundpad();
}

try {
  if (localStorage.getItem(PREVIEW_STORAGE_KEY) === '1') {
    setPreviewOpen(true);
  }
} catch {}

previewToggleBtn.addEventListener('click', () => {
  setPreviewOpen(previewDrawer.hidden);
});
document.getElementById('btn-close-preview').addEventListener('click', () => {
  setPreviewOpen(false);
});

// Modal helpers
function closeSettingsAndDiscard() {
  stopPreviewLoops();
  draftSettings = cloneSettings(appState.settings);
  draftSoundpad = cloneSoundpadSettings(appState.soundpad);
  syncSettingsUI(draftSettings);
  updateDirtyBadge();
  settingsModal.hidden = true;
}

function closeModal(id) {
  if (id === 'settings-modal') {
    closeSettingsAndDiscard();
    return;
  }
  if (id === 'soundpad-modal') {
    stopSpTrimmerPreview(true);
  }
  document.getElementById(id).hidden = true;
}

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeModal(backdrop.id);
    }
  });
});

// Logo Modal (supports Phase 1, Phase 2 & Final)
const logoModal = document.getElementById('logo-modal');
const logoDropzone = document.getElementById('logo-dropzone');
const logoFileInput = document.getElementById('logo-file-input');
const logoUrlInput = document.getElementById('logo-url-input');
const logoGalleryEl = document.getElementById('logo-gallery');

function openLogoModal(target) {
  activeLogoTarget = target;
  let currentLogo = '';
  if (target.phase === 1) {
    const match = appState.matches.find((m) => m.id === target.matchId);
    currentLogo = match?.[target.side]?.logo || '';
  } else if (target.phase === 2) {
    const match = (appState.phase2?.[target.round] || []).find((m) => m.id === target.matchId);
    currentLogo = match?.[target.side]?.logo || '';
  } else if (target.phase === 3) {
    currentLogo = appState.phase3?.[target.side]?.logo || '';
  }
  logoUrlInput.value = currentLogo;
  renderLogoGallery();
  logoModal.hidden = false;
}

async function applyLogoToTarget(url) {
  if (!activeLogoTarget) return;
  if (activeLogoTarget.phase === 1) {
    await patchMatch(activeLogoTarget.matchId, {
      [activeLogoTarget.side]: { logo: url },
    });
  } else if (activeLogoTarget.phase === 2) {
    await patchPhase2Match(activeLogoTarget.round, activeLogoTarget.matchId, {
      [activeLogoTarget.side]: { logo: url },
    });
  } else if (activeLogoTarget.phase === 3) {
    await patchPhase3({
      [activeLogoTarget.side]: { logo: url },
    });
  }
}

function renderLogoGallery() {
  const logos = appState.logos || [];
  logoGalleryEl.replaceChildren();
  if (logos.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'dropzone-hint';
    empty.textContent = 'Nenhuma logo enviada ainda.';
    logoGalleryEl.append(empty);
    return;
  }

  for (const item of logos) {
    const tile = document.createElement('div');
    tile.className = 'gallery-item';
    tile.title = item.filename;

    const img = document.createElement('img');
    img.src = item.url;
    img.alt = item.filename;
    tile.append(img);

    tile.addEventListener('click', async () => {
      await applyLogoToTarget(item.url);
      logoModal.hidden = true;
      showToast('Logo aplicada!');
    });

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'gallery-delete';
    del.textContent = '×';
    del.title = 'Excluir arquivo';
    del.addEventListener('click', async (e) => {
      e.stopPropagation();
      try {
        appState = await apiJson(`/api/logos/${encodeURIComponent(item.filename)}`, {
          method: 'DELETE',
        });
        renderAll();
        showToast('Logo excluída');
      } catch (err) {
        showToast(err.message);
      }
    });

    tile.append(del);
    logoGalleryEl.append(tile);
  }
}

async function uploadLogoFile(file) {
  if (!file || !activeLogoTarget) return;
  const form = new FormData();
  form.append('logo', file);

  try {
    const res = await fetch('/api/upload-logo', { method: 'POST', body: form });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Falha no upload');
    await applyLogoToTarget(data.url);
    logoModal.hidden = true;
    showToast('Logo enviada e aplicada!');
  } catch (err) {
    showToast(err.message);
  }
}

logoDropzone.addEventListener('click', () => logoFileInput.click());
logoFileInput.addEventListener('change', () => {
  if (logoFileInput.files?.[0]) {
    uploadLogoFile(logoFileInput.files[0]);
    logoFileInput.value = '';
  }
});
logoDropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  logoDropzone.classList.add('dragover');
});
logoDropzone.addEventListener('dragleave', () => logoDropzone.classList.remove('dragover'));
logoDropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  logoDropzone.classList.remove('dragover');
  const file = e.dataTransfer?.files?.[0];
  if (file) uploadLogoFile(file);
});

document.getElementById('btn-apply-logo-url').addEventListener('click', async () => {
  await applyLogoToTarget(logoUrlInput.value.trim());
  logoModal.hidden = true;
  showToast('Logo atualizada!');
});

document.getElementById('btn-clear-side-logo').addEventListener('click', async () => {
  await applyLogoToTarget('');
  logoModal.hidden = true;
  showToast('Logo removida!');
});

// ============================================================================
// Settings Modal (Accordion Sub-tabs + Draft Editing + Live Previews)
// ============================================================================
const animAccordionBtn = document.getElementById('btn-anim-accordion');
const animSubtabsEl = document.getElementById('anim-subtabs');

function setAnimAccordionOpen(open) {
  if (!animAccordionBtn || !animSubtabsEl) return;
  animSubtabsEl.hidden = !open;
  animAccordionBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function activateSettingsTab(target) {
  if (!target) return;
  activeSettingsTab = target;
  const isAnim = target.startsWith('anim-');
  if (isAnim) {
    setAnimAccordionOpen(true);
  }
  if (animAccordionBtn) {
    animAccordionBtn.classList.toggle('has-active', isAnim);
  }

  document.querySelectorAll('.settings-tab[data-tab]').forEach((b) => {
    const active = b.dataset.tab === target;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.querySelectorAll('.settings-pane').forEach((pane) => {
    pane.classList.toggle('active', pane.dataset.pane === target);
  });
  if (target !== 'anim-transicao') {
    stopTransitionPreview();
  }
  if (target !== 'anim-loading') {
    stopLoadingPreview();
  }
  if (target !== 'anim-confetes') {
    stopConfettiPreview();
  }
  if (target !== 'anim-champ-confetti') {
    stopChampConfettiPreview();
  }
  if (target === 'anim-escudos3d') {
    ensureBadgePreviewLoop();
  }
  if (target === 'anim-champ-badge3d') {
    ensureChampBadgePreviewLoop();
  }
  if (target === 'anim-champ-logo3d') {
    ensureChampLogoPreviewLoop();
  }
}

animAccordionBtn?.addEventListener('click', () => {
  const isOpen = !animSubtabsEl.hidden;
  if (isOpen) {
    setAnimAccordionOpen(false);
  } else {
    setAnimAccordionOpen(true);
    if (!activeSettingsTab.startsWith('anim-')) {
      activateSettingsTab('anim-confetes');
    }
  }
});

document.getElementById('btn-open-settings').addEventListener('click', () => {
  draftSettings = cloneSettings(appState.settings);
  draftSoundpad = cloneSoundpadSettings(appState.soundpad);
  syncSettingsUI(draftSettings);
  updateDirtyBadge();
  populateBadgePreviewSelect();
  settingsModal.hidden = false;
  if (activeSettingsTab === 'anim-escudos3d') {
    ensureBadgePreviewLoop();
  } else if (activeSettingsTab === 'anim-champ-badge3d') {
    ensureChampBadgePreviewLoop();
  } else if (activeSettingsTab === 'anim-champ-logo3d') {
    ensureChampLogoPreviewLoop();
  }
});

document.querySelectorAll('.settings-tab[data-tab]').forEach((tabBtn) => {
  tabBtn.addEventListener('click', () => {
    activateSettingsTab(tabBtn.dataset.tab);
  });
});

function mutateDraft(updater) {
  updater(draftSettings);
  updateDirtyBadge();
}

function mutateSoundpadDraft(updater) {
  updater(draftSoundpad);
  updateDirtyBadge();
}

function bindDraftRange(inputId, labelId, formatFn, onDraftUpdate) {
  const input = document.getElementById(inputId);
  const label = document.getElementById(labelId);
  const handle = () => {
    const num = Number(input.value);
    label.textContent = formatFn(num);
    mutateDraft(() => onDraftUpdate(num));
  };
  input.addEventListener('input', handle);
  input.addEventListener('change', handle);
}

// Tab 1: Geral & Overlay
document.getElementById('setting-dim-eliminated').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.dimEliminated = e.target.checked;
  });
});
bindDraftRange('setting-eliminated-opacity', 'eliminated-opacity-label', (v) => `${v}%`, (v) => {
  draftSettings.eliminatedOpacity = v / 100;
});
document.getElementById('setting-show-team').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.showTeamInQualified = e.target.checked;
  });
});
const playerColorInput = document.getElementById('setting-player-color');
playerColorInput.addEventListener('input', () => {
  document.getElementById('player-color-hex').textContent = playerColorInput.value;
  mutateDraft((d) => {
    d.playerColor = playerColorInput.value;
  });
});
bindDraftRange('setting-logo-size', 'logo-size-label', (v) => `${v} px`, (v) => {
  draftSettings.logoSize = v;
});
document.getElementById('btn-reset-visual-settings').addEventListener('click', () => {
  mutateDraft((d) => {
    d.dimEliminated = DEFAULT_SETTINGS_CLIENT.dimEliminated;
    d.eliminatedOpacity = DEFAULT_SETTINGS_CLIENT.eliminatedOpacity;
    d.showTeamInQualified = DEFAULT_SETTINGS_CLIENT.showTeamInQualified;
    d.playerColor = DEFAULT_SETTINGS_CLIENT.playerColor;
    d.logoSize = DEFAULT_SETTINGS_CLIENT.logoSize;
  });
  syncSettingsUI(draftSettings);
  showToast('Aparência padrão carregada (clique em Aplicar ou Salvar)');
});

// Tab 2: Animações
document.getElementById('setting-confetti-enabled').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.confettiEnabled = e.target.checked;
  });
});
bindDraftRange('setting-confetti-count', 'confetti-count-label', (v) => String(v), (v) => {
  draftSettings.confettiCount = v;
});
document.getElementById('setting-loading-enabled').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.loadingEnabled = e.target.checked;
  });
});
bindDraftRange('setting-loading-duration', 'loading-duration-label', (v) => `${v.toFixed(1)} s`, (v) => {
  draftSettings.loadingDuration = v;
});
document.getElementById('setting-start-flash').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.startFlashEnabled = e.target.checked;
  });
});
document.getElementById('setting-goal-anim').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.goalAnimEnabled = e.target.checked;
  });
});
const goalColorInput = document.getElementById('setting-goal-color');
goalColorInput.addEventListener('input', () => {
  document.getElementById('goal-color-hex').textContent = goalColorInput.value;
  mutateDraft((d) => {
    d.goalColor = goalColorInput.value;
  });
  syncGolPreviewColors();
});
const damageColorInput = document.getElementById('setting-damage-color');
damageColorInput.addEventListener('input', () => {
  document.getElementById('damage-color-hex').textContent = damageColorInput.value;
  mutateDraft((d) => {
    d.damageColor = damageColorInput.value;
  });
  syncGolPreviewColors();
});

// Tab 3: Áudio
document.getElementById('setting-sound-enabled').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.soundEnabled = e.target.checked;
  });
});
const soundFileInput = document.getElementById('sound-file-input');
const soundVolumeSlider = document.getElementById('setting-sound-volume');
const testAudio = new Audio();

document.getElementById('btn-upload-sound').addEventListener('click', () => soundFileInput.click());
soundFileInput.addEventListener('change', async () => {
  const file = soundFileInput.files?.[0];
  if (!file) return;
  const form = new FormData();
  form.append('sound', file);
  try {
    const res = await fetch('/api/upload-sound', { method: 'POST', body: form });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Falha ao enviar áudio');
    appState = data.state;
    draftSettings.soundUrl = appState.settings?.soundUrl || '';
    syncSettingsUI(draftSettings);
    updateDirtyBadge();
    showToast('Som enviado!');
  } catch (err) {
    showToast(err.message);
  } finally {
    soundFileInput.value = '';
  }
});

bindDraftRange('setting-sound-volume', 'sound-volume-label', (v) => `${v}%`, (v) => {
  draftSettings.soundVolume = v / 100;
});

document.getElementById('btn-test-sound').addEventListener('click', () => {
  const url = draftSettings.soundUrl || appState.settings?.soundUrl;
  if (!url) {
    showToast('Envie um arquivo de som primeiro.');
    return;
  }
  testAudio.src = url;
  testAudio.volume = Number(soundVolumeSlider.value) / 100;
  testAudio.currentTime = 0;
  testAudio.play().catch(() => showToast('Não foi possível reproduzir o som.'));
});

document.getElementById('btn-delete-sound').addEventListener('click', async () => {
  try {
    appState = await apiJson('/api/sound', { method: 'DELETE' });
    draftSettings.soundUrl = '';
    syncSettingsUI(draftSettings);
    updateDirtyBadge();
    showToast('Som removido.');
  } catch (err) {
    showToast(err.message);
  }
});

// Tab 4: Transição
document.getElementById('setting-tr-enabled').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.transition.enabled = e.target.checked;
  });
});
document.getElementById('setting-tr-logo').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.transition.logo = e.target.checked;
  });
});
document.getElementById('setting-tr-direction').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.transition.direction = e.target.value;
  });
});
bindDraftRange('setting-tr-duration', 'tr-duration-label', (v) => `${v.toFixed(2)} s`, (v) => {
  draftSettings.transition.duration = v;
});
bindDraftRange('setting-tr-hold', 'tr-hold-label', (v) => `${v.toFixed(2)} s`, (v) => {
  draftSettings.transition.hold = v;
});
bindDraftRange('setting-tr-wave', 'tr-wave-label', (v) => `${v}%`, (v) => {
  draftSettings.transition.wave = v;
});
bindDraftRange('setting-tr-fade', 'tr-fade-label', (v) => `${v.toFixed(2)} s`, (v) => {
  draftSettings.transition.fadeEdge = v;
});
document.getElementById('btn-reset-transition').addEventListener('click', () => {
  mutateDraft((d) => {
    d.transition = { ...DEFAULT_TRANSITION_CLIENT };
  });
  syncSettingsUI(draftSettings);
  showToast('Transição padrão carregada (clique em Aplicar ou Salvar)');
});

// Tab 5: Escudos 3D (Final Tuning)
document.getElementById('setting-b3d-autostars').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.badge3d.autoStars = e.target.checked;
  });
  refreshBadgeStarBar();
});
document.getElementById('setting-b3d-ease').addEventListener('change', (e) => {
  mutateDraft((d) => {
    d.badge3d.ease = e.target.value;
  });
});
bindDraftRange('setting-b3d-shade', 'b3d-shade-label', (v) => `${v}%`, (v) => {
  draftSettings.badge3d.shade = v;
});
bindDraftRange('setting-b3d-amp', 'b3d-amp-label', (v) => `${v}°`, (v) => {
  draftSettings.badge3d.amp = v;
});
bindDraftRange('setting-b3d-period', 'b3d-period-label', (v) => `${v.toFixed(1)} s`, (v) => {
  draftSettings.badge3d.period = v;
});
bindDraftRange('setting-b3d-duration', 'b3d-duration-label', (v) => `${v.toFixed(2)} s`, (v) => {
  draftSettings.badge3d.duration = v;
});
bindDraftRange('setting-b3d-depth', 'b3d-depth-label', (v) => `${v}%`, (v) => {
  draftSettings.badge3d.depth = v;
});
bindDraftRange('setting-b3d-shine', 'b3d-shine-label', (v) => `${v}%`, (v) => {
  draftSettings.badge3d.shine = v;
});
bindDraftRange('setting-b3d-size', 'b3d-size-label', (v) => `${v}%`, (v) => {
  draftSettings.badge3d.size = v;
});
document.getElementById('btn-reset-badge3d').addEventListener('click', () => {
  mutateDraft((d) => {
    d.badge3d = { ...DEFAULT_BADGE3D_CLIENT };
  });
  syncSettingsUI(draftSettings);
  refreshBadgeStarBar();
  showToast('Escudos 3D padrão carregados (clique em Aplicar ou Salvar)');
});

// Sub-tab 2F: Campeão — Escudo 3D
document.getElementById('setting-cb3d-autostars').addEventListener('change', (e) => {
  mutateDraft((d) => { d.champion.badge3d.autoStars = e.target.checked; });
});
document.getElementById('setting-cb3d-ease').addEventListener('change', (e) => {
  mutateDraft((d) => { d.champion.badge3d.ease = e.target.value; });
});
bindDraftRange('setting-cb3d-shade', 'cb3d-shade-label', (v) => `${v}%`, (v) => { draftSettings.champion.badge3d.shade = v; });
bindDraftRange('setting-cb3d-amp', 'cb3d-amp-label', (v) => `${v}°`, (v) => { draftSettings.champion.badge3d.amp = v; });
bindDraftRange('setting-cb3d-period', 'cb3d-period-label', (v) => `${v.toFixed(1)} s`, (v) => { draftSettings.champion.badge3d.period = v; });
bindDraftRange('setting-cb3d-count', 'cb3d-count-label', (v) => `${v}×`, (v) => { draftSettings.champion.badge3d.count = v; });
bindDraftRange('setting-cb3d-duration', 'cb3d-duration-label', (v) => `${v.toFixed(2)} s`, (v) => { draftSettings.champion.badge3d.duration = v; });
bindDraftRange('setting-cb3d-depth', 'cb3d-depth-label', (v) => `${v}%`, (v) => { draftSettings.champion.badge3d.depth = v; });
bindDraftRange('setting-cb3d-shine', 'cb3d-shine-label', (v) => `${v}%`, (v) => { draftSettings.champion.badge3d.shine = v; });
bindDraftRange('setting-cb3d-size', 'cb3d-size-label', (v) => `${v}%`, (v) => { draftSettings.champion.badge3d.size = v; });
bindDraftRange('setting-cb3d-posx', 'cb3d-posx-label', (v) => `${v}%`, (v) => { draftSettings.champion.badge3d.posX = v; });
bindDraftRange('setting-cb3d-posy', 'cb3d-posy-label', (v) => `${v} px`, (v) => { draftSettings.champion.badge3d.posY = v; });
bindDraftRange('setting-cb3d-namey', 'cb3d-namey-label', (v) => `${v} px`, (v) => { draftSettings.champion.badge3d.namePosY = v; });
bindDraftRange('setting-cb3d-teamsize', 'cb3d-teamsize-label', (v) => `${v} px`, (v) => { draftSettings.champion.badge3d.teamFontSize = v; });
bindDraftRange('setting-cb3d-playersize', 'cb3d-playersize-label', (v) => `${v} px`, (v) => { draftSettings.champion.badge3d.playerFontSize = v; });
document.getElementById('btn-reset-champ-badge3d').addEventListener('click', () => {
  mutateDraft((d) => { d.champion.badge3d = { ...DEFAULT_CHAMPION_CLIENT.badge3d }; });
  syncSettingsUI(draftSettings);
  showToast('Escudo 3D do Campeão restaurado (clique em Aplicar ou Salvar)');
});

// Sub-tab 2G: Campeão — Logo 3D
bindDraftRange('setting-cl3d-drop', 'cl3d-drop-label', (v) => `${v.toFixed(1)} s`, (v) => { draftSettings.champion.logo3d.dropDuration = v; });
bindDraftRange('setting-cl3d-amp', 'cl3d-amp-label', (v) => `${v}°`, (v) => { draftSettings.champion.logo3d.amp = v; });
bindDraftRange('setting-cl3d-period', 'cl3d-period-label', (v) => `${v.toFixed(1)} s`, (v) => { draftSettings.champion.logo3d.period = v; });
bindDraftRange('setting-cl3d-depth', 'cl3d-depth-label', (v) => `${v}%`, (v) => { draftSettings.champion.logo3d.depth = v; });
bindDraftRange('setting-cl3d-shade', 'cl3d-shade-label', (v) => `${v}%`, (v) => { draftSettings.champion.logo3d.shade = v; });
bindDraftRange('setting-cl3d-shine', 'cl3d-shine-label', (v) => `${v}%`, (v) => { draftSettings.champion.logo3d.shine = v; });
bindDraftRange('setting-cl3d-size', 'cl3d-size-label', (v) => `${v}%`, (v) => { draftSettings.champion.logo3d.size = v; });
bindDraftRange('setting-cl3d-posx', 'cl3d-posx-label', (v) => `${v}%`, (v) => { draftSettings.champion.logo3d.posX = v; });
bindDraftRange('setting-cl3d-posy', 'cl3d-posy-label', (v) => `${v} px`, (v) => { draftSettings.champion.logo3d.posY = v; });
document.getElementById('btn-reset-champ-logo3d').addEventListener('click', () => {
  mutateDraft((d) => { d.champion.logo3d = { ...DEFAULT_CHAMPION_CLIENT.logo3d }; });
  syncSettingsUI(draftSettings);
  showToast('Logo 3D do Campeão restaurado (clique em Aplicar ou Salvar)');
});

// Sub-tab 2H: Campeão — Confetes & Fitas
document.getElementById('setting-cf-burst-enabled').addEventListener('change', (e) => {
  mutateDraft((d) => { d.champion.burstBehind.enabled = e.target.checked; });
});
document.getElementById('setting-cf-burst-loop').addEventListener('change', (e) => {
  mutateDraft((d) => { d.champion.burstBehind.loop = e.target.checked; });
});
bindDraftRange('setting-cf-burst-interval', 'cf-burst-interval-label', (v) => `${(v / 1000).toFixed(2)} s`, (v) => {
  draftSettings.champion.burstBehind.intervalMs = v;
});
bindDraftRange('setting-cf-burst-dur', 'cf-burst-dur-label', (v) => `${v} s`, (v) => {
  draftSettings.champion.burstBehind.duration = v;
});
{
  const cMinEl = document.getElementById('setting-cf-burst-cmin');
  const cMaxEl = document.getElementById('setting-cf-burst-cmax');
  const cLbl = document.getElementById('cf-burst-count-label');
  const onCount = () => {
    let mn = Number(cMinEl.value) || 50;
    let mx = Number(cMaxEl.value) || 100;
    if (mx < mn) {
      mx = mn;
      cMaxEl.value = String(mx);
    }
    cLbl.textContent = `${mn}–${mx}`;
    mutateDraft((d) => {
      d.champion.burstBehind.countMin = mn;
      d.champion.burstBehind.countMax = mx;
    });
  };
  cMinEl.addEventListener('input', onCount);
  cMaxEl.addEventListener('input', onCount);
}
bindDraftRange('setting-cf-burst-y', 'cf-burst-y-label', (v) => `${v}%`, (v) => {
  draftSettings.champion.burstBehind.originY = v / 100;
  updateCfPreviewMarkers();
});
bindDraftRange('setting-cf-burst-x', 'cf-burst-x-label', (v) => `${v}%`, (v) => {
  draftSettings.champion.burstBehind.originX = v / 100;
  updateCfPreviewMarkers();
});
bindDraftRange('setting-cf-burst-scalar', 'cf-burst-scalar-label', (v) => `${v.toFixed(1)}×`, (v) => {
  draftSettings.champion.burstBehind.scalar = v;
});

document.getElementById('setting-cf-cannons-enabled').addEventListener('change', (e) => {
  mutateDraft((d) => { d.champion.sideCannons.enabled = e.target.checked; });
});
document.getElementById('setting-cf-cannons-loop').addEventListener('change', (e) => {
  mutateDraft((d) => { d.champion.sideCannons.loop = e.target.checked; });
});
bindDraftRange('setting-cf-cannons-dur', 'cf-cannons-dur-label', (v) => `${v} s`, (v) => {
  draftSettings.champion.sideCannons.duration = v;
});
bindDraftRange('setting-cf-cannons-count', 'cf-cannons-count-label', (v) => String(v), (v) => {
  draftSettings.champion.sideCannons.particleCount = v;
});
bindDraftRange('setting-cf-cannons-angle', 'cf-cannons-angle-label', (v) => `${v}°`, (v) => {
  draftSettings.champion.sideCannons.angle = v;
});
bindDraftRange('setting-cf-cannons-spread', 'cf-cannons-spread-label', (v) => `${v}°`, (v) => {
  draftSettings.champion.sideCannons.spread = v;
});
bindDraftRange('setting-cf-cannons-y', 'cf-cannons-y-label', (v) => `${v}%`, (v) => {
  draftSettings.champion.sideCannons.originY = v / 100;
  updateCfPreviewMarkers();
});
bindDraftRange('setting-cf-cannons-x', 'cf-cannons-x-label', (v) => `${v}%`, (v) => {
  draftSettings.champion.sideCannons.originX = v / 100;
  updateCfPreviewMarkers();
});
bindDraftRange('setting-cf-cannons-scalar', 'cf-cannons-scalar-label', (v) => `${v.toFixed(1)}×`, (v) => {
  draftSettings.champion.sideCannons.scalar = v;
});
document.getElementById('setting-cf-cannons-c1').addEventListener('input', (e) => {
  document.getElementById('cf-cannons-c1-hex').textContent = e.target.value;
  mutateDraft((d) => { d.champion.sideCannons.color1 = e.target.value; });
});
document.getElementById('setting-cf-cannons-c2').addEventListener('input', (e) => {
  document.getElementById('cf-cannons-c2-hex').textContent = e.target.value;
  mutateDraft((d) => { d.champion.sideCannons.color2 = e.target.value; });
});

document.getElementById('setting-cf-rain-enabled').addEventListener('change', (e) => {
  mutateDraft((d) => { d.champion.rainRibbons.enabled = e.target.checked; });
});
document.getElementById('setting-cf-ribbons-enabled').addEventListener('change', (e) => {
  mutateDraft((d) => { d.champion.rainRibbons.ribbonsEnabled = e.target.checked; });
});
document.getElementById('setting-cf-rain-loop').addEventListener('change', (e) => {
  mutateDraft((d) => { d.champion.rainRibbons.loop = e.target.checked; });
});
bindDraftRange('setting-cf-rain-dur', 'cf-rain-dur-label', (v) => `${v} s`, (v) => {
  draftSettings.champion.rainRibbons.duration = v;
});
bindDraftRange('setting-cf-rain-count', 'cf-rain-count-label', (v) => String(v), (v) => {
  draftSettings.champion.rainRibbons.particleCount = v;
});
bindDraftRange('setting-cf-rain-gravity', 'cf-rain-gravity-label', (v) => v.toFixed(1), (v) => {
  draftSettings.champion.rainRibbons.gravity = v;
});
bindDraftRange('setting-cf-ribbon-int', 'cf-ribbon-int-label', (v) => `${v.toFixed(1)} s`, (v) => {
  draftSettings.champion.rainRibbons.ribbonInterval = v;
});
bindDraftRange('setting-cf-ribbon-delay', 'cf-ribbon-delay-label', (v) => `${v.toFixed(1)} s`, (v) => {
  draftSettings.champion.rainRibbons.ribbonDelay = v;
});
bindDraftRange('setting-cf-rain-spread', 'cf-rain-spread-label', (v) => `${v}°`, (v) => {
  draftSettings.champion.rainRibbons.spread = v;
});
bindDraftRange('setting-cf-rain-y', 'cf-rain-y-label', (v) => `${v}%`, (v) => {
  draftSettings.champion.rainRibbons.originY = v / 100;
  updateCfPreviewMarkers();
});
bindDraftRange('setting-cf-rain-scalar', 'cf-rain-scalar-label', (v) => `${v.toFixed(1)}×`, (v) => {
  draftSettings.champion.rainRibbons.scalar = v;
});
for (let i = 0; i < 4; i++) {
  document.getElementById(`setting-cf-rain-c${i}`).addEventListener('input', (e) => {
    mutateDraft((d) => { d.champion.rainRibbons.colors[i] = e.target.value; });
  });
}
document.getElementById('btn-reset-champ-confetti').addEventListener('click', () => {
  mutateDraft((d) => {
    d.champion.burstBehind = { ...DEFAULT_CHAMPION_CLIENT.burstBehind };
    d.champion.sideCannons = { ...DEFAULT_CHAMPION_CLIENT.sideCannons };
    d.champion.rainRibbons = {
      ...DEFAULT_CHAMPION_CLIENT.rainRibbons,
      colors: [...DEFAULT_CHAMPION_CLIENT.rainRibbons.colors],
    };
  });
  syncSettingsUI(draftSettings);
  showToast('Confetes do Campeão restaurados (clique em Aplicar ou Salvar)');
});

// Tab 4: Soundpad Settings
document.getElementById('setting-sp-enabled-panel').addEventListener('change', (e) => {
  mutateSoundpadDraft((sp) => {
    sp.enabledInPanel = e.target.checked;
  });
});
document.getElementById('setting-sp-overlap').addEventListener('change', (e) => {
  mutateSoundpadDraft((sp) => {
    sp.overlap = e.target.checked;
  });
});
document.getElementById('setting-sp-mute-panel').addEventListener('change', (e) => {
  mutateSoundpadDraft((sp) => {
    sp.mutePanel = e.target.checked;
  });
});
document.getElementById('setting-sp-mute-live').addEventListener('change', (e) => {
  mutateSoundpadDraft((sp) => {
    sp.muteLive = e.target.checked;
  });
});
document.getElementById('setting-sp-event-mode').addEventListener('change', (e) => {
  mutateSoundpadDraft((sp) => {
    sp.eventMode = e.target.value === 'random' ? 'random' : 'all';
  });
});
document.getElementById('setting-sp-square-pads').addEventListener('change', (e) => {
  mutateSoundpadDraft((sp) => {
    sp.squarePads = e.target.checked;
  });
});
document.getElementById('setting-sp-preview-columns').addEventListener('change', (e) => {
  mutateSoundpadDraft((sp) => {
    sp.previewPadColumns = Number(e.target.value) || 3;
  });
});
document.getElementById('setting-sp-columns').addEventListener('change', (e) => {
  mutateSoundpadDraft((sp) => {
    sp.padColumns = Number(e.target.value) || 2;
  });
});
{
  const spVolInput = document.getElementById('setting-sp-global-volume');
  const spVolLabel = document.getElementById('sp-cfg-volume-label');
  const onSpVol = () => {
    const v = Number(spVolInput.value);
    spVolLabel.textContent = `${v}%`;
    mutateSoundpadDraft((sp) => {
      sp.globalVolume = v / 100;
    });
  };
  spVolInput.addEventListener('input', onSpVol);
  spVolInput.addEventListener('change', onSpVol);
}

// Sticky Footer: Restaurar tudo pro padrão (apenas configs) | Cancelar | Aplicar | Salvar
async function commitDraftSettings(closeAfter) {
  try {
    const settingsChanged =
      JSON.stringify(cloneSettings(draftSettings)) !== JSON.stringify(cloneSettings(appState.settings));
    const soundpadChanged =
      JSON.stringify(cloneSoundpadSettings(draftSoundpad)) !==
      JSON.stringify(cloneSoundpadSettings(appState.soundpad));

    if (settingsChanged) {
      appState = await apiJson('/api/settings', {
        method: 'PATCH',
        body: JSON.stringify(draftSettings),
      });
    }
    if (soundpadChanged) {
      appState = await apiJson('/api/soundpad/settings', {
        method: 'PATCH',
        body: JSON.stringify(draftSoundpad),
      });
    }
    draftSettings = cloneSettings(appState.settings);
    draftSoundpad = cloneSoundpadSettings(appState.soundpad);
    syncSettingsUI(draftSettings);
    updateDirtyBadge();
    renderAll();
    if (closeAfter) {
      stopPreviewLoops();
      settingsModal.hidden = true;
      showToast('Configurações salvas!');
    } else {
      showToast('Configurações aplicadas!');
    }
  } catch (err) {
    showToast(err.message);
  }
}

document.getElementById('btn-settings-cancel').addEventListener('click', () => {
  closeSettingsAndDiscard();
});

document.getElementById('btn-settings-apply').addEventListener('click', () => {
  commitDraftSettings(false);
});

document.getElementById('btn-settings-save').addEventListener('click', () => {
  commitDraftSettings(true);
});

document.getElementById('btn-settings-defaults').addEventListener('click', async () => {
  if (
    !confirm(
      'Restaurar TODAS as configurações para o padrão de fábrica? (Os times, placares, sons do soundpad e mídias não serão alterados.)'
    )
  ) {
    return;
  }
  try {
    appState = await apiJson('/api/reset-settings', { method: 'POST' });
    draftSettings = cloneSettings(appState.settings);
    draftSoundpad = cloneSoundpadSettings(appState.soundpad);
    syncSettingsUI(draftSettings);
    updateDirtyBadge();
    refreshBadgeStarBar();
    renderAll();
    showToast('Todas as configurações foram restauradas ao padrão!');
  } catch (err) {
    showToast(err.message);
  }
});

// ============================================================================
// Live Confetti Preview (inside Settings -> Animações -> Confetes)
// ============================================================================
const confettiPreviewCanvas = document.getElementById('confetti-preview-canvas');
const confettiLoopCheckbox = document.getElementById('confetti-preview-loop');
let confettiInstance = null;
let confettiInstancePromise = null;
let confettiLoopTimer = null;

function stopConfettiPreview() {
  if (confettiLoopTimer) {
    clearTimeout(confettiLoopTimer);
    confettiLoopTimer = null;
  }
}

async function playPreviewConfetti() {
  stopConfettiPreview();
  if (draftSettings.confettiEnabled === false) {
    showToast('Confetes desativados no rascunho');
    if (confettiLoopCheckbox) confettiLoopCheckbox.checked = false;
    return;
  }
  if (!confettiPreviewCanvas || typeof window.confetti?.create !== 'function') return;

  if (typeof confettiInstance !== 'function') {
    if (!confettiInstancePromise) {
      confettiInstancePromise = window.confetti
        .create(confettiPreviewCanvas, { resize: true })
        .then((fn) => {
          confettiInstance = typeof fn === 'function' ? fn : null;
          return confettiInstance;
        })
        .catch(() => null);
    }
    await confettiInstancePromise;
  }
  if (typeof confettiInstance !== 'function') return;
  const count = Number(draftSettings.confettiCount) || 200;
  const defaults = { origin: { x: 0.5, y: 0.52 }, zIndex: 100 };
  const fire = (ratio, opts) => {
    confettiInstance({
      ...defaults,
      ...opts,
      particleCount: Math.max(8, Math.floor(count * ratio)),
    });
  };
  fire(0.25, { spread: 26, startVelocity: 45 });
  fire(0.2, { spread: 60 });
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.15 });
  fire(0.1, { spread: 120, startVelocity: 38 });

  if (confettiLoopCheckbox?.checked) {
    confettiLoopTimer = setTimeout(() => {
      confettiLoopTimer = null;
      if (!settingsModal.hidden && activeSettingsTab === 'anim-confetes' && confettiLoopCheckbox.checked) {
        playPreviewConfetti();
      }
    }, 1750);
  }
}

document.getElementById('btn-test-confetti')?.addEventListener('click', () => {
  playPreviewConfetti();
});

confettiLoopCheckbox?.addEventListener('change', () => {
  if (confettiLoopCheckbox.checked) {
    playPreviewConfetti();
  } else {
    stopConfettiPreview();
  }
});

// ============================================================================
// Live Goal / Damage / Start Flash Preview (Animações -> Gol, Dano & Início)
// ============================================================================
const golPreviewStage = document.getElementById('gol-preview-stage');
const golPvLeftBox = document.getElementById('gol-pv-left-box');
const golPvRightBox = document.getElementById('gol-pv-right-box');
const golPvScoreLeft = document.getElementById('gol-pv-score-left');

function syncGolPreviewColors() {
  if (!golPreviewStage) return;
  golPreviewStage.style.setProperty('--pv-goal-color', draftSettings.goalColor || '#22c55e');
  golPreviewStage.style.setProperty('--pv-damage-color', draftSettings.damageColor || '#e11d48');
}

function triggerPreviewElAnim(el, cls) {
  if (!el) return;
  el.classList.remove('pv-start-flash', 'pv-goal-pop', 'pv-damage-hit');
  void el.offsetWidth;
  el.classList.add(cls);
  el.addEventListener('animationend', () => el.classList.remove(cls), { once: true });
}

document.getElementById('btn-test-start-flash')?.addEventListener('click', () => {
  if (draftSettings.startFlashEnabled === false) {
    showToast('Piscada ao iniciar desativada no rascunho');
    return;
  }
  triggerPreviewElAnim(golPvLeftBox, 'pv-start-flash');
  triggerPreviewElAnim(golPvRightBox, 'pv-start-flash');
});

document.getElementById('btn-test-goal-anim')?.addEventListener('click', () => {
  if (draftSettings.goalAnimEnabled === false) {
    showToast('Animação de gol/dano desativada no rascunho');
    return;
  }
  syncGolPreviewColors();
  triggerPreviewElAnim(golPvScoreLeft, 'pv-goal-pop');
  triggerPreviewElAnim(golPvRightBox, 'pv-damage-hit');
});

// ============================================================================
// Live Loading Preview (inside Settings -> Animações -> Carregamento)
// ============================================================================
const loadingPreviewFrame = document.getElementById('loading-preview-frame');
const loadingLoopCheckbox = document.getElementById('loading-preview-loop');
let loadingFinishTimer = null;
let loadingLoopTimer = null;

function stopLoadingPreview() {
  if (loadingFinishTimer) {
    clearTimeout(loadingFinishTimer);
    loadingFinishTimer = null;
  }
  if (loadingLoopTimer) {
    clearTimeout(loadingLoopTimer);
    loadingLoopTimer = null;
  }
}

function playPreviewLoading() {
  stopLoadingPreview();
  if (draftSettings.loadingEnabled === false) {
    showToast('Loading inicial desativado no rascunho');
    if (loadingLoopCheckbox) loadingLoopCheckbox.checked = false;
    return;
  }

  const api = loadingPreviewFrame?.contentWindow?.CopaLoading;
  if (!api || typeof api.reset !== 'function' || typeof api.finish !== 'function') {
    return;
  }

  const durationMs = Math.max(400, (Number(draftSettings.loadingDuration) || 1.2) * 1000);
  api.reset();

  loadingFinishTimer = setTimeout(() => {
    loadingFinishTimer = null;
    if (settingsModal.hidden || activeSettingsTab !== 'anim-loading') return;
    api.finish();

    if (loadingLoopCheckbox?.checked) {
      loadingLoopTimer = setTimeout(() => {
        loadingLoopTimer = null;
        if (!settingsModal.hidden && activeSettingsTab === 'anim-loading' && loadingLoopCheckbox.checked) {
          playPreviewLoading();
        }
      }, 1150);
    }
  }, durationMs);
}

document.getElementById('btn-test-loading')?.addEventListener('click', () => {
  playPreviewLoading();
});

loadingLoopCheckbox?.addEventListener('change', () => {
  if (loadingLoopCheckbox.checked) {
    playPreviewLoading();
  } else if (loadingLoopTimer) {
    clearTimeout(loadingLoopTimer);
    loadingLoopTimer = null;
  }
});

// ============================================================================
// Live Transition Preview (inside Settings -> Animações -> Transição)
// ============================================================================
const trPreviewFrame = document.getElementById('tr-preview-frame');
const trPreviewScene = document.getElementById('tr-preview-scene');
const trPreviewSceneLabel = document.getElementById('tr-preview-scene-label');
const trLoopCheckbox = document.getElementById('tr-preview-loop');
const PREVIEW_SCENES = ['FASE 1', 'FASE 2', 'FINAL'];
let previewSceneIdx = 0;
let previewTrRaf = null;
let previewTrLoopTimer = null;

function stopTransitionPreview() {
  if (previewTrRaf) {
    cancelAnimationFrame(previewTrRaf);
    previewTrRaf = null;
  }
  if (previewTrLoopTimer) {
    clearTimeout(previewTrLoopTimer);
    previewTrLoopTimer = null;
  }
  if (trPreviewFrame) trPreviewFrame.style.opacity = '0';
  if (trPreviewScene) trPreviewScene.style.opacity = '1';
}

function stopPreviewLoops() {
  stopConfettiPreview();
  stopChampConfettiPreview();
  stopLoadingPreview();
  stopTransitionPreview();
}

function smoothStep(t) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

function swapPreviewScene() {
  previewSceneIdx = (previewSceneIdx + 1) % PREVIEW_SCENES.length;
  trPreviewSceneLabel.textContent = PREVIEW_SCENES[previewSceneIdx];
  trPreviewScene.classList.toggle('scene-b', previewSceneIdx % 2 === 1);
}

function playPreviewTransition() {
  stopTransitionPreview();
  const trCfg = draftSettings.transition || DEFAULT_TRANSITION_CLIENT;
  if (!trCfg.enabled) {
    swapPreviewScene();
    showToast('Transição desativada no rascunho (troca seca)');
    if (trLoopCheckbox) trLoopCheckbox.checked = false;
    return;
  }

  const api = trPreviewFrame?.contentWindow?.transition;
  if (!api || typeof api.renderAt !== 'function') {
    swapPreviewScene();
    return;
  }

  const opts = {
    duration: Number(trCfg.duration) || 0.95,
    hold: Number(trCfg.hold) || 0.5,
    wave: typeof trCfg.wave === 'number' ? trCfg.wave : 75,
    direction: trCfg.direction || 'down',
    logo: trCfg.logo !== false,
  };
  const totalSec = opts.duration * 2 + opts.hold;
  const swapAtSec = opts.duration + opts.hold / 2;
  const configuredFade = typeof trCfg.fadeEdge === 'number' ? trCfg.fadeEdge : 0.35;
  const fadeEdgeSec = Math.min(configuredFade, opts.duration * 0.75);
  let swapped = false;
  const startMs = performance.now();

  trPreviewFrame.style.opacity = fadeEdgeSec > 0 ? '0' : '1';

  const step = (now) => {
    if (settingsModal.hidden || activeSettingsTab !== 'anim-transicao') {
      stopTransitionPreview();
      return;
    }
    const elapsed = (now - startMs) / 1000;
    if (!swapped && elapsed >= swapAtSec) {
      swapped = true;
      swapPreviewScene();
    }
    if (elapsed >= totalSec) {
      api.renderAt(totalSec, opts);
      trPreviewFrame.style.opacity = '0';
      trPreviewScene.style.opacity = '1';
      previewTrRaf = null;
      if (trLoopCheckbox?.checked) {
        previewTrLoopTimer = setTimeout(() => {
          previewTrLoopTimer = null;
          if (!settingsModal.hidden && activeSettingsTab === 'anim-transicao' && trLoopCheckbox.checked) {
            playPreviewTransition();
          }
        }, 550);
      }
      return;
    }

    let trAlpha = 1;
    if (fadeEdgeSec > 0) {
      if (elapsed < fadeEdgeSec) {
        trAlpha = smoothStep(elapsed / fadeEdgeSec);
      } else if (totalSec - elapsed < fadeEdgeSec) {
        trAlpha = smoothStep((totalSec - elapsed) / fadeEdgeSec);
      }
    }
    trPreviewFrame.style.opacity = trAlpha.toFixed(3);

    let sceneAlpha = 1;
    if (fadeEdgeSec > 0) {
      if (elapsed < opts.duration) {
        sceneAlpha = 1 - 0.55 * smoothStep(elapsed / opts.duration);
      } else if (elapsed <= opts.duration + opts.hold) {
        sceneAlpha = 0.45;
      } else {
        const revealP = (elapsed - opts.duration - opts.hold) / opts.duration;
        sceneAlpha = 0.45 + 0.55 * smoothStep(revealP);
      }
    }
    trPreviewScene.style.opacity = sceneAlpha.toFixed(3);

    api.renderAt(elapsed, opts);
    previewTrRaf = requestAnimationFrame(step);
  };

  previewTrRaf = requestAnimationFrame(step);
}

document.getElementById('btn-test-transition').addEventListener('click', () => {
  playPreviewTransition();
});

trLoopCheckbox?.addEventListener('change', () => {
  if (trLoopCheckbox.checked) {
    playPreviewTransition();
  } else if (previewTrLoopTimer) {
    clearTimeout(previewTrLoopTimer);
    previewTrLoopTimer = null;
  }
});

// ============================================================================
// Live 3D Badge Preview (inside Settings -> Escudos 3D)
// ============================================================================
const BADGE_BUF = 340;
const previewBadgeCache = new Map();
const previewShineScratch = document.createElement('canvas');
previewShineScratch.width = BADGE_BUF;
previewShineScratch.height = BADGE_BUF;
const previewShineCtx = previewShineScratch.getContext('2d');

const b3dCanvas = document.getElementById('b3d-preview-canvas');
const b3dSelect = document.getElementById('b3d-preview-select');
const b3dStarInfo = document.getElementById('b3d-star-info');
const b3dStarSwatches = document.getElementById('b3d-star-swatches');
const b3dFlipBtn = document.getElementById('btn-b3d-flip-back');

const previewBadgeObj = {
  canvas: b3dCanvas,
  ctx: b3dCanvas.getContext('2d'),
  asset: null,
  url: '',
  spinStart: null,
};

let previewInspectBack = false;
let previewBadgeRaf = null;
const previewBadgeAnimStart = performance.now();

function analyzeBadgeImage(img) {
  const buf = document.createElement('canvas');
  buf.width = BADGE_BUF;
  buf.height = BADGE_BUF;
  const g = buf.getContext('2d', { willReadFrequently: true });

  const pad = 14;
  const maxDim = BADGE_BUF - pad * 2;
  const scale = Math.min(maxDim / img.width, maxDim / img.height);
  const dw = Math.round(img.width * scale);
  const dh = Math.round(img.height * scale);
  const dx = Math.floor((BADGE_BUF - dw) / 2);
  const dy = Math.floor((BADGE_BUF - dh) / 2);
  g.drawImage(img, dx, dy, dw, dh);

  const imgData = g.getImageData(0, 0, BADGE_BUF, BADGE_BUF);
  const px = imgData.data;
  const W = BADGE_BUF;
  const H = BADGE_BUF;

  const seen = new Uint8Array(W * H);
  const regions = [];
  const queue = new Int32Array(W * H);

  for (let idx = 0; idx < W * H; idx++) {
    if (seen[idx] || px[idx * 4 + 3] <= 40) continue;
    let head = 0;
    let tail = 0;
    queue[tail++] = idx;
    seen[idx] = 1;
    let minX = idx % W;
    let maxX = minX;
    let minY = (idx / W) | 0;
    let maxY = minY;
    const pixels = [];

    while (head < tail) {
      const cur = queue[head++];
      pixels.push(cur);
      const cx = cur % W;
      const cy = (cur / W) | 0;
      if (cx < minX) minX = cx;
      if (cx > maxX) maxX = cx;
      if (cy < minY) minY = cy;
      if (cy > maxY) maxY = cy;

      if (cx > 0 && !seen[cur - 1] && px[(cur - 1) * 4 + 3] > 40) {
        seen[cur - 1] = 1;
        queue[tail++] = cur - 1;
      }
      if (cx + 1 < W && !seen[cur + 1] && px[(cur + 1) * 4 + 3] > 40) {
        seen[cur + 1] = 1;
        queue[tail++] = cur + 1;
      }
      if (cy > 0 && !seen[cur - W] && px[(cur - W) * 4 + 3] > 40) {
        seen[cur - W] = 1;
        queue[tail++] = cur - W;
      }
      if (cy + 1 < H && !seen[cur + W] && px[(cur + W) * 4 + 3] > 40) {
        seen[cur + W] = 1;
        queue[tail++] = cur + W;
      }
    }

    regions.push({ pixels, minX, maxX, minY, maxY });
  }

  regions.sort((a, b) => b.pixels.length - a.pixels.length);
  const body = regions[0];

  let bodyRgb = [42, 50, 68];
  if (body) {
    const buckets = new Map();
    for (const p of body.pixels) {
      if (px[p * 4 + 3] < 160) continue;
      const r = px[p * 4];
      const gr = px[p * 4 + 1];
      const b = px[p * 4 + 2];
      if (r > 235 && gr > 235 && b > 235) continue;
      const max = Math.max(r, gr, b);
      const min = Math.min(r, gr, b);
      const sat = max === 0 ? 0 : (max - min) / max;
      const key = `${r >> 5}-${gr >> 5}-${b >> 5}`;
      const cur = buckets.get(key) || { w: 0, r: 0, g: 0, b: 0 };
      const wt = 1 + sat * 3;
      cur.w += wt;
      cur.r += r * wt;
      cur.g += gr * wt;
      cur.b += b * wt;
      buckets.set(key, cur);
    }
    let best = null;
    for (const v of buckets.values()) {
      if (!best || v.w > best.w) best = v;
    }
    if (best && best.w > 0) {
      bodyRgb = [best.r / best.w, best.g / best.w, best.b / best.w];
    }
  }

  const starMap = new Int16Array(W * H);
  starMap.fill(-1);
  const stars = [];

  if (body) {
    const bodyHeight = Math.max(1, body.maxY - body.minY + 1);
    for (let rIdx = 1; rIdx < regions.length; rIdx++) {
      const reg = regions[rIdx];
      if (reg.pixels.length < 18) continue;
      const wid = reg.maxX - reg.minX + 1;
      const ht = reg.maxY - reg.minY + 1;
      const cy = (reg.minY + reg.maxY) / 2;
      const aspect = wid / ht;

      if (cy > body.minY + bodyHeight * 0.22) continue;
      if (aspect < 0.55 || aspect > 1.75 || wid > dw * 0.45) continue;

      const opaque = reg.pixels.filter((p) => px[p * 4 + 3] > 200);
      const sample = opaque.length ? opaque : reg.pixels;
      const tint = [0, 1, 2].map((ch) => {
        const vals = sample.map((p) => px[p * 4 + ch]).sort((a, b) => a - b);
        return vals[vals.length >> 1];
      });

      const sId = stars.length;
      stars.push({ tint, pixels: reg.pixels });
      for (const p of reg.pixels) {
        starMap[p] = sId;
      }
    }
  }

  return {
    frontCanvas: buf,
    pixels: px,
    bodyRgb,
    stars,
    starMap,
    tintedCacheKey: '',
    extrudeCanvas: null,
    backCanvas: null,
  };
}

function ensureBadgeTintedCanvases(asset, autoStars, shade) {
  const key = `${autoStars ? 1 : 0}-${Math.round(shade)}`;
  if (asset.tintedCacheKey === key && asset.extrudeCanvas && asset.backCanvas) {
    return;
  }

  const W = BADGE_BUF;
  const H = BADGE_BUF;
  const px = asset.pixels;
  const shadeFactor = 1 - shade / 100;
  const bodyDark = asset.bodyRgb.map((v) => Math.round(v * Math.min(0.75, shadeFactor * 0.78)));

  const extC = document.createElement('canvas');
  extC.width = W;
  extC.height = H;
  const extCtx = extC.getContext('2d');
  const extImg = extCtx.createImageData(W, H);
  const ed = extImg.data;

  const backC = document.createElement('canvas');
  backC.width = W;
  backC.height = H;
  const backCtx = backC.getContext('2d');
  const backImg = backCtx.createImageData(W, H);
  const bd = backImg.data;

  for (let i = 0; i < W * H; i++) {
    const a = px[i * 4 + 3];
    if (a === 0) continue;

    const sId = asset.starMap[i];
    let rgb = bodyDark;
    if (autoStars && sId >= 0) {
      const t = asset.stars[sId].tint;
      rgb = [
        Math.round(t[0] * shadeFactor),
        Math.round(t[1] * shadeFactor),
        Math.round(t[2] * shadeFactor),
      ];
    }

    const yFrac = ((i / W) | 0) / H;
    const grad = 1.12 - yFrac * 0.36;

    const o = i * 4;
    ed[o] = rgb[0];
    ed[o + 1] = rgb[1];
    ed[o + 2] = rgb[2];
    ed[o + 3] = a;

    bd[o] = Math.min(255, Math.round(rgb[0] * grad));
    bd[o + 1] = Math.min(255, Math.round(rgb[1] * grad));
    bd[o + 2] = Math.min(255, Math.round(rgb[2] * grad));
    bd[o + 3] = a;
  }

  extCtx.putImageData(extImg, 0, 0);
  backCtx.putImageData(backImg, 0, 0);

  asset.extrudeCanvas = extC;
  asset.backCanvas = backC;
  asset.tintedCacheKey = key;
}

function loadPreviewBadgeAsset(url) {
  if (!url) return Promise.resolve(null);
  if (previewBadgeCache.has(url)) return previewBadgeCache.get(url);

  const p = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        resolve(analyzeBadgeImage(img));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });

  previewBadgeCache.set(url, p);
  return p;
}

function computePreviewBadgeAngle(badgeObj, nowMs, tSec, cfg) {
  const period = Math.max(0.4, Number(cfg.period) || 3.5);
  const ampRad = ((Number(cfg.amp) ?? 25) * Math.PI) / 180;
  const baseAngle = previewInspectBack
    ? Math.PI + 0.32 * Math.sin((2 * Math.PI * tSec) / period)
    : -ampRad * Math.sin((2 * Math.PI * tSec) / period);

  if (badgeObj.spinStart !== null) {
    const durSec = Math.max(0.2, Number(cfg.duration) || 0.92);
    const elapsed = (nowMs - badgeObj.spinStart) / 1000;
    if (elapsed >= durSec) {
      badgeObj.spinStart = null;
      return baseAngle;
    }
    const x = Math.min(1, Math.max(0, elapsed / durSec));
    const eased =
      cfg.ease === 'sine'
        ? (1 - Math.cos(Math.PI * x)) / 2
        : cfg.ease === 'fast'
          ? x ** 3 * (10 + x * (-15 + 6 * x))
          : x * x * (3 - 2 * x);
    return baseAngle + 2 * Math.PI * eased;
  }

  return baseAngle;
}

function drawPreviewBadgeFrame(badgeObj, angleRad, cfg) {
  const { canvas, ctx, asset } = badgeObj;
  const CW = canvas.width;
  const CH = canvas.height;
  ctx.clearRect(0, 0, CW, CH);
  if (!asset) return;

  ensureBadgeTintedCanvases(asset, cfg.autoStars !== false, cfg.shade ?? 50);

  const c = Math.cos(angleRad);
  const s = Math.sin(angleRad);
  const absC = Math.max(0.014, Math.abs(c));
  const scale = ((CW * 0.78) / BADGE_BUF) * ((cfg.size ?? 90) / 100);
  const depthPx = ((cfg.depth ?? 10) / 100) * BADGE_BUF * 1.15;
  const halfShift = (Math.sign(c || 1) * s * depthPx) / 2;
  const shine = (cfg.shine ?? 34) / 100;

  ctx.save();
  ctx.translate(CW / 2, CH * 0.48);

  ctx.save();
  const shadowRx = (BADGE_BUF * scale * 0.34) * (0.55 + 0.45 * absC);
  const shadowY = BADGE_BUF * scale * 0.52;
  const sg = ctx.createRadialGradient(0, shadowY, 4, 0, shadowY, Math.max(10, shadowRx));
  sg.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  sg.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.ellipse(0, shadowY, shadowRx, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.scale(scale, scale);

  const span = Math.abs(halfShift * 2);
  const steps = Math.max(10, Math.min(64, Math.ceil(span * 1.5)));
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const xOff = -halfShift + frac * (halfShift * 2);
    ctx.save();
    ctx.translate(xOff, 0);
    ctx.scale(c >= 0 ? absC : -absC, 1);
    const bVal = 0.72 + frac * 0.36;
    ctx.filter = `brightness(${bVal.toFixed(2)})`;
    ctx.drawImage(asset.extrudeCanvas, -BADGE_BUF / 2, -BADGE_BUF / 2);
    ctx.restore();
  }

  const faceImg = c >= 0 ? asset.frontCanvas : asset.backCanvas;
  previewShineCtx.clearRect(0, 0, BADGE_BUF, BADGE_BUF);
  previewShineCtx.globalCompositeOperation = 'source-over';
  previewShineCtx.drawImage(faceImg, 0, 0);

  if (shine > 0.01) {
    previewShineCtx.globalCompositeOperation = 'source-atop';
    const mid = BADGE_BUF / 2 + 520 * s;
    const g = previewShineCtx.createLinearGradient(mid - 200, 0, mid + 110, 120);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.42, `rgba(255,255,255,${(shine * 0.14).toFixed(3)})`);
    g.addColorStop(0.52, `rgba(255,255,255,${(shine * 0.48).toFixed(3)})`);
    g.addColorStop(0.75, `rgba(255,255,255,${(shine * 0.05).toFixed(3)})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    previewShineCtx.fillStyle = g;
    previewShineCtx.fillRect(0, 0, BADGE_BUF, BADGE_BUF);
    previewShineCtx.globalCompositeOperation = 'source-over';
  }

  ctx.save();
  ctx.translate(halfShift, 0);
  ctx.scale(c >= 0 ? absC : -absC, 1);
  ctx.drawImage(previewShineScratch, -BADGE_BUF / 2, -BADGE_BUF / 2);
  ctx.restore();

  ctx.restore();
}

function createStarSwatchSvg(rgb) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '15');
  svg.setAttribute('height', '15');
  const poly = document.createElementNS(ns, 'polygon');
  poly.setAttribute(
    'points',
    '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'
  );
  poly.setAttribute('fill', `rgb(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])})`);
  poly.setAttribute('stroke', 'rgba(255,255,255,0.4)');
  poly.setAttribute('stroke-width', '1.4');
  svg.appendChild(poly);
  return svg;
}

function createShieldSwatchSvg(rgb) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '15');
  svg.setAttribute('height', '15');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z');
  path.setAttribute('fill', `rgb(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])})`);
  path.setAttribute('stroke', 'rgba(255,255,255,0.4)');
  path.setAttribute('stroke-width', '1.5');
  svg.appendChild(path);
  return svg;
}

function refreshBadgeStarBar() {
  b3dStarSwatches.replaceChildren();
  const asset = previewBadgeObj.asset;
  if (!asset) {
    b3dStarInfo.textContent = 'Selecione um escudo para visualizar';
    return;
  }
  const autoStars = draftSettings.badge3d?.autoStars !== false;
  if (!autoStars) {
    b3dStarInfo.textContent = 'Detecção automática desativada';
    b3dStarSwatches.append(createShieldSwatchSvg(asset.bodyRgb));
    return;
  }
  if (asset.stars.length > 0) {
    b3dStarInfo.textContent =
      asset.stars.length === 1
        ? '1 estrela detectada no topo'
        : `${asset.stars.length} estrelas detectadas no topo`;
    for (const st of asset.stars) {
      b3dStarSwatches.append(createStarSwatchSvg(st.tint));
    }
  } else {
    b3dStarInfo.textContent = 'Sem estrelas soltas (cor predominante do escudo)';
    b3dStarSwatches.append(createShieldSwatchSvg(asset.bodyRgb));
  }
}

async function selectPreviewBadge(url) {
  if (!url) return;
  previewBadgeObj.url = url;
  b3dStarInfo.textContent = 'Analisando escudo...';
  const asset = await loadPreviewBadgeAsset(url);
  if (previewBadgeObj.url !== url) return;
  previewBadgeObj.asset = asset;
  refreshBadgeStarBar();
}

function populateBadgePreviewSelect() {
  const logos = appState.logos || [];
  if (!b3dSelect) return;

  const teamLabelByUrl = new Map();
  for (const m of appState.matches || []) {
    if (m.left?.logo && m.left?.team) teamLabelByUrl.set(m.left.logo, m.left.team);
    if (m.right?.logo && m.right?.team) teamLabelByUrl.set(m.right.logo, m.right.team);
  }
  if (appState.phase3?.left?.logo && appState.phase3?.left?.team) {
    teamLabelByUrl.set(appState.phase3.left.logo, `${appState.phase3.left.team} (Final)`);
  }
  if (appState.phase3?.right?.logo && appState.phase3?.right?.team) {
    teamLabelByUrl.set(appState.phase3.right.logo, `${appState.phase3.right.team} (Final)`);
  }

  const prevVal = b3dSelect.value || previewBadgeObj.url;
  b3dSelect.replaceChildren();

  for (const item of logos) {
    const opt = document.createElement('option');
    opt.value = item.url;
    const baseName = item.filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
    opt.textContent = teamLabelByUrl.get(item.url) || baseName;
    b3dSelect.append(opt);
  }

  if (logos.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = 'Sem logos';
    b3dSelect.append(opt);
    return;
  }

  let chosen = '';
  if (prevVal && logos.some((l) => l.url === prevVal)) {
    chosen = prevVal;
  } else if (appState.phase3?.left?.logo && logos.some((l) => l.url === appState.phase3.left.logo)) {
    chosen = appState.phase3.left.logo;
  } else {
    const paysandu = logos.find((l) => /paysandu/i.test(l.filename));
    chosen = paysandu ? paysandu.url : logos[0].url;
  }

  b3dSelect.value = chosen;
  if (chosen !== previewBadgeObj.url || !previewBadgeObj.asset) {
    selectPreviewBadge(chosen);
  }
}

b3dSelect.addEventListener('change', () => {
  selectPreviewBadge(b3dSelect.value);
});

document.getElementById('btn-b3d-sim-goal').addEventListener('click', () => {
  previewBadgeObj.spinStart = performance.now();
  ensureBadgePreviewLoop();
});

b3dFlipBtn.addEventListener('click', () => {
  previewInspectBack = !previewInspectBack;
  b3dFlipBtn.textContent = previewInspectBack ? 'Voltar à frente' : 'Ver verso';
  ensureBadgePreviewLoop();
});

function badgePreviewStep(now) {
  if (settingsModal.hidden || activeSettingsTab !== 'anim-escudos3d') {
    previewBadgeRaf = null;
    return;
  }
  const tSec = (now - previewBadgeAnimStart) / 1000;
  const cfg = draftSettings.badge3d || DEFAULT_BADGE3D_CLIENT;
  const angle = computePreviewBadgeAngle(previewBadgeObj, now, tSec, cfg);
  drawPreviewBadgeFrame(previewBadgeObj, angle, cfg);
  previewBadgeRaf = requestAnimationFrame(badgePreviewStep);
}

function ensureBadgePreviewLoop() {
  if (previewBadgeRaf !== null) return;
  previewBadgeRaf = requestAnimationFrame(badgePreviewStep);
}

// ============================================================================
// Champion Live Previews (Badge 3D, Logo 3D, Confetti & Ribbons)
// ============================================================================
const cb3dCanvas = document.getElementById('cb3d-preview-canvas');
const cb3dSelect = document.getElementById('cb3d-preview-select');
const cb3dFlipBtn = document.getElementById('btn-cb3d-flip-back');
const champPreviewBadgeObj = {
  canvas: cb3dCanvas,
  ctx: cb3dCanvas ? cb3dCanvas.getContext('2d') : null,
  url: '',
  asset: null,
};
let champPreviewInspectBack = false;
let champBadgeRaf = null;
const champBadgeAnimStart = performance.now();

function computeCyclicPreviewAngle(tSec, cfg, inspectBack = false) {
  const period = Math.max(0.4, Number(cfg.period) || 3.0);
  const ampRad = ((Number(cfg.amp) ?? 25) * Math.PI) / 180;
  if (inspectBack) {
    return Math.PI + 0.32 * Math.sin((2 * Math.PI * tSec) / period);
  }
  const count = Math.max(0, Math.round(Number(cfg.count) || 0));
  if (count <= 0) {
    return -ampRad * Math.sin((2 * Math.PI * tSec) / period);
  }
  const durSec = Math.max(0.2, Number(cfg.duration) || 0.95);
  const swayTotal = period * count;
  const cycleLen = swayTotal + durSec;
  const localT = ((tSec % cycleLen) + cycleLen) % cycleLen;
  if (localT < swayTotal) {
    return -ampRad * Math.sin((2 * Math.PI * localT) / period);
  }
  const x = (localT - swayTotal) / durSec;
  const eased =
    cfg.ease === 'sine'
      ? (1 - Math.cos(Math.PI * x)) / 2
      : cfg.ease === 'fast'
        ? x ** 3 * (10 + x * (-15 + 6 * x))
        : x * x * (3 - 2 * x);
  return 2 * Math.PI * eased;
}

function syncChampBadgeSelect() {
  if (!cb3dSelect || !b3dSelect) return;
  const prev = cb3dSelect.value || champPreviewBadgeObj.url;
  cb3dSelect.replaceChildren();
  for (const opt of Array.from(b3dSelect.options)) {
    cb3dSelect.append(opt.cloneNode(true));
  }
  const chosen = prev && Array.from(cb3dSelect.options).some((o) => o.value === prev) ? prev : cb3dSelect.options[0]?.value || '';
  cb3dSelect.value = chosen;
  if (chosen && (chosen !== champPreviewBadgeObj.url || !champPreviewBadgeObj.asset)) {
    champPreviewBadgeObj.url = chosen;
    loadPreviewBadgeAsset(chosen).then((asset) => {
      if (champPreviewBadgeObj.url === chosen) champPreviewBadgeObj.asset = asset;
    });
  }
}

cb3dSelect?.addEventListener('change', () => {
  const url = cb3dSelect.value;
  champPreviewBadgeObj.url = url;
  loadPreviewBadgeAsset(url).then((asset) => {
    if (champPreviewBadgeObj.url === url) champPreviewBadgeObj.asset = asset;
  });
});

cb3dFlipBtn?.addEventListener('click', () => {
  champPreviewInspectBack = !champPreviewInspectBack;
  cb3dFlipBtn.textContent = champPreviewInspectBack ? 'Voltar à frente' : 'Ver verso';
  ensureChampBadgePreviewLoop();
});

function champBadgePreviewStep(now) {
  if (settingsModal.hidden || activeSettingsTab !== 'anim-champ-badge3d') {
    champBadgeRaf = null;
    return;
  }
  const tSec = (now - champBadgeAnimStart) / 1000;
  const cfg = draftSettings.champion?.badge3d || DEFAULT_CHAMPION_CLIENT.badge3d;
  const angle = computeCyclicPreviewAngle(tSec, cfg, champPreviewInspectBack);
  drawPreviewBadgeFrame(champPreviewBadgeObj, angle, cfg);
  champBadgeRaf = requestAnimationFrame(champBadgePreviewStep);
}

function ensureChampBadgePreviewLoop() {
  syncChampBadgeSelect();
  if (champBadgeRaf !== null) return;
  champBadgeRaf = requestAnimationFrame(champBadgePreviewStep);
}

// Logo 3D Preview (logo.png)
const cl3dCanvas = document.getElementById('cl3d-preview-canvas');
const cl3dWrap = document.getElementById('cl3d-preview-wrap');
const cl3dCtx = cl3dCanvas ? cl3dCanvas.getContext('2d') : null;
let cl3dAsset = null;
let cl3dLoading = false;
let cl3dRaf = null;
const cl3dAnimStart = performance.now();
const cl3dShineScratch = document.createElement('canvas');
const cl3dShineCtx = cl3dShineScratch.getContext('2d');

function loadLogo3dPreviewAsset() {
  if (cl3dAsset || cl3dLoading) return;
  cl3dLoading = true;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const W = 480;
    const H = 160;
    const buf = document.createElement('canvas');
    buf.width = W;
    buf.height = H;
    const g = buf.getContext('2d', { willReadFrequently: true });
    const pad = 8;
    const sc = Math.min((W - pad * 2) / img.width, (H - pad * 2) / img.height);
    const dw = Math.round(img.width * sc);
    const dh = Math.round(img.height * sc);
    g.drawImage(img, Math.floor((W - dw) / 2), Math.floor((H - dh) / 2), dw, dh);
    const px = g.getImageData(0, 0, W, H).data;
    cl3dAsset = { W, H, front: buf, px, tintKey: '', ext: null, back: null };
  };
  img.src = '/logo.png';
}

function ensureLogo3dTint(asset, shade) {
  const key = String(Math.round(shade));
  if (asset.tintKey === key && asset.ext && asset.back) return;
  const { W, H, px } = asset;
  const sf = 1 - shade / 100;
  const rgb = [Math.round(180 * sf * 0.8), Math.round(22 * sf * 0.8), Math.round(48 * sf * 0.8)];
  const ext = document.createElement('canvas');
  ext.width = W;
  ext.height = H;
  const eCtx = ext.getContext('2d');
  const eImg = eCtx.createImageData(W, H);
  for (let i = 0; i < W * H; i++) {
    const a = px[i * 4 + 3];
    if (!a) continue;
    const o = i * 4;
    eImg.data[o] = rgb[0];
    eImg.data[o + 1] = rgb[1];
    eImg.data[o + 2] = rgb[2];
    eImg.data[o + 3] = a;
  }
  eCtx.putImageData(eImg, 0, 0);
  asset.ext = ext;
  asset.back = ext;
  asset.tintKey = key;
}

function drawLogo3dPreviewFrame(angleRad, cfg) {
  if (!cl3dCtx || !cl3dAsset) return;
  const CW = cl3dCanvas.width;
  const CH = cl3dCanvas.height;
  cl3dCtx.clearRect(0, 0, CW, CH);
  ensureLogo3dTint(cl3dAsset, cfg.shade ?? 45);
  const { W, H } = cl3dAsset;
  const c = Math.cos(angleRad);
  const s = Math.sin(angleRad);
  const absC = Math.max(0.014, Math.abs(c));
  const scale = Math.min((CW * 0.9) / W, (CH * 0.88) / H) * ((cfg.size ?? 92) / 100);
  const depthPx = ((cfg.depth ?? 5) / 100) * H * 1.15;
  const halfShift = (Math.sign(c || 1) * s * depthPx) / 2;
  const shine = (cfg.shine ?? 28) / 100;

  cl3dCtx.save();
  cl3dCtx.translate(CW / 2, CH / 2);
  cl3dCtx.scale(scale, scale);

  const steps = Math.max(6, Math.min(36, Math.ceil(Math.abs(halfShift * 2) * 1.4)));
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const xOff = -halfShift + frac * (halfShift * 2);
    cl3dCtx.save();
    cl3dCtx.translate(xOff, 0);
    cl3dCtx.scale(c >= 0 ? absC : -absC, 1);
    cl3dCtx.filter = `brightness(${(0.72 + frac * 0.36).toFixed(2)})`;
    cl3dCtx.drawImage(cl3dAsset.ext, -W / 2, -H / 2);
    cl3dCtx.restore();
  }

  if (cl3dShineScratch.width !== W || cl3dShineScratch.height !== H) {
    cl3dShineScratch.width = W;
    cl3dShineScratch.height = H;
  }
  cl3dShineCtx.clearRect(0, 0, W, H);
  cl3dShineCtx.globalCompositeOperation = 'source-over';
  cl3dShineCtx.drawImage(c >= 0 ? cl3dAsset.front : cl3dAsset.back, 0, 0);
  if (shine > 0.01) {
    cl3dShineCtx.globalCompositeOperation = 'source-atop';
    const mid = W / 2 + W * 1.4 * s;
    const g = cl3dShineCtx.createLinearGradient(mid - W * 0.5, 0, mid + W * 0.3, H * 0.4);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, `rgba(255,255,255,${(shine * 0.45).toFixed(3)})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    cl3dShineCtx.fillStyle = g;
    cl3dShineCtx.fillRect(0, 0, W, H);
    cl3dShineCtx.globalCompositeOperation = 'source-over';
  }
  cl3dCtx.save();
  cl3dCtx.translate(halfShift, 0);
  cl3dCtx.scale(c >= 0 ? absC : -absC, 1);
  cl3dCtx.drawImage(cl3dShineScratch, -W / 2, -H / 2);
  cl3dCtx.restore();
  cl3dCtx.restore();
}

function champLogoPreviewStep(now) {
  if (settingsModal.hidden || activeSettingsTab !== 'anim-champ-logo3d') {
    cl3dRaf = null;
    return;
  }
  const tSec = (now - cl3dAnimStart) / 1000;
  const cfg = draftSettings.champion?.logo3d || DEFAULT_CHAMPION_CLIENT.logo3d;
  const angle = computeCyclicPreviewAngle(tSec, { ...cfg, count: 0 }, false);
  drawLogo3dPreviewFrame(angle, cfg);
  cl3dRaf = requestAnimationFrame(champLogoPreviewStep);
}

function ensureChampLogoPreviewLoop() {
  loadLogo3dPreviewAsset();
  if (cl3dRaf !== null) return;
  cl3dRaf = requestAnimationFrame(champLogoPreviewStep);
}

document.getElementById('btn-cl3d-test-drop')?.addEventListener('click', () => {
  if (!cl3dWrap) return;
  const dur = Number(draftSettings.champion?.logo3d?.dropDuration) || 1.1;
  cl3dWrap.style.setProperty('--cl3d-drop-dur', `${dur}s`);
  cl3dWrap.classList.remove('drop-in');
  void cl3dWrap.offsetWidth;
  cl3dWrap.classList.add('drop-in');
});

// Champion Confetti & Ribbons Preview (Sub-tab 2H)
const cfBehindCanvas = document.getElementById('cf-champ-behind-canvas');
const cfFrontCanvas = document.getElementById('cf-champ-front-canvas');
const cfMkBurst = document.getElementById('cf-mk-burst');
const cfMkCannonL = document.getElementById('cf-mk-cannon-l');
const cfMkCannonR = document.getElementById('cf-mk-cannon-r');
const cfMkRain = document.getElementById('cf-mk-rain');
const cfBehindFx =
  typeof window.ChampionConfettiCanvas === 'function' && cfBehindCanvas
    ? new window.ChampionConfettiCanvas(cfBehindCanvas)
    : null;
const cfFrontFx =
  typeof window.ChampionConfettiCanvas === 'function' && cfFrontCanvas
    ? new window.ChampionConfettiCanvas(cfFrontCanvas)
    : null;
let cfPvToken = 0;
const cfPvIntervals = [];
const cfPvTimeouts = [];
const cfPvRafs = [];

function updateCfPreviewMarkers() {
  const ch = draftSettings.champion || DEFAULT_CHAMPION_CLIENT;
  const bb = ch.burstBehind || DEFAULT_CHAMPION_CLIENT.burstBehind;
  const sc = ch.sideCannons || DEFAULT_CHAMPION_CLIENT.sideCannons;
  const rr = ch.rainRibbons || DEFAULT_CHAMPION_CLIENT.rainRibbons;

  if (cfMkBurst) {
    cfMkBurst.style.left = `${(bb.originX ?? 0.5) * 100}%`;
    cfMkBurst.style.top = `${(bb.originY ?? 0.46) * 100}%`;
    cfMkBurst.hidden = !bb.enabled;
  }
  if (cfMkCannonL && cfMkCannonR) {
    const cx = (sc.originX ?? 0) * 100;
    const cy = (sc.originY ?? 0.65) * 100;
    cfMkCannonL.style.left = `${cx}%`;
    cfMkCannonL.style.top = `${cy}%`;
    cfMkCannonR.style.left = `${100 - cx}%`;
    cfMkCannonR.style.top = `${cy}%`;
    cfMkCannonL.hidden = !sc.enabled;
    cfMkCannonR.hidden = !sc.enabled;
  }
  if (cfMkRain) {
    cfMkRain.style.top = `${Math.max(0, (rr.originY ?? 0) * 100)}%`;
    cfMkRain.hidden = !rr.enabled;
  }
}

function stopChampConfettiPreview() {
  cfPvToken++;
  while (cfPvIntervals.length) clearInterval(cfPvIntervals.pop());
  while (cfPvTimeouts.length) clearTimeout(cfPvTimeouts.pop());
  while (cfPvRafs.length) cancelAnimationFrame(cfPvRafs.pop());
  cfBehindFx?.clear();
  cfFrontFx?.clear();
}

function runChampConfettiPreview(mode = 'all') {
  stopChampConfettiPreview();
  const token = cfPvToken;
  if (settingsModal.hidden || activeSettingsTab !== 'anim-champ-confetti') return;
  const ch = draftSettings.champion || DEFAULT_CHAMPION_CLIENT;
  const rnd = (a, b) => Math.random() * (b - a) + a;

  if ((mode === 'all' && ch.burstBehind.enabled) || mode === 'burst') {
    const bb = ch.burstBehind;
    const end = bb.loop ? Infinity : Date.now() + bb.duration * 1000;
    const fire = () => {
      const liveBB = draftSettings.champion?.burstBehind || bb;
      if (token !== cfPvToken || settingsModal.hidden || activeSettingsTab !== 'anim-champ-confetti' || Date.now() > end) return false;
      cfBehindFx?.fire({
        angle: rnd(liveBB.angleMin, liveBB.angleMax),
        spread: rnd(liveBB.spreadMin, liveBB.spreadMax),
        particleCount: Math.max(10, Math.round(rnd(liveBB.countMin, liveBB.countMax) * 0.6)),
        origin: { x: liveBB.originX ?? 0.5, y: liveBB.originY ?? 0.46 },
        startVelocity: 48,
        ticks: 260,
        scalar: liveBB.scalar ?? 2.1,
      });
      return true;
    };
    fire();
    const id = setInterval(() => { if (!fire()) clearInterval(id); }, Math.max(250, bb.intervalMs));
    cfPvIntervals.push(id);
  }

  if ((mode === 'all' && ch.sideCannons.enabled) || mode === 'cannons') {
    const sc = ch.sideCannons;
    const end = sc.loop ? Infinity : Date.now() + Math.min(10, sc.duration) * 1000;
    let last = 0;
    const step = (now) => {
      const liveSC = draftSettings.champion?.sideCannons || sc;
      if (token !== cfPvToken || settingsModal.hidden || activeSettingsTab !== 'anim-champ-confetti' || Date.now() >= end) return;
      if (now - last >= 32) {
        last = now;
        const colors = [liveSC.color1, liveSC.color2];
        const cx = liveSC.originX ?? 0;
        const cy = liveSC.originY ?? 0.65;
        const scalar = liveSC.scalar ?? 2.0;
        cfBehindFx?.fire({ particleCount: liveSC.particleCount, angle: liveSC.angle, spread: liveSC.spread, origin: { x: cx, y: cy }, colors, startVelocity: 58, ticks: 280, scalar });
        cfBehindFx?.fire({ particleCount: liveSC.particleCount, angle: 180 - liveSC.angle, spread: liveSC.spread, origin: { x: 1 - cx, y: cy }, colors, startVelocity: 58, ticks: 280, scalar });
      }
      cfPvRafs.push(requestAnimationFrame(step));
    };
    cfPvRafs.push(requestAnimationFrame(step));
  }

  if ((mode === 'all' && ch.rainRibbons.enabled) || mode === 'rain') {
    const rr = ch.rainRibbons;
    const end = rr.loop ? Infinity : Date.now() + rr.duration * 1000;
    const rId = setInterval(() => {
      const liveRR = draftSettings.champion?.rainRibbons || rr;
      if (token !== cfPvToken || settingsModal.hidden || activeSettingsTab !== 'anim-champ-confetti' || Date.now() >= end) {
        clearInterval(rId);
        return;
      }
      cfFrontFx?.fire({
        particleCount: Math.max(1, Math.round(liveRR.particleCount * 0.7)),
        angle: 270,
        spread: liveRR.spread,
        origin: { x: Math.random(), y: liveRR.originY ?? 0 },
        startVelocity: 8,
        gravity: liveRR.gravity,
        ticks: 0,
        colors: liveRR.colors,
        scalar: liveRR.scalar ?? 2.0,
      });
    }, Math.max(35, rr.intervalMs));
    cfPvIntervals.push(rId);

    if (rr.ribbonsEnabled) {
      const to = setTimeout(() => {
        const liveRR = draftSettings.champion?.rainRibbons || rr;
        if (token !== cfPvToken || settingsModal.hidden || activeSettingsTab !== 'anim-champ-confetti' || Date.now() >= end || !liveRR.ribbonsEnabled) return;
        cfFrontFx?.fireRibbons({ colors: liveRR.colors, scalar: liveRR.scalar ?? 2.0, originY: liveRR.originY ?? 0, count: 24 });
        const ribInt = setInterval(() => {
          const curRR = draftSettings.champion?.rainRibbons || rr;
          if (token !== cfPvToken || settingsModal.hidden || activeSettingsTab !== 'anim-champ-confetti' || Date.now() >= end || !curRR.ribbonsEnabled) {
            clearInterval(ribInt);
            return;
          }
          cfFrontFx?.fireRibbons({ colors: curRR.colors, scalar: curRR.scalar ?? 2.0, originY: curRR.originY ?? 0, count: 24 });
        }, Math.max(500, liveRR.ribbonInterval * 1000));
        cfPvIntervals.push(ribInt);
      }, Math.max(0, rr.ribbonDelay * 1000));
      cfPvTimeouts.push(to);
    }
  }
}

document.getElementById('btn-cf-preview-all')?.addEventListener('click', () => runChampConfettiPreview('all'));
document.getElementById('btn-cf-preview-stop')?.addEventListener('click', () => stopChampConfettiPreview());
document.getElementById('btn-test-cf-burst')?.addEventListener('click', () => runChampConfettiPreview('burst'));
document.getElementById('btn-test-cf-cannons')?.addEventListener('click', () => runChampConfettiPreview('cannons'));
document.getElementById('btn-test-cf-rain')?.addEventListener('click', () => runChampConfettiPreview('rain'));

// ============================================================================
// Tab 6: Backup (.zip & .json) + Reset
// ============================================================================
document.getElementById('btn-export-zip').addEventListener('click', () => {
  window.location.href = '/api/backup/zip';
  showToast('Gerando backup completo (.zip)...');
});

const importZipInput = document.getElementById('import-zip-input');
document.getElementById('btn-import-zip').addEventListener('click', () => importZipInput.click());
importZipInput.addEventListener('change', async () => {
  const file = importZipInput.files?.[0];
  if (!file) return;
  if (
    !confirm(
      'Importar este backup ZIP substituirá todos os dados, configurações e mídias atuais. Continuar?'
    )
  ) {
    importZipInput.value = '';
    return;
  }
  const form = new FormData();
  form.append('backup', file);
  try {
    const res = await fetch('/api/backup/zip', { method: 'POST', body: form });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Falha ao importar ZIP');
    appState = data.state;
    draftSettings = cloneSettings(appState.settings);
    draftSoundpad = cloneSoundpadSettings(appState.soundpad);
    settingsModal.hidden = true;
    renderAll();
    showToast(`Backup restaurado! (${data.importedLogos} logos, ${data.importedSounds} áudios)`);
  } catch (err) {
    showToast(err.message);
  } finally {
    importZipInput.value = '';
  }
});

document.getElementById('btn-export-json').addEventListener('click', () => {
  const blob = new Blob(
    [
      JSON.stringify(
        {
          activePhase: appState.activePhase,
          settings: appState.settings,
          soundpad: appState.soundpad,
          matches: appState.matches,
          phase2: appState.phase2,
          phase3: appState.phase3,
        },
        null,
        2
      ),
    ],
    { type: 'application/json' }
  );
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'copa-bomba-patch-backup.json';
  a.click();
  URL.revokeObjectURL(url);
});

const importJsonInput = document.getElementById('import-json-input');
document.getElementById('btn-import-json').addEventListener('click', () => importJsonInput.click());
importJsonInput.addEventListener('change', async () => {
  const file = importJsonInput.files?.[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    appState = await apiJson('/api/state', {
      method: 'PUT',
      body: JSON.stringify(parsed),
    });
    draftSettings = cloneSettings(appState.settings);
    draftSoundpad = cloneSoundpadSettings(appState.soundpad);
    settingsModal.hidden = true;
    renderAll();
    showToast('Backup JSON (dados + configurações) importado!');
  } catch (err) {
    showToast(err.message || 'JSON inválido');
  } finally {
    importJsonInput.value = '';
  }
});

document.getElementById('btn-reset-scores').addEventListener('click', async () => {
  if (
    !confirm(
      'Resetar TODAS as partidas do campeonato? Os jogadores, times e logos da Fase 1 e todas as configurações serão mantidos, mas todos os placares, Fase 2 e Final serão zerados.'
    )
  ) {
    return;
  }
  try {
    appState = await apiJson('/api/reset-scores', { method: 'POST' });
    settingsModal.hidden = true;
    renderAll();
    showToast('Todas as partidas foram resetadas (times da Fase 1 mantidos)!');
  } catch (err) {
    showToast(err.message);
  }
});

document.getElementById('btn-reset-phase2-modal').addEventListener('click', async () => {
  if (!confirm('Limpar todos os times, placares e vencedores da Fase 2?')) return;
  try {
    appState = await apiJson('/api/phase2/reset', { method: 'POST' });
    settingsModal.hidden = true;
    renderAll();
    showToast('Fase 2 limpa!');
  } catch (err) {
    showToast(err.message);
  }
});

document.getElementById('btn-reset-phase3-modal').addEventListener('click', async () => {
  if (!confirm('Limpar os times, placar e campeão da Final?')) return;
  try {
    appState = await apiJson('/api/phase3/reset', { method: 'POST' });
    settingsModal.hidden = true;
    renderAll();
    showToast('Final limpa!');
  } catch (err) {
    showToast(err.message);
  }
});

document.getElementById('btn-wipe-all').addEventListener('click', async () => {
  if (
    !confirm(
      'ATENÇÃO: Isso apagará TODOS os nomes de jogadores, times, logos aplicadas, placares, Fase 2 e Final para começar do zero.\n\nAs configurações do painel e os arquivos da galeria de logos serão mantidos. Deseja continuar?'
    )
  ) {
    return;
  }
  try {
    appState = await apiJson('/api/wipe-all', { method: 'POST' });
    stopPreviewLoops();
    settingsModal.hidden = true;
    renderAll();
    showToast('Todos os dados de times e jogadores foram apagados!');
  } catch (err) {
    showToast(err.message);
  }
});

// ============================================================================
// Soundpad Adaptive UI, CRUD & Local Audio Player
// ============================================================================
const workspaceLayoutEl = document.getElementById('workspace-layout');
const previewWorkspaceEl = document.getElementById('preview-workspace');
const spPreviewLeftPanelEl = document.getElementById('sp-preview-left-panel');
const soundpadSidebarEl = document.getElementById('soundpad-sidebar');
const spPreviewRightEl = document.getElementById('soundpad-preview-right');
const spPreviewControlsEl = document.getElementById('sp-preview-controls');
const spSidebarControlsEl = document.getElementById('sp-sidebar-controls');
const spSidebarGridEl = document.getElementById('sp-sidebar-grid');

const SOUNDPAD_EVENT_LABELS = {
  match_start: 'Início',
  goal: 'Gol',
  match_end: 'Fim',
  qualify: 'Classif.',
  champion: 'Campeão',
  phase_change: 'Fase',
};

const soundpadModal = document.getElementById('soundpad-modal');
const soundpadForm = document.getElementById('soundpad-form');
const spEditIdInput = document.getElementById('sp-edit-id');
const spItemNameInput = document.getElementById('sp-item-name');
const spItemAudioInput = document.getElementById('sp-item-audio');
const spItemImageInput = document.getElementById('sp-item-image');
const spCoverPicker = document.getElementById('sp-cover-picker');
const spClearCoverBtn = document.getElementById('btn-sp-clear-cover');
const spImagePreview = document.getElementById('sp-image-preview');
const spImagePlaceholder = document.getElementById('sp-image-placeholder');
const spAudioDropzone = document.getElementById('sp-audio-dropzone');
const spTrimmerBox = document.getElementById('sp-trimmer-box');
const spTrimFilename = document.getElementById('sp-trim-filename');
const spTrimDurationBadge = document.getElementById('sp-trim-duration-badge');
const spChangeAudioBtn = document.getElementById('btn-sp-change-audio');
const spWaveformCanvas = document.getElementById('sp-waveform-canvas');
const spPreviewPlayBtn = document.getElementById('btn-sp-preview-play');
const spPlayIcon = document.getElementById('sp-play-icon');
const spPlayLabel = document.getElementById('sp-play-label');
const spTrimStartInput = document.getElementById('sp-trim-start');
const spTrimEndInput = document.getElementById('sp-trim-end');
const spTrimResetBtn = document.getElementById('btn-sp-trim-reset');
const spItemVolumeInput = document.getElementById('sp-item-volume');
const spItemVolumeLabel = document.getElementById('sp-item-volume-label');

const panelSoundpadAudios = new Map();
const playingSoundpadIds = new Set();

function syncPlayingPadHighlights() {
  document.querySelectorAll('.sp-pad-card[data-sp-id]').forEach((card) => {
    card.classList.toggle('playing', playingSoundpadIds.has(card.dataset.spId));
  });
}

function stopPanelSoundpadItem(id) {
  const set = panelSoundpadAudios.get(id);
  if (set) {
    for (const a of set) {
      if (a._trimTimer) {
        clearTimeout(a._trimTimer);
        a._trimTimer = null;
      }
      try {
        a.pause();
        a.currentTime = 0;
      } catch {}
    }
    panelSoundpadAudios.delete(id);
  }
  playingSoundpadIds.delete(id);
  syncPlayingPadHighlights();
}

function stopAllPanelSoundpadAudios() {
  for (const id of Array.from(panelSoundpadAudios.keys())) {
    stopPanelSoundpadItem(id);
  }
  playingSoundpadIds.clear();
  syncPlayingPadHighlights();
}

function notifyPanelSoundpadEnded(id, playId) {
  fetch('/api/soundpad/ended', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, playId }),
    keepalive: true,
  }).catch(() => {});
}

function handlePanelSoundpadPlay(payload) {
  if (!payload || !payload.audioUrl) return;
  if (!payload.overlap) {
    stopAllPanelSoundpadAudios();
  }
  // Always highlight across tabs even when Painel is muted
  playingSoundpadIds.add(payload.id);
  syncPlayingPadHighlights();

  if (payload.mutePanel) return;

  const audio = new Audio(payload.audioUrl);
  audio.volume = typeof payload.effectiveVolume === 'number' ? Math.min(1, Math.max(0, payload.effectiveVolume)) : 0.85;
  const trimStart = typeof payload.trimStart === 'number' && payload.trimStart > 0 ? payload.trimStart : 0;
  const trimEnd = typeof payload.trimEnd === 'number' && payload.trimEnd > trimStart ? payload.trimEnd : null;

  if (!panelSoundpadAudios.has(payload.id)) {
    panelSoundpadAudios.set(payload.id, new Set());
  }
  panelSoundpadAudios.get(payload.id).add(audio);

  let cleaned = false;
  const cleanup = (reportEnded) => {
    if (cleaned) return;
    cleaned = true;
    if (audio._trimTimer) {
      clearTimeout(audio._trimTimer);
      audio._trimTimer = null;
    }
    try {
      audio.pause();
    } catch {}
    const set = panelSoundpadAudios.get(payload.id);
    if (set) {
      set.delete(audio);
      if (set.size === 0) {
        panelSoundpadAudios.delete(payload.id);
      }
    }
    if (reportEnded) {
      notifyPanelSoundpadEnded(payload.id, payload.playId);
    }
  };

  const applyTrimAndSchedule = () => {
    if (trimStart > 0) {
      try {
        audio.currentTime = trimStart;
      } catch {}
    }
    if (trimEnd !== null) {
      const remainMs = Math.max(20, (trimEnd - (audio.currentTime || trimStart)) * 1000);
      if (audio._trimTimer) clearTimeout(audio._trimTimer);
      audio._trimTimer = setTimeout(() => cleanup(true), remainMs);
    }
  };

  if (trimEnd !== null) {
    audio.addEventListener('timeupdate', () => {
      if (audio.currentTime >= trimEnd) {
        cleanup(true);
      }
    });
  }

  audio.addEventListener('loadedmetadata', applyTrimAndSchedule, { once: true });
  audio.addEventListener('ended', () => cleanup(true), { once: true });
  audio.addEventListener('error', () => cleanup(false), { once: true });
  if (audio.readyState >= 1) applyTrimAndSchedule();
  audio.play().catch(() => cleanup(false));
}

async function patchSoundpadSettings(patch) {
  try {
    appState = await apiJson('/api/soundpad/settings', {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
    renderSoundpad();
  } catch (err) {
    showToast(err.message);
  }
}

function createSpeakerSvg(muted) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  const poly = document.createElementNS(ns, 'polygon');
  poly.setAttribute('points', '11 5 6 9 2 9 2 15 6 15 11 19 11 5');
  svg.append(poly);
  if (muted) {
    const l1 = document.createElementNS(ns, 'line');
    l1.setAttribute('x1', '23');
    l1.setAttribute('y1', '9');
    l1.setAttribute('x2', '17');
    l1.setAttribute('y2', '15');
    const l2 = document.createElementNS(ns, 'line');
    l2.setAttribute('x1', '17');
    l2.setAttribute('y1', '9');
    l2.setAttribute('x2', '23');
    l2.setAttribute('y2', '15');
    svg.append(l1, l2);
  } else {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', 'M15.54 8.46a5 5 0 0 1 0 7.07');
    svg.append(p);
  }
  return svg;
}

function createStopSvg() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  const r = document.createElementNS(ns, 'rect');
  r.setAttribute('x', '5');
  r.setAttribute('y', '5');
  r.setAttribute('width', '14');
  r.setAttribute('height', '14');
  r.setAttribute('rx', '2');
  svg.append(r);
  return svg;
}

function buildSoundpadControlsBar() {
  const sp = appState.soundpad || DEFAULT_SOUNDPAD_CLIENT;
  const volPct = Math.round((typeof sp.globalVolume === 'number' ? sp.globalVolume : 0.85) * 100);
  const frag = document.createDocumentFragment();

  const volCard = document.createElement('div');
  volCard.className = 'sp-vol-card';
  const volHead = document.createElement('div');
  volHead.className = 'sp-vol-head';
  const volText = document.createElement('span');
  volText.textContent = 'Volume Global';
  const volOut = document.createElement('output');
  volOut.textContent = `${volPct}%`;
  volHead.append(volText, volOut);
  const volSlider = document.createElement('input');
  volSlider.type = 'range';
  volSlider.min = '0';
  volSlider.max = '100';
  volSlider.value = String(volPct);
  volSlider.addEventListener('input', () => {
    volOut.textContent = `${volSlider.value}%`;
  });
  volSlider.addEventListener('change', () => {
    patchSoundpadSettings({ globalVolume: Number(volSlider.value) / 100 });
  });
  volCard.append(volHead, volSlider);

  const muteGrid = document.createElement('div');
  muteGrid.className = 'sp-mute-grid';

  const mutePanelBtn = document.createElement('button');
  mutePanelBtn.type = 'button';
  mutePanelBtn.className = `btn btn-secondary btn-sm sp-btn-toggle ${sp.mutePanel ? 'muted' : ''}`;
  mutePanelBtn.append(createSpeakerSvg(Boolean(sp.mutePanel)), document.createTextNode(sp.mutePanel ? 'Painel: Mudo' : 'Painel'));
  mutePanelBtn.title = 'Mutar som no navegador do painel (tocar só na Live/OBS)';
  mutePanelBtn.addEventListener('click', () => patchSoundpadSettings({ mutePanel: !sp.mutePanel }));

  const muteLiveBtn = document.createElement('button');
  muteLiveBtn.type = 'button';
  muteLiveBtn.className = `btn btn-secondary btn-sm sp-btn-toggle ${sp.muteLive ? 'muted' : ''}`;
  muteLiveBtn.append(createSpeakerSvg(Boolean(sp.muteLive)), document.createTextNode(sp.muteLive ? 'Live: Mudo' : 'Live (OBS)'));
  muteLiveBtn.title = 'Mutar som no OBS (tocar só no painel)';
  muteLiveBtn.addEventListener('click', () => patchSoundpadSettings({ muteLive: !sp.muteLive }));

  muteGrid.append(mutePanelBtn, muteLiveBtn);

  const stopBtn = document.createElement('button');
  stopBtn.type = 'button';
  stopBtn.className = 'btn btn-danger-outline btn-sm sp-stop-btn';
  stopBtn.append(createStopSvg(), document.createTextNode('Parar Todos os Sons'));
  stopBtn.addEventListener('click', async () => {
    try {
      await apiJson('/api/soundpad/stop', { method: 'POST' });
    } catch (err) {
      showToast(err.message);
    }
  });

  frag.append(volCard, muteGrid, stopBtn);
  return frag;
}

function createGearSvg() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  const c = document.createElementNS(ns, 'circle');
  c.setAttribute('cx', '12');
  c.setAttribute('cy', '12');
  c.setAttribute('r', '3');
  const p = document.createElementNS(ns, 'path');
  p.setAttribute(
    'd',
    'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z'
  );
  svg.append(c, p);
  return svg;
}

function buildAddSoundCard() {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sp-pad-add';
  btn.title = 'Adicionar novo som ao Soundpad';
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  const l1 = document.createElementNS(ns, 'line');
  l1.setAttribute('x1', '12');
  l1.setAttribute('y1', '5');
  l1.setAttribute('x2', '12');
  l1.setAttribute('y2', '19');
  const l2 = document.createElementNS(ns, 'line');
  l2.setAttribute('x1', '5');
  l2.setAttribute('y1', '12');
  l2.setAttribute('x2', '19');
  l2.setAttribute('y2', '12');
  svg.append(l1, l2);
  const label = document.createElement('span');
  label.textContent = 'Adicionar Som';
  btn.append(svg, label);
  btn.addEventListener('click', () => openSoundpadModal(null));
  return btn;
}

function formatPadTrimLabel(item) {
  const hasStart = typeof item.trimStart === 'number' && item.trimStart > 0.01;
  const hasEnd = typeof item.trimEnd === 'number' && item.trimEnd > 0;
  if (!hasStart && !hasEnd) return '';
  if (hasEnd) {
    const dur = Math.max(0.05, item.trimEnd - (item.trimStart || 0));
    return ` · ${dur.toFixed(1)}s`;
  }
  return ` · +${item.trimStart.toFixed(1)}s`;
}

function buildSoundpadPadCard(item) {
  const card = document.createElement('div');
  card.className = `sp-pad-card ${playingSoundpadIds.has(item.id) ? 'playing' : ''}`;
  card.dataset.spId = item.id;
  const volPct = Math.round((item.volume ?? 1) * 100);
  card.title = `${item.name} (${volPct}%${formatPadTrimLabel(item)})`;

  if (item.imageUrl) {
    const img = document.createElement('img');
    img.className = 'sp-pad-bg';
    img.src = item.imageUrl;
    img.alt = item.name;
    card.append(img);
  }

  const actions = document.createElement('div');
  actions.className = 'sp-pad-actions';

  const cfgBtn = document.createElement('button');
  cfgBtn.type = 'button';
  cfgBtn.className = 'sp-pad-act-btn';
  cfgBtn.append(createGearSvg());
  cfgBtn.title = 'Cortar som e configurar eventos';
  cfgBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openSoundpadModal(item);
  });

  const delBtn = document.createElement('button');
  delBtn.type = 'button';
  delBtn.className = 'sp-pad-act-btn del';
  delBtn.textContent = '×';
  delBtn.title = 'Excluir som';
  delBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    if (!confirm(`Excluir o som "${item.name}" do Soundpad?`)) return;
    try {
      appState = await apiJson(`/api/soundpad/items/${encodeURIComponent(item.id)}`, {
        method: 'DELETE',
      });
      renderAll();
      showToast('Som removido do Soundpad!');
    } catch (err) {
      showToast(err.message);
    }
  });

  actions.append(cfgBtn, delBtn);

  const scrim = document.createElement('div');
  scrim.className = 'sp-pad-scrim';
  const nameEl = document.createElement('span');
  nameEl.className = 'sp-pad-name';
  nameEl.textContent = item.name;
  const metaEl = document.createElement('span');
  metaEl.className = 'sp-pad-meta';
  metaEl.textContent = `Vol: ${volPct}%${formatPadTrimLabel(item)}`;
  scrim.append(nameEl, metaEl);

  if (Array.isArray(item.events) && item.events.length > 0) {
    const badges = document.createElement('div');
    badges.className = 'sp-event-badges';
    for (const ev of item.events) {
      const b = document.createElement('span');
      b.className = 'sp-event-badge';
      b.textContent = SOUNDPAD_EVENT_LABELS[ev] || ev;
      badges.append(b);
    }
    scrim.append(badges);
  }

  card.append(actions, scrim);
  card.addEventListener('click', async () => {
    try {
      await apiJson(`/api/soundpad/play/${encodeURIComponent(item.id)}`, { method: 'POST' });
    } catch (err) {
      showToast(err.message);
    }
  });

  return card;
}

function renderSoundpad() {
  const sp = appState.soundpad || { ...DEFAULT_SOUNDPAD_CLIENT, items: [] };
  const enabled = sp.enabledInPanel !== false;
  const previewOpen = !previewDrawer.hidden;
  const items = Array.isArray(sp.items) ? sp.items : [];
  const isSquare = sp.squarePads !== false;

  if (!enabled) {
    soundpadSidebarEl.hidden = true;
    workspaceLayoutEl.classList.remove('with-soundpad-col');
    previewWorkspaceEl.classList.remove('with-soundpad');
    spPreviewLeftPanelEl.hidden = true;
    spPreviewRightEl.hidden = true;
    spPreviewControlsEl.replaceChildren();
    return;
  }

  if (previewOpen) {
    // Preview OPEN: Controls on the LEFT, independent Preview Card in CENTER, free-flowing scrollable pads on the RIGHT
    soundpadSidebarEl.hidden = true;
    workspaceLayoutEl.classList.remove('with-soundpad-col');
    previewWorkspaceEl.classList.add('with-soundpad');
    spPreviewLeftPanelEl.hidden = false;
    spPreviewRightEl.hidden = false;
    spPreviewRightEl.style.setProperty('--sp-preview-cols', String(sp.previewPadColumns || 3));
    spPreviewRightEl.classList.toggle('is-square', isSquare);

    spPreviewControlsEl.replaceChildren(buildSoundpadControlsBar());

    const rightFrag = document.createDocumentFragment();
    items.forEach((it) => rightFrag.append(buildSoundpadPadCard(it)));
    rightFrag.append(buildAddSoundCard());
    spPreviewRightEl.replaceChildren(rightFrag);
  } else {
    // Preview CLOSED: Soundpad as a 3rd column on the right
    previewWorkspaceEl.classList.remove('with-soundpad');
    spPreviewLeftPanelEl.hidden = true;
    spPreviewRightEl.hidden = true;
    spPreviewControlsEl.replaceChildren();

    soundpadSidebarEl.hidden = false;
    workspaceLayoutEl.classList.add('with-soundpad-col');
    spSidebarControlsEl.replaceChildren(buildSoundpadControlsBar());
    spSidebarGridEl.style.setProperty('--sp-cols', String(sp.padColumns || 2));
    spSidebarGridEl.classList.toggle('is-square', isSquare);

    const frag = document.createDocumentFragment();
    items.forEach((it) => frag.append(buildSoundpadPadCard(it)));
    frag.append(buildAddSoundCard());
    spSidebarGridEl.replaceChildren(frag);
  }
}

// ============================================================================
// Soundpad Modal: Cover Picker + Audio Dropzone + Waveform Mini-Player & Trimmer
// ============================================================================
let spAudioCtx = null;
let spSelectedAudioFile = null;
let spSelectedCoverFile = null;
let spRemoveCoverFlag = false;
let spPreviewObjectUrl = '';
let spPreviewSrc = '';
let spPreviewAudio = null;
let spPreviewRaf = null;
let spAudioDuration = 0;
let spTrimStart = 0;
let spTrimEnd = 0;
let spWaveformPeaks = [];
let spLoadToken = 0;
let spDragMode = null;

function getSpAudioContext() {
  if (!spAudioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) spAudioCtx = new Ctx();
  }
  return spAudioCtx;
}

function setSpPlayButtonVisual(isPlaying) {
  const ns = 'http://www.w3.org/2000/svg';
  spPlayIcon.replaceChildren();
  if (isPlaying) {
    const r = document.createElementNS(ns, 'rect');
    r.setAttribute('x', '5');
    r.setAttribute('y', '5');
    r.setAttribute('width', '14');
    r.setAttribute('height', '14');
    r.setAttribute('rx', '2');
    spPlayIcon.append(r);
    spPlayLabel.textContent = 'Parar';
  } else {
    const poly = document.createElementNS(ns, 'polygon');
    poly.setAttribute('points', '6 4 20 12 6 20 6 4');
    spPlayIcon.append(poly);
    spPlayLabel.textContent = 'Ouvir corte';
  }
}

function stopSpTrimmerPreview(revokeUrl = false) {
  if (spPreviewRaf) {
    cancelAnimationFrame(spPreviewRaf);
    spPreviewRaf = null;
  }
  if (spPreviewAudio) {
    try {
      spPreviewAudio.pause();
    } catch {}
    spPreviewAudio = null;
  }
  if (revokeUrl && spPreviewObjectUrl) {
    try {
      URL.revokeObjectURL(spPreviewObjectUrl);
    } catch {}
    spPreviewObjectUrl = '';
  }
  setSpPlayButtonVisual(false);
  drawSpWaveform();
}

function extractWaveformPeaks(audioBuffer, barCount = 170) {
  const channels = audioBuffer.numberOfChannels || 1;
  const length = audioBuffer.length || 0;
  if (!length) return new Array(barCount).fill(0.15);

  const ch0 = audioBuffer.getChannelData(0);
  const ch1 = channels > 1 ? audioBuffer.getChannelData(1) : null;
  const blockSize = Math.max(1, Math.floor(length / barCount));
  const raw = new Array(barCount);
  let maxPeak = 0.001;

  for (let i = 0; i < barCount; i++) {
    const start = i * blockSize;
    const end = Math.min(length, start + blockSize);
    const stride = Math.max(1, Math.floor((end - start) / 64));
    let peak = 0;
    for (let j = start; j < end; j += stride) {
      const sample = ch1 ? (Math.abs(ch0[j]) + Math.abs(ch1[j])) * 0.5 : Math.abs(ch0[j]);
      if (sample > peak) peak = sample;
    }
    raw[i] = peak;
    if (peak > maxPeak) maxPeak = peak;
  }

  return raw.map((v) => Math.max(0.06, Math.min(1, v / maxPeak)));
}

function buildFallbackPeaks(barCount = 170) {
  const arr = new Array(barCount);
  for (let i = 0; i < barCount; i++) {
    const t = i / Math.max(1, barCount - 1);
    const env = Math.sin(t * Math.PI);
    arr[i] = Math.max(0.12, 0.25 + 0.55 * env * (0.6 + 0.4 * Math.sin(i * 0.45)));
  }
  return arr;
}

function probeAudioDurationFallback(srcUrl) {
  return new Promise((resolve) => {
    const a = new Audio();
    a.preload = 'metadata';
    const done = (dur) => {
      a.removeAttribute('src');
      resolve(Number.isFinite(dur) && dur > 0 ? dur : 0);
    };
    a.addEventListener('loadedmetadata', () => done(a.duration), { once: true });
    a.addEventListener('error', () => done(0), { once: true });
    a.src = srcUrl;
  });
}

function syncSpTrimInputsAndBadge() {
  const dur = spAudioDuration > 0 ? spAudioDuration : 0;
  spTrimStartInput.max = dur > 0 ? dur.toFixed(2) : '0';
  spTrimEndInput.max = dur > 0 ? dur.toFixed(2) : '0';
  spTrimStartInput.value = spTrimStart.toFixed(2);
  spTrimEndInput.value = spTrimEnd.toFixed(2);

  if (dur <= 0) {
    spTrimDurationBadge.textContent = 'Carregando...';
    return;
  }
  const cutDur = Math.max(0, spTrimEnd - spTrimStart);
  const isTrimmed = spTrimStart > 0.01 || spTrimEnd < dur - 0.02;
  spTrimDurationBadge.textContent = isTrimmed
    ? `Corte: ${cutDur.toFixed(2)}s / ${dur.toFixed(2)}s`
    : `${dur.toFixed(2)}s`;
}

function drawSpWaveform() {
  if (!spWaveformCanvas) return;
  const rect = spWaveformCanvas.getBoundingClientRect();
  const cssW = Math.max(260, Math.round(rect.width || 520));
  const cssH = Math.max(60, Math.round(rect.height || 86));
  const dpr = Math.min(2, window.devicePixelRatio || 1);

  if (spWaveformCanvas.width !== Math.round(cssW * dpr) || spWaveformCanvas.height !== Math.round(cssH * dpr)) {
    spWaveformCanvas.width = Math.round(cssW * dpr);
    spWaveformCanvas.height = Math.round(cssH * dpr);
  }

  const ctx = spWaveformCanvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssW, cssH);

  // Subtle center baseline
  const midY = cssH / 2;
  ctx.fillStyle = 'rgba(148, 163, 184, 0.1)';
  ctx.fillRect(0, midY - 0.5, cssW, 1);

  const dur = spAudioDuration > 0 ? spAudioDuration : 1;
  const startRatio = spAudioDuration > 0 ? Math.min(1, Math.max(0, spTrimStart / dur)) : 0;
  const endRatio = spAudioDuration > 0 ? Math.min(1, Math.max(startRatio, spTrimEnd / dur)) : 1;
  const startX = startRatio * cssW;
  const endX = endRatio * cssW;

  // Selection highlight backdrop
  ctx.fillStyle = 'rgba(225, 29, 72, 0.1)';
  ctx.fillRect(startX, 0, Math.max(1, endX - startX), cssH);

  // Waveform bars
  const peaks = spWaveformPeaks.length > 0 ? spWaveformPeaks : buildFallbackPeaks(150);
  const count = peaks.length;
  const step = cssW / count;
  const barW = Math.max(1.4, step * 0.64);
  const maxBarH = cssH - 18;

  for (let i = 0; i < count; i++) {
    const xCenter = (i + 0.5) * step;
    const inside = xCenter >= startX - 0.5 && xCenter <= endX + 0.5;
    const h = Math.max(3, peaks[i] * maxBarH);
    const x = xCenter - barW / 2;
    const y = midY - h / 2;
    ctx.fillStyle = inside ? '#f43f5e' : 'rgba(148, 163, 184, 0.24)';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, barW, h, 1.5);
    } else {
      ctx.rect(x, y, barW, h);
    }
    ctx.fill();
  }

  // Dimmed shade over excluded segments
  ctx.fillStyle = 'rgba(5, 7, 11, 0.56)';
  if (startX > 0.5) ctx.fillRect(0, 0, startX, cssH);
  if (endX < cssW - 0.5) ctx.fillRect(endX, 0, cssW - endX, cssH);

  // Top & bottom selection rails
  ctx.fillStyle = 'rgba(244, 63, 94, 0.75)';
  ctx.fillRect(startX, 0, Math.max(1, endX - startX), 2);
  ctx.fillRect(startX, cssH - 2, Math.max(1, endX - startX), 2);

  // Playhead when previewing
  if (spPreviewAudio && !spPreviewAudio.paused && spAudioDuration > 0) {
    const curRatio = Math.min(1, Math.max(0, spPreviewAudio.currentTime / spAudioDuration));
    const playX = curRatio * cssW;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(playX - 1, 0, 2, cssH);
  }

  // Start & End draggable handles
  const drawHandle = (hx, isStart) => {
    const clampedX = Math.min(cssW - 2, Math.max(2, hx));
    ctx.fillStyle = '#fb7185';
    ctx.fillRect(clampedX - 1.25, 0, 2.5, cssH);

    const tabW = 10;
    const tabH = 26;
    const tabX = isStart ? Math.min(cssW - tabW, Math.max(0, clampedX - 2)) : Math.max(0, Math.min(cssW - tabW, clampedX - tabW + 2));
    const tabY = midY - tabH / 2;
    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(tabX, tabY, tabW, tabH, 4);
    } else {
      ctx.rect(tabX, tabY, tabW, tabH);
    }
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillRect(tabX + 3.5, tabY + 7, 1, tabH - 14);
    ctx.fillRect(tabX + 5.5, tabY + 7, 1, tabH - 14);
  };

  drawHandle(startX, true);
  drawHandle(endX, false);
  ctx.restore();
}

async function loadAudioIntoSpTrimmer({ arrayBufferPromise, srcUrl, label, initialStart = 0, initialEnd = null }) {
  const token = ++spLoadToken;
  stopSpTrimmerPreview(false);
  spPreviewSrc = srcUrl;
  spTrimFilename.textContent = label;
  spAudioDuration = 0;
  spTrimStart = 0;
  spTrimEnd = 0;
  spWaveformPeaks = [];
  syncSpTrimInputsAndBadge();
  drawSpWaveform();

  let decodedBuffer = null;
  try {
    const buf = await arrayBufferPromise();
    if (token !== spLoadToken) return;
    const ctx = getSpAudioContext();
    if (ctx && buf) {
      decodedBuffer = await ctx.decodeAudioData(buf.slice(0));
    }
  } catch {
    decodedBuffer = null;
  }
  if (token !== spLoadToken) return;

  if (decodedBuffer && decodedBuffer.duration > 0) {
    spAudioDuration = decodedBuffer.duration;
    spWaveformPeaks = extractWaveformPeaks(decodedBuffer, 170);
  } else {
    spAudioDuration = await probeAudioDurationFallback(srcUrl);
    if (token !== spLoadToken) return;
    spWaveformPeaks = buildFallbackPeaks(170);
  }

  const dur = spAudioDuration > 0 ? spAudioDuration : 0;
  const safeStart = dur > 0 ? Math.min(Math.max(0, Number(initialStart) || 0), Math.max(0, dur - 0.05)) : 0;
  const hasExplicitEnd = typeof initialEnd === 'number' && initialEnd > safeStart;
  const safeEnd = dur > 0 ? (hasExplicitEnd ? Math.min(dur, initialEnd) : dur) : 0;

  spTrimStart = safeStart;
  spTrimEnd = safeEnd;
  syncSpTrimInputsAndBadge();
  requestAnimationFrame(drawSpWaveform);
}

function setCoverPreviewState(src) {
  if (src) {
    spImagePreview.src = src;
    spImagePreview.hidden = false;
    spImagePlaceholder.hidden = true;
    spClearCoverBtn.hidden = false;
  } else {
    spImagePreview.removeAttribute('src');
    spImagePreview.hidden = true;
    spImagePlaceholder.hidden = false;
    spClearCoverBtn.hidden = true;
  }
}

function handleSelectedCoverFile(file) {
  if (!file) return;
  spSelectedCoverFile = file;
  spRemoveCoverFlag = false;
  const reader = new FileReader();
  reader.onload = () => {
    setCoverPreviewState(String(reader.result || ''));
  };
  reader.readAsDataURL(file);
}

function handleSelectedAudioFile(file) {
  if (!file) return;
  // Disallow replacing audio when editing an existing sound
  if (spEditIdInput.value.trim()) return;

  stopSpTrimmerPreview(true);
  spSelectedAudioFile = file;
  spPreviewObjectUrl = URL.createObjectURL(file);

  if (!spItemNameInput.value.trim()) {
    spItemNameInput.value = file.name.replace(/\.[^.]+$/, '').slice(0, 60);
  }

  spAudioDropzone.hidden = true;
  spTrimmerBox.hidden = false;
  spChangeAudioBtn.hidden = false;

  loadAudioIntoSpTrimmer({
    arrayBufferPromise: () => file.arrayBuffer(),
    srcUrl: spPreviewObjectUrl,
    label: file.name,
    initialStart: 0,
    initialEnd: null,
  });
}

function openSoundpadModal(item) {
  const isEdit = Boolean(item);
  stopSpTrimmerPreview(true);
  spLoadToken++;
  spSelectedAudioFile = null;
  spSelectedCoverFile = null;
  spRemoveCoverFlag = false;

  document.getElementById('soundpad-modal-title').textContent = isEdit
    ? `Cortar & Configurar: ${item.name}`
    : 'Adicionar Som ao Soundpad';
  spEditIdInput.value = isEdit ? item.id : '';
  spItemNameInput.value = isEdit ? item.name : '';
  spItemAudioInput.value = '';
  spItemImageInput.value = '';

  if (isEdit && item.imageUrl) {
    setCoverPreviewState(item.imageUrl);
  } else {
    setCoverPreviewState('');
  }

  const volPct = isEdit ? Math.round((item.volume ?? 1) * 100) : 100;
  spItemVolumeInput.value = String(volPct);
  spItemVolumeLabel.textContent = `${volPct}%`;

  const selectedEvents = new Set(isEdit && Array.isArray(item.events) ? item.events : []);
  document.querySelectorAll('input[name="sp-event"]').forEach((cb) => {
    cb.checked = selectedEvents.has(cb.value);
  });

  if (isEdit && item.audioUrl) {
    // Edit mode: ONLY show the mini-player & waveform trimmer — NO audio replacement allowed
    spAudioDropzone.hidden = true;
    spChangeAudioBtn.hidden = true;
    spTrimmerBox.hidden = false;
    const filename = decodeURIComponent(item.audioUrl.split('/').pop());
    soundpadModal.hidden = false;
    loadAudioIntoSpTrimmer({
      arrayBufferPromise: () => fetch(item.audioUrl).then((r) => (r.ok ? r.arrayBuffer() : null)),
      srcUrl: item.audioUrl,
      label: filename,
      initialStart: item.trimStart || 0,
      initialEnd: typeof item.trimEnd === 'number' ? item.trimEnd : null,
    });
  } else {
    // Create mode: show clean audio dropzone until a file is chosen
    spAudioDropzone.hidden = false;
    spTrimmerBox.hidden = true;
    spChangeAudioBtn.hidden = false;
    spPreviewSrc = '';
    spAudioDuration = 0;
    spTrimStart = 0;
    spTrimEnd = 0;
    spWaveformPeaks = [];
    soundpadModal.hidden = false;
  }
}

// Cover photo picker & clear
spCoverPicker.addEventListener('click', () => spItemImageInput.click());
spCoverPicker.addEventListener('dragover', (e) => e.preventDefault());
spCoverPicker.addEventListener('drop', (e) => {
  e.preventDefault();
  const f = e.dataTransfer?.files?.[0];
  if (f && f.type.startsWith('image/')) handleSelectedCoverFile(f);
});
spItemImageInput.addEventListener('change', () => {
  const f = spItemImageInput.files?.[0];
  if (f) handleSelectedCoverFile(f);
});
spClearCoverBtn.addEventListener('click', () => {
  spItemImageInput.value = '';
  spSelectedCoverFile = null;
  spRemoveCoverFlag = true;
  setCoverPreviewState('');
});

// Audio dropzone & change button (create mode only)
spAudioDropzone.addEventListener('click', () => {
  if (!spEditIdInput.value.trim()) spItemAudioInput.click();
});
spAudioDropzone.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && !spEditIdInput.value.trim()) {
    e.preventDefault();
    spItemAudioInput.click();
  }
});
spAudioDropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  if (!spEditIdInput.value.trim()) spAudioDropzone.classList.add('dragover');
});
spAudioDropzone.addEventListener('dragleave', () => spAudioDropzone.classList.remove('dragover'));
spAudioDropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  spAudioDropzone.classList.remove('dragover');
  if (spEditIdInput.value.trim()) return;
  const f = e.dataTransfer?.files?.[0];
  if (f) handleSelectedAudioFile(f);
});
spChangeAudioBtn.addEventListener('click', () => {
  if (!spEditIdInput.value.trim()) spItemAudioInput.click();
});
spItemAudioInput.addEventListener('change', () => {
  const f = spItemAudioInput.files?.[0];
  if (f) handleSelectedAudioFile(f);
});

// Waveform canvas pointer dragging
function updateSpTrimFromCanvasX(clientX) {
  if (!spWaveformCanvas || spAudioDuration <= 0 || !spDragMode) return;
  const rect = spWaveformCanvas.getBoundingClientRect();
  if (!rect.width) return;
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  const t = ratio * spAudioDuration;
  const minGap = Math.min(0.05, spAudioDuration * 0.25);

  if (spDragMode === 'start') {
    spTrimStart = Math.min(Math.max(0, t), Math.max(0, spTrimEnd - minGap));
  } else if (spDragMode === 'end') {
    spTrimEnd = Math.max(Math.min(spAudioDuration, t), Math.min(spAudioDuration, spTrimStart + minGap));
  }
  syncSpTrimInputsAndBadge();
  drawSpWaveform();
}

spWaveformCanvas.addEventListener('pointerdown', (e) => {
  if (spAudioDuration <= 0) return;
  const rect = spWaveformCanvas.getBoundingClientRect();
  if (!rect.width) return;
  const x = e.clientX - rect.left;
  const startX = (spTrimStart / spAudioDuration) * rect.width;
  const endX = (spTrimEnd / spAudioDuration) * rect.width;
  const dStart = Math.abs(x - startX);
  const dEnd = Math.abs(x - endX);

  spDragMode = dStart <= dEnd ? 'start' : 'end';
  try {
    spWaveformCanvas.setPointerCapture(e.pointerId);
  } catch {}
  updateSpTrimFromCanvasX(e.clientX);
});

spWaveformCanvas.addEventListener('pointermove', (e) => {
  if (!spDragMode) return;
  updateSpTrimFromCanvasX(e.clientX);
});

spWaveformCanvas.addEventListener('pointerup', (e) => {
  if (!spDragMode) return;
  spDragMode = null;
  try {
    spWaveformCanvas.releasePointerCapture(e.pointerId);
  } catch {}
});
spWaveformCanvas.addEventListener('pointercancel', () => {
  spDragMode = null;
});

// Numeric trim inputs & reset
spTrimStartInput.addEventListener('change', () => {
  if (spAudioDuration <= 0) return;
  const val = Number(spTrimStartInput.value);
  const minGap = Math.min(0.05, spAudioDuration * 0.25);
  spTrimStart = Number.isFinite(val) ? Math.min(Math.max(0, val), Math.max(0, spTrimEnd - minGap)) : 0;
  syncSpTrimInputsAndBadge();
  drawSpWaveform();
});

spTrimEndInput.addEventListener('change', () => {
  if (spAudioDuration <= 0) return;
  const val = Number(spTrimEndInput.value);
  const minGap = Math.min(0.05, spAudioDuration * 0.25);
  spTrimEnd = Number.isFinite(val)
    ? Math.max(Math.min(spAudioDuration, val), Math.min(spAudioDuration, spTrimStart + minGap))
    : spAudioDuration;
  syncSpTrimInputsAndBadge();
  drawSpWaveform();
});

spTrimResetBtn.addEventListener('click', () => {
  if (spAudioDuration <= 0) return;
  spTrimStart = 0;
  spTrimEnd = spAudioDuration;
  syncSpTrimInputsAndBadge();
  drawSpWaveform();
});

// Mini-player preview button ("Ouvir corte" / "Parar")
spPreviewPlayBtn.addEventListener('click', () => {
  if (spPreviewAudio && !spPreviewAudio.paused) {
    stopSpTrimmerPreview(false);
    return;
  }
  if (!spPreviewSrc) {
    showToast('Selecione um arquivo de áudio primeiro.');
    return;
  }
  stopSpTrimmerPreview(false);
  const audio = new Audio(spPreviewSrc);
  audio.volume = Math.min(1, Math.max(0, Number(spItemVolumeInput.value) / 100));
  spPreviewAudio = audio;

  const startAt = spTrimStart > 0 ? spTrimStart : 0;
  const stopAt = spAudioDuration > 0 && spTrimEnd > startAt ? spTrimEnd : null;

  const tick = () => {
    if (spPreviewAudio !== audio) return;
    if (stopAt !== null && audio.currentTime >= stopAt) {
      stopSpTrimmerPreview(false);
      return;
    }
    drawSpWaveform();
    if (!audio.paused && !audio.ended) {
      spPreviewRaf = requestAnimationFrame(tick);
    }
  };

  audio.addEventListener('ended', () => {
    if (spPreviewAudio === audio) stopSpTrimmerPreview(false);
  });
  audio.addEventListener('error', () => {
    if (spPreviewAudio === audio) {
      stopSpTrimmerPreview(false);
      showToast('Não foi possível reproduzir a prévia.');
    }
  });

  const begin = () => {
    if (startAt > 0) {
      try {
        audio.currentTime = startAt;
      } catch {}
    }
    setSpPlayButtonVisual(true);
    audio
      .play()
      .then(() => {
        spPreviewRaf = requestAnimationFrame(tick);
      })
      .catch(() => {
        stopSpTrimmerPreview(false);
        showToast('Não foi possível iniciar o áudio.');
      });
  };

  if (audio.readyState >= 1) {
    begin();
  } else {
    audio.addEventListener('loadedmetadata', begin, { once: true });
  }
});

spItemVolumeInput.addEventListener('input', () => {
  spItemVolumeLabel.textContent = `${spItemVolumeInput.value}%`;
  if (spPreviewAudio) {
    spPreviewAudio.volume = Math.min(1, Math.max(0, Number(spItemVolumeInput.value) / 100));
  }
});

soundpadForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const editId = spEditIdInput.value.trim();
  if (!editId && !spSelectedAudioFile) {
    showToast('Selecione um arquivo de áudio.');
    return;
  }

  const form = new FormData();
  form.append('name', spItemNameInput.value.trim());
  form.append('volume', String(Number(spItemVolumeInput.value) / 100));
  form.append('trimStart', String(Number(spTrimStart.toFixed(3))));
  const isTrimmedEnd = spAudioDuration > 0 && spTrimEnd > spTrimStart && spTrimEnd < spAudioDuration - 0.02;
  form.append('trimEnd', isTrimmedEnd ? String(Number(spTrimEnd.toFixed(3))) : '');

  if (!editId && spSelectedAudioFile) {
    form.append('audio', spSelectedAudioFile);
  }
  if (spSelectedCoverFile) {
    form.append('image', spSelectedCoverFile);
  }
  if (editId && spRemoveCoverFlag) {
    form.append('removeImage', 'true');
  }
  const selectedEvents = Array.from(document.querySelectorAll('input[name="sp-event"]:checked')).map(
    (cb) => cb.value
  );
  form.append('events', JSON.stringify(selectedEvents));

  const url = editId ? `/api/soundpad/items/${encodeURIComponent(editId)}` : '/api/soundpad/items';
  const method = editId ? 'PATCH' : 'POST';

  try {
    const res = await fetch(url, { method, body: form });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao salvar som');
    appState = data.state;
    stopSpTrimmerPreview(true);
    soundpadModal.hidden = true;
    renderAll();
    showToast(editId ? 'Som atualizado!' : 'Som adicionado ao Soundpad!');
  } catch (err) {
    showToast(err.message);
  }
});

// SSE connection
function connectSSE() {
  const es = new EventSource('/api/events');

  es.onopen = () => {
    sseBadgeEl.textContent = 'Ao vivo';
    sseBadgeEl.className = 'status-badge status-live';
  };

  es.addEventListener('state', (event) => {
    try {
      appState = JSON.parse(event.data);
      sseBadgeEl.textContent = 'Ao vivo';
      sseBadgeEl.className = 'status-badge status-live';
      renderAll();
    } catch {}
  });

  es.addEventListener('soundpad_active', (event) => {
    try {
      const ids = JSON.parse(event.data);
      playingSoundpadIds.clear();
      if (Array.isArray(ids)) ids.forEach((id) => playingSoundpadIds.add(id));
      syncPlayingPadHighlights();
    } catch {}
  });

  es.addEventListener('soundpad_play', (event) => {
    try {
      handlePanelSoundpadPlay(JSON.parse(event.data));
    } catch {}
  });

  es.addEventListener('soundpad_stop_item', (event) => {
    try {
      const { id } = JSON.parse(event.data);
      if (id) stopPanelSoundpadItem(id);
    } catch {}
  });

  es.addEventListener('soundpad_stop', () => {
    stopAllPanelSoundpadAudios();
  });

  es.onerror = () => {
    sseBadgeEl.textContent = 'Reconectando...';
    sseBadgeEl.className = 'status-badge status-connecting';
  };
}

syncFilterControlsUI();

apiJson('/api/state')
  .then((data) => {
    appState = data;
    draftSettings = cloneSettings(appState.settings);
    draftSoundpad = cloneSoundpadSettings(appState.soundpad);
    renderAll();
  })
  .catch(() => {})
  .finally(() => connectSSE());

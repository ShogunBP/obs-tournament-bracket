const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const LOGOS_DIR = path.join(DATA_DIR, 'uploads', 'logos');
const SOUNDS_DIR = path.join(DATA_DIR, 'uploads', 'sounds');
const SOUNDPAD_AUDIO_DIR = path.join(DATA_DIR, 'uploads', 'soundpad', 'audio');
const SOUNDPAD_IMAGES_DIR = path.join(DATA_DIR, 'uploads', 'soundpad', 'images');
const STATE_FILE = path.join(DATA_DIR, 'tournament.json');
const TABELA_FILE = path.join(ROOT_DIR, 'tabela.txt');

const DEFAULT_TRANSITION = {
  enabled: true,
  duration: 0.95,
  hold: 0.5,
  wave: 75,
  direction: 'down',
  logo: true,
  fadeEdge: 0.35,
};

const DEFAULT_BADGE3D = {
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

const DEFAULT_CHAMPION = {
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

const DEFAULT_SETTINGS = {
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
  transition: { ...DEFAULT_TRANSITION },
  badge3d: { ...DEFAULT_BADGE3D },
  champion: {
    badge3d: { ...DEFAULT_CHAMPION.badge3d },
    logo3d: { ...DEFAULT_CHAMPION.logo3d },
    burstBehind: { ...DEFAULT_CHAMPION.burstBehind },
    sideCannons: { ...DEFAULT_CHAMPION.sideCannons },
    rainRibbons: { ...DEFAULT_CHAMPION.rainRibbons, colors: [...DEFAULT_CHAMPION.rainRibbons.colors] },
  },
};

const VALID_SOUNDPAD_EVENTS = [
  'match_start',
  'goal',
  'match_end',
  'qualify',
  'champion',
  'phase_change',
];
const VALID_SOUNDPAD_EVENT_SET = new Set(VALID_SOUNDPAD_EVENTS);

const DEFAULT_SOUNDPAD = {
  enabledInPanel: true,
  globalVolume: 0.85,
  mutePanel: false,
  muteLive: false,
  overlap: true,
  eventMode: 'all',
  padColumns: 2,
  previewPadColumns: 3,
  squarePads: true,
  items: [],
};

function ensureDirectories() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(LOGOS_DIR, { recursive: true });
  fs.mkdirSync(SOUNDS_DIR, { recursive: true });
  fs.mkdirSync(SOUNDPAD_AUDIO_DIR, { recursive: true });
  fs.mkdirSync(SOUNDPAD_IMAGES_DIR, { recursive: true });
}

function prettifyTeamName(name) {
  if (!name) return '';
  if (name === 'botafogo') return 'Botafogo';
  if (name.toLowerCase() === 'inter de milão' || name.toLowerCase() === 'inter de milao') {
    return 'Inter de Milão';
  }
  return name;
}

function slugifyTeam(name) {
  return String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function resolveDefaultLogo(teamName) {
  const slug = slugifyTeam(teamName);
  if (!slug) return '';
  for (const ext of ['.png', '.webp', '.svg', '.jpg', '.jpeg']) {
    const filename = `${slug}${ext}`;
    if (fs.existsSync(path.join(LOGOS_DIR, filename))) {
      return `/uploads/logos/${encodeURIComponent(filename)}`;
    }
  }
  return '';
}

/**
 * Parses tabela.txt into 16 deduplicated matches ordered by lowest participant ID.
 */
function parseTabelaTxt(filePath = TABELA_FILE) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Arquivo não encontrado: ${filePath}`);
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  const lines = raw.split(/\r?\n/);
  const participants = new Map();

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('Participantes')) continue;

    const match = trimmed.match(/^(\d+)\s+(.+?)\s{2,}(.+?)\s*->\s*(\d+)$/);
    if (!match) continue;

    const id = Number(match[1]);
    const player = match[2].trim();
    const team = prettifyTeamName(match[3].trim());
    const opponentId = Number(match[4]);

    participants.set(id, { id, player, team, opponentId });
  }

  const seenPairs = new Set();
  const matches = [];
  const sortedIds = Array.from(participants.keys()).sort((a, b) => a - b);

  for (const id of sortedIds) {
    const p1 = participants.get(id);
    const p2 = participants.get(p1.opponentId);
    if (!p2) continue;

    const pairKey = [Math.min(p1.id, p2.id), Math.max(p1.id, p2.id)].join('-');
    if (seenPairs.has(pairKey)) continue;
    seenPairs.add(pairKey);

    matches.push({
      id: matches.length + 1,
      left: { player: p1.player, team: p1.team, logo: resolveDefaultLogo(p1.team) },
      right: { player: p2.player, team: p2.team, logo: resolveDefaultLogo(p2.team) },
      scoreLeft: null,
      scoreRight: null,
      qualified: null,
      started: false,
      ended: false,
    });
  }

  return matches;
}

const PHASE2_COUNTS = { oitavas: 8, quartas: 4, semis: 2 };

function createEmptyMatches() {
  return Array.from({ length: 16 }, (_, i) => ({
    id: i + 1,
    left: { player: '', team: '', logo: '' },
    right: { player: '', team: '', logo: '' },
    scoreLeft: null,
    scoreRight: null,
    qualified: null,
    started: false,
    ended: false,
  }));
}

function createEmptyPhase2Match(id) {
  return {
    id,
    top: { player: '', team: '', logo: '' },
    bottom: { player: '', team: '', logo: '' },
    scoreTop: null,
    scoreBottom: null,
    winner: null,
    started: false,
    ended: false,
  };
}

function createEmptyPhase2() {
  return {
    oitavas: Array.from({ length: PHASE2_COUNTS.oitavas }, (_, i) => createEmptyPhase2Match(i + 1)),
    quartas: Array.from({ length: PHASE2_COUNTS.quartas }, (_, i) => createEmptyPhase2Match(i + 1)),
    semis: Array.from({ length: PHASE2_COUNTS.semis }, (_, i) => createEmptyPhase2Match(i + 1)),
  };
}

function createEmptyPhase3() {
  return {
    left: { player: '', team: '', logo: '' },
    right: { player: '', team: '', logo: '' },
    scoreLeft: null,
    scoreRight: null,
    winner: null,
    started: false,
    ended: false,
  };
}

function createInitialState() {
  return {
    activePhase: 1,
    settings: {
      ...DEFAULT_SETTINGS,
      transition: { ...DEFAULT_TRANSITION },
      badge3d: { ...DEFAULT_BADGE3D },
    },
    soundpad: { ...DEFAULT_SOUNDPAD, items: [] },
    matches: parseTabelaTxt(),
    phase2: createEmptyPhase2(),
    phase3: createEmptyPhase3(),
  };
}

function normalizeScore(val) {
  if (val === null || val === undefined || val === '') return null;
  const num = Number(val);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.floor(num);
}

function normalizeSide(side, fallback = {}) {
  return {
    player: typeof side?.player === 'string' ? side.player : (fallback.player || ''),
    team: typeof side?.team === 'string' ? side.team : (fallback.team || ''),
    logo: typeof side?.logo === 'string' ? side.logo : (fallback.logo || ''),
  };
}

function normalizeMatch(raw, index) {
  const qualified =
    raw?.qualified === 'left' || raw?.qualified === 'right' ? raw.qualified : null;
  const scoreLeft = normalizeScore(raw?.scoreLeft);
  const scoreRight = normalizeScore(raw?.scoreRight);
  const ended = Boolean(raw?.ended || qualified);
  const started = ended ? false : Boolean(raw?.started);
  return {
    id: Number(raw?.id) || index + 1,
    left: normalizeSide(raw?.left),
    right: normalizeSide(raw?.right),
    scoreLeft,
    scoreRight,
    qualified,
    started,
    ended,
  };
}

function normalizePhase2Match(raw, index) {
  const winner =
    raw?.winner === 'top' || raw?.winner === 'bottom' ? raw.winner : null;
  const scoreTop = normalizeScore(raw?.scoreTop);
  const scoreBottom = normalizeScore(raw?.scoreBottom);
  const ended = Boolean(raw?.ended || winner);
  const started = ended ? false : Boolean(raw?.started);
  return {
    id: Number(raw?.id) || index + 1,
    top: normalizeSide(raw?.top),
    bottom: normalizeSide(raw?.bottom),
    scoreTop,
    scoreBottom,
    winner,
    started,
    ended,
  };
}

function normalizePhase2(raw) {
  const out = {};
  for (const [round, count] of Object.entries(PHASE2_COUNTS)) {
    const list = Array.isArray(raw?.[round]) ? raw[round] : [];
    out[round] = Array.from({ length: count }, (_, idx) =>
      normalizePhase2Match(list[idx], idx)
    );
  }
  return out;
}

function normalizePhase3(raw) {
  const winner =
    raw?.winner === 'left' || raw?.winner === 'right' ? raw.winner : null;
  const scoreLeft = normalizeScore(raw?.scoreLeft);
  const scoreRight = normalizeScore(raw?.scoreRight);
  const ended = Boolean(raw?.ended || winner);
  const started = ended ? false : Boolean(raw?.started);
  return {
    left: normalizeSide(raw?.left),
    right: normalizeSide(raw?.right),
    scoreLeft,
    scoreRight,
    winner,
    started,
    ended,
  };
}

function clampNum(val, min, max, fallback) {
  const n = Number(val);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}

function normalizeHex(val, fallback) {
  return typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val.trim())
    ? val.trim()
    : fallback;
}

function normalizeTransition(raw) {
  const dirs = new Set(['down', 'up', 'right', 'left']);
  return {
    enabled: typeof raw?.enabled === 'boolean' ? raw.enabled : DEFAULT_TRANSITION.enabled,
    duration: clampNum(raw?.duration, 0.45, 1.6, DEFAULT_TRANSITION.duration),
    hold: clampNum(raw?.hold, 0.1, 1.5, DEFAULT_TRANSITION.hold),
    wave: clampNum(raw?.wave, 0, 100, DEFAULT_TRANSITION.wave),
    direction: dirs.has(raw?.direction) ? raw.direction : DEFAULT_TRANSITION.direction,
    logo: typeof raw?.logo === 'boolean' ? raw.logo : DEFAULT_TRANSITION.logo,
    fadeEdge: clampNum(raw?.fadeEdge, 0, 0.6, DEFAULT_TRANSITION.fadeEdge),
  };
}

function normalizeBadge3d(raw, defaults = DEFAULT_BADGE3D) {
  const eases = new Set(['smooth', 'sine', 'fast']);
  return {
    autoStars: typeof raw?.autoStars === 'boolean' ? raw.autoStars : defaults.autoStars,
    shade: clampNum(raw?.shade, 0, 85, defaults.shade),
    amp: clampNum(raw?.amp, 0, 65, defaults.amp),
    period: clampNum(raw?.period, 0.8, 5, defaults.period),
    count: Math.round(clampNum(raw?.count, 0, 6, defaults.count)),
    duration: clampNum(raw?.duration, 0.35, 3, defaults.duration),
    ease: eases.has(raw?.ease) ? raw.ease : defaults.ease,
    depth: clampNum(raw?.depth, 1, 28, defaults.depth),
    shine: clampNum(raw?.shine, 0, 100, defaults.shine),
    size: clampNum(raw?.size, 30, 120, defaults.size),
  };
}

function normalizeChampion(raw) {
  const b = raw?.badge3d || {};
  const l = raw?.logo3d || {};
  const bb = raw?.burstBehind || {};
  const sc = raw?.sideCannons || {};
  const rr = raw?.rainRibbons || {};

  const defB = DEFAULT_CHAMPION.badge3d;
  const defL = DEFAULT_CHAMPION.logo3d;
  const defBB = DEFAULT_CHAMPION.burstBehind;
  const defSC = DEFAULT_CHAMPION.sideCannons;
  const defRR = DEFAULT_CHAMPION.rainRibbons;

  const angleMin = Math.round(clampNum(bb.angleMin, 15, 165, defBB.angleMin));
  const angleMax = Math.round(clampNum(bb.angleMax, angleMin, 175, Math.max(angleMin, defBB.angleMax)));
  const spreadMin = Math.round(clampNum(bb.spreadMin, 10, 160, defBB.spreadMin));
  const spreadMax = Math.round(clampNum(bb.spreadMax, spreadMin, 180, Math.max(spreadMin, defBB.spreadMax)));
  const countMin = Math.round(clampNum(bb.countMin, 10, 250, defBB.countMin));
  const countMax = Math.round(clampNum(bb.countMax, countMin, 300, Math.max(countMin, defBB.countMax)));

  const rawColors = Array.isArray(rr.colors) ? rr.colors : defRR.colors;
  const colors = defRR.colors.map((fallback, idx) => normalizeHex(rawColors[idx], fallback));

  return {
    badge3d: {
      ...normalizeBadge3d(b, defB),
      posX: clampNum(b.posX, 20, 80, defB.posX),
      posY: Math.round(clampNum(b.posY, 0, 900, defB.posY)),
      namePosY: Math.round(clampNum(b.namePosY, 600, 1900, defB.namePosY)),
      teamFontSize: Math.round(clampNum(b.teamFontSize, 70, 260, defB.teamFontSize)),
      playerFontSize: Math.round(clampNum(b.playerFontSize, 36, 140, defB.playerFontSize)),
    },
    logo3d: {
      shade: clampNum(l.shade, 0, 85, defL.shade),
      amp: clampNum(l.amp, 0, 45, defL.amp),
      period: clampNum(l.period, 0.8, 8, defL.period),
      depth: clampNum(l.depth, 1, 20, defL.depth),
      shine: clampNum(l.shine, 0, 100, defL.shine),
      size: clampNum(l.size, 30, 130, defL.size),
      dropDuration: clampNum(l.dropDuration, 0.2, 3.0, defL.dropDuration),
      posX: clampNum(l.posX, 20, 80, defL.posX),
      posY: Math.round(clampNum(l.posY, -100, 500, defL.posY)),
    },
    burstBehind: {
      enabled: typeof bb.enabled === 'boolean' ? bb.enabled : defBB.enabled,
      loop: typeof bb.loop === 'boolean' ? bb.loop : defBB.loop,
      duration: clampNum(bb.duration, 2, 60, defBB.duration),
      intervalMs: Math.round(clampNum(bb.intervalMs, 250, 5000, defBB.intervalMs)),
      angleMin,
      angleMax,
      spreadMin,
      spreadMax,
      countMin,
      countMax,
      originX: clampNum(bb.originX, 0.0, 1.0, defBB.originX),
      originY: clampNum(bb.originY, 0.0, 1.0, defBB.originY),
      scalar: clampNum(bb.scalar, 0.5, 4.0, defBB.scalar),
    },
    sideCannons: {
      enabled: typeof sc.enabled === 'boolean' ? sc.enabled : defSC.enabled,
      loop: typeof sc.loop === 'boolean' ? sc.loop : defSC.loop,
      duration: clampNum(sc.duration, 2, 60, defSC.duration),
      particleCount: Math.round(clampNum(sc.particleCount, 1, 10, defSC.particleCount)),
      angle: Math.round(clampNum(sc.angle, 20, 85, defSC.angle)),
      spread: Math.round(clampNum(sc.spread, 15, 120, defSC.spread)),
      originX: clampNum(sc.originX, 0.0, 0.35, defSC.originX),
      originY: clampNum(sc.originY, 0.0, 1.0, defSC.originY),
      scalar: clampNum(sc.scalar, 0.5, 4.0, defSC.scalar),
      color1: normalizeHex(sc.color1, defSC.color1),
      color2: normalizeHex(sc.color2, defSC.color2),
    },
    rainRibbons: {
      enabled: typeof rr.enabled === 'boolean' ? rr.enabled : defRR.enabled,
      loop: typeof rr.loop === 'boolean' ? rr.loop : defRR.loop,
      duration: clampNum(rr.duration, 2, 60, defRR.duration),
      particleCount: Math.round(clampNum(rr.particleCount, 1, 24, defRR.particleCount)),
      intervalMs: Math.round(clampNum(rr.intervalMs, 25, 300, defRR.intervalMs)),
      spread: Math.round(clampNum(rr.spread, 20, 150, defRR.spread)),
      gravity: clampNum(rr.gravity, 0.4, 2.5, defRR.gravity),
      originY: clampNum(rr.originY, -0.1, 0.3, defRR.originY),
      scalar: clampNum(rr.scalar, 0.5, 4.0, defRR.scalar),
      ribbonsEnabled: typeof rr.ribbonsEnabled === 'boolean' ? rr.ribbonsEnabled : defRR.ribbonsEnabled,
      ribbonDelay: clampNum(rr.ribbonDelay, 0, 10, defRR.ribbonDelay),
      ribbonInterval: clampNum(rr.ribbonInterval, 0.5, 8, defRR.ribbonInterval),
      colors,
    },
  };
}

function normalizeSettings(raw) {
  return {
    dimEliminated:
      typeof raw?.dimEliminated === 'boolean' ? raw.dimEliminated : DEFAULT_SETTINGS.dimEliminated,
    eliminatedOpacity: clampNum(raw?.eliminatedOpacity, 0.15, 0.85, DEFAULT_SETTINGS.eliminatedOpacity),
    showTeamInQualified:
      typeof raw?.showTeamInQualified === 'boolean'
        ? raw.showTeamInQualified
        : DEFAULT_SETTINGS.showTeamInQualified,
    playerColor: normalizeHex(raw?.playerColor, DEFAULT_SETTINGS.playerColor),
    logoSize: Math.round(clampNum(raw?.logoSize, 56, 96, DEFAULT_SETTINGS.logoSize)),
    confettiEnabled:
      typeof raw?.confettiEnabled === 'boolean' ? raw.confettiEnabled : DEFAULT_SETTINGS.confettiEnabled,
    confettiCount: Math.round(clampNum(raw?.confettiCount, 50, 400, DEFAULT_SETTINGS.confettiCount)),
    goalAnimEnabled:
      typeof raw?.goalAnimEnabled === 'boolean' ? raw.goalAnimEnabled : DEFAULT_SETTINGS.goalAnimEnabled,
    goalColor: normalizeHex(raw?.goalColor, DEFAULT_SETTINGS.goalColor),
    damageColor: normalizeHex(raw?.damageColor, DEFAULT_SETTINGS.damageColor),
    startFlashEnabled:
      typeof raw?.startFlashEnabled === 'boolean' ? raw.startFlashEnabled : DEFAULT_SETTINGS.startFlashEnabled,
    loadingEnabled:
      typeof raw?.loadingEnabled === 'boolean' ? raw.loadingEnabled : DEFAULT_SETTINGS.loadingEnabled,
    loadingDuration: clampNum(raw?.loadingDuration, 0.4, 4.0, DEFAULT_SETTINGS.loadingDuration),
    soundEnabled:
      typeof raw?.soundEnabled === 'boolean' ? raw.soundEnabled : DEFAULT_SETTINGS.soundEnabled,
    soundUrl: typeof raw?.soundUrl === 'string' ? raw.soundUrl : DEFAULT_SETTINGS.soundUrl,
    soundVolume: clampNum(raw?.soundVolume, 0, 1, DEFAULT_SETTINGS.soundVolume),
    transition: normalizeTransition(raw?.transition),
    badge3d: normalizeBadge3d(raw?.badge3d, DEFAULT_BADGE3D),
    champion: normalizeChampion(raw?.champion),
  };
}

function normalizeTrimBounds(rawStart, rawEnd) {
  const sNum = Number(rawStart);
  const trimStart = Number.isFinite(sNum) && sNum > 0 ? Math.round(sNum * 1000) / 1000 : 0;
  let trimEnd = null;
  if (rawEnd !== null && rawEnd !== undefined && rawEnd !== '') {
    const eNum = Number(rawEnd);
    if (Number.isFinite(eNum) && eNum > trimStart + 0.03) {
      trimEnd = Math.round(eNum * 1000) / 1000;
    }
  }
  return { trimStart, trimEnd };
}

function normalizeSoundpadItem(raw, idx) {
  const events = Array.isArray(raw?.events)
    ? Array.from(new Set(raw.events.filter((ev) => typeof ev === 'string' && VALID_SOUNDPAD_EVENT_SET.has(ev))))
    : [];
  const { trimStart, trimEnd } = normalizeTrimBounds(raw?.trimStart, raw?.trimEnd);
  return {
    id: typeof raw?.id === 'string' && raw.id.trim() ? raw.id.trim() : `sp_${Date.now()}_${idx}`,
    name: typeof raw?.name === 'string' && raw.name.trim() ? raw.name.trim().slice(0, 60) : `Som ${idx + 1}`,
    audioUrl: typeof raw?.audioUrl === 'string' ? raw.audioUrl : '',
    imageUrl: typeof raw?.imageUrl === 'string' ? raw.imageUrl : '',
    volume: clampNum(raw?.volume, 0, 1, 1),
    trimStart,
    trimEnd,
    events,
  };
}

function normalizeSoundpad(raw) {
  const items = Array.isArray(raw?.items)
    ? raw.items
        .filter((it) => it && typeof it.audioUrl === 'string' && it.audioUrl.trim())
        .map((it, idx) => normalizeSoundpadItem(it, idx))
    : [];
  return {
    enabledInPanel:
      typeof raw?.enabledInPanel === 'boolean' ? raw.enabledInPanel : DEFAULT_SOUNDPAD.enabledInPanel,
    globalVolume: clampNum(raw?.globalVolume, 0, 1, DEFAULT_SOUNDPAD.globalVolume),
    mutePanel: typeof raw?.mutePanel === 'boolean' ? raw.mutePanel : DEFAULT_SOUNDPAD.mutePanel,
    muteLive: typeof raw?.muteLive === 'boolean' ? raw.muteLive : DEFAULT_SOUNDPAD.muteLive,
    overlap: typeof raw?.overlap === 'boolean' ? raw.overlap : DEFAULT_SOUNDPAD.overlap,
    eventMode: raw?.eventMode === 'random' ? 'random' : DEFAULT_SOUNDPAD.eventMode,
    padColumns: Math.round(clampNum(raw?.padColumns, 1, 4, DEFAULT_SOUNDPAD.padColumns)),
    previewPadColumns: Math.round(clampNum(raw?.previewPadColumns, 1, 4, DEFAULT_SOUNDPAD.previewPadColumns)),
    squarePads: typeof raw?.squarePads === 'boolean' ? raw.squarePads : DEFAULT_SOUNDPAD.squarePads,
    items,
  };
}

function normalizeState(raw) {
  const pNum = Number(raw?.activePhase);
  const activePhase = pNum === 2 || pNum === 3 || pNum === 4 ? pNum : 1;
  const settings = normalizeSettings(raw?.settings);
  const soundpad = normalizeSoundpad(raw?.soundpad);

  const matches = Array.isArray(raw?.matches)
    ? raw.matches.slice(0, 16).map((m, idx) => normalizeMatch(m, idx))
    : parseTabelaTxt();

  const phase2 = normalizePhase2(raw?.phase2);
  const phase3 = normalizePhase3(raw?.phase3);

  return { activePhase, settings, soundpad, matches, phase2, phase3 };
}

function saveState(state) {
  ensureDirectories();
  const normalized = normalizeState(state);
  const tmpFile = `${STATE_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(normalized, null, 2), 'utf8');
  fs.renameSync(tmpFile, STATE_FILE);
  return normalized;
}

function loadState() {
  ensureDirectories();
  if (!fs.existsSync(STATE_FILE)) {
    const initial = createInitialState();
    return saveState(initial);
  }
  try {
    const raw = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    return normalizeState(raw);
  } catch (err) {
    const initial = createInitialState();
    return saveState(initial);
  }
}

function collectMatchAnimEvents(before, after, meta) {
  const events = [];
  const beforeWinner = before[meta.winnerKey];
  const afterWinner = after[meta.winnerKey];
  const isStartingNow = Boolean(!before.started && after.started && !afterWinner);
  const base = {
    phase: meta.phase,
    index: meta.index,
  };
  if (meta.round) base.round = meta.round;
  if (meta.id !== undefined) base.id = meta.id;

  if (isStartingNow) {
    events.push({ ...base, type: 'match_start' });
  } else {
    const prevA = before[meta.scoreA];
    const nextA = after[meta.scoreA];
    if (nextA !== null && nextA !== undefined && nextA > 0 && nextA > (prevA ?? 0)) {
      events.push({ ...base, type: 'goal', side: meta.sideA });
    }
    const prevB = before[meta.scoreB];
    const nextB = after[meta.scoreB];
    if (nextB !== null && nextB !== undefined && nextB > 0 && nextB > (prevB ?? 0)) {
      events.push({ ...base, type: 'goal', side: meta.sideB });
    }
  }

  if (before.started && !after.started && after.ended) {
    events.push({ ...base, type: 'match_end' });
  }

  if (afterWinner && afterWinner !== beforeWinner) {
    events.push({ ...base, type: 'qualify', side: afterWinner });
  }

  return events;
}

function updateMatchWithEvents(id, patch) {
  const state = loadState();
  const matchIndex = state.matches.findIndex((m) => m.id === Number(id));
  if (matchIndex === -1) return null;

  const current = state.matches[matchIndex];
  const hasQualifiedPatch = Object.prototype.hasOwnProperty.call(patch, 'qualified');
  let nextQualified = hasQualifiedPatch
    ? (patch.qualified === 'left' || patch.qualified === 'right' ? patch.qualified : null)
    : current.qualified;

  let scoreLeft = Object.prototype.hasOwnProperty.call(patch, 'scoreLeft')
    ? normalizeScore(patch.scoreLeft)
    : current.scoreLeft;
  let scoreRight = Object.prototype.hasOwnProperty.call(patch, 'scoreRight')
    ? normalizeScore(patch.scoreRight)
    : current.scoreRight;

  let nextStarted = current.started;
  let nextEnded = Boolean(current.ended);

  if (patch.resetScore === true) {
    scoreLeft = null;
    scoreRight = null;
    nextStarted = false;
    nextEnded = Boolean(nextQualified);
  } else if (patch.started === true) {
    if (!nextEnded && !nextQualified) {
      nextStarted = true;
      nextEnded = false;
      if (scoreLeft === null && scoreRight === null) {
        scoreLeft = 0;
        scoreRight = 0;
      }
    }
  } else if (patch.started === false) {
    nextStarted = false;
    nextEnded = true;
    if (
      !nextQualified &&
      !hasQualifiedPatch &&
      scoreLeft !== null &&
      scoreRight !== null &&
      scoreLeft !== scoreRight
    ) {
      nextQualified = scoreLeft > scoreRight ? 'left' : 'right';
    }
  }

  if (nextQualified) {
    nextStarted = false;
    nextEnded = true;
  }

  const updated = {
    ...current,
    left: patch.left ? normalizeSide({ ...current.left, ...patch.left }, current.left) : current.left,
    right: patch.right ? normalizeSide({ ...current.right, ...patch.right }, current.right) : current.right,
    scoreLeft,
    scoreRight,
    qualified: nextQualified,
    started: nextStarted,
    ended: nextEnded,
  };

  state.matches[matchIndex] = updated;

  const events = collectMatchAnimEvents(current, updated, {
    phase: 1,
    index: matchIndex,
    id: updated.id,
    sideA: 'left',
    sideB: 'right',
    scoreA: 'scoreLeft',
    scoreB: 'scoreRight',
    winnerKey: 'qualified',
  });

  // Auto-sync Phase 1 qualified player into Phase 2 Oitavas (and cascade downstream)
  const oitavasIdx = Math.floor(matchIndex / 2);
  const oitavasSlot = matchIndex % 2 === 0 ? 'top' : 'bottom';
  if (updated.qualified === 'left' || updated.qualified === 'right') {
    propagateSlotToPhase2Or3(state, 'oitavas', oitavasIdx, oitavasSlot, updated[updated.qualified], false);
  } else if (hasQualifiedPatch && patch.qualified === null && current.qualified) {
    propagateSlotToPhase2Or3(state, 'oitavas', oitavasIdx, oitavasSlot, null, true);
  }

  return { state: saveState(state), events };
}

function updateMatch(id, patch) {
  const res = updateMatchWithEvents(id, patch);
  return res ? res.state : null;
}

function setActivePhase(phase) {
  const state = loadState();
  const p = Number(phase);
  state.activePhase = p === 2 || p === 3 || p === 4 ? p : 1;
  return saveState(state);
}

function propagateSlotToPhase2Or3(state, targetRound, targetIdx, targetSlot, sideData, isCleared) {
  if (targetRound === 'phase3') {
    const p3Slot = targetIdx === 0 ? 'left' : 'right';
    if (!state.phase3) state.phase3 = createEmptyPhase3();
    if (isCleared) {
      state.phase3[p3Slot] = { player: '', team: '', logo: '' };
      if (state.phase3.winner === p3Slot) {
        state.phase3.winner = null;
      }
    } else if (sideData) {
      state.phase3[p3Slot] = { ...sideData };
    }
    return;
  }

  const targetMatch = state.phase2?.[targetRound]?.[targetIdx];
  if (!targetMatch) return;

  const nextRound =
    targetRound === 'oitavas' ? 'quartas' : targetRound === 'quartas' ? 'semis' : 'phase3';
  const nextIdx = targetRound === 'semis' ? targetIdx : Math.floor(targetIdx / 2);
  const nextSlot = targetIdx % 2 === 0 ? 'top' : 'bottom';

  if (isCleared) {
    targetMatch[targetSlot] = { player: '', team: '', logo: '' };
    if (targetMatch.winner === targetSlot) {
      targetMatch.winner = null;
      propagateSlotToPhase2Or3(state, nextRound, nextIdx, nextSlot, null, true);
    }
  } else if (sideData) {
    targetMatch[targetSlot] = { ...sideData };
    if (targetMatch.winner === targetSlot) {
      propagateSlotToPhase2Or3(state, nextRound, nextIdx, nextSlot, targetMatch[targetSlot], false);
    }
  }
}

function updatePhase2MatchWithEvents(round, id, patch) {
  if (!Object.prototype.hasOwnProperty.call(PHASE2_COUNTS, round)) return null;
  const state = loadState();
  const list = state.phase2[round];
  const idx = list.findIndex((m) => m.id === Number(id));
  if (idx === -1) return null;

  const current = list[idx];
  const hasWinnerPatch = Object.prototype.hasOwnProperty.call(patch, 'winner');
  let nextWinner = hasWinnerPatch
    ? (patch.winner === 'top' || patch.winner === 'bottom' ? patch.winner : null)
    : current.winner;

  let scoreTop = Object.prototype.hasOwnProperty.call(patch, 'scoreTop')
    ? normalizeScore(patch.scoreTop)
    : current.scoreTop;
  let scoreBottom = Object.prototype.hasOwnProperty.call(patch, 'scoreBottom')
    ? normalizeScore(patch.scoreBottom)
    : current.scoreBottom;

  let nextStarted = current.started;
  let nextEnded = Boolean(current.ended);

  if (patch.resetScore === true) {
    scoreTop = null;
    scoreBottom = null;
    nextStarted = false;
    nextEnded = Boolean(nextWinner);
  } else if (patch.started === true) {
    if (!nextEnded && !nextWinner) {
      nextStarted = true;
      nextEnded = false;
      if (scoreTop === null && scoreBottom === null) {
        scoreTop = 0;
        scoreBottom = 0;
      }
    }
  } else if (patch.started === false) {
    nextStarted = false;
    nextEnded = true;
    if (
      !nextWinner &&
      !hasWinnerPatch &&
      scoreTop !== null &&
      scoreBottom !== null &&
      scoreTop !== scoreBottom
    ) {
      nextWinner = scoreTop > scoreBottom ? 'top' : 'bottom';
    }
  }

  if (nextWinner) {
    nextStarted = false;
    nextEnded = true;
  }

  const updated = {
    ...current,
    top: patch.top ? normalizeSide({ ...current.top, ...patch.top }, current.top) : current.top,
    bottom: patch.bottom ? normalizeSide({ ...current.bottom, ...patch.bottom }, current.bottom) : current.bottom,
    scoreTop,
    scoreBottom,
    winner: nextWinner,
    started: nextStarted,
    ended: nextEnded,
  };

  list[idx] = updated;

  const events = collectMatchAnimEvents(current, updated, {
    phase: 2,
    round,
    index: idx,
    id: updated.id,
    sideA: 'top',
    sideB: 'bottom',
    scoreA: 'scoreTop',
    scoreB: 'scoreBottom',
    winnerKey: 'winner',
  });

  // Auto-advance winner into next round (or into Phase 3 Final from Semis) with full cascade
  const nextRound = round === 'oitavas' ? 'quartas' : round === 'quartas' ? 'semis' : 'phase3';
  const nextIdx = round === 'semis' ? idx : Math.floor(idx / 2);
  const nextSlot = idx % 2 === 0 ? 'top' : 'bottom';
  if (nextWinner === 'top' || nextWinner === 'bottom') {
    propagateSlotToPhase2Or3(state, nextRound, nextIdx, nextSlot, updated[nextWinner], false);
  } else if (hasWinnerPatch && patch.winner === null && current.winner) {
    propagateSlotToPhase2Or3(state, nextRound, nextIdx, nextSlot, null, true);
  }

  return { state: saveState(state), events };
}

function updatePhase2Match(round, id, patch) {
  const res = updatePhase2MatchWithEvents(round, id, patch);
  return res ? res.state : null;
}

function importPhase2FromPhase1() {
  const state = loadState();
  const nextPhase2 = createEmptyPhase2();

  for (let i = 0; i < PHASE2_COUNTS.oitavas; i++) {
    const m1 = state.matches[2 * i];
    const m2 = state.matches[2 * i + 1];
    if (m1 && (m1.qualified === 'left' || m1.qualified === 'right')) {
      nextPhase2.oitavas[i].top = { ...m1[m1.qualified] };
    }
    if (m2 && (m2.qualified === 'left' || m2.qualified === 'right')) {
      nextPhase2.oitavas[i].bottom = { ...m2[m2.qualified] };
    }
  }

  state.phase2 = nextPhase2;
  return saveState(state);
}

function resetPhase2() {
  const state = loadState();
  state.phase2 = createEmptyPhase2();
  return saveState(state);
}

function updatePhase3WithEvents(patch) {
  const state = loadState();
  const current = state.phase3 || createEmptyPhase3();
  const hasWinnerPatch = Object.prototype.hasOwnProperty.call(patch, 'winner');
  let nextWinner = hasWinnerPatch
    ? (patch.winner === 'left' || patch.winner === 'right' ? patch.winner : null)
    : current.winner;

  let scoreLeft = Object.prototype.hasOwnProperty.call(patch, 'scoreLeft')
    ? normalizeScore(patch.scoreLeft)
    : current.scoreLeft;
  let scoreRight = Object.prototype.hasOwnProperty.call(patch, 'scoreRight')
    ? normalizeScore(patch.scoreRight)
    : current.scoreRight;

  let nextStarted = current.started;
  let nextEnded = Boolean(current.ended);

  if (patch.resetScore === true) {
    scoreLeft = null;
    scoreRight = null;
    nextStarted = false;
    nextEnded = Boolean(nextWinner);
  } else if (patch.started === true) {
    if (!nextEnded && !nextWinner) {
      nextStarted = true;
      nextEnded = false;
      if (scoreLeft === null && scoreRight === null) {
        scoreLeft = 0;
        scoreRight = 0;
      }
    }
  } else if (patch.started === false) {
    nextStarted = false;
    nextEnded = true;
    if (
      !nextWinner &&
      !hasWinnerPatch &&
      scoreLeft !== null &&
      scoreRight !== null &&
      scoreLeft !== scoreRight
    ) {
      nextWinner = scoreLeft > scoreRight ? 'left' : 'right';
    }
  }

  if (nextWinner) {
    nextStarted = false;
    nextEnded = true;
  }

  const updated = {
    left: patch.left ? normalizeSide({ ...current.left, ...patch.left }, current.left) : current.left,
    right: patch.right ? normalizeSide({ ...current.right, ...patch.right }, current.right) : current.right,
    scoreLeft,
    scoreRight,
    winner: nextWinner,
    started: nextStarted,
    ended: nextEnded,
  };
  state.phase3 = updated;

  const events = collectMatchAnimEvents(current, updated, {
    phase: 3,
    index: 0,
    sideA: 'left',
    sideB: 'right',
    scoreA: 'scoreLeft',
    scoreB: 'scoreRight',
    winnerKey: 'winner',
  });

  // Automatically advance to the Champion screen (Phase 4) when a winner is crowned
  if (!current.winner && (nextWinner === 'left' || nextWinner === 'right')) {
    state.activePhase = 4;
  }

  return { state: saveState(state), events };
}

function updatePhase3(patch) {
  return updatePhase3WithEvents(patch).state;
}

function resetPhase3() {
  const state = loadState();
  state.phase3 = createEmptyPhase3();
  return saveState(state);
}

function importPhase3FromPhase2() {
  const state = loadState();
  const next = createEmptyPhase3();
  const s1 = state.phase2?.semis?.[0];
  const s2 = state.phase2?.semis?.[1];

  if (s1 && (s1.winner === 'top' || s1.winner === 'bottom')) {
    next.left = { ...s1[s1.winner] };
  }
  if (s2 && (s2.winner === 'top' || s2.winner === 'bottom')) {
    next.right = { ...s2[s2.winner] };
  }

  state.phase3 = next;
  return saveState(state);
}

function updateSettings(patch) {
  const state = loadState();
  const curChamp = state.settings.champion || DEFAULT_CHAMPION;
  const patchChamp = patch.champion && typeof patch.champion === 'object' ? patch.champion : null;
  const mergedChampion = patchChamp
    ? {
        badge3d: patchChamp.badge3d ? { ...curChamp.badge3d, ...patchChamp.badge3d } : curChamp.badge3d,
        logo3d: patchChamp.logo3d ? { ...curChamp.logo3d, ...patchChamp.logo3d } : curChamp.logo3d,
        burstBehind: patchChamp.burstBehind
          ? { ...curChamp.burstBehind, ...patchChamp.burstBehind }
          : curChamp.burstBehind,
        sideCannons: patchChamp.sideCannons
          ? { ...curChamp.sideCannons, ...patchChamp.sideCannons }
          : curChamp.sideCannons,
        rainRibbons: patchChamp.rainRibbons
          ? { ...curChamp.rainRibbons, ...patchChamp.rainRibbons }
          : curChamp.rainRibbons,
      }
    : curChamp;

  const merged = {
    ...state.settings,
    ...patch,
    transition:
      patch.transition && typeof patch.transition === 'object'
        ? { ...state.settings.transition, ...patch.transition }
        : state.settings.transition,
    badge3d:
      patch.badge3d && typeof patch.badge3d === 'object'
        ? { ...state.settings.badge3d, ...patch.badge3d }
        : state.settings.badge3d,
    champion: mergedChampion,
  };
  state.settings = normalizeSettings(merged);
  return saveState(state);
}

function resetScores() {
  const state = loadState();
  state.activePhase = 1;
  state.matches = state.matches.map((m) => ({
    ...m,
    scoreLeft: null,
    scoreRight: null,
    qualified: null,
    started: false,
    ended: false,
  }));
  state.phase2 = createEmptyPhase2();
  state.phase3 = createEmptyPhase3();
  return saveState(state);
}

function updateSoundpadSettings(patch) {
  const state = loadState();
  state.soundpad = normalizeSoundpad({
    ...state.soundpad,
    ...patch,
    items: state.soundpad?.items || [],
  });
  return saveState(state);
}

function addSoundpadItem(item) {
  const state = loadState();
  const list = Array.isArray(state.soundpad?.items) ? [...state.soundpad.items] : [];
  const created = normalizeSoundpadItem(
    {
      id: `sp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      ...item,
    },
    list.length
  );
  list.push(created);
  state.soundpad = normalizeSoundpad({ ...state.soundpad, items: list });
  return { state: saveState(state), item: created };
}

function updateSoundpadItem(id, patch) {
  const state = loadState();
  const list = Array.isArray(state.soundpad?.items) ? [...state.soundpad.items] : [];
  const idx = list.findIndex((it) => it.id === id);
  if (idx === -1) return null;
  const current = list[idx];
  const hasTrimStart = Object.prototype.hasOwnProperty.call(patch, 'trimStart') && patch.trimStart !== undefined;
  const hasTrimEnd = Object.prototype.hasOwnProperty.call(patch, 'trimEnd') && patch.trimEnd !== undefined;
  const updated = normalizeSoundpadItem(
    {
      ...current,
      name: typeof patch.name === 'string' && patch.name.trim() ? patch.name : current.name,
      volume: patch.volume !== undefined ? patch.volume : current.volume,
      // Audio file cannot be replaced on edit; keep current.audioUrl
      audioUrl: current.audioUrl,
      imageUrl: patch.removeImage
        ? ''
        : typeof patch.imageUrl === 'string' && patch.imageUrl
          ? patch.imageUrl
          : current.imageUrl,
      trimStart: hasTrimStart ? patch.trimStart : current.trimStart,
      trimEnd: hasTrimEnd ? patch.trimEnd : current.trimEnd,
      events: Array.isArray(patch.events) ? patch.events : current.events,
    },
    idx
  );
  list[idx] = updated;
  state.soundpad = normalizeSoundpad({ ...state.soundpad, items: list });
  return { state: saveState(state), item: updated, previous: current };
}

function deleteSoundpadItem(id) {
  const state = loadState();
  const list = Array.isArray(state.soundpad?.items) ? [...state.soundpad.items] : [];
  const idx = list.findIndex((it) => it.id === id);
  if (idx === -1) return null;
  const [removed] = list.splice(idx, 1);
  state.soundpad = normalizeSoundpad({ ...state.soundpad, items: list });
  return { state: saveState(state), removed };
}

function resetSettings() {
  const state = loadState();
  state.settings = normalizeSettings({
    soundUrl: state.settings?.soundUrl || '',
  });
  state.soundpad = normalizeSoundpad({
    ...DEFAULT_SOUNDPAD,
    items: state.soundpad?.items || [],
  });
  return saveState(state);
}

function wipeAllData() {
  const state = loadState();
  state.activePhase = 1;
  state.matches = createEmptyMatches();
  state.phase2 = createEmptyPhase2();
  state.phase3 = createEmptyPhase3();
  return saveState(state);
}

function resetFromTxt() {
  const state = loadState();
  state.activePhase = 1;
  state.matches = parseTabelaTxt();
  state.phase2 = createEmptyPhase2();
  state.phase3 = createEmptyPhase3();
  return saveState(state);
}

function replaceState(newState) {
  return saveState(newState);
}

function listLogos() {
  ensureDirectories();
  const files = fs.readdirSync(LOGOS_DIR, { withFileTypes: true });
  return files
    .filter((entry) => entry.isFile() && /\.(png|jpe?g|webp|svg|gif)$/i.test(entry.name))
    .map((entry) => ({
      filename: entry.name,
      url: `/uploads/logos/${encodeURIComponent(entry.name)}`,
    }))
    .sort((a, b) => a.filename.localeCompare(b.filename));
}

function removeLogoReferences(filename) {
  const state = loadState();
  const targetUrl = `/uploads/logos/${encodeURIComponent(filename)}`;
  const rawUrl = `/uploads/logos/${filename}`;
  let changed = false;

  for (const m of state.matches) {
    if (m.left.logo === targetUrl || m.left.logo === rawUrl) {
      m.left.logo = '';
      changed = true;
    }
    if (m.right.logo === targetUrl || m.right.logo === rawUrl) {
      m.right.logo = '';
      changed = true;
    }
  }

  for (const round of Object.keys(PHASE2_COUNTS)) {
    for (const m of state.phase2[round]) {
      if (m.top.logo === targetUrl || m.top.logo === rawUrl) {
        m.top.logo = '';
        changed = true;
      }
      if (m.bottom.logo === targetUrl || m.bottom.logo === rawUrl) {
        m.bottom.logo = '';
        changed = true;
      }
    }
  }

  if (state.phase3) {
    if (state.phase3.left.logo === targetUrl || state.phase3.left.logo === rawUrl) {
      state.phase3.left.logo = '';
      changed = true;
    }
    if (state.phase3.right.logo === targetUrl || state.phase3.right.logo === rawUrl) {
      state.phase3.right.logo = '';
      changed = true;
    }
  }

  return changed ? saveState(state) : state;
}

module.exports = {
  ROOT_DIR,
  DATA_DIR,
  LOGOS_DIR,
  SOUNDS_DIR,
  SOUNDPAD_AUDIO_DIR,
  SOUNDPAD_IMAGES_DIR,
  STATE_FILE,
  ensureDirectories,
  parseTabelaTxt,
  loadState,
  saveState,
  updateMatch,
  updateMatchWithEvents,
  setActivePhase,
  updatePhase2Match,
  updatePhase2MatchWithEvents,
  importPhase2FromPhase1,
  resetPhase2,
  updatePhase3,
  updatePhase3WithEvents,
  resetPhase3,
  importPhase3FromPhase2,
  updateSettings,
  updateSoundpadSettings,
  addSoundpadItem,
  updateSoundpadItem,
  deleteSoundpadItem,
  resetSettings,
  resetScores,
  wipeAllData,
  DEFAULT_SETTINGS,
  DEFAULT_TRANSITION,
  DEFAULT_BADGE3D,
  DEFAULT_CHAMPION,
  DEFAULT_SOUNDPAD,
  VALID_SOUNDPAD_EVENTS,
  resetFromTxt,
  replaceState,
  listLogos,
  removeLogoReferences,
};

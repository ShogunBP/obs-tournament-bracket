(function () {
  'use strict';

  const scriptSrc = document.currentScript ? document.currentScript.src : window.location.href;
  const REPO_ROOT = new URL('../', scriptSrc).href;
  const STORAGE_KEY = 'obs_bracket_demo_state_v2';
  const INIT_UI_KEY = 'obs_bracket_demo_ui_init_v1';
  const CHANNEL_NAME = 'obs_bracket_demo_sse_v1';

  window.__DEMO_REPO_ROOT__ = REPO_ROOT;

  // Rewrite virtual server paths (/bg.png, /uploads/logos/..., /?...) to static GitHub Pages paths
  function rewriteUrl(val) {
    if (typeof val !== 'string' || !val) return val;
    if (val.startsWith('data:') || val.startsWith('blob:') || val.startsWith('http://') || val.startsWith('https://')) {
      return val;
    }
    if (val === '/bg.png' || val === '/bg-2.png' || val === '/bg-3.png' || val === '/bg-4.png' || val === '/logo.png') {
      return REPO_ROOT + 'assets/' + val.slice(1);
    }
    if (val.startsWith('/uploads/logos/')) {
      return REPO_ROOT + 'data/uploads/logos/' + val.slice('/uploads/logos/'.length);
    }
    if (val === '/' || val.startsWith('/?')) {
      const qs = val.includes('?') ? val.slice(val.indexOf('?')) : '';
      return REPO_ROOT + 'public/demo-overlay.html' + qs;
    }
    if (val === '/painel' || val === '/admin') {
      return REPO_ROOT + 'demo.html';
    }
    if (val === '/soundpad') {
      return REPO_ROOT + 'public/demo-soundpad.html';
    }
    return val;
  }

  // Patch HTMLImageElement.src and HTMLIFrameElement.src setters
  [HTMLImageElement, HTMLIFrameElement].forEach((Ctor) => {
    const desc = Object.getOwnPropertyDescriptor(Ctor.prototype, 'src');
    if (desc && desc.set && desc.get) {
      Object.defineProperty(Ctor.prototype, 'src', {
        configurable: true,
        enumerable: true,
        get: function () {
          return desc.get.call(this);
        },
        set: function (v) {
          return desc.set.call(this, rewriteUrl(v));
        },
      });
    }
  });

  const origSetAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (typeof name === 'string' && name.toLowerCase() === 'src' && (this.tagName === 'IMG' || this.tagName === 'IFRAME')) {
      return origSetAttr.call(this, name, rewriteUrl(String(value)));
    }
    return origSetAttr.call(this, name, value);
  };

  const LOGO_FILES = [
    'bayern-de-munique.png', 'arsenal.png', 'botafogo.png', 'nautico.png',
    'palmeiras.png', 'boca-juniors.png', 'internacional.png', 'liverpool.png',
    'barcelona.png', 'atletico-de-madrid.png', 'real-madrid.png', '1797548369004-ca-paranaense-svg.png',
    'sport-recife.png', 'parana.png', 'corinthians.png', 'santos.png',
    'sao-paulo.png', 'river-plate.png', 'manchester-united.png', 'brasiliense.png',
    'gremio.png', 'vasco.png', 'atletico-mineiro.png', 'inter-de-milao.png',
    'chelsea.png', 'roma.png', 'cruzeiro.png', 'paysandu.png',
    'fluminense.png', 'milan.png', '1797546908880-Novo-Projeto.png', 'flamengo.png'
  ];

  const BASE_TEAMS = [
    { id: 1, left: { player: 'Brunao', team: 'Bayern de Munique', logo: '/uploads/logos/bayern-de-munique.png' }, right: { player: 'hbmomber', team: 'Arsenal', logo: '/uploads/logos/arsenal.png' } },
    { id: 2, left: { player: 'haddes', team: 'Botafogo', logo: '/uploads/logos/botafogo.png' }, right: { player: 'Leskii', team: 'Náutico', logo: '/uploads/logos/nautico.png' } },
    { id: 3, left: { player: 'Fabbzir', team: 'Palmeiras', logo: '/uploads/logos/palmeiras.png' }, right: { player: 'Erick Betorneiras', team: 'Boca Juniors', logo: '/uploads/logos/boca-juniors.png' } },
    { id: 4, left: { player: 'will_rbto', team: 'Internacional', logo: '/uploads/logos/internacional.png' }, right: { player: 'COCAmob', team: 'Liverpool', logo: '/uploads/logos/liverpool.png' } },
    { id: 5, left: { player: 'CarlusGJ', team: 'Barcelona', logo: '/uploads/logos/barcelona.png' }, right: { player: 'Yokaii_7', team: 'Atlético de Madrid', logo: '/uploads/logos/atletico-de-madrid.png' } },
    { id: 6, left: { player: 'shogun', team: 'Real Madrid', logo: '/uploads/logos/real-madrid.png' }, right: { player: 'BALACUBACO1', team: 'Atlético PR', logo: '/uploads/logos/1797548369004-ca-paranaense-svg.png' } },
    { id: 7, left: { player: 'jottaJ', team: 'Sport Recife', logo: '/uploads/logos/sport-recife.png' }, right: { player: 'wsootis', team: 'Paraná', logo: '/uploads/logos/parana.png' } },
    { id: 8, left: { player: 'Luiizexe', team: 'Corinthians', logo: '/uploads/logos/corinthians.png' }, right: { player: 'tiagoplaychess', team: 'Santos', logo: '/uploads/logos/santos.png' } },
    { id: 9, left: { player: 'BemTeeVii7', team: 'São Paulo', logo: '/uploads/logos/sao-paulo.png' }, right: { player: 'Liiu', team: 'River Plate', logo: '/uploads/logos/river-plate.png' } },
    { id: 10, left: { player: 'yurisantos1', team: 'Manchester United', logo: '/uploads/logos/manchester-united.png' }, right: { player: 'nitizada', team: 'Brasiliense', logo: '/uploads/logos/brasiliense.png' } },
    { id: 11, left: { player: 'madeiradagames', team: 'Grêmio', logo: '/uploads/logos/gremio.png' }, right: { player: 'Arthur Outras Coisas', team: 'Vasco', logo: '/uploads/logos/vasco.png' } },
    { id: 12, left: { player: 'dedizitoo', team: 'Atlético Mineiro', logo: '/uploads/logos/atletico-mineiro.png' }, right: { player: 'net0w_', team: 'Inter de Milão', logo: '/uploads/logos/inter-de-milao.png' } },
    { id: 13, left: { player: 'aanj0', team: 'Chelsea', logo: '/uploads/logos/chelsea.png' }, right: { player: 'horsesh0w', team: 'Roma', logo: '/uploads/logos/roma.png' } },
    { id: 14, left: { player: 'carlos9991', team: 'Cruzeiro', logo: '/uploads/logos/cruzeiro.png' }, right: { player: 'maracujamecanico', team: 'Paysandu', logo: '/uploads/logos/paysandu.png' } },
    { id: 15, left: { player: 'FB_gamees', team: 'Fluminense', logo: '/uploads/logos/fluminense.png' }, right: { player: 'lineogoat', team: 'Milan', logo: '/uploads/logos/milan.png' } },
    { id: 16, left: { player: 'santos00fe', team: 'Juventus', logo: '/uploads/logos/1797546908880-Novo-Projeto.png' }, right: { player: 'keiveist', team: 'Flamengo', logo: '/uploads/logos/flamengo.png' } }
  ];

  function createInitialDemoState() {
    const f1Scores = [
      [2, 1, 'left'], [0, 3, 'right'], [3, 2, 'left'], [1, 2, 'right'],
      [4, 1, 'left'], [1, 0, 'left'], [2, 3, 'right'], [3, 1, 'left'],
      [0, 2, 'right'], [2, 0, 'left'], [1, 3, 'right'], [2, 1, 'left'],
      [3, 0, 'left'], [1, 4, 'right'], [2, 1, 'left']
    ];

    const matches = BASE_TEAMS.map((m, idx) => {
      if (idx < 15) {
        const [scoreLeft, scoreRight, qualified] = f1Scores[idx];
        return {
          id: m.id,
          left: { ...m.left },
          right: { ...m.right },
          scoreLeft,
          scoreRight,
          qualified,
          started: false,
          ended: true,
        };
      }
      return {
        id: m.id,
        left: { ...m.left },
        right: { ...m.right },
        scoreLeft: 1,
        scoreRight: 1,
        qualified: null,
        started: true,
        ended: false,
      };
    });

    const getQ = (idx) => {
      const m = matches[idx];
      const side = m.qualified || 'left';
      return { ...m[side] };
    };

    const oitavasScores = [
      [2, 1, 'top'], [1, 3, 'bottom'], [3, 0, 'top'], [2, 2, 'bottom'],
      [1, 0, 'top'], [2, 3, 'bottom'], [3, 1, 'top'], [2, 1, 'top']
    ];
    const oitavas = Array.from({ length: 8 }, (_, i) => {
      const [scoreTop, scoreBottom, winner] = oitavasScores[i];
      return {
        id: i + 1,
        top: getQ(2 * i),
        bottom: getQ(2 * i + 1),
        scoreTop,
        scoreBottom,
        winner,
        started: false,
        ended: true,
      };
    });

    const quartasScores = [
      [3, 2, 'top'], [1, 2, 'bottom'], [2, 0, 'top'], [1, 3, 'bottom']
    ];
    const quartas = Array.from({ length: 4 }, (_, i) => {
      const m1 = oitavas[2 * i];
      const m2 = oitavas[2 * i + 1];
      const [scoreTop, scoreBottom, winner] = quartasScores[i];
      return {
        id: i + 1,
        top: { ...m1[m1.winner] },
        bottom: { ...m2[m2.winner] },
        scoreTop,
        scoreBottom,
        winner,
        started: false,
        ended: true,
      };
    });

    const semis = [
      {
        id: 1,
        top: { ...quartas[0][quartas[0].winner] },
        bottom: { ...quartas[1][quartas[1].winner] },
        scoreTop: 2,
        scoreBottom: 1,
        winner: 'top',
        started: false,
        ended: true,
      },
      {
        id: 2,
        top: { ...quartas[2][quartas[2].winner] },
        bottom: { ...quartas[3][quartas[3].winner] },
        scoreTop: 1,
        scoreBottom: 1,
        winner: null,
        started: true,
        ended: false,
      }
    ];

    const phase3 = {
      left: { ...semis[0].top },
      right: { player: '', team: '', logo: '' },
      scoreLeft: null,
      scoreRight: null,
      winner: null,
      started: false,
      ended: false,
    };

    const settings = {
      dimEliminated: true,
      eliminatedOpacity: 0.36,
      showTeamInQualified: true,
      playerColor: '#576574',
      logoSize: 96,
      confettiEnabled: true,
      confettiCount: 200,
      goalAnimEnabled: true,
      goalColor: '#22c55e',
      damageColor: '#e11d48',
      startFlashEnabled: true,
      loadingEnabled: false,
      loadingDuration: 2,
      soundEnabled: false,
      soundUrl: '',
      soundVolume: 0.8,
      transition: {
        enabled: true,
        duration: 0.95,
        hold: 0.45,
        wave: 75,
        direction: 'down',
        logo: true,
        fadeEdge: 0.35,
      },
      badge3d: {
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
      },
      champion: {
        badge3d: {
          autoStars: true,
          shade: 50,
          amp: 25,
          period: 3,
          count: 2,
          duration: 0.95,
          ease: 'smooth',
          depth: 11,
          shine: 38,
          size: 92,
          posX: 50,
          posY: 340,
          namePosY: 1220,
          teamFontSize: 168,
          playerFontSize: 82,
        },
        logo3d: {
          shade: 45,
          amp: 14,
          period: 4,
          depth: 5,
          shine: 28,
          size: 92,
          dropDuration: 1.1,
          posX: 50,
          posY: 130,
        },
        burstBehind: {
          enabled: false,
          loop: false,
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
          scalar: 0.9,
        },
        sideCannons: {
          enabled: false,
          loop: false,
          duration: 15,
          particleCount: 2,
          angle: 60,
          spread: 55,
          originX: 0,
          originY: 0.65,
          scalar: 2,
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
          scalar: 2,
          ribbonsEnabled: false,
          ribbonDelay: 2,
          ribbonInterval: 2,
          colors: ['#FFD700', '#FF69B4', '#00CED1', '#FF4500'],
        },
      },
    };

    const soundpad = {
      enabledInPanel: true,
      globalVolume: 0.85,
      mutePanel: false,
      muteLive: false,
      overlap: true,
      eventMode: 'all',
      padColumns: 3,
      previewPadColumns: 3,
      squarePads: true,
      items: [],
    };

    const logos = LOGO_FILES.map((f) => ({
      filename: f,
      url: `/uploads/logos/${f}`,
    }));

    return {
      activePhase: 1,
      settings,
      soundpad,
      matches,
      phase2: { oitavas, quartas, semis },
      phase3,
      logos,
    };
  }

  function applyDemoPanelDefaults() {
    try {
      localStorage.setItem('tabela_preview_open', '1');
      localStorage.setItem('tabela_p1_filter', 'open');
      localStorage.setItem('tabela_p2_round', 'semis');
      localStorage.setItem('tabela_p2_filter', 'open');
      localStorage.setItem(INIT_UI_KEY, '1');
    } catch {}
  }

  try {
    if (!localStorage.getItem(INIT_UI_KEY)) {
      applyDemoPanelDefaults();
    }
  } catch {}

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    const initial = createInitialDemoState();
    saveState(initial);
    return initial;
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    return state;
  }

  function normalizeScore(v) {
    if (v === null || v === undefined || v === '') return null;
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : null;
  }

  function collectMatchAnimEvents(before, after, meta) {
    const events = [];
    const beforeWinner = before[meta.winnerKey];
    const afterWinner = after[meta.winnerKey];
    const isStartingNow = Boolean(!before.started && after.started && !afterWinner);
    const base = { phase: meta.phase, index: meta.index };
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

  // BroadcastChannel + local SSE listeners
  const localSources = new Set();
  const bc = typeof BroadcastChannel === 'function' ? new BroadcastChannel(CHANNEL_NAME) : null;

  function dispatchSseToLocal(eventName, data) {
    const payload = JSON.stringify(data);
    for (const src of localSources) {
      src._emit(eventName, payload);
    }
  }

  function broadcastSse(eventName, data) {
    dispatchSseToLocal(eventName, data);
    if (bc) {
      try {
        bc.postMessage({ eventName, data });
      } catch {}
    }
  }

  if (bc) {
    bc.onmessage = (ev) => {
      if (ev.data && ev.data.eventName) {
        dispatchSseToLocal(ev.data.eventName, ev.data.data);
      }
    };
  }

  class MockEventSource {
    constructor(url) {
      this.url = url;
      this.readyState = 1;
      this._listeners = new Map();
      this.onopen = null;
      this.onerror = null;
      localSources.add(this);
      setTimeout(() => {
        if (typeof this.onopen === 'function') this.onopen(new Event('open'));
        this._emit('state', JSON.stringify(loadState()));
      }, 20);
    }
    addEventListener(type, fn) {
      if (!this._listeners.has(type)) this._listeners.set(type, new Set());
      this._listeners.get(type).add(fn);
    }
    removeEventListener(type, fn) {
      this._listeners.get(type)?.delete(fn);
    }
    _emit(type, data) {
      const ev = new MessageEvent(type, { data });
      const set = this._listeners.get(type);
      if (set) {
        for (const fn of set) {
          try { fn(ev); } catch (e) { console.error(e); }
        }
      }
    }
    close() {
      this.readyState = 2;
      localSources.delete(this);
    }
  }

  window.EventSource = function (url) {
    if (typeof url === 'string' && url.startsWith('/api/events')) {
      return new MockEventSource(url);
    }
    return new (window.__NativeEventSource || MockEventSource)(url);
  };

  function jsonRes(obj, status = 200) {
    return Promise.resolve(
      new Response(JSON.stringify(obj), {
        status,
        headers: { 'Content-Type': 'application/json' },
      })
    );
  }

  function propagateSlotToPhase2Or3(state, targetRound, targetIdx, targetSlot, sideData, isCleared) {
    if (targetRound === 'phase3') {
      const p3Slot = targetIdx === 0 ? 'left' : 'right';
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

  function applyMatchLifecycle(current, patch, winnerKey, leftKey, rightKey, scoreLeftKey, scoreRightKey) {
    const hasWinner = Object.prototype.hasOwnProperty.call(patch, winnerKey);
    let nextWinner = hasWinner
      ? (patch[winnerKey] === leftKey || patch[winnerKey] === rightKey ? patch[winnerKey] : null)
      : current[winnerKey];

    let sA = Object.prototype.hasOwnProperty.call(patch, scoreLeftKey) ? normalizeScore(patch[scoreLeftKey]) : current[scoreLeftKey];
    let sB = Object.prototype.hasOwnProperty.call(patch, scoreRightKey) ? normalizeScore(patch[scoreRightKey]) : current[scoreRightKey];
    let started = current.started;
    let ended = Boolean(current.ended);

    if (patch.resetScore === true) {
      sA = null;
      sB = null;
      started = false;
      ended = Boolean(nextWinner);
    } else if (patch.started === true) {
      if (!ended && !nextWinner) {
        started = true;
        ended = false;
        if (sA === null && sB === null) { sA = 0; sB = 0; }
      }
    } else if (patch.started === false) {
      started = false;
      ended = true;
      if (!nextWinner && !hasWinner && sA !== null && sB !== null && sA !== sB) {
        nextWinner = sA > sB ? leftKey : rightKey;
      }
    }
    if (nextWinner) {
      started = false;
      ended = true;
    }

    return {
      ...current,
      [leftKey]: patch[leftKey] ? { ...current[leftKey], ...patch[leftKey] } : current[leftKey],
      [rightKey]: patch[rightKey] ? { ...current[rightKey], ...patch[rightKey] } : current[rightKey],
      [scoreLeftKey]: sA,
      [scoreRightKey]: sB,
      [winnerKey]: nextWinner,
      started,
      ended,
    };
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const rawUrl = typeof input === 'string' ? input : input.url;
    const urlObj = new URL(rawUrl, window.location.href);
    const pathname = urlObj.pathname;
    const method = (init.method || 'GET').toUpperCase();

    if (!pathname.startsWith('/api/')) {
      return origFetch(rewriteUrl(rawUrl), init);
    }

    let body = {};
    if (typeof init.body === 'string') {
      try { body = JSON.parse(init.body); } catch {}
    }

    const state = loadState();

    if (pathname === '/api/state' && method === 'GET') {
      return jsonRes(state);
    }

    if (pathname === '/api/phase' && method === 'PATCH') {
      state.activePhase = Number(body.phase) || 1;
      saveState(state);
      broadcastSse('state', state);
      return jsonRes(state);
    }

    if (pathname === '/api/phase4/replay' && method === 'POST') {
      broadcastSse('champion_replay', { ts: Date.now() });
      return jsonRes({ ok: true });
    }

    // Phase 1 match update
    const m1Match = pathname.match(/^\/api\/matches\/(\d+)$/);
    if (m1Match && method === 'PATCH') {
      const id = Number(m1Match[1]);
      const idx = state.matches.findIndex((m) => m.id === id);
      if (idx === -1) return jsonRes({ error: 'Not found' }, 404);
      const before = state.matches[idx];
      const hasQualifiedPatch = Object.prototype.hasOwnProperty.call(body, 'qualified');
      const after = applyMatchLifecycle(before, body, 'qualified', 'left', 'right', 'scoreLeft', 'scoreRight');
      state.matches[idx] = after;

      const oitavasIdx = Math.floor(idx / 2);
      const oitavasSlot = idx % 2 === 0 ? 'top' : 'bottom';
      if (after.qualified === 'left' || after.qualified === 'right') {
        propagateSlotToPhase2Or3(state, 'oitavas', oitavasIdx, oitavasSlot, after[after.qualified], false);
      } else if (hasQualifiedPatch && body.qualified === null && before.qualified) {
        propagateSlotToPhase2Or3(state, 'oitavas', oitavasIdx, oitavasSlot, null, true);
      }

      const events = collectMatchAnimEvents(before, after, {
        phase: 1, index: idx, id, sideA: 'left', sideB: 'right', scoreA: 'scoreLeft', scoreB: 'scoreRight', winnerKey: 'qualified',
      });
      saveState(state);
      broadcastSse('state', state);
      if (events.length) broadcastSse('anim', events);
      return jsonRes(state);
    }

    // Phase 2 match update
    const m2Match = pathname.match(/^\/api\/phase2\/(oitavas|quartas|semis)\/(\d+)$/);
    if (m2Match && method === 'PATCH') {
      const round = m2Match[1];
      const id = Number(m2Match[2]);
      const list = state.phase2[round];
      const idx = list.findIndex((m) => m.id === id);
      if (idx === -1) return jsonRes({ error: 'Not found' }, 404);
      const before = list[idx];
      const hasWinnerPatch = Object.prototype.hasOwnProperty.call(body, 'winner');
      const after = applyMatchLifecycle(before, body, 'winner', 'top', 'bottom', 'scoreTop', 'scoreBottom');
      list[idx] = after;

      const nextRound = round === 'oitavas' ? 'quartas' : round === 'quartas' ? 'semis' : 'phase3';
      const nextIdx = round === 'semis' ? idx : Math.floor(idx / 2);
      const nextSlot = idx % 2 === 0 ? 'top' : 'bottom';
      if (after.winner === 'top' || after.winner === 'bottom') {
        propagateSlotToPhase2Or3(state, nextRound, nextIdx, nextSlot, after[after.winner], false);
      } else if (hasWinnerPatch && body.winner === null && before.winner) {
        propagateSlotToPhase2Or3(state, nextRound, nextIdx, nextSlot, null, true);
      }

      const events = collectMatchAnimEvents(before, after, {
        phase: 2, round, index: idx, id, sideA: 'top', sideB: 'bottom', scoreA: 'scoreTop', scoreB: 'scoreBottom', winnerKey: 'winner',
      });
      saveState(state);
      broadcastSse('state', state);
      if (events.length) broadcastSse('anim', events);
      return jsonRes(state);
    }

    if (pathname === '/api/phase2/import-from-phase1' && method === 'POST') {
      for (let i = 0; i < 8; i++) {
        const m1 = state.matches[2 * i];
        const m2 = state.matches[2 * i + 1];
        if (m1?.qualified) state.phase2.oitavas[i].top = { ...m1[m1.qualified] };
        if (m2?.qualified) state.phase2.oitavas[i].bottom = { ...m2[m2.qualified] };
      }
      saveState(state);
      broadcastSse('state', state);
      return jsonRes(state);
    }

    if (pathname === '/api/phase3' && method === 'PATCH') {
      const before = state.phase3;
      const after = applyMatchLifecycle(before, body, 'winner', 'left', 'right', 'scoreLeft', 'scoreRight');
      state.phase3 = after;
      const events = collectMatchAnimEvents(before, after, {
        phase: 3, index: 0, sideA: 'left', sideB: 'right', scoreA: 'scoreLeft', scoreB: 'scoreRight', winnerKey: 'winner',
      });
      if (!before.winner && (after.winner === 'left' || after.winner === 'right')) {
        state.activePhase = 4;
      }
      saveState(state);
      broadcastSse('state', state);
      if (events.length) broadcastSse('anim', events);
      return jsonRes(state);
    }

    if (pathname === '/api/phase3/import-from-phase2' && method === 'POST') {
      const s1 = state.phase2.semis[0];
      const s2 = state.phase2.semis[1];
      state.phase3 = {
        left: s1?.winner ? { ...s1[s1.winner] } : { player: '', team: '', logo: '' },
        right: s2?.winner ? { ...s2[s2.winner] } : { player: '', team: '', logo: '' },
        scoreLeft: null,
        scoreRight: null,
        winner: null,
        started: false,
        ended: false,
      };
      saveState(state);
      broadcastSse('state', state);
      return jsonRes(state);
    }

    if (pathname === '/api/settings' && method === 'PATCH') {
      state.settings = { ...state.settings, ...body };
      if (body.transition) state.settings.transition = { ...state.settings.transition, ...body.transition };
      if (body.badge3d) state.settings.badge3d = { ...state.settings.badge3d, ...body.badge3d };
      if (body.champion) state.settings.champion = { ...state.settings.champion, ...body.champion };
      saveState(state);
      broadcastSse('state', state);
      return jsonRes(state);
    }

    if (pathname === '/api/soundpad/settings' && method === 'PATCH') {
      state.soundpad = { ...state.soundpad, ...body };
      saveState(state);
      broadcastSse('state', state);
      return jsonRes(state);
    }

    if (pathname === '/api/soundpad/stop' && method === 'POST') {
      broadcastSse('soundpad_stop', {});
      return jsonRes({ ok: true });
    }

    if (pathname === '/api/reset-scores' && method === 'POST') {
      state.matches.forEach((m) => { m.scoreLeft = null; m.scoreRight = null; m.qualified = null; m.started = false; m.ended = false; });
      saveState(state);
      broadcastSse('state', state);
      return jsonRes(state);
    }

    if (pathname === '/api/phase2/reset' && method === 'POST') {
      ['oitavas', 'quartas', 'semis'].forEach((r) => {
        state.phase2[r].forEach((m) => { m.scoreTop = null; m.scoreBottom = null; m.winner = null; m.started = false; m.ended = false; });
      });
      saveState(state);
      broadcastSse('state', state);
      return jsonRes(state);
    }

    if (pathname === '/api/phase3/reset' && method === 'POST') {
      state.phase3 = { left: { player: '', team: '', logo: '' }, right: { player: '', team: '', logo: '' }, scoreLeft: null, scoreRight: null, winner: null, started: false, ended: false };
      saveState(state);
      broadcastSse('state', state);
      return jsonRes(state);
    }

    if ((pathname === '/api/reset-from-txt' || pathname === '/api/wipe-all' || pathname === '/api/reset-settings') && method === 'POST') {
      const fresh = createInitialDemoState();
      saveState(fresh);
      broadcastSse('state', fresh);
      return jsonRes(fresh);
    }

    return jsonRes(state);
  };

  window.resetTournamentDemo = function () {
    const fresh = createInitialDemoState();
    applyDemoPanelDefaults();
    saveState(fresh);
    broadcastSse('state', fresh);
    window.location.reload();
  };
})();

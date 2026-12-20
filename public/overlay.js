const STAGE_WIDTH = 3840;
const STAGE_HEIGHT = 2160;
const ROW_Y = [
  346, 456, 569, 679, 791, 902, 1016, 1126,
  1239, 1349, 1461, 1572, 1684, 1794, 1909, 2019,
];

const PHASE2_COORDS = {
  oitavas: {
    teamLeft: 98,
    teamWidth: 896,
    scoreLeft: 1004,
    scoreWidth: 108,
    pairs: [
      [214, 326], [440, 552], [666, 778], [896, 1008],
      [1122, 1234], [1348, 1460], [1574, 1686], [1802, 1914],
    ],
  },
  quartas: {
    teamLeft: 1406,
    teamWidth: 896,
    scoreLeft: 2312,
    scoreWidth: 108,
    pairs: [
      [326, 440], [778, 896], [1234, 1348], [1686, 1802],
    ],
  },
  semis: {
    teamLeft: 2718,
    teamWidth: 896,
    scoreLeft: 3624,
    scoreWidth: 108,
    pairs: [
      [552, 666], [1460, 1574],
    ],
  },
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

const stageEl = document.getElementById('stage');
const layer1El = document.getElementById('layer-phase1');
const layer2El = document.getElementById('layer-phase2');
const layer3El = document.getElementById('layer-phase3');
const layer4El = document.getElementById('layer-phase4');
const transitionFrame = document.getElementById('transition-frame');
const loadingFrame = document.getElementById('loading-frame');
const loadStartMs = performance.now();
let loadingDone = false;

const rowElements = [];
const phase2Elements = { oitavas: [], quartas: [], semis: [] };
let phase3Elements = null;
let phase4Elements = null;

let lastSettings = { dimEliminated: true, showTeamInQualified: true };
let displayedPhase = null;
let transitionRaf = null;
let currentBadgeCfg = { ...DEFAULT_BADGE3D };
let currentChampionCfg = {
  badge3d: { ...DEFAULT_CHAMPION.badge3d },
  logo3d: { ...DEFAULT_CHAMPION.logo3d },
  burstBehind: { ...DEFAULT_CHAMPION.burstBehind },
  sideCannons: { ...DEFAULT_CHAMPION.sideCannons },
  rainRibbons: { ...DEFAULT_CHAMPION.rainRibbons, colors: [...DEFAULT_CHAMPION.rainRibbons.colors] },
};

const urlParams = new URLSearchParams(window.location.search);
const fp = Number(urlParams.get('fase'));
const forcedPhase = fp === 1 || fp === 2 || fp === 3 || fp === 4 ? fp : null;
const skipLoading = urlParams.get('noLoading') === '1';
const isEmbeddedPreview = urlParams.get('preview') === '1' || skipLoading;

if (skipLoading && loadingFrame) {
  loadingFrame.hidden = true;
  loadingDone = true;
}

const qualifyAudio = new Audio();
let loadedSoundUrl = '';

function playQualifySound(settings) {
  if (isEmbeddedPreview) return;
  if (settings?.soundEnabled === false) return;
  const url = settings?.soundUrl;
  if (!url) return;
  if (loadedSoundUrl !== url) {
    qualifyAudio.src = url;
    loadedSoundUrl = url;
  }
  const vol = typeof settings.soundVolume === 'number' ? Math.min(1, Math.max(0, settings.soundVolume)) : 0.8;
  qualifyAudio.volume = vol;
  qualifyAudio.currentTime = 0;
  qualifyAudio.play().catch(() => {});
}

const soundpadActiveAudios = new Map();

function stopSoundpadItemAudio(id) {
  const set = soundpadActiveAudios.get(id);
  if (!set) return;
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
  soundpadActiveAudios.delete(id);
}

function stopAllSoundpadAudios() {
  for (const id of Array.from(soundpadActiveAudios.keys())) {
    stopSoundpadItemAudio(id);
  }
}

function notifySoundpadEnded(id, playId) {
  fetch('/api/soundpad/ended', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, playId }),
    keepalive: true,
  }).catch(() => {});
}

function playSoundpadPayload(payload) {
  if (isEmbeddedPreview || !payload || payload.muteLive || !payload.audioUrl) return;
  if (!payload.overlap) {
    stopAllSoundpadAudios();
  }
  const audio = new Audio(payload.audioUrl);
  audio.volume = typeof payload.effectiveVolume === 'number' ? Math.min(1, Math.max(0, payload.effectiveVolume)) : 0.85;
  const trimStart = typeof payload.trimStart === 'number' && payload.trimStart > 0 ? payload.trimStart : 0;
  const trimEnd = typeof payload.trimEnd === 'number' && payload.trimEnd > trimStart ? payload.trimEnd : null;

  if (!soundpadActiveAudios.has(payload.id)) {
    soundpadActiveAudios.set(payload.id, new Set());
  }
  soundpadActiveAudios.get(payload.id).add(audio);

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
    const set = soundpadActiveAudios.get(payload.id);
    if (set) {
      set.delete(audio);
      if (set.size === 0) soundpadActiveAudios.delete(payload.id);
    }
    if (reportEnded) {
      notifySoundpadEnded(payload.id, payload.playId);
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

function stageToViewportOrigin(stageX, stageY) {
  const rect = stageEl.getBoundingClientRect();
  if (!rect.width || !rect.height) {
    return { x: stageX / STAGE_WIDTH, y: stageY / STAGE_HEIGHT };
  }
  const vx = rect.left + (stageX / STAGE_WIDTH) * rect.width;
  const vy = rect.top + (stageY / STAGE_HEIGHT) * rect.height;
  return {
    x: Math.min(1, Math.max(0, vx / window.innerWidth)),
    y: Math.min(1, Math.max(0, vy / window.innerHeight)),
  };
}

function launchRealisticConfetti(stageX, stageY, settings) {
  if (settings?.confettiEnabled === false) return;
  if (typeof window.confetti !== 'function') return;
  const origin = stageToViewportOrigin(stageX, stageY);
  const count = Number(settings?.confettiCount) || 200;
  const defaults = { origin, zIndex: 1000 };

  const fire = (particleRatio, opts) => {
    window.confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  };

  fire(0.25, { spread: 26, startVelocity: 55 });
  fire(0.2, { spread: 60 });
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
  fire(0.1, { spread: 120, startVelocity: 45 });
}

function celebrateAt(stageX, stageY, settings) {
  launchRealisticConfetti(stageX, stageY, settings);
  playQualifySound(settings);
}

// ============================================================================
// Canvas 2D 3D Extruded Badge Engine with Automatic Star Detection & Tuning
// ============================================================================
const BADGE_BUF = 340;
const badgeAssetCache = new Map();

function analyzeBadgeImage(img, bufW = BADGE_BUF, bufH = BADGE_BUF, detectStars = true) {
  const buf = document.createElement('canvas');
  buf.width = bufW;
  buf.height = bufH;
  const g = buf.getContext('2d', { willReadFrequently: true });

  const pad = 12;
  const scale = Math.min((bufW - pad * 2) / img.width, (bufH - pad * 2) / img.height);
  const dw = Math.round(img.width * scale);
  const dh = Math.round(img.height * scale);
  const dx = Math.floor((bufW - dw) / 2);
  const dy = Math.floor((bufH - dh) / 2);
  g.drawImage(img, dx, dy, dw, dh);

  const imgData = g.getImageData(0, 0, bufW, bufH);
  const px = imgData.data;
  const W = bufW;
  const H = bufH;

  const starMap = new Int16Array(W * H);
  starMap.fill(-1);
  const stars = [];
  let bodyRgb = [42, 50, 68];

  if (detectStars) {
    // Connected-component segmentation (alpha > 40)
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
  } else {
    // Non-shield logo (e.g., logo.png): pick predominant saturated color (crimson) or fallback dark red
    const buckets = new Map();
    for (let i = 0; i < W * H; i++) {
      if (px[i * 4 + 3] < 160) continue;
      const r = px[i * 4];
      const gr = px[i * 4 + 1];
      const b = px[i * 4 + 2];
      if (r > 235 && gr > 235 && b > 235) continue;
      if (r < 25 && gr < 25 && b < 25) continue;
      const max = Math.max(r, gr, b);
      const min = Math.min(r, gr, b);
      const sat = max === 0 ? 0 : (max - min) / max;
      const key = `${r >> 5}-${gr >> 5}-${b >> 5}`;
      const cur = buckets.get(key) || { w: 0, r: 0, g: 0, b: 0 };
      const wt = 1 + sat * 4;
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
    bodyRgb = best && best.w > 0 ? [best.r / best.w, best.g / best.w, best.b / best.w] : [180, 22, 48];
  }

  return {
    bufW: W,
    bufH: H,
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

  const W = asset.bufW || BADGE_BUF;
  const H = asset.bufH || BADGE_BUF;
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

function loadBadgeAsset(url, opts = {}) {
  if (!url) return Promise.resolve(null);
  const bufW = opts.bufW || BADGE_BUF;
  const bufH = opts.bufH || BADGE_BUF;
  const detectStars = opts.detectStars !== false;
  const cacheKey = `${url}|${bufW}x${bufH}|${detectStars ? 1 : 0}`;
  if (badgeAssetCache.has(cacheKey)) return badgeAssetCache.get(cacheKey);

  const p = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        resolve(analyzeBadgeImage(img, bufW, bufH, detectStars));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });

  badgeAssetCache.set(cacheKey, p);
  return p;
}

function easeTurn(x, mode) {
  const t = Math.min(1, Math.max(0, x));
  if (mode === 'sine') return (1 - Math.cos(Math.PI * t)) / 2;
  if (mode === 'fast') return t ** 3 * (10 + t * (-15 + 6 * t));
  return t * t * (3 - 2 * t);
}

function computeBadgeAngleFor(badgeObj, nowMs, tSec, cfg) {
  const period = Math.max(0.4, Number(cfg.period) || 3.5);
  const ampRad = ((Number(cfg.amp) ?? 25) * Math.PI) / 180;
  const swayAngle = -ampRad * Math.sin((2 * Math.PI * tSec) / period);

  if (badgeObj.spinStart !== null) {
    const durSec = Math.max(0.2, Number(cfg.duration) || 0.92);
    const elapsed = (nowMs - badgeObj.spinStart) / 1000;
    if (elapsed >= durSec) {
      badgeObj.spinStart = null;
      return swayAngle;
    }
    return swayAngle + 2 * Math.PI * easeTurn(elapsed / durSec, cfg.ease);
  }

  return swayAngle;
}

function computeCyclicBadgeAngle(tSec, cfg) {
  const period = Math.max(0.4, Number(cfg.period) || 3.0);
  const ampRad = ((Number(cfg.amp) ?? 25) * Math.PI) / 180;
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
  return 2 * Math.PI * easeTurn(x, cfg.ease);
}

// Reusable scratch canvas for masked front/back specular shine
const shineScratch = document.createElement('canvas');
const shineCtx = shineScratch.getContext('2d');

function drawBadge3DFrame(badgeObj, angleRad, cfg, options = {}) {
  const { canvas, ctx, asset } = badgeObj;
  const CW = canvas.width;
  const CH = canvas.height;
  ctx.clearRect(0, 0, CW, CH);
  if (!asset) return;

  const BW = asset.bufW || BADGE_BUF;
  const BH = asset.bufH || BADGE_BUF;
  ensureBadgeTintedCanvases(asset, cfg.autoStars !== false, cfg.shade ?? 50);

  const c = Math.cos(angleRad);
  const s = Math.sin(angleRad);
  const absC = Math.max(0.014, Math.abs(c));
  const fillRatio = options.fillRatio ?? 0.78;
  const scale = Math.min((CW * fillRatio) / BW, (CH * fillRatio) / BH) * ((cfg.size ?? 90) / 100);
  const depthRef = Math.min(BW, BH);
  const depthPx = ((cfg.depth ?? 10) / 100) * depthRef * 1.15;
  const halfShift = (Math.sign(c || 1) * s * depthPx) / 2;
  const shine = (cfg.shine ?? 34) / 100;

  ctx.save();
  ctx.translate(CW / 2, CH * (options.centerYFrac ?? 0.48));

  // Soft floor shadow (optional, disabled for floating top logo)
  if (options.shadow !== false) {
    ctx.save();
    const shadowRx = (BW * scale * 0.34) * (0.55 + 0.45 * absC);
    const shadowY = BH * scale * 0.52;
    const sg = ctx.createRadialGradient(0, shadowY, 4, 0, shadowY, Math.max(10, shadowRx));
    sg.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    sg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.ellipse(0, shadowY, shadowRx, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.scale(scale, scale);

  // Extruded side slices from back (-halfShift) to front (+halfShift)
  const span = Math.abs(halfShift * 2);
  const steps = Math.max(8, Math.min(56, Math.ceil(span * 1.4)));
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const xOff = -halfShift + frac * (halfShift * 2);
    ctx.save();
    ctx.translate(xOff, 0);
    ctx.scale(c >= 0 ? absC : -absC, 1);
    const bVal = 0.72 + frac * 0.36;
    ctx.filter = `brightness(${bVal.toFixed(2)})`;
    ctx.drawImage(asset.extrudeCanvas, -BW / 2, -BH / 2);
    ctx.restore();
  }

  // Render Front (c >= 0) or Back (c < 0) with masked specular sheen
  const faceImg = c >= 0 ? asset.frontCanvas : asset.backCanvas;
  if (shineScratch.width !== BW || shineScratch.height !== BH) {
    shineScratch.width = BW;
    shineScratch.height = BH;
  }
  shineCtx.clearRect(0, 0, BW, BH);
  shineCtx.globalCompositeOperation = 'source-over';
  shineCtx.drawImage(faceImg, 0, 0);

  if (shine > 0.01) {
    shineCtx.globalCompositeOperation = 'source-atop';
    const mid = BW / 2 + BW * 1.5 * s;
    const g = shineCtx.createLinearGradient(mid - BW * 0.58, 0, mid + BW * 0.34, BH * 0.36);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.42, `rgba(255,255,255,${(shine * 0.14).toFixed(3)})`);
    g.addColorStop(0.52, `rgba(255,255,255,${(shine * 0.48).toFixed(3)})`);
    g.addColorStop(0.75, `rgba(255,255,255,${(shine * 0.05).toFixed(3)})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    shineCtx.fillStyle = g;
    shineCtx.fillRect(0, 0, BW, BH);
    shineCtx.globalCompositeOperation = 'source-over';
  }

  ctx.save();
  ctx.translate(halfShift, 0);
  ctx.scale(c >= 0 ? absC : -absC, 1);
  ctx.drawImage(shineScratch, -BW / 2, -BH / 2);
  ctx.restore();

  ctx.restore();
}

let badgeAnimStart = performance.now();
let champAnimStart = performance.now();
function badgeLoop(now) {
  if (phase3Elements && displayedPhase === 3) {
    const tSec = (now - badgeAnimStart) / 1000;
    const angLeft = computeBadgeAngleFor(phase3Elements.badgeLeft, now, tSec, currentBadgeCfg);
    const angRight = computeBadgeAngleFor(phase3Elements.badgeRight, now, tSec, currentBadgeCfg);
    drawBadge3DFrame(phase3Elements.badgeLeft, angLeft, currentBadgeCfg);
    drawBadge3DFrame(phase3Elements.badgeRight, angRight, currentBadgeCfg);
  }
  if (phase4Elements && displayedPhase === 4) {
    const tSec = (now - champAnimStart) / 1000;
    const bCfg = currentChampionCfg.badge3d || DEFAULT_CHAMPION.badge3d;
    const lCfg = currentChampionCfg.logo3d || DEFAULT_CHAMPION.logo3d;
    const angChamp = computeCyclicBadgeAngle(tSec, bCfg);
    const angLogo = computeCyclicBadgeAngle(tSec, { ...lCfg, count: 0 });
    drawBadge3DFrame(phase4Elements.badge, angChamp, bCfg);
    drawBadge3DFrame(phase4Elements.logo, angLogo, { ...lCfg, autoStars: false }, {
      shadow: false,
      fillRatio: 0.9,
      centerYFrac: 0.5,
    });
  }
  requestAnimationFrame(badgeLoop);
}

// ============================================================================
// Stage Layout & Builders
// ============================================================================
function fitStage() {
  const scale = Math.min(
    window.innerWidth / STAGE_WIDTH,
    window.innerHeight / STAGE_HEIGHT
  );
  stageEl.style.transform = `scale(${scale})`;
}

window.addEventListener('resize', fitStage);
fitStage();

function createEl(tag, className) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  return el;
}

function buildPhase1Rows() {
  const frag = document.createDocumentFragment();

  for (let i = 0; i < ROW_Y.length; i++) {
    const top = `${ROW_Y[i]}px`;

    const leftBox = createEl('div', 'box box-left');
    leftBox.style.top = top;
    const leftPlayer = createEl('span', 'player-name');
    const leftTeamGroup = createEl('div', 'team-group');
    const leftTeam = createEl('span', 'team-name');
    const leftLogo = createEl('img', 'team-logo');
    leftLogo.alt = '';
    leftLogo.hidden = true;
    leftTeamGroup.append(leftTeam, leftLogo);
    leftBox.append(leftPlayer, leftTeamGroup);

    const scoreLeftBox = createEl('div', 'box box-score-left');
    scoreLeftBox.style.top = top;
    const scoreLeftVal = createEl('span', 'score-val');
    scoreLeftBox.append(scoreLeftVal);

    const scoreRightBox = createEl('div', 'box box-score-right');
    scoreRightBox.style.top = top;
    const scoreRightVal = createEl('span', 'score-val');
    scoreRightBox.append(scoreRightVal);

    const rightBox = createEl('div', 'box box-right');
    rightBox.style.top = top;
    const rightTeamGroup = createEl('div', 'team-group');
    const rightLogo = createEl('img', 'team-logo');
    rightLogo.alt = '';
    rightLogo.hidden = true;
    const rightTeam = createEl('span', 'team-name');
    rightTeamGroup.append(rightLogo, rightTeam);
    const rightPlayer = createEl('span', 'player-name');
    rightBox.append(rightTeamGroup, rightPlayer);

    const qualifiedBox = createEl('div', 'box box-qualified');
    qualifiedBox.style.top = top;
    const qualifiedMain = createEl('div', 'qualified-main');
    const qualifiedLogo = createEl('img', 'team-logo');
    qualifiedLogo.alt = '';
    qualifiedLogo.hidden = true;
    const qualifiedTeam = createEl('span', 'qualified-team');
    qualifiedTeam.hidden = true;
    qualifiedMain.append(qualifiedLogo, qualifiedTeam);
    const qualifiedPlayer = createEl('span', 'qualified-player');
    qualifiedBox.append(qualifiedMain, qualifiedPlayer);

    frag.append(leftBox, scoreLeftBox, scoreRightBox, rightBox, qualifiedBox);

    rowElements.push({
      leftBox,
      leftPlayer,
      leftTeam,
      leftLogo,
      scoreLeftBox,
      scoreLeftVal,
      scoreRightBox,
      scoreRightVal,
      rightBox,
      rightPlayer,
      rightTeam,
      rightLogo,
      qualifiedBox,
      qualifiedLogo,
      qualifiedPlayer,
      qualifiedTeam,
    });
  }

  layer1El.append(frag);
}

function buildPhase2Slot(cfg, y) {
  const teamBox = createEl('div', 'p2-team-box');
  teamBox.style.left = `${cfg.teamLeft}px`;
  teamBox.style.top = `${y}px`;
  teamBox.style.width = `${cfg.teamWidth}px`;

  const player = createEl('span', 'p2-player-name');

  const main = createEl('div', 'p2-team-main');
  const team = createEl('span', 'p2-team-name');
  const logo = createEl('img', 'p2-logo');
  logo.alt = '';
  logo.hidden = true;
  main.append(team, logo);

  teamBox.append(player, main);

  const scoreBox = createEl('div', 'p2-score-box');
  scoreBox.style.left = `${cfg.scoreLeft}px`;
  scoreBox.style.top = `${y}px`;
  scoreBox.style.width = `${cfg.scoreWidth}px`;
  const scoreVal = createEl('span', 'score-val');
  scoreBox.append(scoreVal);

  return { teamBox, logo, team, player, scoreBox, scoreVal };
}

function buildPhase2Rows() {
  const frag = document.createDocumentFragment();

  for (const [round, cfg] of Object.entries(PHASE2_COORDS)) {
    for (const [yTop, yBottom] of cfg.pairs) {
      const top = buildPhase2Slot(cfg, yTop);
      const bottom = buildPhase2Slot(cfg, yBottom);
      frag.append(top.teamBox, top.scoreBox, bottom.teamBox, bottom.scoreBox);
      phase2Elements[round].push({ top, bottom });
    }
  }

  layer2El.append(frag);
}

function buildBadgeCanvas(sideClass) {
  const wrap = createEl('div', `p3-badge-wrap ${sideClass}`);
  wrap.hidden = true;
  const canvas = createEl('canvas', 'p3-badge-canvas');
  canvas.width = 820;
  canvas.height = 820;
  const ctx = canvas.getContext('2d');
  wrap.append(canvas);
  return { wrap, canvas, ctx, url: '', asset: null, spinStart: null };
}

function buildPhase3() {
  const leftBox = createEl('div', 'p3-box p3-box-left');
  const leftPlayer = createEl('span', 'p3-player-name');
  const leftTeam = createEl('span', 'p3-team-name');
  leftBox.append(leftPlayer, leftTeam);

  const scoreLeftBox = createEl('div', 'p3-score-box p3-score-left');
  const scoreLeftVal = createEl('span', 'p3-score-val');
  scoreLeftBox.append(scoreLeftVal);

  const scoreRightBox = createEl('div', 'p3-score-box p3-score-right');
  const scoreRightVal = createEl('span', 'p3-score-val');
  scoreRightBox.append(scoreRightVal);

  const rightBox = createEl('div', 'p3-box p3-box-right');
  const rightTeam = createEl('span', 'p3-team-name');
  const rightPlayer = createEl('span', 'p3-player-name');
  rightBox.append(rightTeam, rightPlayer);

  const badgeLeft = buildBadgeCanvas('p3-badge-left');
  const badgeRight = buildBadgeCanvas('p3-badge-right');

  layer3El.append(
    leftBox,
    scoreLeftBox,
    scoreRightBox,
    rightBox,
    badgeLeft.wrap,
    badgeRight.wrap
  );

  phase3Elements = {
    leftBox,
    leftPlayer,
    leftTeam,
    scoreLeftBox,
    scoreLeftVal,
    scoreRightBox,
    scoreRightVal,
    rightBox,
    rightPlayer,
    rightTeam,
    badgeLeft,
    badgeRight,
  };
}

function buildPhase4() {
  const behindCanvas = createEl('canvas', 'p4-fx-canvas p4-fx-behind');
  behindCanvas.id = 'p4-confetti-behind';
  behindCanvas.width = 1920;
  behindCanvas.height = 1080;

  const logoWrap = createEl('div', 'p4-logo-wrap');
  const logoCanvas = createEl('canvas', 'p4-logo-canvas');
  logoCanvas.width = 1380;
  logoCanvas.height = 400;
  const logoCtx = logoCanvas.getContext('2d');
  logoWrap.append(logoCanvas);

  const badgeWrap = createEl('div', 'p4-badge-wrap');
  badgeWrap.hidden = true;
  const badgeCanvas = createEl('canvas', 'p4-badge-canvas');
  badgeCanvas.width = 1080;
  badgeCanvas.height = 1080;
  const badgeCtx = badgeCanvas.getContext('2d');
  badgeWrap.append(badgeCanvas);

  const winnerInfo = createEl('div', 'p4-winner-info');
  const teamName = createEl('div', 'p4-team-name');
  const playerName = createEl('div', 'p4-player-name');
  winnerInfo.append(teamName, playerName);

  const frontCanvas = createEl('canvas', 'p4-fx-canvas p4-fx-front');
  frontCanvas.id = 'p4-confetti-front';
  frontCanvas.width = 1920;
  frontCanvas.height = 1080;

  layer4El.append(behindCanvas, logoWrap, badgeWrap, winnerInfo, frontCanvas);

  const logoObj = { wrap: logoWrap, canvas: logoCanvas, ctx: logoCtx, url: '/logo.png', asset: null };
  loadBadgeAsset('/logo.png', { bufW: 640, bufH: 210, detectStars: false }).then((asset) => {
    logoObj.asset = asset;
  });

  phase4Elements = {
    behindCanvas,
    frontCanvas,
    behindFx: typeof window.ChampionConfettiCanvas === 'function' ? new window.ChampionConfettiCanvas(behindCanvas) : null,
    frontFx: typeof window.ChampionConfettiCanvas === 'function' ? new window.ChampionConfettiCanvas(frontCanvas) : null,
    logo: logoObj,
    badge: { wrap: badgeWrap, canvas: badgeCanvas, ctx: badgeCtx, url: '', asset: null, spinStart: null },
    winnerInfo,
    teamName,
    playerName,
  };
}

// ============================================================================
// Phase 4 Champion Effects Engine (Burst Behind + Side Cannons + Rain & Ribbons)
// ============================================================================
const p4ActiveIntervals = [];
const p4ActiveTimeouts = [];
const p4ActiveRafs = [];
let p4RunToken = 0;

function randomInRange(min, max) {
  return Math.random() * (max - min) + min;
}

function cleanupChampionEffects() {
  p4RunToken++;
  while (p4ActiveIntervals.length) clearInterval(p4ActiveIntervals.pop());
  while (p4ActiveTimeouts.length) clearTimeout(p4ActiveTimeouts.pop());
  while (p4ActiveRafs.length) cancelAnimationFrame(p4ActiveRafs.pop());
  if (phase4Elements) {
    phase4Elements.behindFx?.clear();
    phase4Elements.frontFx?.clear();
  }
}

function triggerPhase4LogoDrop() {
  if (!phase4Elements) return;
  const wrap = phase4Elements.logo.wrap;
  const dur = Number(currentChampionCfg.logo3d?.dropDuration) || 1.1;
  wrap.style.setProperty('--p4-drop-duration', `${dur}s`);
  wrap.classList.remove('drop-in');
  void wrap.offsetWidth;
  wrap.classList.add('drop-in');
}

function startChampionEffects() {
  cleanupChampionEffects();
  const token = p4RunToken;
  if (!phase4Elements || displayedPhase !== 4) return;
  champAnimStart = performance.now();
  triggerPhase4LogoDrop();

  const behindFx = phase4Elements.behindFx;
  const frontFx = phase4Elements.frontFx;
  const champ = currentChampionCfg || DEFAULT_CHAMPION;

  // Effect 1: Burst Behind 3D Champion Badge
  const bb = champ.burstBehind || DEFAULT_CHAMPION.burstBehind;
  if (bb.enabled && behindFx) {
    const bbEnd = bb.loop ? Infinity : Date.now() + (Number(bb.duration) || 15) * 1000;
    const fireBurst = () => {
      const liveBB = currentChampionCfg?.burstBehind || bb;
      if (token !== p4RunToken || displayedPhase !== 4 || Date.now() > bbEnd || !liveBB.enabled) return false;
      behindFx.fire({
        angle: randomInRange(Number(liveBB.angleMin) || 55, Number(liveBB.angleMax) || 125),
        spread: randomInRange(Number(liveBB.spreadMin) || 50, Number(liveBB.spreadMax) || 70),
        particleCount: Math.round(randomInRange(Number(liveBB.countMin) || 50, Number(liveBB.countMax) || 100)),
        origin: {
          x: typeof liveBB.originX === 'number' ? liveBB.originX : 0.5,
          y: typeof liveBB.originY === 'number' ? liveBB.originY : 0.46,
        },
        startVelocity: 48,
        ticks: 260,
        scalar: Number(liveBB.scalar) || 2.1,
      });
      return true;
    };
    fireBurst();
    const bbInterval = setInterval(() => {
      if (!fireBurst()) clearInterval(bbInterval);
    }, Math.max(250, Number(bb.intervalMs) || 1400));
    p4ActiveIntervals.push(bbInterval);
  }

  // Effect 2: Side Cannons (Left & Right) — fired BEHIND badge, team name and player name
  const sc = champ.sideCannons || DEFAULT_CHAMPION.sideCannons;
  if (sc.enabled && behindFx) {
    const scEnd = sc.loop ? Infinity : Date.now() + (Number(sc.duration) || 15) * 1000;
    let lastFire = 0;

    const frame = (now) => {
      const liveSC = currentChampionCfg?.sideCannons || sc;
      if (token !== p4RunToken || displayedPhase !== 4 || Date.now() >= scEnd || !liveSC.enabled) return;
      if (now - lastFire >= 28) {
        lastFire = now;
        const scColors = [liveSC.color1 || '#bb0000', liveSC.color2 || '#ffffff'];
        const scAngle = Number(liveSC.angle) || 60;
        const scSpread = Number(liveSC.spread) || 55;
        const scCount = Math.max(1, Number(liveSC.particleCount) || 2);
        const scX = typeof liveSC.originX === 'number' ? liveSC.originX : 0;
        const scY = typeof liveSC.originY === 'number' ? liveSC.originY : 0.65;
        const scScalar = Number(liveSC.scalar) || 2.0;

        behindFx.fire({
          particleCount: scCount,
          angle: scAngle,
          spread: scSpread,
          origin: { x: scX, y: scY },
          colors: scColors,
          startVelocity: 58,
          ticks: 280,
          scalar: scScalar,
        });
        behindFx.fire({
          particleCount: scCount,
          angle: 180 - scAngle,
          spread: scSpread,
          origin: { x: 1 - scX, y: scY },
          colors: scColors,
          startVelocity: 58,
          ticks: 280,
          scalar: scScalar,
        });
      }
      const id = requestAnimationFrame(frame);
      p4ActiveRafs.push(id);
    };
    const firstId = requestAnimationFrame(frame);
    p4ActiveRafs.push(firstId);
  }

  // Effect 3: Top Confetti Rain + Ribbons
  const rr = champ.rainRibbons || DEFAULT_CHAMPION.rainRibbons;
  if (rr.enabled && frontFx) {
    const rrEnd = rr.loop ? Infinity : Date.now() + (Number(rr.duration) || 6) * 1000;
    const rainInt = setInterval(() => {
      const liveRR = currentChampionCfg?.rainRibbons || rr;
      if (token !== p4RunToken || displayedPhase !== 4 || Date.now() >= rrEnd || !liveRR.enabled) {
        clearInterval(rainInt);
        return;
      }
      const rrColors =
        Array.isArray(liveRR.colors) && liveRR.colors.length >= 2
          ? liveRR.colors
          : ['#FFD700', '#FF69B4', '#00CED1', '#FF4500'];
      frontFx.fire({
        particleCount: Math.max(1, Number(liveRR.particleCount) || 8),
        angle: 270,
        spread: Number(liveRR.spread) || 70,
        origin: { x: Math.random(), y: typeof liveRR.originY === 'number' ? liveRR.originY : 0 },
        startVelocity: 8,
        gravity: Number(liveRR.gravity) || 1.2,
        ticks: 0,
        colors: rrColors,
        scalar: Number(liveRR.scalar) || 2.0,
      });
    }, Math.max(25, Number(rr.intervalMs) || 50));
    p4ActiveIntervals.push(rainInt);

    if (rr.ribbonsEnabled !== false) {
      const delayMs = Math.max(0, (Number(rr.ribbonDelay) ?? 2) * 1000);
      const everyMs = Math.max(400, (Number(rr.ribbonInterval) || 2) * 1000);
      const startTo = setTimeout(() => {
        const liveRR = currentChampionCfg?.rainRibbons || rr;
        if (token !== p4RunToken || displayedPhase !== 4 || Date.now() >= rrEnd || !liveRR.ribbonsEnabled) return;
        const rrColors = Array.isArray(liveRR.colors) && liveRR.colors.length >= 2 ? liveRR.colors : ['#FF4500', '#FFD700', '#FF69B4', '#00CED1'];
        frontFx.fireRibbons({
          colors: rrColors,
          scalar: Number(liveRR.scalar) || 2.0,
          originY: typeof liveRR.originY === 'number' ? liveRR.originY : 0,
        });
        const ribInt = setInterval(() => {
          const curRR = currentChampionCfg?.rainRibbons || rr;
          if (token !== p4RunToken || displayedPhase !== 4 || Date.now() >= rrEnd || !curRR.ribbonsEnabled) {
            clearInterval(ribInt);
            return;
          }
          frontFx.fireRibbons({
            colors: Array.isArray(curRR.colors) && curRR.colors.length >= 2 ? curRR.colors : rrColors,
            scalar: Number(curRR.scalar) || 2.0,
            originY: typeof curRR.originY === 'number' ? curRR.originY : 0,
          });
        }, everyMs);
        p4ActiveIntervals.push(ribInt);
      }, delayMs);
      p4ActiveTimeouts.push(startTo);
    }
  }
}

function setLogo(imgEl, src) {
  if (src) {
    if (imgEl.getAttribute('src') !== src) {
      imgEl.src = src;
    }
    imgEl.hidden = false;
  } else {
    imgEl.removeAttribute('src');
    imgEl.hidden = true;
  }
}

function setBadgeLogo(badgeObj, src) {
  if (!src) {
    badgeObj.wrap.hidden = true;
    badgeObj.url = '';
    badgeObj.asset = null;
    badgeObj.ctx.clearRect(0, 0, badgeObj.canvas.width, badgeObj.canvas.height);
    return;
  }
  badgeObj.wrap.hidden = false;
  if (badgeObj.url !== src) {
    badgeObj.url = src;
    loadBadgeAsset(src).then((asset) => {
      if (badgeObj.url === src) {
        badgeObj.asset = asset;
      }
    });
  }
}

const ANIM_CLASSES = ['match-start-flash', 'damage-hit', 'score-goal', 'qualified-enter'];
const animCleanupTimers = new WeakMap();

function triggerAnim(el, cls) {
  if (!el) return;
  const prevTimer = animCleanupTimers.get(el);
  if (prevTimer) {
    clearTimeout(prevTimer);
    animCleanupTimers.delete(el);
  }
  el.classList.remove(...ANIM_CLASSES);
  void el.offsetWidth;
  el.classList.add(cls);

  const cleanup = () => {
    el.classList.remove(cls);
    const t = animCleanupTimers.get(el);
    if (t) {
      clearTimeout(t);
      animCleanupTimers.delete(el);
    }
  };

  el.addEventListener('animationend', cleanup, { once: true });
  const fallbackTimer = setTimeout(cleanup, 950);
  animCleanupTimers.set(el, fallbackTimer);
}

function applyThemeSettings(settings) {
  const root = document.documentElement.style;
  if (settings.playerColor) root.setProperty('--player-color', settings.playerColor);
  if (typeof settings.eliminatedOpacity === 'number') {
    root.setProperty('--eliminated-opacity', String(settings.eliminatedOpacity));
  }
  if (typeof settings.logoSize === 'number') {
    root.setProperty('--logo-size', `${settings.logoSize}px`);
  }
  if (settings.goalColor) root.setProperty('--goal-color', settings.goalColor);
  if (settings.damageColor) root.setProperty('--damage-color', settings.damageColor);
  currentBadgeCfg = { ...DEFAULT_BADGE3D, ...(settings.badge3d || {}) };
  const c = settings.champion || {};
  currentChampionCfg = {
    badge3d: { ...DEFAULT_CHAMPION.badge3d, ...(c.badge3d || {}) },
    logo3d: { ...DEFAULT_CHAMPION.logo3d, ...(c.logo3d || {}) },
    burstBehind: { ...DEFAULT_CHAMPION.burstBehind, ...(c.burstBehind || {}) },
    sideCannons: { ...DEFAULT_CHAMPION.sideCannons, ...(c.sideCannons || {}) },
    rainRibbons: {
      ...DEFAULT_CHAMPION.rainRibbons,
      ...(c.rainRibbons || {}),
      colors: Array.isArray(c.rainRibbons?.colors) ? c.rainRibbons.colors : DEFAULT_CHAMPION.rainRibbons.colors,
    },
  };
  const cb = currentChampionCfg.badge3d;
  const cl = currentChampionCfg.logo3d;
  root.setProperty('--p4-badge-x', `${cb.posX ?? 50}%`);
  root.setProperty('--p4-badge-y', `${cb.posY ?? 340}px`);
  root.setProperty('--p4-name-y', `${cb.namePosY ?? 1380}px`);
  root.setProperty('--p4-team-size', `${cb.teamFontSize ?? 168}px`);
  root.setProperty('--p4-player-size', `${cb.playerFontSize ?? 82}px`);
  root.setProperty('--p4-logo-x', `${cl.posX ?? 50}%`);
  root.setProperty('--p4-logo-y', `${cl.posY ?? 28}px`);
}

function renderPhase1(state, settings) {
  if (!Array.isArray(state.matches)) return;

  for (let i = 0; i < rowElements.length; i++) {
    const match = state.matches[i];
    const row = rowElements[i];
    if (!match) continue;

    row.leftPlayer.textContent = match.left?.player || '';
    row.leftTeam.textContent = match.left?.team || '';
    setLogo(row.leftLogo, match.left?.logo || '');

    row.rightPlayer.textContent = match.right?.player || '';
    row.rightTeam.textContent = match.right?.team || '';
    setLogo(row.rightLogo, match.right?.logo || '');

    const sLeft = match.scoreLeft === null || match.scoreLeft === undefined ? '' : String(match.scoreLeft);
    const sRight = match.scoreRight === null || match.scoreRight === undefined ? '' : String(match.scoreRight);
    row.scoreLeftVal.textContent = sLeft;
    row.scoreRightVal.textContent = sRight;

    const dimLeft = Boolean(settings.dimEliminated && match.qualified === 'right');
    const dimRight = Boolean(settings.dimEliminated && match.qualified === 'left');

    row.leftBox.classList.toggle('eliminated', dimLeft);
    row.scoreLeftBox.classList.toggle('eliminated', dimLeft);
    row.rightBox.classList.toggle('eliminated', dimRight);
    row.scoreRightBox.classList.toggle('eliminated', dimRight);

    if (match.qualified === 'left' || match.qualified === 'right') {
      const winner = match[match.qualified];
      row.qualifiedPlayer.textContent = winner?.player || '';
      setLogo(row.qualifiedLogo, winner?.logo || '');

      if (settings.showTeamInQualified && winner?.team) {
        row.qualifiedTeam.textContent = winner.team;
        row.qualifiedTeam.hidden = false;
      } else {
        row.qualifiedTeam.textContent = '';
        row.qualifiedTeam.hidden = true;
      }
    } else {
      row.qualifiedPlayer.textContent = '';
      setLogo(row.qualifiedLogo, '');
      row.qualifiedTeam.textContent = '';
      row.qualifiedTeam.hidden = true;
    }
  }
}

function renderPhase2(state, settings) {
  const phase2 = state.phase2;
  if (!phase2) return;

  for (const round of Object.keys(PHASE2_COORDS)) {
    const matches = phase2[round] || [];
    const els = phase2Elements[round];

    for (let i = 0; i < els.length; i++) {
      const m = matches[i];
      const ui = els[i];
      if (!m) continue;

      ui.top.team.textContent = m.top?.team || '';
      ui.top.player.textContent = m.top?.player || '';
      setLogo(ui.top.logo, m.top?.logo || '');

      ui.bottom.team.textContent = m.bottom?.team || '';
      ui.bottom.player.textContent = m.bottom?.player || '';
      setLogo(ui.bottom.logo, m.bottom?.logo || '');

      const sTop = m.scoreTop === null || m.scoreTop === undefined ? '' : String(m.scoreTop);
      const sBottom = m.scoreBottom === null || m.scoreBottom === undefined ? '' : String(m.scoreBottom);
      ui.top.scoreVal.textContent = sTop;
      ui.bottom.scoreVal.textContent = sBottom;

      const dimTop = Boolean(settings.dimEliminated && m.winner === 'bottom');
      const dimBottom = Boolean(settings.dimEliminated && m.winner === 'top');

      ui.top.teamBox.classList.toggle('eliminated', dimTop);
      ui.top.scoreBox.classList.toggle('eliminated', dimTop);
      ui.bottom.teamBox.classList.toggle('eliminated', dimBottom);
      ui.bottom.scoreBox.classList.toggle('eliminated', dimBottom);
    }
  }
}

function fitPhase3Fonts() {
  if (!phase3Elements) return;
  const ui = phase3Elements;
  let teamSize = 165;
  const minTeamSize = 52;

  const applySize = (ts) => {
    const ps = Math.round(ts * 0.44);
    ui.leftTeam.style.fontSize = `${ts}px`;
    ui.rightTeam.style.fontSize = `${ts}px`;
    ui.leftPlayer.style.fontSize = `${ps}px`;
    ui.rightPlayer.style.fontSize = `${ps}px`;
  };

  applySize(teamSize);
  while (
    teamSize > minTeamSize &&
    (ui.leftBox.scrollWidth > ui.leftBox.clientWidth ||
      ui.rightBox.scrollWidth > ui.rightBox.clientWidth)
  ) {
    teamSize -= 4;
    applySize(teamSize);
  }
}

function renderPhase3(state, settings) {
  const m = state.phase3;
  if (!m || !phase3Elements) return;
  const ui = phase3Elements;

  ui.leftPlayer.textContent = m.left?.player || '';
  ui.leftTeam.textContent = m.left?.team || '';
  ui.rightTeam.textContent = m.right?.team || '';
  ui.rightPlayer.textContent = m.right?.player || '';

  setBadgeLogo(ui.badgeLeft, m.left?.logo || '');
  setBadgeLogo(ui.badgeRight, m.right?.logo || '');

  const sLeft = m.scoreLeft === null || m.scoreLeft === undefined ? '' : String(m.scoreLeft);
  const sRight = m.scoreRight === null || m.scoreRight === undefined ? '' : String(m.scoreRight);
  ui.scoreLeftVal.textContent = sLeft;
  ui.scoreRightVal.textContent = sRight;

  const dimLeft = Boolean(settings.dimEliminated && m.winner === 'right');
  const dimRight = Boolean(settings.dimEliminated && m.winner === 'left');

  ui.leftBox.classList.toggle('eliminated', dimLeft);
  ui.scoreLeftBox.classList.toggle('eliminated', dimLeft);
  ui.badgeLeft.wrap.classList.toggle('eliminated', dimLeft);

  ui.rightBox.classList.toggle('eliminated', dimRight);
  ui.scoreRightBox.classList.toggle('eliminated', dimRight);
  ui.badgeRight.wrap.classList.toggle('eliminated', dimRight);

  fitPhase3Fonts();
}

function fitPhase4Fonts() {
  if (!phase4Elements) return;
  const ui = phase4Elements;
  const cb = currentChampionCfg?.badge3d || DEFAULT_CHAMPION.badge3d;
  let teamSize = Number(cb.teamFontSize) || 168;
  const minTeamSize = 56;
  ui.teamName.style.fontSize = `${teamSize}px`;
  ui.playerName.style.fontSize = `${Number(cb.playerFontSize) || 82}px`;
  while (teamSize > minTeamSize && ui.teamName.scrollWidth > ui.winnerInfo.clientWidth) {
    teamSize -= 4;
    ui.teamName.style.fontSize = `${teamSize}px`;
  }
}

function renderPhase4(state) {
  if (!phase4Elements) return;
  const ui = phase4Elements;
  const p3 = state.phase3 || {};
  const winner = p3.winner === 'left' || p3.winner === 'right' ? p3[p3.winner] : null;

  if (winner && (winner.team || winner.player || winner.logo)) {
    ui.teamName.textContent = winner.team || 'CAMPEÃO';
    ui.playerName.textContent = winner.player || '';
    setBadgeLogo(ui.badge, winner.logo || '');
  } else {
    ui.teamName.textContent = 'A DEFINIR';
    ui.playerName.textContent = 'Defina o campeão na Final';
    setBadgeLogo(ui.badge, '');
  }
  fitPhase4Fonts();
}

function handleAnimEvents(events) {
  if (!Array.isArray(events) || events.length === 0) return;
  const settings = lastSettings || {};
  const allowGoalAnim = settings.goalAnimEnabled !== false;
  const allowStartFlash = settings.startFlashEnabled !== false;

  for (const ev of events) {
    if (!ev || ev.phase !== displayedPhase) continue;

    if (ev.phase === 1) {
      const row = rowElements[ev.index];
      if (!row) continue;

      if (ev.type === 'match_start' && allowStartFlash) {
        triggerAnim(row.leftBox, 'match-start-flash');
        triggerAnim(row.rightBox, 'match-start-flash');
      } else if (ev.type === 'goal' && allowGoalAnim) {
        if (ev.side === 'left') {
          triggerAnim(row.scoreLeftVal, 'score-goal');
          triggerAnim(row.rightBox, 'damage-hit');
        } else if (ev.side === 'right') {
          triggerAnim(row.scoreRightVal, 'score-goal');
          triggerAnim(row.leftBox, 'damage-hit');
        }
      } else if (ev.type === 'qualify') {
        triggerAnim(row.qualifiedBox, 'qualified-enter');
        celebrateAt(3125, ROW_Y[ev.index] + 50, settings);
      }
    } else if (ev.phase === 2) {
      const list = phase2Elements[ev.round];
      const ui = list?.[ev.index];
      if (!ui) continue;

      if (ev.type === 'match_start' && allowStartFlash) {
        triggerAnim(ui.top.teamBox, 'match-start-flash');
        triggerAnim(ui.bottom.teamBox, 'match-start-flash');
      } else if (ev.type === 'goal' && allowGoalAnim) {
        if (ev.side === 'top') {
          triggerAnim(ui.top.scoreVal, 'score-goal');
          triggerAnim(ui.bottom.teamBox, 'damage-hit');
        } else if (ev.side === 'bottom') {
          triggerAnim(ui.bottom.scoreVal, 'score-goal');
          triggerAnim(ui.top.teamBox, 'damage-hit');
        }
      } else if (ev.type === 'qualify') {
        if (ev.round === 'oitavas') {
          const qCfg = PHASE2_COORDS.quartas;
          const qMatch = Math.floor(ev.index / 2);
          const qSlot = ev.index % 2;
          celebrateAt(qCfg.teamLeft + qCfg.teamWidth / 2, qCfg.pairs[qMatch][qSlot] + 50, settings);
        } else if (ev.round === 'quartas') {
          const sCfg = PHASE2_COORDS.semis;
          const sMatch = Math.floor(ev.index / 2);
          const sSlot = ev.index % 2;
          celebrateAt(sCfg.teamLeft + sCfg.teamWidth / 2, sCfg.pairs[sMatch][sSlot] + 50, settings);
        } else if (ev.round === 'semis') {
          const cfg = PHASE2_COORDS.semis;
          const [yTop, yBottom] = cfg.pairs[ev.index];
          const cy = ev.side === 'top' ? yTop + 50 : yBottom + 50;
          celebrateAt(cfg.teamLeft + cfg.teamWidth / 2, cy, settings);
        }
      }
    } else if (ev.phase === 3 && phase3Elements) {
      const ui = phase3Elements;
      if (ev.type === 'match_start' && allowStartFlash) {
        triggerAnim(ui.leftBox, 'match-start-flash');
        triggerAnim(ui.rightBox, 'match-start-flash');
      } else if (ev.type === 'goal') {
        if (ev.side === 'left') {
          ui.badgeLeft.spinStart = performance.now();
          if (allowGoalAnim) {
            triggerAnim(ui.scoreLeftVal, 'score-goal');
            triggerAnim(ui.rightBox, 'damage-hit');
          }
        } else if (ev.side === 'right') {
          ui.badgeRight.spinStart = performance.now();
          if (allowGoalAnim) {
            triggerAnim(ui.scoreRightVal, 'score-goal');
            triggerAnim(ui.leftBox, 'damage-hit');
          }
        }
      } else if (ev.type === 'qualify') {
        const cx = ev.side === 'left' ? 837 : 3004;
        celebrateAt(cx, 1020, settings);
      }
    }
  }
}

function applyVisiblePhase(phase) {
  const prevPhase = displayedPhase;
  displayedPhase = phase;
  stageEl.classList.toggle('phase-1', phase === 1);
  stageEl.classList.toggle('phase-2', phase === 2);
  stageEl.classList.toggle('phase-3', phase === 3);
  stageEl.classList.toggle('phase-4', phase === 4);
  layer1El.hidden = phase !== 1;
  layer2El.hidden = phase !== 2;
  layer3El.hidden = phase !== 3;
  layer4El.hidden = phase !== 4;
  if (phase === 3) {
    fitPhase3Fonts();
  }
  if (phase === 4) {
    fitPhase4Fonts();
    if (prevPhase !== 4) {
      startChampionEffects();
    }
  } else if (prevPhase === 4) {
    cleanupChampionEffects();
  }
}

function smoothStep(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

function playFadeTransition(targetPhase) {
  if (transitionRaf) {
    cancelAnimationFrame(transitionRaf);
    transitionRaf = null;
  }
  if (transitionFrame) {
    transitionFrame.style.opacity = '0';
    transitionFrame.hidden = true;
  }

  const fadeOutMs = 550;
  const fadeInMs = 750;
  let swapped = false;
  const startMs = performance.now();

  const step = (now) => {
    const elapsed = now - startMs;
    if (elapsed < fadeOutMs) {
      const p = smoothStep(elapsed / fadeOutMs);
      stageEl.style.opacity = (1 - p).toFixed(3);
      transitionRaf = requestAnimationFrame(step);
      return;
    }
    if (!swapped) {
      swapped = true;
      stageEl.style.opacity = '0';
      applyVisiblePhase(targetPhase);
    }
    const inElapsed = elapsed - fadeOutMs;
    if (inElapsed >= fadeInMs) {
      stageEl.style.opacity = '1';
      transitionRaf = null;
      return;
    }
    const p = smoothStep(inElapsed / fadeInMs);
    stageEl.style.opacity = p.toFixed(3);
    transitionRaf = requestAnimationFrame(step);
  };

  transitionRaf = requestAnimationFrame(step);
}

function playPhaseTransition(targetPhase, tSettings) {
  // Always use smooth fade (esmaecer) when entering or leaving the Champion screen (Phase 4)
  if (targetPhase === 4 || displayedPhase === 4) {
    playFadeTransition(targetPhase);
    return;
  }

  const api = transitionFrame?.contentWindow?.transition;
  if (!tSettings?.enabled || !api || !api.isReady()) {
    stageEl.style.opacity = '1';
    applyVisiblePhase(targetPhase);
    return;
  }

  if (transitionRaf) {
    cancelAnimationFrame(transitionRaf);
    transitionRaf = null;
  }

  const opts = {
    duration: Number(tSettings.duration) || 0.95,
    hold: Number(tSettings.hold) || 0.5,
    wave: Number(tSettings.wave) ?? 75,
    direction: tSettings.direction || 'down',
    logo: tSettings.logo !== false,
  };
  const totalSec = opts.duration * 2 + opts.hold;
  const swapAtSec = opts.duration + opts.hold / 2;
  const configuredFade = typeof tSettings.fadeEdge === 'number' ? tSettings.fadeEdge : 0.35;
  const fadeEdgeSec = Math.min(configuredFade, opts.duration * 0.75);
  let swapped = false;
  const startMs = performance.now();

  transitionFrame.style.opacity = fadeEdgeSec > 0 ? '0' : '1';
  transitionFrame.hidden = false;

  const step = (now) => {
    const elapsed = (now - startMs) / 1000;
    if (!swapped && elapsed >= swapAtSec) {
      swapped = true;
      applyVisiblePhase(targetPhase);
    }
    if (elapsed >= totalSec) {
      api.renderAt(totalSec, opts);
      transitionFrame.style.opacity = '0';
      transitionFrame.hidden = true;
      stageEl.style.opacity = '1';
      transitionRaf = null;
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
    transitionFrame.style.opacity = trAlpha.toFixed(3);

    let stageAlpha = 1;
    if (fadeEdgeSec > 0) {
      if (elapsed < opts.duration) {
        stageAlpha = 1 - 0.55 * smoothStep(elapsed / opts.duration);
      } else if (elapsed <= opts.duration + opts.hold) {
        stageAlpha = 0.45;
      } else {
        const revealP = (elapsed - opts.duration - opts.hold) / opts.duration;
        stageAlpha = 0.45 + 0.55 * smoothStep(revealP);
      }
    }
    stageEl.style.opacity = stageAlpha.toFixed(3);

    api.renderAt(elapsed, opts);
    transitionRaf = requestAnimationFrame(step);
  };

  transitionRaf = requestAnimationFrame(step);
}

function renderState(state) {
  if (!state) return;
  const settings = state.settings || { dimEliminated: true, showTeamInQualified: true };
  lastSettings = settings;
  applyThemeSettings(settings);

  const p = Number(state.activePhase);
  const nextPhase = forcedPhase || (p === 2 || p === 3 || p === 4 ? p : 1);

  if (displayedPhase === null) {
    applyVisiblePhase(nextPhase);
  } else if (nextPhase !== displayedPhase) {
    playPhaseTransition(nextPhase, settings.transition);
  }

  renderPhase1(state, settings);
  renderPhase2(state, settings);
  renderPhase3(state, settings);
  renderPhase4(state);
}

function connectSSE() {
  const es = new EventSource('/api/events');

  es.addEventListener('state', (event) => {
    try {
      const state = JSON.parse(event.data);
      renderState(state);
    } catch (err) {
      console.error('Erro ao processar estado SSE:', err);
    }
  });

  es.addEventListener('anim', (event) => {
    try {
      const events = JSON.parse(event.data);
      handleAnimEvents(events);
    } catch (err) {
      console.error('Erro ao processar evento anim SSE:', err);
    }
  });

  es.addEventListener('soundpad_play', (event) => {
    try {
      playSoundpadPayload(JSON.parse(event.data));
    } catch {}
  });

  es.addEventListener('soundpad_stop_item', (event) => {
    try {
      const { id } = JSON.parse(event.data);
      if (id) stopSoundpadItemAudio(id);
    } catch {}
  });

  es.addEventListener('soundpad_stop', () => {
    stopAllSoundpadAudios();
  });

  es.addEventListener('champion_replay', () => {
    if (displayedPhase === 4) {
      startChampionEffects();
    }
  });

  es.onerror = () => {
    fetch('/api/state')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) renderState(data);
      })
      .catch(() => {});
  };
}

function preloadBgForPhase(phase) {
  const src =
    phase === 4 ? '/bg-4.png' : phase === 3 ? '/bg-3.png' : phase === 2 ? '/bg-2.png' : '/bg.png';
  return new Promise((resolve) => {
    const im = new Image();
    im.onload = resolve;
    im.onerror = resolve;
    im.src = src;
    if (im.complete) resolve();
  });
}

function finishInitialLoading(settings) {
  if (loadingDone || !loadingFrame) return;
  loadingDone = true;

  if (settings?.loadingEnabled === false || skipLoading) {
    loadingFrame.hidden = true;
    return;
  }

  const minMs = (typeof settings?.loadingDuration === 'number' ? settings.loadingDuration : 1.2) * 1000;
  const elapsed = performance.now() - loadStartMs;
  const waitMs = Math.max(0, minMs - elapsed);

  setTimeout(() => {
    const api = loadingFrame?.contentWindow?.CopaLoading;
    if (api && typeof api.finish === 'function') {
      api.finish();
      setTimeout(() => {
        loadingFrame.hidden = true;
      }, 520);
    } else {
      loadingFrame.hidden = true;
    }
  }, waitMs);
}

// Safety fallback in case iframe or network stalls
if (!skipLoading && loadingFrame) {
  setTimeout(() => {
    if (!loadingDone) {
      loadingDone = true;
      loadingFrame.hidden = true;
    }
  }, 6000);
}

buildPhase1Rows();
buildPhase2Rows();
buildPhase3();
buildPhase4();
requestAnimationFrame(badgeLoop);
fetch('/api/state')
  .then((r) => r.json())
  .then(async (data) => {
    renderState(data);
    const p = Number(data?.activePhase);
    const phase = forcedPhase || (p === 2 || p === 3 || p === 4 ? p : 1);
    await preloadBgForPhase(phase);
    preloadBgForPhase(4);
    finishInitialLoading(data?.settings);
  })
  .catch(() => {
    if (loadingFrame) loadingFrame.hidden = true;
    loadingDone = true;
  })
  .finally(() => connectSSE());

let soundpadState = {
  enabledInPanel: true,
  globalVolume: 0.85,
  mutePanel: false,
  muteLive: false,
  overlap: true,
  padColumns: 2,
  previewPadColumns: 3,
  squarePads: true,
  items: [],
};

const gridEl = document.getElementById('sp-grid');
const sseBadgeEl = document.getElementById('sp-sse-badge');
const mutePanelBtn = document.getElementById('btn-sp-mute-panel');
const muteLiveBtn = document.getElementById('btn-sp-mute-live');
const globalVolInput = document.getElementById('sp-global-vol');
const globalVolLabel = document.getElementById('sp-global-vol-label');
const listenHereCheck = document.getElementById('sp-listen-here');
const toastEl = document.getElementById('toast');

const modalEl = document.getElementById('sp-modal');
const formEl = document.getElementById('sp-form');
const editIdInput = document.getElementById('sp-edit-id');
const nameInput = document.getElementById('sp-name');
const audioInput = document.getElementById('sp-audio');
const imageInput = document.getElementById('sp-image');
const coverPicker = document.getElementById('sp-cover-picker');
const clearCoverBtn = document.getElementById('btn-sp-clear-cover');
const imgPreview = document.getElementById('sp-img-preview');
const imgPlaceholder = document.getElementById('sp-img-placeholder');
const audioDropzone = document.getElementById('sp-audio-dropzone');
const trimmerBox = document.getElementById('sp-trimmer-box');
const trimFilename = document.getElementById('sp-trim-filename');
const trimDurationBadge = document.getElementById('sp-trim-duration-badge');
const changeAudioBtn = document.getElementById('btn-sp-change-audio');
const waveformCanvas = document.getElementById('sp-waveform-canvas');
const previewPlayBtn = document.getElementById('btn-sp-preview-play');
const playIcon = document.getElementById('sp-play-icon');
const playLabel = document.getElementById('sp-play-label');
const trimStartInput = document.getElementById('sp-trim-start');
const trimEndInput = document.getElementById('sp-trim-end');
const trimResetBtn = document.getElementById('btn-sp-trim-reset');
const volInput = document.getElementById('sp-vol');
const volLabel = document.getElementById('sp-vol-label');

const activeAudios = new Map();
const playingIds = new Set();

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

function syncPlaying() {
  document.querySelectorAll('.sp-card[data-id]').forEach((el) => {
    el.classList.toggle('playing', playingIds.has(el.dataset.id));
  });
}

function stopItemLocal(id) {
  const set = activeAudios.get(id);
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
    activeAudios.delete(id);
  }
  playingIds.delete(id);
  syncPlaying();
}

function stopAllLocal() {
  for (const id of Array.from(activeAudios.keys())) {
    stopItemLocal(id);
  }
  playingIds.clear();
  syncPlaying();
}

function notifyEnded(id, playId) {
  fetch('/api/soundpad/ended', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, playId }),
    keepalive: true,
  }).catch(() => {});
}

function playLocal(payload) {
  if (!payload || !payload.audioUrl) return;
  if (!payload.overlap) stopAllLocal();

  // Always sync highlight across tabs even if muted locally
  playingIds.add(payload.id);
  syncPlaying();

  if (payload.mutePanel || !listenHereCheck.checked) return;

  const audio = new Audio(payload.audioUrl);
  audio.volume = typeof payload.effectiveVolume === 'number' ? Math.min(1, Math.max(0, payload.effectiveVolume)) : 0.85;
  const trimStart = typeof payload.trimStart === 'number' && payload.trimStart > 0 ? payload.trimStart : 0;
  const trimEnd = typeof payload.trimEnd === 'number' && payload.trimEnd > trimStart ? payload.trimEnd : null;

  if (!activeAudios.has(payload.id)) activeAudios.set(payload.id, new Set());
  activeAudios.get(payload.id).add(audio);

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
    const set = activeAudios.get(payload.id);
    if (set) {
      set.delete(audio);
      if (set.size === 0) activeAudios.delete(payload.id);
    }
    if (reportEnded) {
      notifyEnded(payload.id, payload.playId);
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

const SOUNDPAD_EVENT_LABELS = {
  match_start: 'Início',
  goal: 'Gol',
  match_end: 'Fim',
  qualify: 'Classif.',
  champion: 'Campeão',
  phase_change: 'Fase',
};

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
  btn.addEventListener('click', () => openModal(null));
  return btn;
}

function formatTrimSuffix(item) {
  const hasStart = typeof item.trimStart === 'number' && item.trimStart > 0.01;
  const hasEnd = typeof item.trimEnd === 'number' && item.trimEnd > 0;
  if (!hasStart && !hasEnd) return '';
  if (hasEnd) {
    const dur = Math.max(0.05, item.trimEnd - (item.trimStart || 0));
    return ` · ${dur.toFixed(1)}s`;
  }
  return ` · +${item.trimStart.toFixed(1)}s`;
}

function render() {
  const volPct = Math.round((typeof soundpadState.globalVolume === 'number' ? soundpadState.globalVolume : 0.85) * 100);
  globalVolInput.value = String(volPct);
  globalVolLabel.textContent = `${volPct}%`;

  mutePanelBtn.classList.toggle('muted', Boolean(soundpadState.mutePanel));
  mutePanelBtn.textContent = soundpadState.mutePanel ? 'Painel: Mutado' : 'Painel: Som';

  muteLiveBtn.classList.toggle('muted', Boolean(soundpadState.muteLive));
  muteLiveBtn.textContent = soundpadState.muteLive ? 'Live (OBS): Mutada' : 'Live (OBS): Som';

  gridEl.classList.toggle('is-square', soundpadState.squarePads !== false);

  const items = Array.isArray(soundpadState.items) ? soundpadState.items : [];
  const frag = document.createDocumentFragment();
  for (const item of items) {
    const card = document.createElement('div');
    card.className = `sp-card ${playingIds.has(item.id) ? 'playing' : ''}`;
    card.dataset.id = item.id;

    if (item.imageUrl) {
      const img = document.createElement('img');
      img.className = 'sp-card-bg';
      img.src = item.imageUrl;
      img.alt = item.name;
      card.append(img);
    }

    const actions = document.createElement('div');
    actions.className = 'sp-card-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'sp-act';
    editBtn.append(createGearSvg());
    editBtn.title = 'Cortar som e configurar eventos';
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(item);
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'sp-act del';
    delBtn.textContent = '×';
    delBtn.title = 'Excluir';
    delBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      if (!confirm(`Excluir "${item.name}" do Soundpad?`)) return;
      try {
        const data = await apiJson(`/api/soundpad/items/${encodeURIComponent(item.id)}`, { method: 'DELETE' });
        if (data.soundpad) soundpadState = data.soundpad;
        render();
        showToast('Som removido!');
      } catch (err) {
        showToast(err.message);
      }
    });

    actions.append(editBtn, delBtn);

    const scrim = document.createElement('div');
    scrim.className = 'sp-card-scrim';
    const nameEl = document.createElement('span');
    nameEl.className = 'sp-card-name';
    nameEl.textContent = item.name;
    const volEl = document.createElement('span');
    volEl.className = 'sp-card-vol';
    volEl.textContent = `Volume: ${Math.round((item.volume ?? 1) * 100)}%${formatTrimSuffix(item)}`;
    scrim.append(nameEl, volEl);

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
    frag.append(card);
  }
  frag.append(buildAddSoundCard());
  gridEl.replaceChildren(frag);
}

async function patchSpSettings(patch) {
  try {
    const data = await apiJson('/api/soundpad/settings', {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
    if (data.soundpad) soundpadState = data.soundpad;
    render();
  } catch (err) {
    showToast(err.message);
  }
}

document.getElementById('btn-sp-stop-all').addEventListener('click', async () => {
  try {
    await apiJson('/api/soundpad/stop', { method: 'POST' });
  } catch (err) {
    showToast(err.message);
  }
});
mutePanelBtn.addEventListener('click', () => patchSpSettings({ mutePanel: !soundpadState.mutePanel }));
muteLiveBtn.addEventListener('click', () => patchSpSettings({ muteLive: !soundpadState.muteLive }));
globalVolInput.addEventListener('input', () => {
  globalVolLabel.textContent = `${globalVolInput.value}%`;
});
globalVolInput.addEventListener('change', () => {
  patchSpSettings({ globalVolume: Number(globalVolInput.value) / 100 });
});

// ============================================================================
// Modal: Cover Picker + Audio Dropzone + Waveform Mini-Player & Trimmer
// ============================================================================
let audioCtx = null;
let selectedAudioFile = null;
let selectedCoverFile = null;
let removeCoverFlag = false;
let previewObjectUrl = '';
let previewSrc = '';
let previewAudio = null;
let previewRaf = null;
let audioDuration = 0;
let trimStart = 0;
let trimEnd = 0;
let waveformPeaks = [];
let loadToken = 0;
let dragMode = null;

function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  return audioCtx;
}

function setPlayBtnVisual(isPlaying) {
  const ns = 'http://www.w3.org/2000/svg';
  playIcon.replaceChildren();
  if (isPlaying) {
    const r = document.createElementNS(ns, 'rect');
    r.setAttribute('x', '5');
    r.setAttribute('y', '5');
    r.setAttribute('width', '14');
    r.setAttribute('height', '14');
    r.setAttribute('rx', '2');
    playIcon.append(r);
    playLabel.textContent = 'Parar';
  } else {
    const poly = document.createElementNS(ns, 'polygon');
    poly.setAttribute('points', '6 4 20 12 6 20 6 4');
    playIcon.append(poly);
    playLabel.textContent = 'Ouvir corte';
  }
}

function stopTrimmerPreview(revokeUrl = false) {
  if (previewRaf) {
    cancelAnimationFrame(previewRaf);
    previewRaf = null;
  }
  if (previewAudio) {
    try {
      previewAudio.pause();
    } catch {}
    previewAudio = null;
  }
  if (revokeUrl && previewObjectUrl) {
    try {
      URL.revokeObjectURL(previewObjectUrl);
    } catch {}
    previewObjectUrl = '';
  }
  setPlayBtnVisual(false);
  drawWaveform();
}

function closeSpModal() {
  stopTrimmerPreview(true);
  modalEl.hidden = true;
}

function extractPeaks(audioBuffer, barCount = 170) {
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

function fallbackPeaks(barCount = 170) {
  const arr = new Array(barCount);
  for (let i = 0; i < barCount; i++) {
    const t = i / Math.max(1, barCount - 1);
    const env = Math.sin(t * Math.PI);
    arr[i] = Math.max(0.12, 0.25 + 0.55 * env * (0.6 + 0.4 * Math.sin(i * 0.45)));
  }
  return arr;
}

function probeDurationFallback(srcUrl) {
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

function syncTrimInputsAndBadge() {
  const dur = audioDuration > 0 ? audioDuration : 0;
  trimStartInput.max = dur > 0 ? dur.toFixed(2) : '0';
  trimEndInput.max = dur > 0 ? dur.toFixed(2) : '0';
  trimStartInput.value = trimStart.toFixed(2);
  trimEndInput.value = trimEnd.toFixed(2);

  if (dur <= 0) {
    trimDurationBadge.textContent = 'Carregando...';
    return;
  }
  const cutDur = Math.max(0, trimEnd - trimStart);
  const isTrimmed = trimStart > 0.01 || trimEnd < dur - 0.02;
  trimDurationBadge.textContent = isTrimmed
    ? `Corte: ${cutDur.toFixed(2)}s / ${dur.toFixed(2)}s`
    : `${dur.toFixed(2)}s`;
}

function drawWaveform() {
  if (!waveformCanvas) return;
  const rect = waveformCanvas.getBoundingClientRect();
  const cssW = Math.max(260, Math.round(rect.width || 520));
  const cssH = Math.max(60, Math.round(rect.height || 86));
  const dpr = Math.min(2, window.devicePixelRatio || 1);

  if (waveformCanvas.width !== Math.round(cssW * dpr) || waveformCanvas.height !== Math.round(cssH * dpr)) {
    waveformCanvas.width = Math.round(cssW * dpr);
    waveformCanvas.height = Math.round(cssH * dpr);
  }

  const ctx = waveformCanvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssW, cssH);

  const midY = cssH / 2;
  ctx.fillStyle = 'rgba(148, 163, 184, 0.1)';
  ctx.fillRect(0, midY - 0.5, cssW, 1);

  const dur = audioDuration > 0 ? audioDuration : 1;
  const startRatio = audioDuration > 0 ? Math.min(1, Math.max(0, trimStart / dur)) : 0;
  const endRatio = audioDuration > 0 ? Math.min(1, Math.max(startRatio, trimEnd / dur)) : 1;
  const startX = startRatio * cssW;
  const endX = endRatio * cssW;

  ctx.fillStyle = 'rgba(225, 29, 72, 0.1)';
  ctx.fillRect(startX, 0, Math.max(1, endX - startX), cssH);

  const peaks = waveformPeaks.length > 0 ? waveformPeaks : fallbackPeaks(150);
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

  ctx.fillStyle = 'rgba(5, 7, 11, 0.56)';
  if (startX > 0.5) ctx.fillRect(0, 0, startX, cssH);
  if (endX < cssW - 0.5) ctx.fillRect(endX, 0, cssW - endX, cssH);

  ctx.fillStyle = 'rgba(244, 63, 94, 0.75)';
  ctx.fillRect(startX, 0, Math.max(1, endX - startX), 2);
  ctx.fillRect(startX, cssH - 2, Math.max(1, endX - startX), 2);

  if (previewAudio && !previewAudio.paused && audioDuration > 0) {
    const curRatio = Math.min(1, Math.max(0, previewAudio.currentTime / audioDuration));
    const playX = curRatio * cssW;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(playX - 1, 0, 2, cssH);
  }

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

async function loadAudioIntoTrimmer({ arrayBufferPromise, srcUrl, label, initialStart = 0, initialEnd = null }) {
  const token = ++loadToken;
  stopTrimmerPreview(false);
  previewSrc = srcUrl;
  trimFilename.textContent = label;
  audioDuration = 0;
  trimStart = 0;
  trimEnd = 0;
  waveformPeaks = [];
  syncTrimInputsAndBadge();
  drawWaveform();

  let decoded = null;
  try {
    const buf = await arrayBufferPromise();
    if (token !== loadToken) return;
    const ctx = getAudioCtx();
    if (ctx && buf) {
      decoded = await ctx.decodeAudioData(buf.slice(0));
    }
  } catch {
    decoded = null;
  }
  if (token !== loadToken) return;

  if (decoded && decoded.duration > 0) {
    audioDuration = decoded.duration;
    waveformPeaks = extractPeaks(decoded, 170);
  } else {
    audioDuration = await probeDurationFallback(srcUrl);
    if (token !== loadToken) return;
    waveformPeaks = fallbackPeaks(170);
  }

  const dur = audioDuration > 0 ? audioDuration : 0;
  const safeStart = dur > 0 ? Math.min(Math.max(0, Number(initialStart) || 0), Math.max(0, dur - 0.05)) : 0;
  const hasExplicitEnd = typeof initialEnd === 'number' && initialEnd > safeStart;
  const safeEnd = dur > 0 ? (hasExplicitEnd ? Math.min(dur, initialEnd) : dur) : 0;

  trimStart = safeStart;
  trimEnd = safeEnd;
  syncTrimInputsAndBadge();
  requestAnimationFrame(drawWaveform);
}

function setCoverPreview(src) {
  if (src) {
    imgPreview.src = src;
    imgPreview.hidden = false;
    imgPlaceholder.hidden = true;
    clearCoverBtn.hidden = false;
  } else {
    imgPreview.removeAttribute('src');
    imgPreview.hidden = true;
    imgPlaceholder.hidden = false;
    clearCoverBtn.hidden = true;
  }
}

function handleSelectedCover(file) {
  if (!file) return;
  selectedCoverFile = file;
  removeCoverFlag = false;
  const reader = new FileReader();
  reader.onload = () => setCoverPreview(String(reader.result || ''));
  reader.readAsDataURL(file);
}

function handleSelectedAudio(file) {
  if (!file || editIdInput.value.trim()) return;
  stopTrimmerPreview(true);
  selectedAudioFile = file;
  previewObjectUrl = URL.createObjectURL(file);

  if (!nameInput.value.trim()) {
    nameInput.value = file.name.replace(/\.[^.]+$/, '').slice(0, 60);
  }

  audioDropzone.hidden = true;
  trimmerBox.hidden = false;
  changeAudioBtn.hidden = false;

  loadAudioIntoTrimmer({
    arrayBufferPromise: () => file.arrayBuffer(),
    srcUrl: previewObjectUrl,
    label: file.name,
    initialStart: 0,
    initialEnd: null,
  });
}

function openModal(item) {
  const isEdit = Boolean(item);
  stopTrimmerPreview(true);
  loadToken++;
  selectedAudioFile = null;
  selectedCoverFile = null;
  removeCoverFlag = false;

  document.getElementById('sp-modal-title').textContent = isEdit
    ? `Cortar & Configurar: ${item.name}`
    : 'Adicionar Som ao Soundpad';
  editIdInput.value = isEdit ? item.id : '';
  nameInput.value = isEdit ? item.name : '';
  audioInput.value = '';
  imageInput.value = '';

  setCoverPreview(isEdit && item.imageUrl ? item.imageUrl : '');

  const vp = isEdit ? Math.round((item.volume ?? 1) * 100) : 100;
  volInput.value = String(vp);
  volLabel.textContent = `${vp}%`;

  const selectedEvents = new Set(isEdit && Array.isArray(item.events) ? item.events : []);
  document.querySelectorAll('input[name="sp-event"]').forEach((cb) => {
    cb.checked = selectedEvents.has(cb.value);
  });

  if (isEdit && item.audioUrl) {
    // Edit mode: ONLY show waveform trimmer (no audio replacement)
    audioDropzone.hidden = true;
    changeAudioBtn.hidden = true;
    trimmerBox.hidden = false;
    const filename = decodeURIComponent(item.audioUrl.split('/').pop());
    modalEl.hidden = false;
    loadAudioIntoTrimmer({
      arrayBufferPromise: () => fetch(item.audioUrl).then((r) => (r.ok ? r.arrayBuffer() : null)),
      srcUrl: item.audioUrl,
      label: filename,
      initialStart: item.trimStart || 0,
      initialEnd: typeof item.trimEnd === 'number' ? item.trimEnd : null,
    });
  } else {
    audioDropzone.hidden = false;
    trimmerBox.hidden = true;
    changeAudioBtn.hidden = false;
    previewSrc = '';
    audioDuration = 0;
    trimStart = 0;
    trimEnd = 0;
    waveformPeaks = [];
    modalEl.hidden = false;
  }
}

coverPicker.addEventListener('click', () => imageInput.click());
coverPicker.addEventListener('dragover', (e) => e.preventDefault());
coverPicker.addEventListener('drop', (e) => {
  e.preventDefault();
  const f = e.dataTransfer?.files?.[0];
  if (f && f.type.startsWith('image/')) handleSelectedCover(f);
});
imageInput.addEventListener('change', () => {
  const f = imageInput.files?.[0];
  if (f) handleSelectedCover(f);
});
clearCoverBtn.addEventListener('click', () => {
  imageInput.value = '';
  selectedCoverFile = null;
  removeCoverFlag = true;
  setCoverPreview('');
});

audioDropzone.addEventListener('click', () => {
  if (!editIdInput.value.trim()) audioInput.click();
});
audioDropzone.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && !editIdInput.value.trim()) {
    e.preventDefault();
    audioInput.click();
  }
});
audioDropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  if (!editIdInput.value.trim()) audioDropzone.classList.add('dragover');
});
audioDropzone.addEventListener('dragleave', () => audioDropzone.classList.remove('dragover'));
audioDropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  audioDropzone.classList.remove('dragover');
  if (editIdInput.value.trim()) return;
  const f = e.dataTransfer?.files?.[0];
  if (f) handleSelectedAudio(f);
});
changeAudioBtn.addEventListener('click', () => {
  if (!editIdInput.value.trim()) audioInput.click();
});
audioInput.addEventListener('change', () => {
  const f = audioInput.files?.[0];
  if (f) handleSelectedAudio(f);
});

function updateTrimFromCanvasX(clientX) {
  if (!waveformCanvas || audioDuration <= 0 || !dragMode) return;
  const rect = waveformCanvas.getBoundingClientRect();
  if (!rect.width) return;
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  const t = ratio * audioDuration;
  const minGap = Math.min(0.05, audioDuration * 0.25);

  if (dragMode === 'start') {
    trimStart = Math.min(Math.max(0, t), Math.max(0, trimEnd - minGap));
  } else if (dragMode === 'end') {
    trimEnd = Math.max(Math.min(audioDuration, t), Math.min(audioDuration, trimStart + minGap));
  }
  syncTrimInputsAndBadge();
  drawWaveform();
}

waveformCanvas.addEventListener('pointerdown', (e) => {
  if (audioDuration <= 0) return;
  const rect = waveformCanvas.getBoundingClientRect();
  if (!rect.width) return;
  const x = e.clientX - rect.left;
  const startX = (trimStart / audioDuration) * rect.width;
  const endX = (trimEnd / audioDuration) * rect.width;
  dragMode = Math.abs(x - startX) <= Math.abs(x - endX) ? 'start' : 'end';
  try {
    waveformCanvas.setPointerCapture(e.pointerId);
  } catch {}
  updateTrimFromCanvasX(e.clientX);
});
waveformCanvas.addEventListener('pointermove', (e) => {
  if (dragMode) updateTrimFromCanvasX(e.clientX);
});
waveformCanvas.addEventListener('pointerup', (e) => {
  if (!dragMode) return;
  dragMode = null;
  try {
    waveformCanvas.releasePointerCapture(e.pointerId);
  } catch {}
});
waveformCanvas.addEventListener('pointercancel', () => {
  dragMode = null;
});

trimStartInput.addEventListener('change', () => {
  if (audioDuration <= 0) return;
  const val = Number(trimStartInput.value);
  const minGap = Math.min(0.05, audioDuration * 0.25);
  trimStart = Number.isFinite(val) ? Math.min(Math.max(0, val), Math.max(0, trimEnd - minGap)) : 0;
  syncTrimInputsAndBadge();
  drawWaveform();
});

trimEndInput.addEventListener('change', () => {
  if (audioDuration <= 0) return;
  const val = Number(trimEndInput.value);
  const minGap = Math.min(0.05, audioDuration * 0.25);
  trimEnd = Number.isFinite(val)
    ? Math.max(Math.min(audioDuration, val), Math.min(audioDuration, trimStart + minGap))
    : audioDuration;
  syncTrimInputsAndBadge();
  drawWaveform();
});

trimResetBtn.addEventListener('click', () => {
  if (audioDuration <= 0) return;
  trimStart = 0;
  trimEnd = audioDuration;
  syncTrimInputsAndBadge();
  drawWaveform();
});

previewPlayBtn.addEventListener('click', () => {
  if (previewAudio && !previewAudio.paused) {
    stopTrimmerPreview(false);
    return;
  }
  if (!previewSrc) {
    showToast('Selecione um arquivo de áudio primeiro.');
    return;
  }
  stopTrimmerPreview(false);
  const audio = new Audio(previewSrc);
  audio.volume = Math.min(1, Math.max(0, Number(volInput.value) / 100));
  previewAudio = audio;

  const startAt = trimStart > 0 ? trimStart : 0;
  const stopAt = audioDuration > 0 && trimEnd > startAt ? trimEnd : null;

  const tick = () => {
    if (previewAudio !== audio) return;
    if (stopAt !== null && audio.currentTime >= stopAt) {
      stopTrimmerPreview(false);
      return;
    }
    drawWaveform();
    if (!audio.paused && !audio.ended) {
      previewRaf = requestAnimationFrame(tick);
    }
  };

  audio.addEventListener('ended', () => {
    if (previewAudio === audio) stopTrimmerPreview(false);
  });
  audio.addEventListener('error', () => {
    if (previewAudio === audio) {
      stopTrimmerPreview(false);
      showToast('Não foi possível reproduzir a prévia.');
    }
  });

  const begin = () => {
    if (startAt > 0) {
      try {
        audio.currentTime = startAt;
      } catch {}
    }
    setPlayBtnVisual(true);
    audio
      .play()
      .then(() => {
        previewRaf = requestAnimationFrame(tick);
      })
      .catch(() => {
        stopTrimmerPreview(false);
        showToast('Não foi possível iniciar o áudio.');
      });
  };

  if (audio.readyState >= 1) {
    begin();
  } else {
    audio.addEventListener('loadedmetadata', begin, { once: true });
  }
});

volInput.addEventListener('input', () => {
  volLabel.textContent = `${volInput.value}%`;
  if (previewAudio) {
    previewAudio.volume = Math.min(1, Math.max(0, Number(volInput.value) / 100));
  }
});

document.getElementById('btn-sp-modal-close').addEventListener('click', closeSpModal);
document.getElementById('btn-sp-cancel').addEventListener('click', closeSpModal);
modalEl.addEventListener('click', (e) => {
  if (e.target === modalEl) closeSpModal();
});

formEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  const editId = editIdInput.value.trim();
  if (!editId && !selectedAudioFile) {
    showToast('Selecione um arquivo de áudio.');
    return;
  }

  const form = new FormData();
  form.append('name', nameInput.value.trim());
  form.append('volume', String(Number(volInput.value) / 100));
  form.append('trimStart', String(Number(trimStart.toFixed(3))));
  const isTrimmedEnd = audioDuration > 0 && trimEnd > trimStart && trimEnd < audioDuration - 0.02;
  form.append('trimEnd', isTrimmedEnd ? String(Number(trimEnd.toFixed(3))) : '');

  if (!editId && selectedAudioFile) form.append('audio', selectedAudioFile);
  if (selectedCoverFile) form.append('image', selectedCoverFile);
  if (editId && removeCoverFlag) form.append('removeImage', 'true');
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
    if (data.state?.soundpad) soundpadState = data.state.soundpad;
    closeSpModal();
    render();
    showToast(editId ? 'Som atualizado!' : 'Som adicionado!');
  } catch (err) {
    showToast(err.message);
  }
});

function connectSSE() {
  const es = new EventSource('/api/events');
  es.onopen = () => {
    sseBadgeEl.textContent = 'Ao vivo';
    sseBadgeEl.className = 'status-badge status-live';
  };
  es.addEventListener('state', (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.soundpad) soundpadState = data.soundpad;
      sseBadgeEl.textContent = 'Ao vivo';
      sseBadgeEl.className = 'status-badge status-live';
      render();
    } catch {}
  });
  es.addEventListener('soundpad_active', (event) => {
    try {
      const ids = JSON.parse(event.data);
      playingIds.clear();
      if (Array.isArray(ids)) ids.forEach((id) => playingIds.add(id));
      syncPlaying();
    } catch {}
  });
  es.addEventListener('soundpad_play', (event) => {
    try {
      playLocal(JSON.parse(event.data));
    } catch {}
  });
  es.addEventListener('soundpad_stop_item', (event) => {
    try {
      const { id } = JSON.parse(event.data);
      if (id) stopItemLocal(id);
    } catch {}
  });
  es.addEventListener('soundpad_stop', () => {
    stopAllLocal();
  });
  es.onerror = () => {
    sseBadgeEl.textContent = 'Reconectando...';
    sseBadgeEl.className = 'status-badge status-connecting';
  };
}

apiJson('/api/state')
  .then((data) => {
    if (data.soundpad) soundpadState = data.soundpad;
    render();
  })
  .catch(() => {})
  .finally(() => connectSSE());

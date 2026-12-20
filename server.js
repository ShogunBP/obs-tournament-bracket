const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const AdmZip = require('adm-zip');
const store = require('./lib/store');

const app = express();
const PORT = process.env.PORT || 3000;

store.ensureDirectories();
// Initialize state on boot if not present
store.loadState();

app.use(express.json({ limit: '2mb' }));

// SSE clients
const sseClients = new Set();

function buildPayload(state = store.loadState()) {
  return {
    ...state,
    logos: store.listLogos(),
  };
}

function broadcastState(state) {
  const payload = `event: state\ndata: ${JSON.stringify(buildPayload(state))}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(payload);
    } catch {
      sseClients.delete(res);
    }
  }
}

function broadcastAnimEvents(events) {
  if (!Array.isArray(events) || events.length === 0) return;
  const payload = `event: anim\ndata: ${JSON.stringify(events)}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(payload);
    } catch {
      sseClients.delete(res);
    }
  }
}

function broadcastSseEvent(eventName, data) {
  const payload = `event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(payload);
    } catch {
      sseClients.delete(res);
    }
  }
}

// Active Soundpad plays: Map<soundId, Set<playId>>
const activeSoundpadPlays = new Map();

function getActiveSoundpadIds() {
  return Array.from(activeSoundpadPlays.keys());
}

function markSoundpadPlaying(id, playId, overlap) {
  if (!overlap) {
    activeSoundpadPlays.clear();
  }
  if (!activeSoundpadPlays.has(id)) {
    activeSoundpadPlays.set(id, new Set());
  }
  activeSoundpadPlays.get(id).add(playId);
}

function buildSoundpadPlayPayload(item, sp, forceOverlap = false) {
  const effectiveVolume = Math.min(1, Math.max(0, (Number(item.volume) ?? 1) * (Number(sp.globalVolume) ?? 0.85)));
  return {
    playId: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    id: item.id,
    name: item.name,
    audioUrl: item.audioUrl,
    effectiveVolume,
    trimStart: typeof item.trimStart === 'number' && item.trimStart > 0 ? item.trimStart : 0,
    trimEnd: typeof item.trimEnd === 'number' && item.trimEnd > 0 ? item.trimEnd : null,
    mutePanel: Boolean(sp.mutePanel),
    muteLive: Boolean(sp.muteLive),
    overlap: forceOverlap ? true : sp.overlap !== false,
  };
}

function triggerSoundpadForEvent(state, eventType) {
  const sp = state?.soundpad || store.DEFAULT_SOUNDPAD;
  const matched = (sp.items || []).filter(
    (it) => Array.isArray(it.events) && it.events.includes(eventType)
  );
  if (matched.length === 0) return;

  if (sp.eventMode === 'random' && matched.length > 1) {
    const pick = matched[Math.floor(Math.random() * matched.length)];
    const payload = buildSoundpadPlayPayload(pick, sp, false);
    markSoundpadPlaying(pick.id, payload.playId, payload.overlap);
    broadcastSseEvent('soundpad_play', payload);
    return;
  }

  const batchOverlap = matched.length > 1 ? true : sp.overlap !== false;
  for (const item of matched) {
    const payload = buildSoundpadPlayPayload(item, sp, batchOverlap);
    markSoundpadPlaying(item.id, payload.playId, payload.overlap);
    broadcastSseEvent('soundpad_play', payload);
  }
}

function triggerSoundpadForMatchEvents(state, events) {
  if (!Array.isArray(events) || events.length === 0) return;
  const firedTypes = new Set();
  for (const ev of events) {
    if (!ev || !ev.type) continue;
    const spType = ev.phase === 3 && ev.type === 'qualify' ? 'champion' : ev.type;
    if (firedTypes.has(spType)) continue;
    firedTypes.add(spType);
    triggerSoundpadForEvent(state, spType);
  }
}

// Keepalive heartbeat every 25s
setInterval(() => {
  for (const res of sseClients) {
    try {
      res.write(': keepalive\n\n');
    } catch {
      sseClients.delete(res);
    }
  }
}, 25000).unref();

// Multer storage for logo uploads
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    store.ensureDirectories();
    cb(null, store.LOGOS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const base = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'logo';
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

const ALLOWED_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif']);

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXT.has(ext)) {
      return cb(new Error('Formato de imagem inválido. Use PNG, JPG, WEBP, SVG ou GIF.'));
    }
    cb(null, true);
  },
});

const soundStorage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    store.ensureDirectories();
    cb(null, store.SOUNDS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const base = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'sound';
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

const ALLOWED_SOUND_EXT = new Set(['.mp3', '.wav', '.ogg', '.m4a', '.webm']);

const uploadSound = multer({
  storage: soundStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_SOUND_EXT.has(ext)) {
      return cb(new Error('Formato de áudio inválido. Use MP3, WAV, OGG, M4A ou WEBM.'));
    }
    cb(null, true);
  },
});

const uploadSoundpad = multer({
  storage: multer.diskStorage({
    destination: (_req, file, cb) => {
      store.ensureDirectories();
      if (file.fieldname === 'image') {
        cb(null, store.SOUNDPAD_IMAGES_DIR);
      } else {
        cb(null, store.SOUNDPAD_AUDIO_DIR);
      }
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const base = path
        .basename(file.originalname, ext)
        .replace(/[^a-zA-Z0-9_-]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 40) || 'pad';
      cb(null, `${Date.now()}-${base}${ext}`);
    },
  }),
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (file.fieldname === 'image') {
      if (!ALLOWED_EXT.has(ext)) {
        return cb(new Error('Imagem inválida. Use PNG, JPG, WEBP, SVG ou GIF.'));
      }
    } else if (!ALLOWED_SOUND_EXT.has(ext)) {
      return cb(new Error('Áudio inválido. Use MP3, WAV, OGG, M4A ou WEBM.'));
    }
    cb(null, true);
  },
});

const uploadZip = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext !== '.zip') {
      return cb(new Error('Envie um arquivo .zip válido.'));
    }
    cb(null, true);
  },
});

// Static assets
const ASSETS_DIR = path.join(store.ROOT_DIR, 'assets');

app.get('/bg.png', (_req, res) => {
  res.sendFile(path.join(ASSETS_DIR, 'bg.png'));
});

app.get('/bg-2.png', (_req, res) => {
  res.sendFile(path.join(ASSETS_DIR, 'bg-2.png'));
});

app.get('/bg-3.png', (_req, res) => {
  res.sendFile(path.join(ASSETS_DIR, 'bg-3.png'));
});

app.get('/bg-4.png', (_req, res) => {
  res.sendFile(path.join(ASSETS_DIR, 'bg-4.png'));
});

app.get('/logo.png', (_req, res) => {
  res.sendFile(path.join(ASSETS_DIR, 'logo.png'));
});

app.use('/uploads/logos', express.static(store.LOGOS_DIR));
app.use('/uploads/sounds', express.static(store.SOUNDS_DIR));
app.use('/uploads/soundpad/audio', express.static(store.SOUNDPAD_AUDIO_DIR));
app.use('/uploads/soundpad/images', express.static(store.SOUNDPAD_IMAGES_DIR));
app.use('/assets', express.static(ASSETS_DIR));
app.use('/data/uploads/logos', express.static(store.LOGOS_DIR));
app.use('/public', express.static(path.join(store.ROOT_DIR, 'public')));
app.use(express.static(path.join(store.ROOT_DIR, 'public')));

// Pages
app.get('/', (_req, res) => {
  res.sendFile(path.join(store.ROOT_DIR, 'public', 'overlay.html'));
});

app.get(['/painel', '/admin'], (_req, res) => {
  res.sendFile(path.join(store.ROOT_DIR, 'public', 'panel.html'));
});

app.get('/soundpad', (_req, res) => {
  res.sendFile(path.join(store.ROOT_DIR, 'public', 'soundpad.html'));
});

app.get(['/demo', '/demo.html'], (_req, res) => {
  res.sendFile(path.join(store.ROOT_DIR, 'demo.html'));
});

// API
app.get('/api/state', (_req, res) => {
  res.json(buildPayload());
});

app.get('/api/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  sseClients.add(res);
  res.write(`event: state\ndata: ${JSON.stringify(buildPayload())}\n\n`);
  res.write(`event: soundpad_active\ndata: ${JSON.stringify(getActiveSoundpadIds())}\n\n`);

  req.on('close', () => {
    sseClients.delete(res);
  });
});

app.patch('/api/matches/:id', (req, res) => {
  const result = store.updateMatchWithEvents(req.params.id, req.body || {});
  if (!result) {
    return res.status(404).json({ error: 'Confronto não encontrado.' });
  }
  broadcastState(result.state);
  broadcastAnimEvents(result.events);
  triggerSoundpadForMatchEvents(result.state, result.events);
  res.json(buildPayload(result.state));
});

app.patch('/api/phase', (req, res) => {
  const phase = Number(req.body?.phase);
  if (phase !== 1 && phase !== 2 && phase !== 3 && phase !== 4) {
    return res.status(400).json({ error: 'Fase inválida. Use 1, 2, 3 ou 4.' });
  }
  const prev = store.loadState();
  const updated = store.setActivePhase(phase);
  broadcastState(updated);
  if (prev.activePhase !== updated.activePhase) {
    triggerSoundpadForEvent(updated, 'phase_change');
  }
  res.json(buildPayload(updated));
});

app.post('/api/phase4/replay', (_req, res) => {
  broadcastSseEvent('champion_replay', { ts: Date.now() });
  res.json({ ok: true });
});

app.patch('/api/phase2/:round/:id', (req, res) => {
  const result = store.updatePhase2MatchWithEvents(req.params.round, req.params.id, req.body || {});
  if (!result) {
    return res.status(404).json({ error: 'Confronto da Fase 2 não encontrado.' });
  }
  broadcastState(result.state);
  broadcastAnimEvents(result.events);
  triggerSoundpadForMatchEvents(result.state, result.events);
  res.json(buildPayload(result.state));
});

app.post('/api/phase2/import-from-phase1', (_req, res) => {
  const updated = store.importPhase2FromPhase1();
  broadcastState(updated);
  res.json(buildPayload(updated));
});

app.post('/api/phase2/reset', (_req, res) => {
  const updated = store.resetPhase2();
  broadcastState(updated);
  res.json(buildPayload(updated));
});

app.patch('/api/phase3', (req, res) => {
  const result = store.updatePhase3WithEvents(req.body || {});
  broadcastState(result.state);
  broadcastAnimEvents(result.events);
  triggerSoundpadForMatchEvents(result.state, result.events);
  res.json(buildPayload(result.state));
});

app.post('/api/phase3/import-from-phase2', (_req, res) => {
  const updated = store.importPhase3FromPhase2();
  broadcastState(updated);
  res.json(buildPayload(updated));
});

app.post('/api/phase3/reset', (_req, res) => {
  const updated = store.resetPhase3();
  broadcastState(updated);
  res.json(buildPayload(updated));
});

app.patch('/api/settings', (req, res) => {
  const updated = store.updateSettings(req.body || {});
  broadcastState(updated);
  res.json(buildPayload(updated));
});

app.post('/api/upload-logo', (req, res) => {
  upload.single('logo')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Erro ao enviar imagem.' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhum arquivo enviado.' });
    }
    const filename = req.file.filename;
    const url = `/uploads/logos/${encodeURIComponent(filename)}`;
    const state = store.loadState();
    broadcastState(state);
    res.json({
      url,
      filename,
      logos: store.listLogos(),
    });
  });
});

app.delete('/api/logos/:filename', (req, res) => {
  const safeName = path.basename(req.params.filename);
  const fullPath = path.join(store.LOGOS_DIR, safeName);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
  const updated = store.removeLogoReferences(safeName);
  broadcastState(updated);
  res.json(buildPayload(updated));
});

app.post('/api/upload-sound', (req, res) => {
  uploadSound.single('sound')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Erro ao enviar áudio.' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhum arquivo de áudio enviado.' });
    }
    const filename = req.file.filename;
    const url = `/uploads/sounds/${encodeURIComponent(filename)}`;
    const updated = store.updateSettings({ soundUrl: url });
    broadcastState(updated);
    res.json({
      url,
      filename,
      state: buildPayload(updated),
    });
  });
});

app.delete('/api/sound', (_req, res) => {
  const updated = store.updateSettings({ soundUrl: '' });
  broadcastState(updated);
  res.json(buildPayload(updated));
});

app.post('/api/reset-scores', (_req, res) => {
  const updated = store.resetScores();
  broadcastState(updated);
  res.json(buildPayload(updated));
});

app.post('/api/reset-settings', (_req, res) => {
  const updated = store.resetSettings();
  broadcastState(updated);
  res.json(buildPayload(updated));
});

app.post('/api/wipe-all', (_req, res) => {
  const updated = store.wipeAllData();
  broadcastState(updated);
  res.json(buildPayload(updated));
});

// Soundpad API
function safeUnlinkUpload(url, prefix, dir) {
  if (!url || !url.startsWith(prefix)) return;
  try {
    const filename = path.basename(decodeURIComponent(url.slice(prefix.length)));
    const full = path.join(dir, filename);
    if (fs.existsSync(full)) fs.unlinkSync(full);
  } catch {}
}

app.patch('/api/soundpad/settings', (req, res) => {
  const updated = store.updateSoundpadSettings(req.body || {});
  broadcastState(updated);
  res.json(buildPayload(updated));
});

function parseSoundpadEventsField(raw) {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

app.post('/api/soundpad/items', (req, res) => {
  uploadSoundpad.fields([
    { name: 'audio', maxCount: 1 },
    { name: 'image', maxCount: 1 },
  ])(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Erro ao enviar arquivos.' });
    }
    const audioFile = req.files?.audio?.[0];
    if (!audioFile) {
      return res.status(400).json({ error: 'Selecione um arquivo de áudio.' });
    }
    const imageFile = req.files?.image?.[0];
    const audioUrl = `/uploads/soundpad/audio/${encodeURIComponent(audioFile.filename)}`;
    const imageUrl = imageFile ? `/uploads/soundpad/images/${encodeURIComponent(imageFile.filename)}` : '';
    const volume = req.body?.volume !== undefined ? Number(req.body.volume) : 1;
    const name = req.body?.name || path.basename(audioFile.originalname, path.extname(audioFile.originalname));
    const events = parseSoundpadEventsField(req.body?.events);
    const trimStart = req.body?.trimStart !== undefined ? Number(req.body.trimStart) : 0;
    const trimEnd =
      req.body?.trimEnd !== undefined && req.body?.trimEnd !== '' && req.body?.trimEnd !== 'null'
        ? Number(req.body.trimEnd)
        : null;

    const result = store.addSoundpadItem({ name, audioUrl, imageUrl, volume, trimStart, trimEnd, events });
    broadcastState(result.state);
    res.json({ item: result.item, state: buildPayload(result.state) });
  });
});

app.patch('/api/soundpad/items/:id', (req, res) => {
  uploadSoundpad.single('image')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Erro ao atualizar item.' });
    }
    const imageFile = req.file;
    const body = req.body || {};
    const hasEvents = Object.prototype.hasOwnProperty.call(body, 'events');
    const hasTrimStart = Object.prototype.hasOwnProperty.call(body, 'trimStart');
    const hasTrimEnd = Object.prototype.hasOwnProperty.call(body, 'trimEnd');
    const patch = {
      name: body.name,
      volume: body.volume !== undefined ? Number(body.volume) : undefined,
      removeImage: body.removeImage === 'true' || body.removeImage === true,
      imageUrl: imageFile ? `/uploads/soundpad/images/${encodeURIComponent(imageFile.filename)}` : undefined,
      trimStart: hasTrimStart ? Number(body.trimStart) : undefined,
      trimEnd: hasTrimEnd
        ? body.trimEnd === '' || body.trimEnd === null || body.trimEnd === 'null'
          ? null
          : Number(body.trimEnd)
        : undefined,
      events: hasEvents ? parseSoundpadEventsField(body.events) : undefined,
    };

    const result = store.updateSoundpadItem(req.params.id, patch);
    if (!result) {
      return res.status(404).json({ error: 'Som não encontrado no Soundpad.' });
    }
    if ((imageFile || patch.removeImage) && result.previous?.imageUrl) {
      safeUnlinkUpload(result.previous.imageUrl, '/uploads/soundpad/images/', store.SOUNDPAD_IMAGES_DIR);
    }
    broadcastState(result.state);
    res.json({ item: result.item, state: buildPayload(result.state) });
  });
});

app.delete('/api/soundpad/items/:id', (req, res) => {
  const result = store.deleteSoundpadItem(req.params.id);
  if (!result) {
    return res.status(404).json({ error: 'Som não encontrado no Soundpad.' });
  }
  safeUnlinkUpload(result.removed?.audioUrl, '/uploads/soundpad/audio/', store.SOUNDPAD_AUDIO_DIR);
  safeUnlinkUpload(result.removed?.imageUrl, '/uploads/soundpad/images/', store.SOUNDPAD_IMAGES_DIR);
  broadcastState(result.state);
  res.json(buildPayload(result.state));
});

app.post('/api/soundpad/play/:id', (req, res) => {
  const state = store.loadState();
  const sp = state.soundpad || store.DEFAULT_SOUNDPAD;
  const item = (sp.items || []).find((it) => it.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Som não encontrado no Soundpad.' });
  }

  const allowToggle = req.body?.toggle !== false;
  if (allowToggle && activeSoundpadPlays.has(item.id)) {
    activeSoundpadPlays.delete(item.id);
    broadcastSseEvent('soundpad_stop_item', { id: item.id });
    return res.json({ ok: true, stopped: true, id: item.id });
  }

  const payload = buildSoundpadPlayPayload(item, sp, false);
  markSoundpadPlaying(item.id, payload.playId, payload.overlap);
  broadcastSseEvent('soundpad_play', payload);
  res.json({ ok: true, stopped: false, ...payload });
});

app.post('/api/soundpad/ended', (req, res) => {
  const { id, playId } = req.body || {};
  if (id && playId && activeSoundpadPlays.has(id)) {
    const set = activeSoundpadPlays.get(id);
    set.delete(playId);
    if (set.size === 0) {
      activeSoundpadPlays.delete(id);
      broadcastSseEvent('soundpad_stop_item', { id });
    }
  }
  res.json({ ok: true });
});

app.post('/api/soundpad/stop', (_req, res) => {
  activeSoundpadPlays.clear();
  broadcastSseEvent('soundpad_stop', { ts: Date.now() });
  res.json({ ok: true });
});

app.post('/api/reset-from-txt', (_req, res) => {
  const updated = store.resetFromTxt();
  broadcastState(updated);
  res.json(buildPayload(updated));
});

app.put('/api/state', (req, res) => {
  if (!req.body || !Array.isArray(req.body.matches)) {
    return res.status(400).json({ error: 'Estado inválido: campo matches obrigatório.' });
  }
  const updated = store.replaceState(req.body);
  broadcastState(updated);
  res.json(buildPayload(updated));
});

app.get('/api/backup/zip', (_req, res) => {
  try {
    store.ensureDirectories();
    const state = store.loadState();
    const zip = new AdmZip();
    zip.addFile('tournament.json', Buffer.from(JSON.stringify(state, null, 2), 'utf8'));

    if (fs.existsSync(store.LOGOS_DIR)) {
      for (const entry of fs.readdirSync(store.LOGOS_DIR, { withFileTypes: true })) {
        if (entry.isFile() && ALLOWED_EXT.has(path.extname(entry.name).toLowerCase())) {
          zip.addLocalFile(path.join(store.LOGOS_DIR, entry.name), 'uploads/logos');
        }
      }
    }

    if (fs.existsSync(store.SOUNDS_DIR)) {
      for (const entry of fs.readdirSync(store.SOUNDS_DIR, { withFileTypes: true })) {
        if (entry.isFile() && ALLOWED_SOUND_EXT.has(path.extname(entry.name).toLowerCase())) {
          zip.addLocalFile(path.join(store.SOUNDS_DIR, entry.name), 'uploads/sounds');
        }
      }
    }

    if (fs.existsSync(store.SOUNDPAD_AUDIO_DIR)) {
      for (const entry of fs.readdirSync(store.SOUNDPAD_AUDIO_DIR, { withFileTypes: true })) {
        if (entry.isFile() && ALLOWED_SOUND_EXT.has(path.extname(entry.name).toLowerCase())) {
          zip.addLocalFile(path.join(store.SOUNDPAD_AUDIO_DIR, entry.name), 'uploads/soundpad/audio');
        }
      }
    }

    if (fs.existsSync(store.SOUNDPAD_IMAGES_DIR)) {
      for (const entry of fs.readdirSync(store.SOUNDPAD_IMAGES_DIR, { withFileTypes: true })) {
        if (entry.isFile() && ALLOWED_EXT.has(path.extname(entry.name).toLowerCase())) {
          zip.addLocalFile(path.join(store.SOUNDPAD_IMAGES_DIR, entry.name), 'uploads/soundpad/images');
        }
      }
    }

    const buffer = zip.toBuffer();
    const stamp = new Date().toISOString().slice(0, 10);
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="copa-bomba-patch-backup-${stamp}.zip"`);
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Erro ao gerar backup ZIP.' });
  }
});

app.post('/api/backup/zip', (req, res) => {
  uploadZip.single('backup')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Erro ao receber arquivo ZIP.' });
    }
    if (!req.file?.buffer) {
      return res.status(400).json({ error: 'Nenhum arquivo ZIP enviado.' });
    }

    try {
      store.ensureDirectories();
      const zip = new AdmZip(req.file.buffer);
      const entries = zip.getEntries();
      let parsedState = null;
      let importedLogos = 0;
      let importedSounds = 0;

      for (const entry of entries) {
        if (entry.isDirectory) continue;
        const norm = entry.entryName.replace(/\\/g, '/').replace(/^\/+/, '');

        if (norm === 'tournament.json') {
          parsedState = JSON.parse(entry.getData().toString('utf8'));
        } else if (norm.startsWith('uploads/logos/')) {
          const safeName = path.basename(norm);
          if (safeName && ALLOWED_EXT.has(path.extname(safeName).toLowerCase())) {
            fs.writeFileSync(path.join(store.LOGOS_DIR, safeName), entry.getData());
            importedLogos++;
          }
        } else if (norm.startsWith('uploads/sounds/')) {
          const safeName = path.basename(norm);
          if (safeName && ALLOWED_SOUND_EXT.has(path.extname(safeName).toLowerCase())) {
            fs.writeFileSync(path.join(store.SOUNDS_DIR, safeName), entry.getData());
            importedSounds++;
          }
        } else if (norm.startsWith('uploads/soundpad/audio/')) {
          const safeName = path.basename(norm);
          if (safeName && ALLOWED_SOUND_EXT.has(path.extname(safeName).toLowerCase())) {
            fs.writeFileSync(path.join(store.SOUNDPAD_AUDIO_DIR, safeName), entry.getData());
            importedSounds++;
          }
        } else if (norm.startsWith('uploads/soundpad/images/')) {
          const safeName = path.basename(norm);
          if (safeName && ALLOWED_EXT.has(path.extname(safeName).toLowerCase())) {
            fs.writeFileSync(path.join(store.SOUNDPAD_IMAGES_DIR, safeName), entry.getData());
            importedLogos++;
          }
        }
      }

      if (!parsedState || !Array.isArray(parsedState.matches)) {
        return res.status(400).json({ error: 'O ZIP não contém um tournament.json válido.' });
      }

      const updated = store.replaceState(parsedState);
      broadcastState(updated);
      res.json({
        importedLogos,
        importedSounds,
        state: buildPayload(updated),
      });
    } catch (e) {
      res.status(400).json({ error: e.message || 'Arquivo ZIP inválido ou corrompido.' });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Overlay OBS: http://localhost:${PORT}/`);
  console.log(`Painel Admin: http://localhost:${PORT}/painel`);
});

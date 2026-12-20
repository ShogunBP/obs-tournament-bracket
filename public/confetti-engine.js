(function (global) {
  const DEFAULT_COLORS = ['#26ccff', '#a25afd', '#ff5e7e', '#88ff5a', '#fcff42', '#ffa62d', '#ff36ff'];

  function degToRad(deg) {
    return (deg * Math.PI) / 180;
  }

  class ChampionConfettiCanvas {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext('2d') : null;
      this.particles = [];
      this.ribbons = [];
      this.raf = null;
    }

    fire(opts = {}) {
      if (!this.canvas || !this.ctx) return;
      const W = this.canvas.width;
      const H = this.canvas.height;
      const count = Math.max(1, Math.round(Number(opts.particleCount) || 50));
      const angleDeg = typeof opts.angle === 'number' ? opts.angle : 90;
      const spreadDeg = typeof opts.spread === 'number' ? opts.spread : 45;
      const startVelocity = typeof opts.startVelocity === 'number' ? opts.startVelocity : 45;
      const decay = typeof opts.decay === 'number' ? opts.decay : 0.9;
      const gravity = typeof opts.gravity === 'number' ? opts.gravity : 1;
      const drift = typeof opts.drift === 'number' ? opts.drift : 0;
      const ticks = typeof opts.ticks === 'number' ? opts.ticks : 200; // 0 = until off-screen
      const scalar = typeof opts.scalar === 'number' ? opts.scalar : 1;
      const colors = Array.isArray(opts.colors) && opts.colors.length ? opts.colors : DEFAULT_COLORS;
      const ox = typeof opts.origin?.x === 'number' ? opts.origin.x : 0.5;
      const oy = typeof opts.origin?.y === 'number' ? opts.origin.y : 0.5;

      const radAngle = degToRad(angleDeg);
      const radSpread = degToRad(spreadDeg);
      const startX = ox * W;
      const startY = oy * H;
      const scaleFactor = W / 1280; // Normalize velocity cleanly across 1920x1080 and 640x360

      for (let i = 0; i < count; i++) {
        const theta = radAngle + (Math.random() - 0.5) * radSpread;
        const vel = (startVelocity * (0.55 + Math.random() * 0.55)) * scaleFactor;
        const shape = Math.random() < 0.25 ? 'circle' : 'rect';
        this.particles.push({
          x: startX,
          y: startY,
          vx: Math.cos(theta) * vel,
          vy: -Math.sin(theta) * vel,
          wobble: Math.random() * 10,
          wobbleSpeed: Math.min(0.14, Math.random() * 0.1 + 0.04),
          tiltAngle: Math.random() * Math.PI,
          tiltSpeed: Math.random() * 0.12 + 0.05,
          decay,
          gravity: gravity * 0.52 * scaleFactor,
          drift: drift * scaleFactor,
          ticks,
          tick: 0,
          color: colors[i % colors.length],
          shape,
          scalar: scalar * scaleFactor,
        });
      }
      this._ensureLoop();
    }

    fireRibbons(opts = {}) {
      if (!this.canvas || !this.ctx) return;
      const W = this.canvas.width;
      const H = this.canvas.height;
      const colors =
        Array.isArray(opts.colors) && opts.colors.length
          ? opts.colors
          : ['#FF4500', '#FFD700', '#FF69B4', '#00CED1'];
      const count = Math.max(4, Math.round(Number(opts.count) || 38));
      const scalar = typeof opts.scalar === 'number' ? opts.scalar : 1;
      const originY = typeof opts.originY === 'number' ? opts.originY : 0;
      const scaleFactor = W / 1280;

      for (let i = 0; i < count; i++) {
        this.ribbons.push({
          x: Math.random() * W,
          y: originY * H - 20 - Math.random() * (90 * scaleFactor),
          vx: (Math.random() - 0.5) * 2.2 * scaleFactor,
          vy: (3.2 + Math.random() * 3.8) * scaleFactor,
          gravity: (0.045 + Math.random() * 0.03) * scaleFactor,
          len: (32 + Math.random() * 28) * scalar * scaleFactor * 0.7,
          curl: (8 + Math.random() * 12) * scalar * scaleFactor * 0.7,
          thickness: Math.max(2, (3.2 + Math.random() * 2.6) * scalar * scaleFactor * 0.7),
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.08,
          wobbleAmp: (1.0 + Math.random() * 2.0) * scaleFactor,
          wobbleSpeed: 0.05 + Math.random() * 0.06,
          twistSpeed: 0.1 + Math.random() * 0.1,
          phase: Math.random() * Math.PI * 2,
          age: 0,
          color: colors[i % colors.length],
        });
      }
      this._ensureLoop();
    }

    clear() {
      this.particles = [];
      this.ribbons = [];
      if (this.raf) {
        cancelAnimationFrame(this.raf);
        this.raf = null;
      }
      if (this.ctx && this.canvas) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      }
    }

    _ensureLoop() {
      if (this.raf !== null) return;
      const step = () => {
        this._tick();
        if (this.particles.length > 0 || this.ribbons.length > 0) {
          this.raf = requestAnimationFrame(step);
        } else {
          this.raf = null;
        }
      };
      this.raf = requestAnimationFrame(step);
    }

    _tick() {
      const ctx = this.ctx;
      const W = this.canvas.width;
      const H = this.canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Update & draw confetti particles
      const nextP = [];
      for (const p of this.particles) {
        p.x += Math.cos(p.wobble) * 0.8 + p.vx + p.drift;
        p.y += p.vy;
        p.vx *= p.decay;
        p.vy = p.vy * p.decay + p.gravity;
        p.wobble += p.wobbleSpeed;
        p.tiltAngle += p.tiltSpeed;
        p.tick += 1;

        const outOfBounds = p.y > H + 60 || p.x < -120 || p.x > W + 120;
        const expired = p.ticks > 0 && p.tick >= p.ticks;
        if (outOfBounds || expired) continue;

        nextP.push(p);
        const progress = p.ticks > 0 ? p.tick / p.ticks : 0;
        const alpha = p.ticks > 0 && progress > 0.75 ? Math.max(0, 1 - (progress - 0.75) / 0.25) : 1;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;

        const wobbleX = p.x + 8 * p.scalar * Math.cos(p.wobble);
        const wobbleY = p.y + 8 * p.scalar * Math.sin(p.wobble);
        const x1 = p.x;
        const y1 = p.y;
        const x2 = wobbleX + 8 * p.scalar * Math.cos(p.tiltAngle);
        const y2 = wobbleY + 8 * p.scalar * Math.sin(p.tiltAngle);

        if (p.shape === 'circle') {
          const r = Math.max(2, 4.2 * p.scalar);
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, r, r * Math.max(0.3, Math.abs(Math.cos(p.tiltAngle))), p.wobble, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(wobbleX, y1 + 4 * p.scalar);
          ctx.lineTo(x2, y2);
          ctx.lineTo(x1 + 4 * p.scalar, wobbleY);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      this.particles = nextP;

      // Update & draw ribbons
      const nextR = [];
      for (const r of this.ribbons) {
        r.age += 1;
        r.vy += r.gravity;
        r.x += r.vx + Math.sin(r.age * r.wobbleSpeed + r.phase) * r.wobbleAmp;
        r.y += r.vy;
        r.rot += r.vRot;
        if (r.y >= H + 120) continue;

        nextR.push(r);
        ctx.save();
        ctx.translate(r.x, r.y);
        ctx.rotate(r.rot);
        const twist = Math.cos(r.age * r.twistSpeed + r.phase);
        ctx.scale(1, Math.max(0.22, Math.abs(twist)));
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.thickness;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-r.len / 2, 0);
        ctx.bezierCurveTo(-r.len / 6, -r.curl, r.len / 6, r.curl, r.len / 2, 0);
        ctx.stroke();
        ctx.restore();
      }
      this.ribbons = nextR;
    }
  }

  global.ChampionConfettiCanvas = ChampionConfettiCanvas;
})(window);

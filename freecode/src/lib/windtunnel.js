/**
 * Lightweight virtual wind-tunnel visualisation.
 * Streamlines move across the stage, deflect around the bike profile and
 * react to the pointer. Purely illustrative — not a CFD solver.
 */
export class WindTunnel {
  constructor(canvas) {
    this.canvas = canvas;
    this.stage = canvas.parentElement;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.particles = [];
    this.winglets = true;
    this.speed = 300;
    this.mouse = { x: 0, y: 0, tx: 0, ty: 0, active: false };
    this.active = false;
    this.frame = 0;
    this.last = 0;
    this.w = 0;
    this.h = 0;
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.resize = this.resize.bind(this);
    this.tick = this.tick.bind(this);
    this.onPointer = this.onPointer.bind(this);

    this.observer = new ResizeObserver(this.resize);
    this.observer.observe(this.stage);

    this.visibility = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        this.active = visible;
        if (visible) this.start();
        else this.stop();
      },
      { rootMargin: "120px" }
    );
    this.visibility.observe(this.stage);

    this.stage.addEventListener("pointermove", this.onPointer, { passive: true });
    this.stage.addEventListener("pointerleave", () => (this.mouse.active = false), { passive: true });

    this.resize();
  }

  resize() {
    const rect = this.stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(1, rect.width);
    this.h = Math.max(1, rect.height);
    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.fillStyle = "#0a0d0c";
    this.ctx.fillRect(0, 0, this.w, this.h);
    this.mouse.x = this.w * 0.5;
    this.mouse.y = this.h * 0.5;
    this.mouse.tx = this.mouse.x;
    this.mouse.ty = this.mouse.y;
    this.spawnAll();
    if (this.reduced) this.drawStatic();
  }

  spawnAll() {
    const count = Math.min(190, Math.max(70, Math.round(this.w / 8)));
    this.particles = Array.from({ length: count }, (_, i) => this.spawn(i, true));
  }

  spawn(i, anywhere = false) {
    const y = (i / Math.max(1, this.particles.length || 120)) * this.h;
    return {
      x: anywhere ? Math.random() * this.w : -Math.random() * 80,
      y: Math.random() < 0.5 && anywhere ? Math.random() * this.h : y + (Math.random() - 0.5) * 16,
      vx: 1.4 + Math.random() * 1.6,
      vy: (Math.random() - 0.5) * 0.25,
      px: 0,
      py: 0,
      len: 4 + Math.random() * 18,
      life: Math.random(),
      bright: Math.random() < 0.12,
    };
  }

  onPointer(e) {
    const rect = this.stage.getBoundingClientRect();
    this.mouse.tx = e.clientX - rect.left;
    this.mouse.ty = e.clientY - rect.top;
    this.mouse.active = true;
  }

  setWinglets(on) {
    this.winglets = on;
  }

  setSpeed(kmh) {
    this.speed = kmh;
  }

  start() {
    if (this.reduced) {
      this.drawStatic();
      return;
    }
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  stop() {
    this.running = false;
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  tick(now) {
    if (!this.running) return;
    const dt = Math.min(34, now - this.last);
    this.last = now;
    this.step(dt / 16.6667);
    this.frame = requestAnimationFrame(this.tick);
  }

  step(scale) {
    const { ctx, w, h } = this;
    const speedN = this.speed / 300;

    /* motion-blur trails */
    ctx.fillStyle = "rgba(10, 13, 12, 0.12)";
    ctx.fillRect(0, 0, w, h);

    /* fade the mouse position */
    this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.12;
    this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.12;

    const cx = w * 0.5;
    const cy = h * 0.52;
    const rx = Math.max(90, w * 0.19);
    const ry = Math.max(60, h * 0.23);

    ctx.lineCap = "round";

    for (const p of this.particles) {
      p.px = p.x;
      p.py = p.y;

      const baseV = p.vx * (0.5 + speedN * 0.9) * 2.1;

      /* deflect around the body ellipse */
      const nx = (p.x - cx) / rx;
      const ny = (p.y - cy) / ry;
      const dist = Math.sqrt(nx * nx + ny * ny);
      if (dist < 1.8) {
        const push = (1.8 - dist) * 0.9;
        p.vy += (ny >= 0 ? 1 : -1) * push * 0.55;
        p.vy += (Math.random() - 0.5) * 0.2;
      }

      /* winglets add downward velocity + turbulence behind the profile */
      if (this.winglets) {
        if (p.x > cx - rx * 0.6 && p.x < cx + rx * 0.6) {
          p.vy += 0.075 * (0.4 + speedN);
        }
        if (p.x > cx + rx * 0.6) {
          p.vy += Math.sin(p.x * 0.02 + p.life * 9) * 0.055;
        }
      }

      /* organic stream meander */
      p.vy += Math.sin(p.x * 0.008 + p.life * 12) * 0.016;

      /* pointer wake */
      if (this.mouse.active) {
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const d2 = dx * dx + dy * dy;
        const r = Math.min(180, w * 0.24);
        if (d2 < r * r) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / r) * 1.5;
          p.vy += (dy / d) * f * 0.55;
          p.vx += (dx / d) * f * 0.1;
        }
      }

      p.vy *= 0.94;
      p.vx *= 0.985;

      p.x += baseV * scale;
      p.y += p.vy * scale;
      p.vy += (p.y - (h * 0.5 + Math.sin(p.life * 6.28) * h * 0.18)) * 0.0006;

      /* wrap */
      if (p.x > w + 20) {
        p.x = -Math.random() * 60;
        p.y = Math.random() * h;
        p.vy = (Math.random() - 0.5) * 0.3;
      }
      if (p.y < -20) p.y = h + 10;
      if (p.y > h + 20) p.y = -10;

      const alpha = this.winglets ? 0.3 : 0.22;
      const gradient = ctx.createLinearGradient(p.px, p.py, p.x, p.y);

      if (p.bright) {
        gradient.addColorStop(0, "rgba(182, 255, 46, 0)");
        gradient.addColorStop(1, `rgba(182, 255, 46, ${alpha + 0.25})`);
      } else {
        gradient.addColorStop(0, "rgba(108, 233, 255, 0)");
        gradient.addColorStop(1, `rgba(${this.winglets ? "108, 233, 255" : "160, 190, 195"}, ${alpha})`);
      }

      ctx.strokeStyle = gradient;
      ctx.lineWidth = p.bright ? 1.4 : 0.85;
      ctx.beginPath();
      ctx.moveTo(p.px, p.py);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }

    /* faint reference ellipse */
    ctx.strokeStyle = "rgba(108, 233, 255, 0.09)";
    ctx.setLineDash([3, 8]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 1.55, ry * 1.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  drawStatic() {
    const { ctx, w, h } = this;
    ctx.fillStyle = "#0a0d0c";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(108, 233, 255, 0.25)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 26; i++) {
      const y = (i / 26) * h;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.3, y, w * 0.35, h * 0.5 + (y - h * 0.5) * 1.5, w * 0.55, h * 0.5 + (y - h * 0.5) * 1.5);
      ctx.bezierCurveTo(w * 0.75, h * 0.5 + (y - h * 0.5) * 1.5, w * 0.8, y, w, y);
      ctx.stroke();
    }
  }
}

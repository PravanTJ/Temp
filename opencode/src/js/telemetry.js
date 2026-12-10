/* ============================================================
   telemetry.js — scroll-driven speed run.
   Canvas wind streaks + a tachometer arc, with a simulated
   six-speed gearbox driving the DOM readouts.
   ============================================================ */

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const TAU = Math.PI * 2;

export function initTelemetry() {
  const section = document.getElementById("telemetry");
  const canvas = document.getElementById("telemetry-canvas");
  if (!section || !canvas) return;

  const ctx = canvas.getContext("2d");
  const speedEl = document.getElementById("telemetry-speed");
  const gearEl = document.getElementById("telemetry-gear");
  const rpmEl = document.getElementById("telemetry-rpm");
  const boostEl = document.getElementById("telemetry-boost");
  const powerEl = document.getElementById("telemetry-power");
  const gearboxEl = document.getElementById("telemetry-gearbox");

  const state = {
    progress: 0,
    displaySpeed: 0,
    gear: 1,
    flash: 0,
    visible: false,
    w: 0,
    h: 0,
    dpr: 1,
    raf: 0,
    lastFrame: 0,
  };

  const GEARS = [0, 62, 128, 198, 268, 334, 400];
  const GEAR_LABELS = ["1st", "2nd", "3rd", "4th", "5th", "6th"];

  const streaks = Array.from({ length: 78 }, (_, i) => {
    const lane = Math.random();
    return {
      y: Math.random(),
      x: Math.random(),
      len: 24 + Math.random() * 240,
      speed: 0.15 + Math.random() * 1.1,
      alpha: 0.02 + Math.random() * 0.13,
      accent: Math.random() > 0.82,
      thick: Math.random() > 0.9 ? 2 : 1,
      lane,
    };
  });

  const ease = (t) => t * t * (3 - 2 * t);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.w = rect.width;
    state.h = rect.height;
    canvas.width = Math.round(rect.width * state.dpr);
    canvas.height = Math.round(rect.height * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  }

  function readScroll() {
    const rect = section.getBoundingClientRect();
    const total = section.offsetHeight - window.innerHeight;
    state.progress = clamp(-rect.top / total, 0, 1);
  }

  function gearFor(speed) {
    for (let i = GEARS.length - 1; i >= 0; i--) {
      if (speed >= GEARS[i]) return i + 1;
    }
    return 1;
  }

  function draw(now) {
    state.raf = requestAnimationFrame(draw);
    if (!state.visible) return;

    const { w, h } = state;
    if (!w || !h) return;

    const dt = Math.min(48, now - (state.lastFrame || now));
    state.lastFrame = now;

    const target = ease(state.progress) * 400;
    state.displaySpeed += (target - state.displaySpeed) * 0.14;
    if (Math.abs(target - state.displaySpeed) < 0.3) state.displaySpeed = target;

    const speed = state.displaySpeed;
    const gear = gearFor(speed);
    if (gear !== state.gear) {
      state.gear = gear;
      state.flash = 1;
    }

    const lo = GEARS[gear - 1];
    const hi = GEARS[gear];
    const rpm = speed < 2 ? 1400 : clamp(6200 + ((speed - lo) / (hi - lo)) * 7800, 1400, 14000);
    const power = 310 * Math.pow(clamp((rpm - 3000) / 11000, 0, 1), 0.8);
    const boost = 2.4 * clamp((rpm - 4000) / 9000, 0, 1);

    const speedRounded = Math.round(speed);
    if (speedEl.textContent !== String(speedRounded)) speedEl.textContent = String(speedRounded);
    gearEl.textContent = GEAR_LABELS[gear - 1];
    rpmEl.textContent = Math.round(rpm).toLocaleString("en-US");
    boostEl.textContent = boost.toFixed(1);
    powerEl.textContent = String(Math.round(power));
    gearboxEl.textContent = String(gear);

    const cx = w / 2;
    const cy = h * 0.48;
    const radius = Math.min(w, h) * 0.355;
    const start = 135;
    const sweep = 270;
    const toRad = (d) => (d * Math.PI) / 180;

    ctx.clearRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, Math.max(w, h) * 0.75);
    glow.addColorStop(0, "rgba(201,255,63,0.055)");
    glow.addColorStop(0.5, "rgba(10,12,10,0)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // wind streaks
    const speedFactor = speed / 400;
    ctx.save();
    ctx.lineCap = "round";
    for (const s of streaks) {
      s.x -= (0.0006 + speedFactor * 0.0038) * s.speed * dt;
      if (s.x < -0.3) {
        s.x = 1.25;
        s.y = Math.random();
        s.len = 24 + Math.random() * 240;
        s.alpha = 0.02 + Math.random() * 0.13;
      }
      const x = s.x * w;
      const y = h * (0.06 + s.y * 0.88);
      const len = s.len * (0.35 + speedFactor * 1.5);
      const alpha = s.alpha * (0.18 + speedFactor * 1.5);
      ctx.strokeStyle = s.accent
        ? `rgba(201,255,63,${alpha})`
        : `rgba(226,235,220,${alpha * 0.7})`;
      ctx.lineWidth = s.thick;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y);
      ctx.stroke();
    }
    ctx.restore();

    // tachometer arc
    ctx.save();
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.arc(cx, cy, radius, toRad(start), toRad(start + sweep));
    ctx.strokeStyle = "rgba(226,235,220,0.07)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const ticks = 72;
    for (let i = 0; i <= ticks; i++) {
      const a = toRad(start + (sweep * i) / ticks);
      const major = i % 6 === 0;
      const r1 = radius - (major ? 16 : 7);
      const r2 = radius - 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx.strokeStyle = i / ticks > 0.82 ? "rgba(255,75,75,0.45)" : "rgba(226,235,220,0.16)";
      ctx.lineWidth = major ? 1.4 : 1;
      ctx.stroke();
    }

    const end = start + sweep * (speed / 400);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, toRad(start), toRad(end));
    ctx.strokeStyle = speed > 330 ? "rgba(255,75,75,0.9)" : "rgba(201,255,63,0.85)";
    ctx.lineWidth = 2;
    ctx.stroke();

    if (w > 720) {
      ctx.font = "500 9px 'JetBrains Mono', ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(226,235,220,0.32)";
      for (let s = 0; s <= 400; s += 100) {
        const a = toRad(start + sweep * (s / 400));
        ctx.fillText(String(s), cx + Math.cos(a) * (radius - 26), cy + Math.sin(a) * (radius - 26));
      }
    }

    const cursor = toRad(end);
    ctx.beginPath();
    ctx.arc(cx + Math.cos(cursor) * radius, cy + Math.sin(cursor) * radius, 3.5, 0, TAU);
    ctx.fillStyle = speed > 330 ? "#ff4b4b" : "#c9ff3f";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.74, toRad(start + sweep * 0.82), toRad(start + sweep));
    ctx.strokeStyle = "rgba(255,75,75,0.12)";
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.restore();

    if (state.flash > 0.01) {
      ctx.fillStyle = `rgba(226,235,220,${state.flash * 0.05})`;
      ctx.fillRect(0, 0, w, h);
      state.flash *= 0.9;
    }
  }

  const io = new IntersectionObserver(
    ([entry]) => {
      state.visible = entry.isIntersecting;
      if (state.visible) state.lastFrame = 0;
    },
    { threshold: 0.01 }
  );
  io.observe(section);

  const onResize = () => {
    resize();
    readScroll();
  };

  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("scroll", readScroll, { passive: true });
  window.addEventListener("load", onResize);
  onResize();
  requestAnimationFrame(draw);

  return state;
}

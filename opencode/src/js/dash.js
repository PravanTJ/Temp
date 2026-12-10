/* ============================================================
   dash.js — the dyno console.
   A generated SVG tachometer, a throttle, four rider modes and
   a rev limiter, all driven by one requestAnimationFrame loop.
   ============================================================ */

const MAX_RPM = 14000;
const IDLE_RPM = 1400;
const CENTER = { x: 260, y: 230 };
const RADIUS = 180;
const SWEEP = 240;
const START = 150;
const ARC_LEN = RADIUS * (SWEEP * Math.PI) / 180;

const polar = (r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [CENTER.x + Math.cos(a) * r, CENTER.y + Math.sin(a) * r];
};

const rpmAngle = (rpm) => START + (rpm / MAX_RPM) * SWEEP;

const arcPath = (r, from, to) => {
  const [x1, y1] = polar(r, from);
  const [x2, y2] = polar(r, to);
  const large = to - from > 180 ? 1 : 0;
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

function gaugeMarkup() {
  let ticks = "";
  for (let i = 0; i <= 28; i++) {
    const rpm = i * 500;
    const deg = rpmAngle(rpm);
    const major = i % 2 === 0;
    const [x1, y1] = polar(RADIUS, deg);
    const [x2, y2] = polar(major ? RADIUS - 16 : RADIUS - 8, deg);
    ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${rpm >= 12000 ? "#ff4b4b" : "var(--fg-5)"}" stroke-width="${major ? 1.4 : 1}" opacity="${major ? 0.9 : 0.45}"/>`;
  }

  let labels = "";
  for (let rpm = 0; rpm <= MAX_RPM; rpm += 2000) {
    const [x, y] = polar(RADIUS - 36, rpmAngle(rpm));
    labels += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" class="gauge-tick">${rpm / 1000}</text>`;
  }

  return `
    <defs>
      <linearGradient id="gauge-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c1)" stop-opacity="1"/>
        <stop offset="1" stop-color="var(--c1)" stop-opacity=".35"/>
      </linearGradient>
      <filter id="gauge-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    <circle cx="${CENTER.x}" cy="${CENTER.y}" r="${RADIUS + 26}" fill="none" stroke="var(--bg-4)" stroke-width="1" stroke-dasharray="1 7" opacity=".6"/>
    <path d="${arcPath(RADIUS, START, START + SWEEP)}" fill="none" stroke="var(--bg-3)" stroke-width="4" stroke-linecap="round"/>
    <path d="${arcPath(RADIUS, rpmAngle(12000), START + SWEEP)}" fill="none" stroke="#ff4b4b" stroke-width="4" stroke-linecap="round" opacity=".55"/>
    <path id="gauge-progress" d="${arcPath(RADIUS, START, START + SWEEP)}" fill="none" stroke="var(--c1)" stroke-width="4" stroke-linecap="round"
      stroke-dasharray="${ARC_LEN.toFixed(2)}" stroke-dashoffset="${ARC_LEN.toFixed(2)}" filter="url(#gauge-glow)"/>
    ${ticks}
    ${labels}

    <g id="gauge-needle" style="transform-origin:${CENTER.x}px ${CENTER.y}px">
      <path d="M257 244 L260 84 L263 244 Z" fill="var(--c1)"/>
      <path d="M260 244 L260 264" stroke="var(--c1)" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    </g>
    <circle cx="${CENTER.x}" cy="${CENTER.y}" r="13" fill="var(--ground-deep)" stroke="var(--c1)" stroke-width="1.5"/>
    <circle cx="${CENTER.x}" cy="${CENTER.y}" r="4" fill="var(--c1)"/>

    <text x="${CENTER.x}" y="196" text-anchor="middle" class="gauge-label">Engine speed</text>
    <text id="gauge-value" x="${CENTER.x}" y="288" text-anchor="middle" class="gauge-value">0.0</text>
    <text x="${CENTER.x}" y="308" text-anchor="middle" class="gauge-label">×1000 RPM</text>
    <text id="gauge-speed" x="${CENTER.x}" y="344" text-anchor="middle" class="gauge-speed">0 KM/H</text>
    <text id="gauge-gear" x="${CENTER.x}" y="364" text-anchor="middle" class="gauge-label">6TH GEAR</text>
    <text x="72" y="388" text-anchor="start" class="gauge-label">998 SC</text>
    <text x="448" y="388" text-anchor="end" class="gauge-label">TRACK ONLY</text>
  `;
}

const MODES = {
  rain: { label: "RAIN", max: 8000, color: "#3fe6d0", power: 128, tc: "TC 06 · EB 03" },
  road: { label: "ROAD", max: 11000, color: "#b8bfb6", power: 186, tc: "TC 04 · EB 02" },
  sport: { label: "SPORT", max: 14000, color: "#c9ff3f", power: 228, tc: "TC 02 · EB 01" },
  race: { label: "RACE", max: 14000, color: "#ff4b4b", power: 228, tc: "TC 01 · EB 00" },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function initDash({ sound } = {}) {
  const root = document.getElementById("toolbox");
  const gauge = document.getElementById("dash-gauge");
  const throttle = document.getElementById("throttle");
  const throttleOut = document.getElementById("throttle-out");
  const rev = document.getElementById("rev");
  const modeOut = document.getElementById("mode-out");
  const modeButtons = [...document.querySelectorAll("[data-mode]")];
  const roRpm = document.getElementById("ro-rpm");
  const roSpeed = document.getElementById("ro-speed");
  const roBoost = document.getElementById("ro-boost");
  const roPower = document.getElementById("ro-power");
  if (!root || !gauge || !throttle) return;

  gauge.innerHTML = gaugeMarkup();

  const needle = document.getElementById("gauge-needle");
  const progress = document.getElementById("gauge-progress");
  const valueEl = document.getElementById("gauge-value");
  const speedEl = document.getElementById("gauge-speed");
  const gearEl = document.getElementById("gauge-gear");

  const state = {
    target: 0,
    input: 0,
    throttle: 0,
    rpm: IDLE_RPM,
    max: 14000,
    mode: "sport",
    rev: false,
    dragging: false,
    visible: false,
    raf: 0,
    lastSound: 0,
  };

  const mode = () => MODES[state.mode];

  const powerAt = (rpm) => {
    if (rpm < 2500) return 0;
    const t = clamp((rpm - 2500) / (state.max - 2500), 0, 1);
    return mode().power * Math.pow(t, 0.88);
  };

  const boostAt = (rpm) => {
    if (rpm < 3000) return 0;
    return 2.4 * clamp((rpm - 3000) / 8000, 0, 1);
  };

  const setMode = (name) => {
    if (!MODES[name]) return;
    state.mode = name;
    state.max = MODES[name].max;
    root.style.setProperty("--c1", MODES[name].color);
    modeOut.textContent = MODES[name].label;
    modeButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === name)));
    document.documentElement.style.setProperty("--telemetry-accent", MODES[name].color);
    if (state.rpm > state.max) state.rpm = state.max;
  };

  modeButtons.forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode)));

  const setThrottleTarget = (v) => {
    state.target = clamp(v, 0, 1);
  };

  const readThrottle = () => {
    state.input = clamp(Number(throttle.value) / 100, 0, 1);
    setThrottleTarget(state.input);
  };

  throttle.addEventListener("input", () => {
    readThrottle();
    if (state.rev) {
      state.rev = false;
      rev.classList.remove("is-held");
    }
  });
  throttle.addEventListener("pointerdown", () => (state.dragging = true));
  window.addEventListener("pointerup", () => (state.dragging = false));

  const holdOn = () => {
    state.rev = true;
    rev.classList.add("is-held");
  };
  const holdOff = () => {
    state.rev = false;
    rev.classList.remove("is-held");
  };

  rev.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    holdOn();
  });
  rev.addEventListener("pointerup", holdOff);
  rev.addEventListener("pointerleave", holdOff);
  rev.addEventListener("pointercancel", holdOff);

  window.addEventListener("keydown", (e) => {
    if (e.code !== "Space" || e.repeat) return;
    const t = e.target;
    const typing = t instanceof HTMLElement && (t.matches("input, textarea, select") || t.isContentEditable);
    if (typing) return;
    e.preventDefault();
    holdOn();
  });
  window.addEventListener("keyup", (e) => {
    if (e.code === "Space") holdOff();
  });
  window.addEventListener("blur", holdOff);

  const setText = (el, html) => {
    if (el.dataset.last !== html) {
      el.innerHTML = html;
      el.dataset.last = html;
    }
  };

  const frame = () => {
    state.raf = requestAnimationFrame(frame);
    if (!state.visible) return;

    if (state.rev) setThrottleTarget(1);
    else setThrottleTarget(state.input);

    state.throttle += (state.target - state.throttle) * 0.14;
    if (Math.abs(state.target - state.throttle) < 0.002) state.throttle = state.target;

    let targetRpm = IDLE_RPM + state.throttle * (state.max - IDLE_RPM);
    if (state.throttle > 0.985) {
      targetRpm += Math.sin(performance.now() / 38) * 90;
    }
    state.rpm += (targetRpm - state.rpm) * 0.16;
    const rpm = clamp(state.rpm, IDLE_RPM, state.max);

    throttle.style.setProperty("--fill", `${(state.input * 100).toFixed(0)}%`);
    throttleOut.textContent = `${Math.round(state.input * 100)}%`;

    const p = rpm / MAX_RPM;
    const angle = rpmAngle(rpm) - 270;
    needle.style.transform = `rotate(${angle.toFixed(2)}deg)`;
    needle.setAttribute("fill", rpm >= 12000 ? "#ff4b4b" : "var(--c1)");
    needle.querySelector("path").setAttribute("fill", rpm >= 12000 ? "#ff4b4b" : "var(--c1)");
    needle.querySelector("path:nth-child(2)").setAttribute("stroke", rpm >= 12000 ? "#ff4b4b" : "var(--c1)");
    progress.style.strokeDashoffset = (ARC_LEN * (1 - p)).toFixed(2);

    const speed =
      rpm < IDLE_RPM + 150
        ? 0
        : Math.round(clamp((rpm - IDLE_RPM) / (MAX_RPM - IDLE_RPM), 0, 1) * 400);
    const power = Math.round(powerAt(rpm));
    const boost = boostAt(rpm);

    valueEl.textContent = (rpm / 1000).toFixed(1);
    speedEl.textContent = `${speed} KM/H`;
    gearEl.textContent = `6TH GEAR · ${mode().tc}`;

    setText(roRpm, `${Math.round(rpm).toLocaleString("en-US")}<small>rpm</small>`);
    setText(roSpeed, `${speed}<small>km/h</small>`);
    setText(roBoost, `${boost.toFixed(1)}<small>bar</small>`);
    setText(roPower, `${power}<small>kW</small>`);

    if (sound && performance.now() - state.lastSound > 40) {
      state.lastSound = performance.now();
      sound.setRPM(rpm);
    }
  };

  const io = new IntersectionObserver(
    ([entry]) => {
      state.visible = entry.isIntersecting;
    },
    { threshold: 0.05 }
  );
  io.observe(root);

  setMode("sport");
  frame();
  return { setMode };
}

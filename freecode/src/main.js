/**
 * NINJA H2R — interactive design study
 * Stack mirrors animejs.com: Vite + anime.js v4 + vanilla DOM/CSS.
 *
 * Everything on the page is driven from this file:
 *  - boot sequence and hero entrance
 *  - scroll progress, section accents, active nav
 *  - pinned powertrain scene + tachometer
 *  - interactive dyno chart
 *  - wind-tunnel controls
 *  - ECU accordion, spec tabs
 *  - pinned horizontal gallery
 *  - synthesised engine audio
 */

import { animate, createTimeline, stagger } from "animejs";
import "@fontsource-variable/archivo";
import "@fontsource-variable/jetbrains-mono";

import { bikeSVG } from "./lib/bike.js";
import { SPEC_TABS, RPM_MIN, RPM_MAX, torqueAt, powerAt } from "./lib/specs.js";
import { WindTunnel } from "./lib/windtunnel.js";
import { EngineAudio } from "./lib/audio.js";

/* ---------------------------------------------------------------- utils */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const fmt = (n, d = 0) =>
  Number(n).toLocaleString("en-US", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });

const reduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktop = () => window.matchMedia("(min-width: 1000px)").matches;

function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

/* ---------------------------------------------------------------- state */

const ACCENTS = {
  lime: ["#b6ff2e", "182, 255, 46"],
  cyan: ["#6ce9ff", "108, 233, 255"],
  violet: ["#bda6ff", "189, 166, 255"],
  orange: ["#ffb36b", "255, 179, 107"],
  pink: ["#ff86bd", "255, 134, 189"],
};

const NAV_IDS = ["machine", "power", "aero", "electronics", "specs"];

let audio = null;
let tunnel = null;
let activeAccent = "lime";
let lastScrollY = 0;

/* ================================================================ BOOT */

function injectBike() {
  const host = $("#hero-bike");
  if (!host) return;
  host.insertAdjacentHTML("afterbegin", bikeSVG());

  $$(".bike-wheel", host).forEach((group) => {
    const cx = group.dataset.cx || "0";
    const cy = group.dataset.cy || "0";
    group.style.transformOrigin = `${cx}px ${cy}px`;
    group.style.transformBox = "view-box";
  });

  const charger = $("#bike-charger-blades", host);
  if (charger) {
    charger.style.transformOrigin = "586px 452px";
    charger.style.transformBox = "view-box";
  }

  if (reduced) return;

  /* Low-speed mechanical idle: wheels creep, charger blades spin. */
  const wheels = $$(".bike-wheel", host);
  let wheelAngle = 0;
  let bladeAngle = 0;
  let visible = true;
  let prev = performance.now();

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => (visible = entry.isIntersecting),
      { rootMargin: "60px" }
    ).observe(host);
  }

  const spin = (now) => {
    const dt = Math.min(50, now - prev);
    prev = now;
    if (visible) {
      wheelAngle = (wheelAngle + dt * 0.035) % 360;
      bladeAngle = (bladeAngle + dt * 0.11) % 360;
      wheels.forEach((w) => (w.style.transform = `rotate(${wheelAngle}deg)`));
      if (charger) charger.style.transform = `rotate(${bladeAngle}deg)`;
    }
    requestAnimationFrame(spin);
  };
  requestAnimationFrame(spin);
}

function initPreloader() {
  const pre = $("#preloader");
  if (!pre) {
    initCounters();
    return;
  }

  const num = $("#pre-num");
  const bar = $("#pre-bar");
  const status = $("#pre-status");
  const statuses = [
    "PRIMING SUPERCHARGER",
    "PRESSURISING INTAKE",
    "CALIBRATING IMU",
    "LOADING AERO MAP",
    "SYSTEMS ONLINE",
  ];

  document.body.classList.add("is-loading");
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    pre.classList.add("is-done");
    document.body.classList.remove("is-loading");
    startHeroIntro();
    initCounters();
    setTimeout(() => pre.remove(), 1000);
  };

  if (reduced) {
    if (num) num.textContent = "100";
    if (bar) bar.style.transform = "scaleX(1)";
    if (status) status.textContent = "SYSTEMS ONLINE";
    finish();
    return;
  }

  const start = performance.now();
  const duration = 1650;

  const tick = (now) => {
    const t = clamp((now - start) / duration, 0, 1);
    const eased = easeOutExpo(t);
    const value = Math.round(eased * 100);

    if (num) num.textContent = String(value).padStart(2, "0");
    if (bar) bar.style.transform = `scaleX(${eased})`;

    if (status) {
      const index = Math.min(
        statuses.length - 1,
        Math.floor(t * statuses.length)
      );
      if (status.dataset.i !== String(index)) {
        status.dataset.i = String(index);
        status.textContent = statuses[index];
      }
    }

    if (t < 1) requestAnimationFrame(tick);
    else setTimeout(finish, 180);
  };

  requestAnimationFrame(tick);
}

function startHeroIntro() {
  if (reduced) return;

  const tl = createTimeline({ defaults: { ease: "outExpo" } });

  tl.add(
    ".hero__title .line__inner",
    { translateY: ["110%", "0%"], duration: 1250, delay: stagger(110) },
    0
  )
    .add(
      ".hero__meta",
      { opacity: [0, 1], translateY: [-12, 0], duration: 850 },
      80
    )
    .add(
      ".hero__copy .eyebrow",
      { opacity: [0, 1], translateY: [14, 0], duration: 900 },
      180
    )
    .add(
      ".hero__lede, .hero__actions",
      { opacity: [0, 1], translateY: [18, 0], duration: 900, delay: stagger(80) },
      320
    )
    .add(
      ".hero__bike",
      { opacity: [0, 1], translateY: [38, 0], duration: 1400 },
      220
    )
    .add(
      ".hero__foot",
      { opacity: [0, 1], translateY: [16, 0], duration: 900 },
      560
    );
}

/* ============================================================ COUNTERS */

function runCounter(el) {
  const target = parseFloat(el.dataset.count || "0");
  const decimals = parseInt(el.dataset.decimals || "0", 10);

  if (reduced) {
    el.textContent = fmt(target, decimals);
    return;
  }

  const start = performance.now();
  const duration = 1500;
  let last = -1;

  const frame = (now) => {
    const t = clamp((now - start) / duration, 0, 1);
    const value = target * easeOutExpo(t);

    if (value !== last) {
      last = value;
      el.textContent = fmt(value, decimals);
    }

    if (t < 1) requestAnimationFrame(frame);
    else el.textContent = fmt(target, decimals);
  };

  requestAnimationFrame(frame);
}

function initCounters() {
  const els = $$("[data-count]");
  if (!els.length) return;

  if (reduced || !("IntersectionObserver" in window)) {
    els.forEach(runCounter);
    return;
  }

  els.forEach((el) => (el.textContent = "0"));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        runCounter(entry.target);
      });
    },
    { threshold: 0.35, rootMargin: "0px 0px -5% 0px" }
  );

  els.forEach((el) => io.observe(el));
}

/* ============================================================== REVEALS */

function initReveals() {
  const els = $$("[data-reveal]");
  if (!els.length) return;

  if (reduced || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
  );

  els.forEach((el) => io.observe(el));
}

/* ================================================================ CHROME */

function initChrome() {
  const glow = $(".cursor-glow");
  if (glow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener(
      "pointermove",
      (event) => {
        document.body.classList.add("has-pointer");
        glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      },
      { passive: true }
    );
  }

  /* mobile menu */
  const toggle = $("#menu-toggle");
  const nav = $("#site-nav");

  const closeMenu = () => {
    document.body.classList.remove("menu-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }
  };

  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  if (nav) {
    $$("a", nav).forEach((link) => link.addEventListener("click", closeMenu));
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1100) closeMenu();
  });
}

function setAccent(name) {
  if (!ACCENTS[name] || name === activeAccent) return;
  activeAccent = name;
  const [hex, rgb] = ACCENTS[name];
  const root = document.documentElement;
  root.style.setProperty("--accent", hex);
  root.style.setProperty("--accent-rgb", rgb);
}

function updateSectionState(y) {
  const probe = y + window.innerHeight * 0.4;
  const sections = $$("main section[data-accent]");
  let current = null;

  for (const section of sections) {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (probe >= top && probe < bottom) current = section;
  }

  if (current) setAccent(current.dataset.accent);

  let navId = null;
  for (const id of NAV_IDS) {
    const el = document.getElementById(id);
    if (el && y + 140 >= el.offsetTop) navId = id;
  }

  $$("#site-nav a[data-nav]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.nav === navId);
  });
}

/* ================================================================ TACH */

function buildTach() {
  const ticks = $("#tach-ticks");
  const labels = $("#tach-labels");
  if (!ticks || !labels) return;

  const NS = "http://www.w3.org/2000/svg";
  const cx = 260;
  const cy = 260;
  const start = 135;
  const sweep = 270;

  ticks.replaceChildren();
  labels.replaceChildren();

  const polar = (rpm, radius) => {
    const angle = ((start + (rpm / RPM_MAX) * sweep) * Math.PI) / 180;
    return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];
  };

  for (let rpm = 0; rpm <= RPM_MAX; rpm += 200) {
    const major = rpm % 1000 === 0;
    const [x1, y1] = polar(rpm, major ? 198 : 204);
    const [x2, y2] = polar(rpm, 212);

    const line = document.createElementNS(NS, "line");
    line.setAttribute("x1", x1.toFixed(2));
    line.setAttribute("y1", y1.toFixed(2));
    line.setAttribute("x2", x2.toFixed(2));
    line.setAttribute("y2", y2.toFixed(2));
    line.setAttribute(
      "class",
      `tick${major ? " is-major" : ""}${rpm >= 13000 ? " is-red" : ""}`
    );
    ticks.appendChild(line);
  }

  for (let rpm = 0; rpm <= RPM_MAX; rpm += 2000) {
    const [x, y] = polar(rpm, 172);
    const text = document.createElementNS(NS, "text");
    text.setAttribute("x", x.toFixed(2));
    text.setAttribute("y", y.toFixed(2));
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "middle");
    text.textContent = String(rpm / 1000);
    labels.appendChild(text);
  }

  const needle = $("#tach-needle");
  if (needle) {
    needle.style.transformBox = "view-box";
    needle.style.transformOrigin = "260px 260px";
  }

  const progress = $("#tach-progress");
  if (progress) {
    progress.style.strokeDashoffset = "0";
    progress.style.strokeDasharray = "0.001 100";
  }
}

/* ======================================================== POWER SCENE */

const power = {
  rpm: 0,
  speed: 0,
  gear: "N",
  boost: 0,
  progress: 0,
  impellerSpeed: 0,
};

function powerStatus(rpm) {
  if (rpm < 2800) return "IDLE / READY";
  if (rpm < 6500) return "ON BOOST";
  if (rpm < 9800) return "CHARGING";
  if (rpm < 13000) return "PEAK PRESSURE";
  return "REDLINE / 14K";
}

function gearFor(speed) {
  const steps = [45, 85, 135, 190, 255, 330];
  let gear = 1;
  for (let i = 0; i < steps.length; i++) {
    if (speed >= steps[i]) gear = i + 2;
  }
  return Math.min(6, gear);
}

function updatePower() {
  const section = $(".power");
  if (!section) return;

  const rect = section.getBoundingClientRect();
  const vh = window.innerHeight;
  let p;

  if (desktop()) {
    p = clamp(-rect.top / Math.max(1, rect.height - vh), 0, 1);
  } else {
    p = clamp((vh - rect.top) / (rect.height + vh * 0.35), 0, 1);
  }

  const eased = easeInOutCubic(p);
  const rpm = 1200 + eased * (RPM_MAX - 1200);
  const speed = 400 * Math.pow(rpm / RPM_MAX, 1.12);
  const boost = 0.12 + eased * 1.28;
  const gear = rpm < 1900 ? "N" : String(gearFor(speed));

  power.rpm = rpm;
  power.speed = speed;
  power.gear = gear;
  power.boost = boost;
  power.progress = p;

  const rpmEl = $("#rpm-value");
  const speedEl = $("#speed-value");
  const gearEl = $("#gear-value");
  const boostEl = $("#boost-value");
  const boostBar = $("#boost-bar");
  const progress = $("#tach-progress");
  const needle = $("#tach-needle");
  const digital = $("#tach-digital");
  const ghost = $("#power-ghost");
  const status = $("#power-status");
  const sticky = $(".power__sticky");

  if (rpmEl) rpmEl.textContent = fmt(Math.round(rpm / 10) * 10);
  if (speedEl) speedEl.textContent = fmt(Math.round(speed));
  if (gearEl) gearEl.textContent = gear;
  if (boostEl) boostEl.textContent = boost.toFixed(1);
  if (boostBar) boostBar.style.transform = `scaleX(${clamp(boost / 1.5, 0, 1)})`;

  const ratio = rpm / RPM_MAX;
  if (progress) {
    progress.style.strokeDasharray = `${Math.max(0.001, ratio * 75).toFixed(
      2
    )} 100`;
  }
  if (needle) {
    needle.style.transform = `rotate(${(-135 + ratio * 270).toFixed(2)}deg)`;
  }
  if (digital) digital.textContent = (rpm / 1000).toFixed(1);
  if (ghost) ghost.textContent = String(Math.round(powerAt(rpm)));
  if (status) status.textContent = powerStatus(rpm);
  if (sticky) sticky.style.setProperty("--power-p", p.toFixed(3));

  power.impellerSpeed = 20 + eased * 720;
}

function initPowerScene() {
  buildTach();
  updatePower();

  if (reduced) return;

  const blades = $("#impeller-blades");
  if (!blades) return;

  blades.style.transformBox = "view-box";
  blades.style.transformOrigin = "100px 100px";

  let angle = 0;
  let prev = performance.now();

  const spin = (now) => {
    const dt = Math.min(60, now - prev);
    prev = now;
    angle = (angle + (power.impellerSpeed * dt) / 1000) % 360;
    blades.style.transform = `rotate(${angle.toFixed(2)}deg)`;
    requestAnimationFrame(spin);
  };

  requestAnimationFrame(spin);
}

/* ================================================================ DYNO */

const dyno = {
  width: 900,
  height: 360,
  padL: 62,
  padR: 32,
  padT: 26,
  padB: 44,
};

function dynoX(rpm) {
  return (
    dyno.padL +
    ((rpm - RPM_MIN) / (RPM_MAX - RPM_MIN)) *
      (dyno.width - dyno.padL - dyno.padR)
  );
}

function dynoYPower(ps) {
  return (
    dyno.height -
    dyno.padB -
    (ps / 340) * (dyno.height - dyno.padT - dyno.padB)
  );
}

function dynoYTorque(nm) {
  return (
    dyno.height -
    dyno.padB -
    (nm / 180) * (dyno.height - dyno.padT - dyno.padB)
  );
}

function curvePath(fn, yFn) {
  let d = "";
  for (let rpm = RPM_MIN; rpm <= RPM_MAX; rpm += 100) {
    d += `${rpm === RPM_MIN ? "M" : "L"}${dynoX(rpm).toFixed(1)} ${yFn(
      fn(rpm)
    ).toFixed(1)}`;
  }
  return d;
}

function buildDyno() {
  const svg = $("#dyno-svg");
  const grid = $("#dyno-grid");
  const xLabels = $("#dyno-x-labels");
  const yLabels = $("#dyno-y-labels");
  if (!svg) return;

  const NS = "http://www.w3.org/2000/svg";
  const right = dyno.width - dyno.padR;
  const bottom = dyno.height - dyno.padB;

  if (grid) {
    grid.replaceChildren();

    for (let rpm = RPM_MIN; rpm <= RPM_MAX; rpm += 1000) {
      const x = dynoX(rpm);
      const line = document.createElementNS(NS, "line");
      line.setAttribute("x1", x.toFixed(1));
      line.setAttribute("y1", dyno.padT);
      line.setAttribute("x2", x.toFixed(1));
      line.setAttribute("y2", bottom);
      line.setAttribute("class", "grid-line");
      grid.appendChild(line);
    }

    for (let ps = 0; ps <= 340; ps += 85) {
      const y = dynoYPower(ps);
      const line = document.createElementNS(NS, "line");
      line.setAttribute("x1", dyno.padL);
      line.setAttribute("y1", y.toFixed(1));
      line.setAttribute("x2", right);
      line.setAttribute("y2", y.toFixed(1));
      line.setAttribute("class", "grid-line");
      grid.appendChild(line);
    }
  }

  if (xLabels) {
    xLabels.replaceChildren();
    for (let rpm = RPM_MIN; rpm <= RPM_MAX; rpm += 2000) {
      const text = document.createElementNS(NS, "text");
      text.setAttribute("x", dynoX(rpm).toFixed(1));
      text.setAttribute("y", (bottom + 24).toFixed(1));
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("class", "axis-label");
      text.textContent = `${rpm / 1000}K`;
      xLabels.appendChild(text);
    }
  }

  if (yLabels) {
    yLabels.replaceChildren();
    for (let ps = 0; ps <= 300; ps += 100) {
      const text = document.createElementNS(NS, "text");
      text.setAttribute("x", dyno.padL - 12);
      text.setAttribute("y", (dynoYPower(ps) + 3).toFixed(1));
      text.setAttribute("text-anchor", "end");
      text.setAttribute("class", "axis-label");
      text.textContent = String(ps);
      yLabels.appendChild(text);
    }
  }

  const powerLine = $("#dyno-power-line");
  const torqueLine = $("#dyno-torque-line");
  if (powerLine) powerLine.setAttribute("d", curvePath(powerAt, dynoYPower));
  if (torqueLine) torqueLine.setAttribute("d", curvePath(torqueAt, dynoYTorque));

  const range = $("#dyno-range");
  if (range) {
    range.addEventListener("input", updateDyno);
    updateDyno();
  }
}

function updateDyno() {
  const range = $("#dyno-range");
  if (!range) return;

  const rpm = Number(range.value);
  const ps = powerAt(rpm);
  const nm = torqueAt(rpm);

  const rpmEl = $("#dyno-rpm");
  const powerEl = $("#dyno-power");
  const torqueEl = $("#dyno-torque");
  const dotPower = $("#dyno-dot-power");
  const dotTorque = $("#dyno-dot-torque");

  if (rpmEl) rpmEl.textContent = fmt(rpm);
  if (powerEl) powerEl.textContent = ps.toFixed(1);
  if (torqueEl) torqueEl.textContent = nm.toFixed(1);

  if (dotPower) {
    dotPower.setAttribute(
      "transform",
      `translate(${dynoX(rpm).toFixed(1)} ${dynoYPower(ps).toFixed(1)})`
    );
  }
  if (dotTorque) {
    dotTorque.setAttribute(
      "transform",
      `translate(${dynoX(rpm).toFixed(1)} ${dynoYTorque(nm).toFixed(1)})`
    );
  }

  const fill = ((rpm - RPM_MIN) / (RPM_MAX - RPM_MIN)) * 100;
  range.style.setProperty("--range-fill", `${fill}%`);
}

/* ================================================================ AERO */

function initAero() {
  const canvas = $("#wind-canvas");
  const wingToggle = $("#winglet-toggle");
  const range = $("#aero-range");
  const stabilityEl = $("#aero-stability");
  const downforceEl = $("#aero-downforce");
  const speedEl = $("#aero-speed");
  const stabilityBar = $("#aero-stability-bar");
  const downforceBar = $("#aero-downforce-bar");

  if (!canvas) return;

  tunnel = new WindTunnel(canvas);

  if (range) {
    range.style.setProperty(
      "--range-fill",
      `${((Number(range.value) - 100) / 300) * 100}%`
    );
  }

  const apply = () => {
    const speed = range ? Number(range.value) : 300;
    const wings = wingToggle
      ? wingToggle.classList.contains("is-on")
      : true;

    if (range) {
      range.style.setProperty(
        "--range-fill",
        `${((speed - 100) / 300) * 100}%`
      );
    }

    if (tunnel) {
      tunnel.setSpeed(speed);
      tunnel.setWinglets(wings);
    }

    const speedN = speed / 300;
    const downforce = (wings ? 0.42 : 0.16) * speedN * speedN;
    const stability = wings
      ? clamp(72 + speed * 0.055, 0, 98)
      : clamp(46 + speed * 0.035, 0, 76);

    if (speedEl) speedEl.textContent = String(Math.round(speed));
    if (stabilityEl) stabilityEl.textContent = String(Math.round(stability));
    if (downforceEl) downforceEl.textContent = downforce.toFixed(2);
    if (stabilityBar) {
      stabilityBar.style.transform = `scaleX(${(stability / 100).toFixed(3)})`;
    }
    if (downforceBar) {
      downforceBar.style.transform = `scaleX(${clamp(downforce / 0.8, 0, 1).toFixed(
        3
      )})`;
    }
  };

  if (wingToggle) {
    wingToggle.addEventListener("click", () => {
      const on = !wingToggle.classList.contains("is-on");
      wingToggle.classList.toggle("is-on", on);
      wingToggle.setAttribute("aria-checked", String(on));
      const label = $(".switch__label", wingToggle);
      if (label) label.textContent = on ? "DEPLOYED" : "RETRACTED";
      apply();
    });
  }

  if (range) range.addEventListener("input", apply);

  apply();
}

/* =============================================================== ECU */

function initEcu() {
  $$(".ecu-card__btn").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".ecu-card");
      if (!card) return;
      const open = card.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
    });
  });
}

/* =============================================================== SPECS */

let activeTab = null;

function moveTabsIndicator() {
  const indicator = $("#tabs-indicator");
  if (!indicator || !activeTab) return;
  indicator.style.width = `${activeTab.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
}

function renderSpecs(key) {
  const table = $("#spec-table");
  const data = SPEC_TABS[key];
  if (!table || !data) return;

  table.innerHTML = data.rows
    .map(
      ([label, value]) =>
        `<div class="spec-row"><dt>${label}</dt><dd>${value}</dd></div>`
    )
    .join("");

  if (!reduced) {
    animate(table.querySelectorAll(".spec-row"), {
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 480,
      delay: stagger(22),
      ease: "outQuad",
    });
  }
}

function initSpecs() {
  const tabs = $$(".tab[data-tab]");
  const table = $("#spec-table");
  if (!tabs.length || !table) return;

  activeTab = tabs.find((tab) => tab.dataset.tab === "engine") || tabs[0];

  const select = (tab) => {
    if (!tab) return;
    activeTab = tab;
    tabs.forEach((item) => {
      const on = item === tab;
      item.classList.toggle("is-active", on);
      item.setAttribute("aria-selected", String(on));
      item.tabIndex = on ? 0 : -1;
    });
    table.setAttribute("aria-labelledby", tab.id);
    renderSpecs(tab.dataset.tab);
    moveTabsIndicator();
    tab.focus({ preventScroll: true });
  };

  tabs.forEach((tab, index) => {
    tab.id = `tab-${tab.dataset.tab}`;
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
        return;
      }
      event.preventDefault();
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      select(tabs[next]);
    });
  });

  select(activeTab);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(moveTabsIndicator);
  }
  requestAnimationFrame(moveTabsIndicator);
}

/* ============================================================= GALLERY */

function galleryProgress(p, viewport) {
  const bar = $("#gallery-bar");
  const count = $("#gallery-count");

  if (bar) bar.style.transform = `scaleX(${(0.06 + p * 0.94).toFixed(3)})`;

  if (count) {
    let index = Math.min(4, Math.floor(p * 4) + 1);
    if (viewport) {
      const max = viewport.scrollWidth - viewport.clientWidth;
      if (max > 0) {
        const card = viewport.querySelector(".gallery-card");
        const gap = parseFloat(getComputedStyle($("#gallery-track")).columnGap) || 0;
        const stride = card ? card.getBoundingClientRect().width + gap : viewport.clientWidth * 0.8;
        index = clamp(
          Math.round(viewport.scrollLeft / Math.max(1, stride)) + 1,
          1,
          4
        );
      }
    }
    count.textContent = `${String(index).padStart(2, "0")} / 04`;
  }
}

function updateGallery() {
  const section = $(".gallery");
  const viewport = $(".gallery__viewport");
  const track = $("#gallery-track");
  if (!section || !viewport || !track) return;

  if (desktop()) {
    const rect = section.getBoundingClientRect();
    const p = clamp(-rect.top / Math.max(1, rect.height - window.innerHeight), 0, 1);
    const maxX = Math.max(0, track.scrollWidth - viewport.clientWidth);
    track.style.transform = `translate3d(${(-p * maxX).toFixed(1)}px, 0, 0)`;
    galleryProgress(p, null);
  } else {
    const max = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const p = max > 0 ? viewport.scrollLeft / max : 0;
    galleryProgress(p, viewport);
  }
}

function initGallery() {
  const viewport = $(".gallery__viewport");
  if (!viewport) return;

  viewport.addEventListener("scroll", () => updateGallery(), { passive: true });
  updateGallery();
}

/* =============================================================== SOUND */

function initSound() {
  const section = $("#sound");
  const revButton = $("#rev-button");
  const soundToggle = $("#sound-toggle");
  const soundLabel = $("#sound-toggle-label");
  const revRpmEl = $("#rev-rpm");
  const revFill = $("#rev-fill");
  const revWhine = $("#rev-whine");
  const revStatus = $("#rev-status");

  if (!section || !revButton) return;

  audio = new EngineAudio();

  if (!audio.supported) {
    if (revStatus) revStatus.textContent = "AUDIO N/A";
    if (soundToggle) soundToggle.disabled = true;
    if (soundLabel) soundLabel.textContent = "NO AUDIO";
    return;
  }

  let soundOn = false;
  let revving = false;
  let revRpm = 1200;
  let revLoopRunning = false;
  let starting = false;

  const setSoundUi = (on) => {
    soundOn = on;
    if (soundToggle) soundToggle.setAttribute("aria-pressed", String(on));
    if (soundLabel) soundLabel.textContent = on ? "SOUND ON" : "SOUND OFF";
  };

  const ensureAudio = async () => {
    if (audio.running) {
      if (!soundOn) {
        audio.mute(false);
        setSoundUi(true);
      }
      return true;
    }
    if (starting) return false;

    starting = true;
    const ok = await audio.start();
    starting = false;

    if (ok) {
      audio.mute(false);
      setSoundUi(true);
    }
    return ok;
  };

  const revLoop = () => {
    if (!revLoopRunning) return;

    const target = revving ? RPM_MAX : 1200;
    const rate = revving ? 0.11 : 0.055;
    revRpm = lerp(revRpm, target, rate);

    if (Math.abs(revRpm - target) < 25) revRpm = target;

    if (audio.running) audio.setRpm(revRpm);

    const p = revRpm / RPM_MAX;

    if (revRpmEl) revRpmEl.textContent = fmt(Math.round(revRpm));
    if (revFill) revFill.style.strokeDashoffset = String(100 - p * 100);
    if (revWhine) {
      revWhine.innerHTML = `${(0.56 + p * 2.45).toFixed(
        1
      )}<small>kHz</small>`;
    }
    if (revStatus) {
      revStatus.textContent = revving
        ? "REVVING"
        : revRpm > 1300
        ? "DECEL"
        : "STANDBY";
    }

    if (!revving && revRpm <= 1210) {
      revRpm = 1200;
      if (revFill) revFill.style.strokeDashoffset = "100";
      if (revRpmEl) revRpmEl.textContent = "0";
      if (revWhine) revWhine.innerHTML = `0.0<small>kHz</small>`;
      if (revStatus) revStatus.textContent = "STANDBY";
      audio.setRpm(1200);
      revLoopRunning = false;
      return;
    }

    requestAnimationFrame(revLoop);
  };

  const startRev = async () => {
    revving = true;
    revButton.classList.add("is-revving");
    if (revStatus) revStatus.textContent = "REVVING";

    const ok = await ensureAudio();
    if (!ok) {
      revButton.classList.remove("is-revving");
      if (revStatus) revStatus.textContent = "AUDIO BLOCKED";
      return;
    }

    if (!revLoopRunning) {
      revLoopRunning = true;
      requestAnimationFrame(revLoop);
    }
  };

  const stopRev = () => {
    if (!revving) return;
    revving = false;
    revButton.classList.remove("is-revving");
    if (revStatus) revStatus.textContent = "DECEL";
    if (!revLoopRunning) {
      revLoopRunning = true;
      requestAnimationFrame(revLoop);
    }
  };

  revButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    startRev();
  });

  revButton.addEventListener("keydown", (event) => {
    if ((event.key === " " || event.key === "Enter") && !event.repeat) {
      event.preventDefault();
      startRev();
    }
  });

  revButton.addEventListener("keyup", (event) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      stopRev();
    }
  });

  window.addEventListener("pointerup", stopRev);
  window.addEventListener("pointercancel", stopRev);
  window.addEventListener("blur", stopRev);

  if (soundToggle) {
    soundToggle.addEventListener("click", async () => {
      if (soundOn) {
        audio.mute(true);
        setSoundUi(false);
      } else {
        await ensureAudio();
      }
    });
  }

  /* Stop synthesised audio when the section leaves the viewport. */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) return;
        stopRev();
        if (soundOn) {
          audio.mute(true);
          setSoundUi(false);
        }
      },
      { threshold: 0 }
    ).observe(section);
  }

  window.addEventListener("pagehide", () => audio.destroy());
}

/* ================================================================ SCROLL */

function initScroll() {
  const bar = $("#scroll-progress-bar");
  const header = $("#site-header");
  const hero = $(".hero");
  const heroBike = $("#hero-bike");

  const onScroll = () => {
    const y = window.scrollY;
    const max = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    if (bar) bar.style.transform = `scaleX(${clamp(y / max, 0, 1)})`;

    if (header) {
      header.classList.toggle("is-scrolled", y > 40);

      if (document.body.classList.contains("menu-open")) {
        header.classList.remove("is-hidden");
      } else if (y > 620 && y > lastScrollY + 4) {
        header.classList.add("is-hidden");
      } else if (y < lastScrollY - 6 || y < 200) {
        header.classList.remove("is-hidden");
      }
    }

    if (hero && heroBike && desktop() && y < hero.offsetHeight) {
      heroBike.style.transform = `translate3d(0, ${(y * 0.07).toFixed(
        1
      )}px, 0)`;
    }

    updatePower();
    updateGallery();
    updateSectionState(y);

    lastScrollY = y;
  };

  /* Drive scenes from the frame clock: scroll events can be coalesced by
     the browser, but pinned scenes must always match the exact position. */
  let lastFrameY = -1;
  const sceneLoop = () => {
    if (window.scrollY !== lastFrameY) {
      lastFrameY = window.scrollY;
      onScroll();
    }
    requestAnimationFrame(sceneLoop);
  };
  requestAnimationFrame(sceneLoop);

  window.addEventListener(
    "resize",
    debounce(() => {
      lastFrameY = -1;
      updatePower();
      updateGallery();
      moveTabsIndicator();
      onScroll();
    }, 120)
  );

  onScroll();
}

/* ================================================================ START */

function start() {
  injectBike();
  initChrome();
  initReveals();
  initPowerScene();
  buildDyno();
  initAero();
  initEcu();
  initSpecs();
  initGallery();
  initSound();
  initScroll();

  initPreloader();
}

try {
  start();
} catch (error) {
  console.error("[H2R] initialisation failed", error);
  const pre = $("#preloader");
  if (pre) pre.remove();
  document.body.classList.remove("is-loading");
}

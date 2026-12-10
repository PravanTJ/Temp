/* ============================================================
   main.js — assemble the machine.
   ============================================================ */

import { animate, createTimeline, stagger, utils } from "animejs";
import { bikeSVG } from "./bike.js";
import { mountDemos } from "./demos.js";
import { initPlates } from "./plates.js";
import { createEngineSound } from "./sound.js";
import { initDash } from "./dash.js";
import { initTelemetry } from "./telemetry.js";
import { initScroll } from "./scroll.js";

document.documentElement.classList.remove("no-js");

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- generated artwork ---------- */

function heroRingsMarkup() {
  const center = 300;
  const polar = (r, deg) => {
    const a = (deg * Math.PI) / 180;
    return [center + Math.cos(a) * r, center + Math.sin(a) * r];
  };
  const arc = (r, from, to) => {
    const [x1, y1] = polar(r, from);
    const [x2, y2] = polar(r, to);
    return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };

  let ticks = "";
  for (let i = 0; i < 120; i++) {
    const deg = i * 3;
    const major = i % 10 === 0;
    const [x1, y1] = polar(288, deg);
    const [x2, y2] = polar(major ? 268 : 278, deg);
    ticks += `<line class="ring-tick" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" opacity="${major ? 0.55 : 0.25}"/>`;
  }

  return `
  <svg viewBox="0 0 600 600" aria-hidden="true">
    <g class="ring-rotate" style="transform-origin:300px 300px">
      <circle class="ring-dash" cx="300" cy="300" r="262"/>
      ${ticks}
    </g>
    <circle class="ring" cx="300" cy="300" r="288"/>
    <circle class="ring" cx="300" cy="300" r="238"/>
    <circle class="ring" cx="300" cy="300" r="196"/>
    <circle class="ring" cx="300" cy="300" r="150" opacity=".35"/>
    <path class="ring-arc" d="${arc(288, 202, 338)}"/>
    <path class="ring-arc" d="${arc(238, 18, 74)}" opacity=".35"/>
    <path class="ring-arc" d="${arc(196, 120, 156)}" opacity=".25"/>
    <circle cx="300" cy="300" r="4" fill="currentColor" opacity=".5"/>
    <text class="ring-label" x="300" y="24" text-anchor="middle">998 CC · SUPERCHARGED</text>
    <text class="ring-label" x="590" y="300" text-anchor="middle" transform="rotate(90 590 300)">310 PS · 14,000 RPM</text>
    <text class="ring-label" x="300" y="588" text-anchor="middle">CLOSED COURSE · NO LIMIT</text>
    <text class="ring-label" x="10" y="300" text-anchor="middle" transform="rotate(-90 10 300)">KAWASAKI HEAVY INDUSTRIES</text>
  </svg>`;
}

/* ---------- artwork injection ---------- */
const heroRings = document.getElementById("hero-rings");
const heroBike = document.getElementById("hero-bike");
const acquireArt = document.getElementById("acquire-art");

if (heroRings) heroRings.innerHTML = heroRingsMarkup();
if (heroBike) heroBike.innerHTML = bikeSVG({ id: "hero", accent: "#c9ff3f" });
if (acquireArt) acquireArt.innerHTML = bikeSVG({ id: "acq", accent: "#c9ff3f", compact: true });

mountDemos();
initPlates();

/* ---------- sound ---------- */
const sound = createEngineSound();
const soundButton = document.getElementById("sound-toggle");
const soundLabel = soundButton?.querySelector("span");
const soundUse = soundButton?.querySelector("use");

const setSoundUI = (on) => {
  if (!soundButton) return;
  soundButton.setAttribute("aria-pressed", String(on));
  if (soundLabel) soundLabel.textContent = on ? "Sound on" : "Sound off";
  if (soundUse) soundUse.setAttribute("href", on ? "#icon-sound" : "#icon-mute");
};

soundButton?.addEventListener("click", () => {
  const on = sound.toggle();
  setSoundUI(on);
});

/* ---------- hero entrance ---------- */
const heroInner = heroBike?.querySelector("svg");
const ringsInner = heroRings?.querySelector("svg");

function heroIntro() {
  if (!heroInner || !ringsInner) return;

  if (reduce) {
    utils.set([heroInner, ringsInner], { opacity: 1 });
    return;
  }

  utils.set(heroInner, { opacity: 0, translateY: 34, scale: 0.97 });
  utils.set(ringsInner, { opacity: 0, scale: 0.94 });
  utils.set("#hero-eyebrow", { opacity: 0, translateY: 12 });
  utils.set(".hero-line", { opacity: 0, translateY: 38 });
  utils.set(".hero-copy", { opacity: 0, translateY: 24 });
  utils.set("#intro .cluster", { opacity: 0, translateY: 22 });
  utils.set(".hero-bottom", { opacity: 0, translateY: 22 });
  utils.set(".hero-scroll", { opacity: 0 });

  const tl = createTimeline({ defaults: { ease: "out(3)" } });
  tl.add(heroInner, { opacity: [0, 1], translateY: [34, 0], scale: [0.97, 1], duration: 1500 }, 0)
    .add(ringsInner, { opacity: [0, 1], scale: [0.94, 1], duration: 1500 }, 120)
    .add("#hero-eyebrow", { opacity: [0, 1], translateY: [12, 0], duration: 700 }, 320)
    .add(".hero-line", { opacity: [0, 1], translateY: [38, 0], duration: 900, delay: stagger(90) }, 420)
    .add(".hero-copy", { opacity: [0, 1], translateY: [24, 0], duration: 800 }, 760)
    .add("#intro .cluster", { opacity: [0, 1], translateY: [22, 0], duration: 800 }, 900)
    .add(".hero-bottom", { opacity: [0, 1], translateY: [22, 0], duration: 800 }, 1000)
    .add(".hero-scroll", { opacity: [0, 1], duration: 600 }, 1250);

  animate(".ring-rotate", {
    rotate: 360,
    duration: 160000,
    ease: "linear",
    loop: true,
  });
}
heroIntro();

/* subtle parallax on the hero */
let parallaxTick = false;
window.addEventListener(
  "scroll",
  () => {
    if (parallaxTick || !heroBike || !heroRings) return;
    parallaxTick = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.4) {
        heroBike.style.translate = `0 ${(y * 0.07).toFixed(1)}px`;
        heroRings.style.translate = `0 ${(y * -0.045).toFixed(1)}px`;
      }
      parallaxTick = false;
    });
  },
  { passive: true }
);

/* ---------- console, telemetry, scroll ---------- */
initDash({ sound });
initTelemetry();
initScroll();

/* ---------- spec sheet ---------- */
const specButton = document.getElementById("spec-button");
specButton?.addEventListener("click", () => {
  const spec = `NINJA H2R — SPECIFICATION SHEET
Generated ${new Date().toISOString().slice(0, 10)} · Independent design study

ENGINE
  Type                998 cc, liquid-cooled, inline-four, supercharged
  Valvetrain          DOHC, 16 valve
  Bore × stroke       76.0 × 55.0 mm
  Compression         8.3:1
  Supercharger        Centrifugal, planetary gear drive
  Maximum power       228 kW (310 PS) @ 14,000 rpm
  Maximum torque      165 Nm @ 12,500 rpm
  Fuel system         Electronic fuel injection
  Exhaust             Titanium 4-into-1, underslung

CHASSIS
  Frame               High-tensile steel trellis
  Front suspension    KYB AOS-II, 43 mm, fully adjustable
  Rear suspension     Öhlins TTX36, fully adjustable
  Front brakes        Dual 330 mm discs, Brembo Stylema
  Rear brake          250 mm disc
  Tyres               Bridgestone Racing Battlax V01

DIMENSIONS
  Wheelbase           1,445 mm
  Kerb weight         216 kg
  Fuel capacity       17 litres
  Seat height         830 mm

ELECTRONICS
  IMU                 6-axis
  Systems             KTRC, KLCM, KEBC, launch control, cornering ABS
  Rider modes         Rain / Road / Sport / Race

NOTES
  Closed-course model. Not homologated for public roads.
  Figures are manufacturer claims. This document is part of a
  design study and is not affiliated with Kawasaki Motors Ltd.
`;
  const blob = new Blob([spec], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ninja-h2r-specification.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  const original = specButton.textContent;
  specButton.textContent = "Spec sheet downloaded";
  window.setTimeout(() => {
    specButton.textContent = original;
  }, 2400);
});

/* ---------- build slot ---------- */
const reserveButton = document.getElementById("reserve-button");
reserveButton?.addEventListener("click", (e) => {
  e.preventDefault();
  if (reserveButton.dataset.done) return;
  reserveButton.dataset.done = "1";
  reserveButton.textContent = "Request logged";
  const note = document.createElement("p");
  note.className = "text-ui";
  note.setAttribute("role", "status");
  note.style.cssText = "margin-top:var(--space-3);color:var(--lime)";
  note.textContent = "A specialist will contact you. Bring a helmet and a closed circuit.";
  reserveButton.parentElement?.insertAdjacentElement("afterend", note);
});

/* ---------- newsletter ---------- */
const newsletter = document.getElementById("newsletter");
const newsletterStatus = document.getElementById("newsletter-status");
newsletter?.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("newsletter-email");
  const email = input?.value.trim() || "";
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!newsletterStatus) return;
  if (!valid) {
    newsletterStatus.textContent = "That email does not look right. Try again.";
    newsletterStatus.style.color = "var(--red)";
    input?.focus();
    return;
  }
  newsletterStatus.textContent = "You are on the list. Welcome to the run.";
  newsletterStatus.style.color = "var(--lime)";
  newsletter?.reset();
});

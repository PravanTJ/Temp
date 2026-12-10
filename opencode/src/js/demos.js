/* ============================================================
   demos.js — eight hand-drawn system diagrams.
   Each demo is a standalone SVG scene. Animations are created
   lazily on first entry, then paused when the chapter leaves.
   ============================================================ */

import { animate, stagger } from "animejs";

const polar = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
};

const ticks = (cx, cy, r1, r2, count, from = 0, to = 360, cls = "") => {
  let out = "";
  for (let i = 0; i <= count; i++) {
    const deg = from + ((to - from) * i) / count;
    const [x1, y1] = polar(cx, cy, r1, deg);
    const [x2, y2] = polar(cx, cy, r2, deg);
    out += `<line class="${cls}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`;
  }
  return out;
};

const blades = (n = 12) =>
  Array.from({ length: n }, (_, i) => {
    const deg = (360 / n) * i;
    return `<path d="M0-30 C22-44 34-68 30-98 C14-78 6-54 0-30 Z" transform="rotate(${deg})" fill="currentColor" fill-opacity=".16" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2"/>`;
  }).join("");

const TEMPLATES = {
  supercharger: () => `
  <svg viewBox="0 0 400 400" aria-hidden="true">
    <circle cx="200" cy="200" r="166" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="1"/>
    <g class="sc-ring">${ticks(200, 200, 158, 168, 60, 0, 360, "stroke-current")}</g>
    <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" stroke-opacity=".28" stroke-width="1"/>
    <circle cx="200" cy="200" r="138" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="1" stroke-dasharray="2 8"/>
    <g class="sc-impeller" style="transform-origin:200px 200px">
      ${blades(12)}
      <circle cx="200" cy="200" r="34" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.4"/>
      <circle cx="200" cy="200" r="26" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-opacity=".5"/>
      <circle cx="200" cy="200" r="9" fill="currentColor"/>
    </g>
    <circle cx="200" cy="200" r="108" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width="1" stroke-dasharray="1 5"/>
    <g class="sc-inlet">
      <circle cx="200" cy="200" r="118" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="44 26"/>
    </g>
    <path d="M200 34 L200 62 M200 338 L200 366 M34 200 L62 200 M338 200 L366 200" stroke="currentColor" stroke-opacity=".5" stroke-width="1"/>
    <text class="instrument-label" x="200" y="26" text-anchor="middle">Planetary drive</text>
    <text class="instrument-value" x="200" y="386" text-anchor="middle">130,000 RPM</text>
    <text class="instrument-label" x="200" y="374" text-anchor="middle">Impeller tip speed</text>
    <text class="instrument-label" x="76" y="200" text-anchor="middle" transform="rotate(-90 76 200)">Intake charge</text>
    <text class="instrument-label" x="324" y="200" text-anchor="middle" transform="rotate(90 324 200)">Compressed</text>
    <circle cx="200" cy="200" r="176" fill="none" stroke="currentColor" stroke-opacity=".08" stroke-width="18"/>
  </svg>`,

  engine: () => {
    const xs = [110, 170, 230, 290];
    const bores = xs
      .map(
        (x, i) => `
      <g>
        <rect x="${x - 24}" y="92" width="48" height="150" rx="4" fill="currentColor" fill-opacity=".03" stroke="currentColor" stroke-opacity=".4"/>
        <path d="M${x - 24} 112 L${x + 24} 112" stroke="currentColor" stroke-opacity=".25"/>
        <path d="M${x - 14} 92 L${x - 22} 68 M${x + 14} 92 L${x + 22} 68" stroke="currentColor" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
        <g class="en-piston" style="transform-box:view-box;transform-origin:${x}px 160px">
          <rect x="${x - 20}" y="140" width="40" height="34" rx="3" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-opacity=".8"/>
          <path d="M${x - 20} 150 L${x + 20} 150 M${x - 20} 158 L${x + 20} 158" stroke="currentColor" stroke-opacity=".5"/>
          <circle cx="${x}" cy="166" r="4" fill="currentColor"/>
        </g>
        <g class="en-spark" style="transform-box:view-box;transform-origin:${x}px 76px">
          <path d="M${x} 66 L${x - 6} 80 L${x + 2} 80 L${x - 2} 94" fill="none" stroke="currentColor" stroke-width="1.6"/>
        </g>
        <text class="instrument-label" x="${x}" y="262" text-anchor="middle">${i + 1}</text>
      </g>`
      )
      .join("");

    return `
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <path d="M70 300 L330 300 L330 330 L70 330 Z" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-opacity=".3"/>
      <g class="en-crank" style="transform-origin:200px 300px">
        <circle cx="200" cy="300" r="58" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="1.4"/>
        <circle cx="200" cy="300" r="44" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-width="8" stroke-dasharray="2 5"/>
        <circle cx="200" cy="300" r="9" fill="currentColor"/>
        <path d="M200 300 L200 256" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
      </g>
      ${bores}
      <path d="M86 92 L314 92" stroke="currentColor" stroke-opacity=".5"/>
      <path d="M86 92 L86 242 M314 92 L314 242" stroke="currentColor" stroke-opacity=".3"/>
      <text class="instrument-label" x="200" y="356" text-anchor="middle">Inline-four · 998 cc</text>
      <text class="instrument-value" x="200" y="378" text-anchor="middle">310 PS @ 14,000</text>
      <text class="instrument-label" x="356" y="300" text-anchor="middle" transform="rotate(90 356 300)">Crank</text>
    </svg>`;
  },

  frame: () => {
    const pts = [
      [330, 92],
      [300, 150],
      [270, 246],
      [230, 300],
      [150, 260],
      [110, 156],
      [210, 140],
      [185, 255],
      [150, 190],
    ];
    const nodes = pts
      .map(([x, y]) => `<circle class="fr-node" cx="${x}" cy="${y}" r="4.5" fill="currentColor"/>`)
      .join("");
    return `
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path class="fr-line" pathLength="1" d="M330 92 L300 150 L270 246 L230 300 L150 260 L110 156 L210 140 L300 150"/>
        <path class="fr-line" pathLength="1" d="M300 150 L210 140 M270 246 L185 255 M150 260 L185 255 M230 300 L185 255 M110 156 L150 190 L185 255 M270 246 L300 150 M185 255 L270 246"/>
        <path class="fr-line" pathLength="1" d="M330 92 L300 150 M150 190 L210 140 M150 260 L110 156"/>
      </g>
      ${nodes}
      <g class="fr-scan" opacity=".5">
        <path d="M90 120 L340 120" stroke="currentColor" stroke-width="1" stroke-dasharray="3 6"/>
      </g>
      <path d="M84 342 L344 342" stroke="currentColor" stroke-opacity=".35"/>
      <path d="M84 336 L84 348 M344 336 L344 348" stroke="currentColor" stroke-opacity=".6"/>
      <text class="instrument-label" x="214" y="334" text-anchor="middle">Wheelbase</text>
      <text class="instrument-value" x="214" y="366" text-anchor="middle">1,445 MM</text>
      <text class="instrument-label" x="330" y="72" text-anchor="middle">Headstock</text>
      <text class="instrument-label" x="96" y="250" text-anchor="end">Pivot</text>
      <text class="instrument-label" x="238" y="322" text-anchor="middle">Cradle</text>
    </svg>`;
  },

  aero: () => `
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".7">
        <path class="ae-flow" pathLength="1" d="M18 148 C120 92 268 96 388 138"/>
        <path class="ae-flow" pathLength="1" d="M18 178 C126 122 270 128 390 168"/>
        <path class="ae-flow" pathLength="1" d="M18 208 C124 168 272 174 390 200"/>
        <path class="ae-flow" pathLength="1" d="M18 262 C126 286 268 292 390 272"/>
        <path class="ae-flow" pathLength="1" d="M18 292 C126 322 268 326 390 300"/>
      </g>
      <path class="ae-wing" pathLength="1" d="M42 246 C112 210 218 204 356 224 C258 238 144 246 42 246 Z"
        fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="2"/>
      <path d="M52 243 C130 214 226 210 332 224" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity=".65"/>
      <g class="ae-arrow" stroke="currentColor" stroke-width="1.4" fill="none" style="transform-origin:300px 120px">
        <path d="M300 96 L300 156"/>
        <path d="M292 146 L300 158 L308 146"/>
      </g>
      <text class="instrument-label" x="300" y="84" text-anchor="middle">Downforce</text>
      <text class="instrument-label" x="42" y="272" text-anchor="start">Carbon winglet</text>
      <text class="instrument-value" x="42" y="296" text-anchor="start">+30% LOAD</text>
      <text class="instrument-label" x="360" y="352" text-anchor="end">400 KM/H</text>
      <path d="M300 340 L360 340" stroke="currentColor" stroke-opacity=".5"/>
      <path d="M300 336 L300 344" stroke="currentColor" stroke-opacity=".5"/>
    </svg>`,

  brakes: () => {
    const holes = Array.from({ length: 24 }, (_, i) => {
      const [x, y] = polar(200, 200, 86, (360 / 24) * i);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="none" stroke="currentColor" stroke-opacity=".55"/>`;
    }).join("");
    return `
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g class="br-disc" style="transform-origin:200px 200px">
        <circle cx="200" cy="200" r="122" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="2"/>
        <circle cx="200" cy="200" r="112" fill="none" stroke="currentColor" stroke-opacity=".35"/>
        <circle cx="200" cy="200" r="64" fill="none" stroke="currentColor" stroke-opacity=".4"/>
        <circle cx="200" cy="200" r="30" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-opacity=".45"/>
        ${holes}
        <g stroke="currentColor" stroke-opacity=".3">${ticks(200, 200, 112, 118, 36)}</g>
        <path d="M200 138 L200 92 M200 262 L200 308 M138 200 L92 200 M262 200 L308 200" stroke="currentColor" stroke-opacity=".25"/>
      </g>
      <g class="br-caliper" style="transform-origin:312px 200px">
        <rect x="292" y="150" width="40" height="100" rx="9" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-opacity=".85" stroke-width="1.6"/>
        <rect x="300" y="164" width="24" height="72" rx="4" fill="none" stroke="currentColor" stroke-opacity=".4"/>
        <text x="312" y="196" text-anchor="middle" class="instrument-label" transform="rotate(90 312 196)">BREMBO</text>
        <circle cx="312" cy="164" r="2.5" fill="currentColor"/>
        <circle cx="312" cy="236" r="2.5" fill="currentColor"/>
      </g>
      <text class="instrument-label" x="200" y="356" text-anchor="middle">Stylema monobloc · 4 piston</text>
      <text class="instrument-value" x="200" y="378" text-anchor="middle">330 MM × 2</text>
      <text class="instrument-label" x="74" y="200" text-anchor="middle" transform="rotate(-90 74 200)">Cornering ABS</text>
    </svg>`;
  },

  electronics: () => {
    const nodes = Array.from({ length: 6 }, (_, i) => {
      const [x, y] = polar(200, 200, 116, -90 + i * 60);
      return `<g class="el-node" style="transform-box:view-box;transform-origin:${x.toFixed(1)}px ${y.toFixed(1)}px">
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="none" stroke="currentColor" stroke-opacity=".7"/>
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="currentColor"/>
      </g>`;
    }).join("");
    const hex = Array.from({ length: 6 }, (_, i) => polar(200, 200, 116, -90 + i * 60))
      .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(" ");
    return `
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g class="el-ring" style="transform-origin:200px 200px">
        <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-dasharray="2 10"/>
        <circle cx="200" cy="200" r="138" fill="none" stroke="currentColor" stroke-opacity=".12"/>
        ${ticks(200, 200, 142, 150, 48, 0, 360)}
      </g>
      <path class="el-axis" pathLength="1" d="${hex} Z" fill="currentColor" fill-opacity=".04" stroke="currentColor" stroke-opacity=".65" stroke-width="1.4"/>
      <path d="M200 84 L200 316 M84 200 L316 200" stroke="currentColor" stroke-opacity=".15" stroke-dasharray="3 7"/>
      ${nodes}
      <circle cx="200" cy="200" r="44" fill="none" stroke="currentColor" stroke-opacity=".5"/>
      <text x="200" y="196" text-anchor="middle" class="instrument-value">6 AXIS</text>
      <text x="200" y="214" text-anchor="middle" class="instrument-label">IMU</text>
      <text class="instrument-label" x="200" y="44" text-anchor="middle">Pitch · roll · yaw</text>
      <text class="instrument-label" x="200" y="364" text-anchor="middle">KTRC · KLCM · KEBC</text>
      <text class="instrument-value" x="200" y="384" text-anchor="middle">1,000 Hz</text>
    </svg>`;
  },

  suspension: () => {
    const coil = Array.from({ length: 11 }, (_, i) => {
      const y = 132 + i * 15;
      return `<path d="M166 ${y} L234 ${y + 7}" />`;
    }).join("");
    return `
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <rect x="176" y="56" width="48" height="168" rx="6" fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".55" stroke-width="1.4"/>
      <rect x="186" y="62" width="28" height="156" rx="3" fill="none" stroke="currentColor" stroke-opacity=".18"/>
      <path d="M154 56 L246 56 M154 48 L154 64 M246 48 L246 64" stroke="currentColor" stroke-opacity=".6"/>
      <g class="su-spring" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none" style="transform-origin:200px 120px">
        ${coil}
      </g>
      <g class="su-inner" style="transform-box:view-box;transform-origin:200px 224px">
        <rect x="184" y="218" width="32" height="110" rx="4" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-opacity=".7"/>
        <path d="M192 224 L192 322" stroke="currentColor" stroke-opacity=".3"/>
      </g>
      <circle cx="200" cy="342" r="16" fill="none" stroke="currentColor" stroke-opacity=".65" stroke-width="1.4"/>
      <circle cx="200" cy="342" r="4" fill="currentColor"/>
      <path d="M200 358 L200 372" stroke="currentColor" stroke-opacity=".4"/>
      <text class="instrument-label" x="278" y="76" text-anchor="start">KYB AOS-II</text>
      <text class="instrument-value" x="278" y="96" text-anchor="start">43 MM</text>
      <text class="instrument-label" x="278" y="300" text-anchor="start">Öhlins TTX36</text>
      <text class="instrument-value" x="278" y="320" text-anchor="start">REAR</text>
      <path d="M262 80 L244 80 M262 100 L244 100" stroke="currentColor" stroke-opacity=".4"/>
      <text class="instrument-label" x="200" y="388" text-anchor="middle">Compression · rebound · preload</text>
    </svg>`;
  },

  exhaust: () => {
    const pipes = [
      "M104 70 C104 150 138 210 188 252",
      "M152 62 C152 150 172 206 194 250",
      "M206 62 C206 150 226 206 208 250",
      "M254 70 C254 150 262 212 216 254",
    ];
    const flows = pipes
      .map((d, i) => `<path class="ex-flow" pathLength="1" d="${d}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-dasharray=".06 .14" stroke-dashoffset="${i * 0.05}"/>`)
      .join("");
    return `
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="9" stroke-linecap="round">
        ${pipes.map((d) => `<path d="${d}"/>`).join("")}
      </g>
      <g fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1">
        ${pipes.map((d) => `<path d="${d}"/>`).join("")}
      </g>
      ${flows}
      <path d="M188 252 C222 274 258 284 292 284 L330 284 C348 284 358 294 358 308 C358 322 348 332 330 332 L292 332 C250 332 218 318 196 292 Z"
        fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-opacity=".7" stroke-width="1.6"/>
      <ellipse class="ex-heat" cx="352" cy="308" rx="10" ry="24" fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-opacity=".6"/>
      <path d="M292 284 L292 332 M310 284 L310 332" stroke="currentColor" stroke-opacity=".2"/>
      <text class="instrument-label" x="104" y="54" text-anchor="middle">1</text>
      <text class="instrument-label" x="152" y="46" text-anchor="middle">2</text>
      <text class="instrument-label" x="206" y="46" text-anchor="middle">3</text>
      <text class="instrument-label" x="254" y="54" text-anchor="middle">4</text>
      <text class="instrument-label" x="200" y="374" text-anchor="middle">Titanium 4-into-1 · underslung</text>
      <text class="instrument-value" x="200" y="394" text-anchor="middle">TRACK SYSTEM</text>
    </svg>`;
  },
};

export function mountDemos() {
  document.querySelectorAll("[data-demo]").forEach((root) => {
    const name = root.dataset.demo;
    if (TEMPLATES[name]) root.innerHTML = TEMPLATES[name]();
  });
}

const cache = new Map();

function build(name, root) {
  const list = [];
  const q = (sel) => root.querySelectorAll(sel);

  if (name === "supercharger") {
    list.push(
      animate(q(".sc-impeller"), {
        rotate: 360,
        duration: 1800,
        ease: "linear",
        loop: true,
        autoplay: false,
      })
    );
    list.push(
      animate(q(".sc-inlet"), {
        rotate: -360,
        duration: 12000,
        ease: "linear",
        loop: true,
        autoplay: false,
      })
    );
  }

  if (name === "engine") {
    list.push(
      animate(q(".en-crank"), {
        rotate: 360,
        duration: 1680,
        ease: "linear",
        loop: true,
        autoplay: false,
      })
    );
    list.push(
      animate(q(".en-piston"), {
        translateY: [0, 30],
        duration: 420,
        ease: "inOut(2)",
        loop: true,
        alternate: true,
        delay: stagger(105),
        autoplay: false,
      })
    );
    list.push(
      animate(q(".en-spark"), {
        opacity: [0, 1, 0],
        duration: 420,
        ease: "out(2)",
        loop: true,
        delay: stagger(105),
        autoplay: false,
      })
    );
  }

  if (name === "frame") {
    list.push(
      animate(q(".fr-line"), {
        strokeDashoffset: [1, 0],
        duration: 900,
        ease: "inOut(3)",
        delay: stagger(70),
        autoplay: false,
      })
    );
    list.push(
      animate(q(".fr-node"), {
        scale: [0, 1],
        duration: 420,
        ease: "out(3)",
        delay: stagger(55, { start: 300 }),
        autoplay: false,
      })
    );
    list.push(
      animate(q(".fr-scan"), {
        translateY: [0, 190],
        opacity: [0, 0.6, 0],
        duration: 2600,
        ease: "inOut(2)",
        loop: true,
        autoplay: false,
      })
    );
  }

  if (name === "aero") {
    list.push(
      animate(q(".ae-wing"), {
        strokeDashoffset: [1, 0],
        duration: 1100,
        ease: "inOut(3)",
        autoplay: false,
      })
    );
    list.push(
      animate(q(".ae-flow"), {
        strokeDashoffset: [0, -0.6],
        duration: 1500,
        ease: "linear",
        loop: true,
        delay: stagger(110),
        autoplay: false,
      })
    );
    list.push(
      animate(q(".ae-arrow"), {
        translateY: [0, 10],
        opacity: [0.5, 1],
        duration: 900,
        ease: "inOut(2)",
        loop: true,
        alternate: true,
        autoplay: false,
      })
    );
  }

  if (name === "brakes") {
    list.push(
      animate(q(".br-disc"), {
        rotate: 360,
        duration: 14000,
        ease: "linear",
        loop: true,
        autoplay: false,
      })
    );
    list.push(
      animate(q(".br-caliper"), {
        scale: [1, 1.035],
        duration: 800,
        ease: "inOut(2)",
        loop: true,
        alternate: true,
        autoplay: false,
      })
    );
  }

  if (name === "electronics") {
    list.push(
      animate(q(".el-ring"), {
        rotate: 360,
        duration: 24000,
        ease: "linear",
        loop: true,
        autoplay: false,
      })
    );
    list.push(
      animate(q(".el-node"), {
        scale: [0.75, 1.25],
        opacity: [0.5, 1],
        duration: 900,
        ease: "inOut(2)",
        loop: true,
        alternate: true,
        delay: stagger(140),
        autoplay: false,
      })
    );
    list.push(
      animate(q(".el-axis"), {
        strokeDashoffset: [1, 0],
        duration: 1200,
        ease: "inOut(3)",
        autoplay: false,
      })
    );
  }

  if (name === "suspension") {
    list.push(
      animate(q(".su-spring"), {
        scaleY: [1, 0.8],
        duration: 700,
        ease: "inOut(2)",
        loop: true,
        alternate: true,
        autoplay: false,
      })
    );
    list.push(
      animate(q(".su-inner"), {
        translateY: [0, 22],
        duration: 700,
        ease: "inOut(2)",
        loop: true,
        alternate: true,
        autoplay: false,
      })
    );
  }

  if (name === "exhaust") {
    list.push(
      animate(q(".ex-flow"), {
        strokeDashoffset: [0, -0.8],
        duration: 1100,
        ease: "linear",
        loop: true,
        delay: stagger(90),
        autoplay: false,
      })
    );
    list.push(
      animate(q(".ex-heat"), {
        opacity: [0.2, 0.7],
        scale: [1, 1.15],
        duration: 600,
        ease: "inOut(2)",
        loop: true,
        alternate: true,
        autoplay: false,
      })
    );
  }

  return list;
}

export function playDemo(name) {
  const root = document.querySelector(`[data-demo="${name}"]`);
  if (!root) return;
  if (!cache.has(name)) cache.set(name, build(name, root));
  cache.get(name).forEach((a) => a.play());
}

export function pauseDemo(name) {
  const list = cache.get(name);
  if (list) list.forEach((a) => a.pause());
}

/* A tiny blueprint generator reused by the falling plate band. */
const plateArt = {
  impeller: `<circle cx="80" cy="50" r="34" fill="none" stroke="currentColor"/><circle cx="80" cy="50" r="9" fill="none" stroke="currentColor"/>${Array.from({ length: 9 }, (_, i) => `<path d="M80 50 L${(80 + Math.cos((i / 9) * Math.PI * 2) * 32).toFixed(1)} ${(50 + Math.sin((i / 9) * Math.PI * 2) * 32).toFixed(1)}" stroke="currentColor" opacity=".6"/>`).join("")}`,
  gear: `<circle cx="80" cy="50" r="26" fill="none" stroke="currentColor"/><circle cx="80" cy="50" r="9" fill="none" stroke="currentColor"/>${Array.from({ length: 16 }, (_, i) => `<path d="M80 24 L80 16" transform="rotate(${i * 22.5} 80 50)" stroke="currentColor"/>`).join("")}`,
  piston: `<rect x="62" y="22" width="36" height="38" rx="2" fill="none" stroke="currentColor"/><path d="M62 32 L98 32 M62 40 L98 40" stroke="currentColor" opacity=".6"/><path d="M80 60 L80 84" stroke="currentColor"/><circle cx="80" cy="84" r="6" fill="none" stroke="currentColor"/>`,
  spring: `<path d="M62 18 L98 18 M62 82 L98 82" stroke="currentColor"/>${Array.from({ length: 8 }, (_, i) => `<path d="M62 ${22 + i * 7} L98 ${28 + i * 7}" stroke="currentColor" opacity=".7"/>`).join("")}`,
  wing: `<path d="M18 58 C50 38 112 36 142 48 C108 58 56 62 18 58 Z" fill="none" stroke="currentColor"/><path d="M18 34 C56 22 110 24 142 34" fill="none" stroke="currentColor" opacity=".4"/><path d="M18 78 C56 88 110 86 142 76" fill="none" stroke="currentColor" opacity=".4"/>`,
  disc: `<circle cx="80" cy="50" r="32" fill="none" stroke="currentColor"/><circle cx="80" cy="50" r="22" fill="none" stroke="currentColor" opacity=".6"/><circle cx="80" cy="50" r="6" fill="none" stroke="currentColor"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${(80 + Math.cos((i / 10) * Math.PI * 2) * 27).toFixed(1)}" cy="${(50 + Math.sin((i / 10) * Math.PI * 2) * 27).toFixed(1)}" r="2" fill="none" stroke="currentColor" opacity=".7"/>`).join("")}`,
  trellis: `<path d="M132 20 L112 46 L96 78 L66 88 L40 70 L30 40 L60 32 L112 46 M96 78 L72 64 L66 88 M72 64 L40 70 M112 46 L96 78" fill="none" stroke="currentColor" stroke-linejoin="round"/>`,
  exhaust: `<path d="M46 16 C46 44 58 66 82 78 M64 14 C64 44 72 66 84 78 M92 14 C92 44 86 66 86 78 M110 16 C110 44 100 68 88 78" fill="none" stroke="currentColor"/><rect x="82" y="74" width="46" height="16" rx="8" fill="none" stroke="currentColor"/>`,
};

export function plateSVG(kind) {
  return `<svg viewBox="0 0 160 100" aria-hidden="true">${plateArt[kind] || plateArt.gear}</svg>`;
}

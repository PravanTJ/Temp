/* ============================================================
   plates.js — the falling blueprint band behind #anatomy.
   Four columns, duplicated for a seamless vertical drift.
   ============================================================ */

import { plateSVG } from "./demos.js";

const COLUMNS = [
  { dir: "up", items: ["impeller", "trellis", "wing", "spring"] },
  { dir: "down", items: ["disc", "piston", "exhaust", "gear"] },
  { dir: "up", items: ["wing", "gear", "impeller", "trellis"] },
  { dir: "down", items: ["spring", "exhaust", "disc", "piston"] },
];

const LABELS = {
  impeller: "SC / Impeller",
  gear: "Gear / 6-speed",
  piston: "Piston / Forged",
  spring: "Fork / 43 mm",
  wing: "Winglet / Carbon",
  disc: "Disc / 330 mm",
  trellis: "Frame / Trellis",
  exhaust: "Header / Titanium",
};

export function initPlates() {
  const band = document.getElementById("anatomy-band");
  if (!band) return;

  band.innerHTML = COLUMNS.map((col, ci) => {
    const set = col.items
      .map(
        (kind) => `
        <div class="plate">
          ${plateSVG(kind)}
          <span>${LABELS[kind] || kind}</span>
        </div>`
      )
      .join("");
    return `<div class="anatomy-col${col.dir === "down" ? " is-down" : ""}" style="--drift:${52 + ci * 9}s">${set}${set}</div>`;
  }).join("");
}

const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "final");
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
  await page.goto("http://localhost:5173/", { waitUntil: "networkidle2", timeout: 60000 });
  await sleep(2200);

  const shot = async (n) => {
    await page.screenshot({ path: path.join(OUT, n) });
    console.log("shot", n);
  };
  const go = async (sel, off = 0) => {
    await page.evaluate((s, o) => {
      const el = document.querySelector(s);
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + o, behavior: "instant" });
    }, sel, off);
    await sleep(1000);
  };

  await shot("01-hero.png");
  await go("#mass");
  await shot("02-mass.png");
  await go("#partners");
  await shot("03-partners.png");
  await go("#anatomy");
  await shot("04-anatomy.png");
  await go("#acquire");
  await shot("05-acquire.png");

  const tTop = await page.evaluate(() => document.getElementById("telemetry").offsetTop);
  await page.evaluate((t) => window.scrollTo({ top: t + innerHeight * 2.4, behavior: "instant" }), tTop);
  await sleep(2400);
  await shot("06-telemetry.png");

  // walk every feature chapter, verify demo + card
  const features = await page.evaluate(() =>
    [...document.querySelectorAll(".feature-section[data-chapter]")].map((el) => ({
      id: el.id,
      top: el.offsetTop,
      chapter: el.dataset.chapter,
      label: el.dataset.label,
    }))
  );
  const rows = [];
  for (let i = 0; i < features.length; i++) {
    await page.evaluate((t) => window.scrollTo({ top: t, behavior: "instant" }), features[i].top + 40);
    await sleep(750);
    const row = await page.evaluate((idx) => {
      const el = document.querySelectorAll(".feature-section[data-chapter]")[idx];
      const svg = el.querySelector("[data-demo] svg");
      return {
        chapter: el.dataset.chapter,
        active: el.classList.contains("is-in-view"),
        demo: !!svg,
        demoChildren: svg ? svg.children.length : 0,
        cardName: document.getElementById("chapter-name")?.textContent,
        cardValue: document.getElementById("chapter-value")?.textContent,
        hud: document.querySelector(".hud-index")?.textContent,
      };
    }, i);
    rows.push(row);
  }
  console.log("FEATURES", JSON.stringify(rows, null, 1));
  await page.evaluate((t) => window.scrollTo({ top: t, behavior: "instant" }), features[7].top + 40);
  await sleep(900);
  await shot("07-feature-exhaust.png");

  await go("#site-footer");
  await shot("08-footer.png");

  await page.setViewport({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(1300);
  await shot("09-mobile-hero.png");
  await page.evaluate(() => window.scrollTo({ top: document.getElementById("mass").offsetTop, behavior: "instant" }));
  await sleep(900);
  await shot("10-mobile-mass.png");
  await page.evaluate(() => window.scrollTo({ top: document.getElementById("partners").offsetTop, behavior: "instant" }));
  await sleep(900);
  await shot("11-mobile-partners.png");
  await page.evaluate(() => window.scrollTo({ top: document.getElementById("acquire").offsetTop, behavior: "instant" }));
  await sleep(900);
  await shot("12-mobile-acquire.png");

  const mobile = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: innerWidth,
    header: (() => { const r = document.getElementById("site-header").getBoundingClientRect(); return { top: r.top, height: r.height }; })(),
    subNav: getComputedStyle(document.querySelector(".sub-nav")).display,
    bodyHeight: document.body.scrollHeight,
  }));
  console.log("MOBILE", JSON.stringify(mobile));
  console.log("ERRORS", JSON.stringify(errors, null, 1));
  await browser.close();
})();

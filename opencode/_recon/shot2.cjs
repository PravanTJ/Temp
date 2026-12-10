const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "shots2");
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push("PAGEERROR: " + err.message));

  await page.goto("http://localhost:5173/", { waitUntil: "networkidle2", timeout: 60000 });
  await sleep(2600);

  const shot = async (name) => {
    await page.screenshot({ path: path.join(OUT, name) });
    console.log("shot:", name);
  };

  const go = async (sel, offset = 0) => {
    await page.evaluate(
      (s, o) => {
        const el = document.querySelector(s);
        if (!el) return;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + o, behavior: "instant" });
      },
      sel,
      offset
    );
    await sleep(1000);
  };

  const sections = await page.evaluate(() =>
    ["intro", "toolbox", "features", "mass", "partners", "telemetry", "anatomy", "acquire", "site-footer"].map((id) => {
      const el = document.getElementById(id);
      return { id, top: el?.offsetTop, height: el?.offsetHeight };
    })
  );
  console.log("SECTIONS", JSON.stringify(sections, null, 1));

  const chrome = await page.evaluate(() => ({
    subNav: getComputedStyle(document.querySelector(".sub-nav")).opacity,
    bodyClass: document.body.className,
  }));
  console.log("CHROME@HERO", JSON.stringify(chrome));
  await shot("01-hero.png");

  await go("#toolbox", 40);
  await shot("02-toolbox.png");

  await page.evaluate(() => {
    const t = document.getElementById("throttle");
    t.value = "100";
    t.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await sleep(3000);
  const dash = await page.evaluate(() => ({
    rpm: document.getElementById("ro-rpm")?.textContent,
    speed: document.getElementById("ro-speed")?.textContent,
    boost: document.getElementById("ro-boost")?.textContent,
    power: document.getElementById("ro-power")?.textContent,
    gauge: document.getElementById("gauge-value")?.textContent,
    mode: document.getElementById("mode-out")?.textContent,
  }));
  console.log("DASH", JSON.stringify(dash));
  await shot("03-toolbox-revved.png");

  await go("#mass", 0);
  const mass = await page.evaluate(() => ({
    overLight: document.body.classList.contains("over-light"),
    hud: document.querySelector(".hud-index")?.textContent + " " + document.querySelector(".hud-name")?.textContent,
    top: document.getElementById("mass")?.offsetTop,
    height: document.getElementById("mass")?.offsetHeight,
  }));
  console.log("MASS", JSON.stringify(mass));
  await shot("04-mass.png");

  await go("#partners", 0);
  await shot("05-partners.png");

  await go("#anatomy", 0);
  await shot("06-anatomy.png");

  await go("#acquire", 0);
  await shot("07-acquire.png");

  const telTop = await page.evaluate(() => document.getElementById("telemetry").offsetTop);
  await page.evaluate((t) => window.scrollTo({ top: t + window.innerHeight * 2.4, behavior: "instant" }), telTop);
  await sleep(2400);
  const tel = await page.evaluate(() => ({
    speed: document.getElementById("telemetry-speed")?.textContent,
    gear: document.getElementById("telemetry-gear")?.textContent,
    hud: document.querySelector(".hud-index")?.textContent + " " + document.querySelector(".hud-name")?.textContent,
    topLine: document.querySelector(".telemetry-top")?.getBoundingClientRect().top,
    hudBox: document.getElementById("chapter-hud")?.getBoundingClientRect(),
  }));
  console.log("TELEMETRY", JSON.stringify(tel));
  await shot("08-telemetry.png");

  await go("#feature-supercharger", 0);
  await shot("09-feature.png");

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(1200);
  await shot("10-hero-back.png");

  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(1400);
  await shot("11-mobile-hero.png");

  const mobile = await page.evaluate(() => {
    const pick = (s) => {
      const el = document.querySelector(s);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) };
    };
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      bike: pick("#hero-bike"),
      headline: pick("#intro h2"),
      cta: pick("#intro .cluster"),
      heroBottom: pick(".hero-bottom"),
      footer: pick(".hero-partner-list"),
    };
  });
  console.log("MOBILE", JSON.stringify(mobile, null, 1));

  await go("#mass", 0);
  await shot("12-mobile-mass.png");
  await go("#anatomy", 0);
  await shot("13-mobile-anatomy.png");

  console.log("ERRORS", JSON.stringify(errors, null, 1));
  await browser.close();
})();

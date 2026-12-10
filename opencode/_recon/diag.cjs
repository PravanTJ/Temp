const puppeteer = require("puppeteer");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("http://localhost:5173/", { waitUntil: "networkidle2", timeout: 60000 });
  await sleep(2200);

  const probe = () =>
    page.evaluate(() => {
      const cs = (sel, prop) => {
        const el = document.querySelector(sel);
        return el ? getComputedStyle(el).getPropertyValue(prop).trim() : null;
      };
      return {
        scrollY: Math.round(scrollY),
        section: document.body.dataset.section,
        classes: document.body.className,
        active: [...document.querySelectorAll(".main-nav-link.is-active")].map((a) => a.textContent.trim()),
        headerBg: cs("#site-header", "background-color"),
        headerBackdrop: cs("#site-header", "backdrop-filter"),
        logoColor: cs(".logo-mark", "color"),
        brandColor: cs(".logo-type b", "color"),
        navColor: cs(".main-nav-link", "color"),
        metaColor: cs(".header-meta", "color"),
        hud: document.querySelector(".hud-index")?.textContent + " " + document.querySelector(".hud-name")?.textContent,
      };
    });

  console.log("HERO", JSON.stringify(await probe(), null, 1));

  await page.evaluate(() => window.scrollTo({ top: document.getElementById("mass").offsetTop + 10, behavior: "instant" }));
  await sleep(900);
  console.log("MASS", JSON.stringify(await probe(), null, 1));

  await page.evaluate(() => window.scrollTo({ top: document.getElementById("partners").offsetTop, behavior: "instant" }));
  await sleep(700);
  console.log("PARTNERS", JSON.stringify(await probe(), null, 1));

  // crop headers for visual check
  await page.evaluate(() => window.scrollTo({ top: document.getElementById("mass").offsetTop + 10, behavior: "instant" }));
  await sleep(500);
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.screenshot({ path: "_recon/final/header-mass@2x.png", clip: { x: 0, y: 0, width: 1440, height: 100 } });

  await browser.close();
})();

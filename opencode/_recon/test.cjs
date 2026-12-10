const puppeteer = require("puppeteer");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const errors = [];
  const failed = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
  page.on("requestfailed", (r) => failed.push(r.url()));

  await page.goto("http://localhost:5173/", { waitUntil: "networkidle2", timeout: 60000 });
  await sleep(2000);

  await page.evaluate(() => {
    const el = document.getElementById("toolbox");
    window.scrollTo({ top: el.offsetTop - 40, behavior: "instant" });
  });
  await sleep(800);

  const read = () =>
    page.evaluate(() => ({
      rpm: document.getElementById("ro-rpm")?.textContent,
      speed: document.getElementById("ro-speed")?.textContent,
      boost: document.getElementById("ro-boost")?.textContent,
      power: document.getElementById("ro-power")?.textContent,
      gauge: document.getElementById("gauge-value")?.textContent,
      gear: document.getElementById("gauge-gear")?.textContent,
      throttle: document.getElementById("throttle-out")?.textContent,
      needle: document.getElementById("gauge-needle")?.style.transform,
      mode: document.getElementById("mode-out")?.textContent,
      section: document.body.dataset.section,
      subNav: getComputedStyle(document.querySelector(".sub-nav")).opacity,
    }));

  await page.evaluate(() => {
    const t = document.getElementById("throttle");
    t.value = "100";
    t.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await sleep(2600);
  console.log("FULL", JSON.stringify(await read()));

  await page.evaluate(() => {
    const t = document.getElementById("throttle");
    t.value = "0";
    t.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await sleep(1600);
  console.log("IDLE", JSON.stringify(await read()));

  await page.click('[data-mode="race"]');
  await page.evaluate(() => {
    const t = document.getElementById("throttle");
    t.value = "100";
    t.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await sleep(2200);
  console.log("RACE", JSON.stringify(await read()));

  await page.evaluate(() => {
    const t = document.getElementById("throttle");
    t.value = "0";
    t.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await sleep(1200);

  const revBtn = await page.$("#rev");
  const box = await revBtn.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await sleep(1800);
  console.log("REV HELD", JSON.stringify(await read()));
  await page.mouse.up();
  await sleep(1200);
  console.log("REV RELEASED", JSON.stringify(await read()));

  await page.click("#sound-toggle");
  await sleep(400);
  console.log(
    "SOUND",
    JSON.stringify(await page.evaluate(() => ({
      pressed: document.getElementById("sound-toggle")?.getAttribute("aria-pressed"),
      label: document.getElementById("sound-toggle")?.textContent.trim(),
    })))
  );

  await page.evaluate(() => {
    const el = document.getElementById("mass");
    window.scrollTo({ top: el.offsetTop, behavior: "instant" });
  });
  await sleep(900);
  console.log(
    "MASS STATE",
    JSON.stringify(await page.evaluate(() => ({
      section: document.body.dataset.section,
      overLight: document.body.classList.contains("over-light"),
      hud: document.querySelector(".hud-index")?.textContent + " " + document.querySelector(".hud-name")?.textContent,
      subNav: getComputedStyle(document.querySelector(".sub-nav")).opacity,
    })))
  );

  await page.evaluate(() => {
    const el = document.getElementById("partners");
    window.scrollTo({ top: el.offsetTop, behavior: "instant" });
  });
  await sleep(900);
  console.log(
    "PARTNERS STATE",
    JSON.stringify(await page.evaluate(() => ({
      overLight: document.body.classList.contains("over-light"),
      h2: document.querySelector("#partners h2")?.getBoundingClientRect().height,
      h2width: document.querySelector("#partners .section-text")?.getBoundingClientRect().width,
    })))
  );

  await page.evaluate(() => {
    const el = document.getElementById("acquire");
    window.scrollTo({ top: el.offsetTop, behavior: "instant" });
  });
  await sleep(900);
  console.log(
    "ACQUIRE",
    JSON.stringify(await page.evaluate(() => {
      const r = document.querySelector(".acquire-card").getBoundingClientRect();
      const f = document.querySelector(".acquire-fine").getBoundingClientRect();
      return { card: { top: Math.round(r.top), bottom: Math.round(r.bottom), height: Math.round(r.height) }, fineBottom: Math.round(f.bottom) };
    }))
  );

  console.log("ERRORS", JSON.stringify(errors, null, 1));
  console.log("FAILED REQ", JSON.stringify([...new Set(failed)], null, 1));
  await page.screenshot({ path: "_recon/shots2/14-acquire-fixed.png" });
  await browser.close();
})();

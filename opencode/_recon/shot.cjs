const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "shots");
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
  const logs = [];
  page.on("console", (msg) => {
    logs.push(`[${msg.type()}] ${msg.text()}`);
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push("PAGEERROR: " + err.message));
  page.on("requestfailed", (req) => {
    if (!req.url().includes("fonts.gstatic")) errors.push("REQFAIL: " + req.url() + " " + req.failure()?.errorText);
  });

  await page.goto("http://localhost:5173/", { waitUntil: "networkidle2", timeout: 60000 });
  await sleep(2600);

  const shot = async (name) => {
    await page.screenshot({ path: path.join(OUT, name), captureBeyondViewport: false });
    console.log("shot:", name);
  };

  const scrollTo = async (selector, extra = 0) => {
    await page.evaluate(
      (sel, ex) => {
        const el = document.querySelector(sel);
        if (!el) return;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + ex, behavior: "instant" });
      },
      selector,
      extra
    );
    await sleep(900);
  };

  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    bodyHeight: document.body.scrollHeight,
    fonts: document.fonts ? document.fonts.status : "n/a",
    heroSvg: !!document.querySelector("#hero-bike svg"),
    ringsSvg: !!document.querySelector("#hero-rings svg"),
    demos: document.querySelectorAll("[data-demo] svg").length,
    plates: document.querySelectorAll(".plate").length,
    gauge: !!document.querySelector("#dash-gauge #gauge-needle"),
    heroBikeBox: document.querySelector("#hero-bike")?.getBoundingClientRect(),
  }));
  console.log("METRICS", JSON.stringify(metrics, null, 2));

  await shot("01-hero.png");

  await scrollTo("#toolbox", -60);
  await shot("02-toolbox.png");

  // interact with throttle
  await page.evaluate(() => {
    const t = document.getElementById("throttle");
    t.value = "100";
    t.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await sleep(1400);
  const dash = await page.evaluate(() => ({
    rpm: document.getElementById("ro-rpm")?.textContent,
    speed: document.getElementById("ro-speed")?.textContent,
    boost: document.getElementById("ro-boost")?.textContent,
    power: document.getElementById("ro-power")?.textContent,
    gauge: document.getElementById("gauge-value")?.textContent,
    needle: document.getElementById("gauge-needle")?.style.transform,
    cardHidden: document.getElementById("chapter-card")?.classList.contains("is-hidden"),
  }));
  console.log("DASH", JSON.stringify(dash));
  await shot("03-toolbox-revved.png");

  await scrollTo("#feature-supercharger", 0);
  await sleep(600);
  await shot("04-feature-supercharger.png");

  await scrollTo("#feature-frame", 0);
  await sleep(800);
  await shot("05-feature-frame.png");

  await scrollTo("#feature-electronics", 0);
  await sleep(800);
  await shot("06-feature-electronics.png");

  await scrollTo("#mass", 80);
  await sleep(1200);
  const mass = await page.evaluate(() => ({
    total: document.getElementById("mass-total")?.textContent,
    bars: [...document.querySelectorAll(".mass-bar")].map((b) => getComputedStyle(b).width),
  }));
  console.log("MASS", JSON.stringify(mass));
  await shot("07-mass.png");

  await scrollTo("#partners", 0);
  await shot("08-partners.png");

  const telemetryTop = await page.evaluate(() => {
    const el = document.getElementById("telemetry");
    return el.offsetTop;
  });
  await page.evaluate((top) => window.scrollTo({ top: top + window.innerHeight * 2.2, behavior: "instant" }), telemetryTop);
  await sleep(2200);
  const tel = await page.evaluate(() => ({
    speed: document.getElementById("telemetry-speed")?.textContent,
    gear: document.getElementById("telemetry-gear")?.textContent,
    rpm: document.getElementById("telemetry-rpm")?.textContent,
    boost: document.getElementById("telemetry-boost")?.textContent,
    power: document.getElementById("telemetry-power")?.textContent,
  }));
  console.log("TELEMETRY", JSON.stringify(tel));
  await shot("09-telemetry.png");

  await scrollTo("#anatomy", 100);
  await sleep(1000);
  await shot("10-anatomy.png");

  await scrollTo("#acquire", 80);
  await sleep(1000);
  await shot("11-acquire.png");

  await scrollTo("#site-footer", 0);
  await sleep(600);
  await shot("12-footer.png");

  // mobile pass
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(1600);
  await shot("13-mobile-hero.png");
  const mobile = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    heroBike: document.querySelector("#hero-bike")?.getBoundingClientRect(),
    headline: document.querySelector("#intro h2")?.getBoundingClientRect(),
    header: document.querySelector("#site-header-content")?.getBoundingClientRect(),
  }));
  console.log("MOBILE", JSON.stringify(mobile, null, 2));

  await page.evaluate(() => {
    const el = document.querySelector("#feature-supercharger");
    window.scrollTo({ top: el.offsetTop, behavior: "instant" });
  });
  await sleep(1200);
  await shot("14-mobile-feature.png");

  console.log("ERRORS", JSON.stringify(errors, null, 2));
  console.log("LOG COUNT", logs.length);
  await browser.close();
})();

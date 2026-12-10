/* ============================================================
   scroll.js — the document's nervous system.
   Header state, chapter HUD, fixed sub-nav, reveals, mass chart
   and the feature observers that drive the system diagrams.
   ============================================================ */

import { animate, stagger, utils } from "animejs";
import { playDemo, pauseDemo } from "./demos.js";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const HUD = {
  intro: ["00", "Overview"],
  toolbox: ["02", "Instrument"],
  features: ["03", "Systems"],
  mass: ["09", "Mass"],
  partners: ["10", "Bench"],
  telemetry: ["RUN", "Telemetry"],
  anatomy: ["11", "Anatomy"],
  acquire: ["12", "Acquire"],
};

const NAV = {
  intro: "intro",
  toolbox: "toolbox",
  features: "features",
  mass: "features",
  partners: "features",
  telemetry: "telemetry",
  anatomy: "features",
  acquire: "acquire",
};

export function initScroll() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- header ---------- */
  const header = document.getElementById("site-header");
  const onHeader = () => header && header.classList.toggle("is-scrolled", window.scrollY > 18);
  window.addEventListener("scroll", onHeader, { passive: true });
  onHeader();

  /* ---------- chrome state (sub-nav, light-band HUD) ---------- */
  const massSection = document.getElementById("mass");
  const onChrome = () => {
    const pastHero = window.scrollY > window.innerHeight * 0.55;
    document.body.classList.toggle("is-past-hero", pastHero);

    if (!massSection) return;
    const rect = massSection.getBoundingClientRect();
    const line = (header?.offsetHeight || 80) + 18;
    document.body.classList.toggle("over-light", rect.top < line && rect.bottom > line);
  };
  window.addEventListener("scroll", onChrome, { passive: true });
  window.addEventListener("resize", onChrome, { passive: true });
  onChrome();

  /* ---------- mobile menu ---------- */
  const toggle = document.getElementById("toggle-site-menu");
  const menu = document.getElementById("site-menu");
  const setMenu = (open) => {
    document.body.classList.toggle("site-menu-open", open);
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    const use = toggle.querySelector("use");
    if (use) use.setAttribute("href", open ? "#icon-close" : "#icon-menu");
  };
  if (toggle) {
    toggle.addEventListener("click", () =>
      setMenu(!document.body.classList.contains("site-menu-open"))
    );
  }
  if (menu) {
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
  document.addEventListener("pointerdown", (e) => {
    if (!document.body.classList.contains("site-menu-open")) return;
    if (menu && !menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });

  /* ---------- HUD + nav ---------- */
  const hud = document.getElementById("chapter-hud");
  const hudIndex = hud?.querySelector(".hud-index");
  const hudName = hud?.querySelector(".hud-name");

  const setHud = (index, name) => {
    if (!hudIndex || !hudName) return;
    if (hudIndex.textContent !== index) hudIndex.textContent = index;
    if (hudName.textContent !== name) hudName.textContent = name;
  };

  const setNav = (name) => {
    document.querySelectorAll("[data-nav]").forEach((a) => {
      a.classList.toggle("is-active", a.dataset.nav === name);
    });
  };

  const sectionIds = ["intro", "toolbox", "features", "mass", "partners", "telemetry", "anatomy", "acquire"];
  const sectionIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        document.body.dataset.section = id;
        const [index, name] = HUD[id] || ["—", id];
        setHud(index, name);
        setNav(NAV[id] || id);
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) sectionIO.observe(el);
  });

  /* ---------- reveals ---------- */
  const revealIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealIO.unobserve(entry.target);
        if (reduce) {
          utils.set(entry.target, { opacity: 1, translateY: 0 });
          return;
        }
        animate(entry.target, {
          opacity: [0, 1],
          translateY: [26, 0],
          duration: 900,
          ease: "out(3)",
        });
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => revealIO.observe(el));

  /* ---------- mass chart ---------- */
  const mass = document.getElementById("mass");
  if (mass) {
    const massIO = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        massIO.disconnect();
        const bars = document.querySelectorAll(".mass-bar");
        const total = document.getElementById("mass-total");

        if (reduce) {
          bars.forEach((b) => (b.style.width = b.style.getPropertyValue("--w")));
          if (total) total.textContent = "216";
          return;
        }

        animate(bars, {
          width: (el) => el.style.getPropertyValue("--w") || "0%",
          duration: 1100,
          delay: stagger(65),
          ease: "out(3)",
        });

        if (total) {
          const counter = { v: 0 };
          animate(counter, {
            v: 216,
            duration: 1500,
            ease: "out(3)",
            onUpdate: () => {
              total.textContent = String(Math.round(counter.v));
            },
          });
        }
      },
      { threshold: 0.2 }
    );
    massIO.observe(mass);
  }

  /* ---------- feature chapters ---------- */
  const features = [...document.querySelectorAll(".feature-section[data-chapter]")];
  const chapterCard = document.getElementById("chapter-card");
  const chapterIndex = document.getElementById("chapter-index");
  const chapterName = document.getElementById("chapter-name");
  const chapterValue = document.getElementById("chapter-value");
  const chapterUnit = document.getElementById("chapter-unit");
  const chapterNote = document.getElementById("chapter-note");
  const chapterBars = document.getElementById("chapter-bars");

  if (chapterBars) {
    chapterBars.innerHTML = features.map(() => "<i></i>").join("");
  }
  chapterCard?.classList.add("is-hidden");

  let activeFeature = null;

  const showChapter = (el, index) => {
    if (!chapterCard) return;
    chapterCard.classList.remove("is-hidden");
    if (chapterIndex) chapterIndex.textContent = String(index).padStart(2, "0");
    if (chapterName) chapterName.textContent = el.dataset.label || "";
    if (chapterValue) chapterValue.textContent = el.dataset.value || "";
    if (chapterUnit) chapterUnit.textContent = el.dataset.unit || "";
    if (chapterNote) chapterNote.textContent = el.dataset.note || "";
    const count = Number(el.dataset.bars || index);
    if (chapterBars) {
      [...chapterBars.children].forEach((bar, i) => bar.classList.toggle("on", i < count));
    }
  };

  const activate = (el) => {
    activeFeature = el;
    el.classList.add("is-in-view");
    const index = features.indexOf(el) + 1;
    setHud(String(index).padStart(2, "0"), el.dataset.label || "");
    setNav("features");
    showChapter(el, index);
    playDemo(el.dataset.chapter);

    if (!reduce && !el.dataset.seen) {
      el.dataset.seen = "1";
      animate(
        el.querySelectorAll(".feature-index, .section-text h2, .section-text > p, .feature-links li"),
        {
          opacity: [0, 1],
          translateY: [18, 0],
          duration: 700,
          delay: stagger(55),
          ease: "out(3)",
        }
      );
    }
  };

  const deactivate = (el) => {
    el.classList.remove("is-in-view");
    pauseDemo(el.dataset.chapter);
    if (activeFeature === el) activeFeature = null;
    queueMicrotask(() => {
      if (!document.querySelector(".feature-section.is-in-view") && chapterCard) {
        chapterCard.classList.add("is-hidden");
      }
    });
  };

  if (features.length) {
    if (!reduce) {
      features.forEach((el) => {
        utils.set(el.querySelectorAll(".feature-index, .section-text h2, .section-text > p, .feature-links li"), {
          opacity: 0,
        });
      });
    }

    const chapterIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) activate(entry.target);
          else deactivate(entry.target);
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );
    features.forEach((el) => chapterIO.observe(el));
  }

  /* ---------- chapter progress ---------- */
  const updateChapterProgress = () => {
    if (!hud) return;
    if (!activeFeature) {
      hud.style.setProperty("--chapter-progress", "0");
      return;
    }
    const rect = activeFeature.getBoundingClientRect();
    const p = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1);
    hud.style.setProperty("--chapter-progress", p.toFixed(3));
  };

  /* ---------- scroll bar ---------- */
  const bar = document.getElementById("scroll-bar");
  const cursor = document.getElementById("scroll-cursor");
  const ghost = document.getElementById("scroll-cursor-ghost");
  let barWidth = 0;
  let cursorWidth = 3;
  let targetX = 0;
  let ghostX = 0;

  const measureBar = () => {
    if (!bar) return;
    barWidth = bar.clientWidth;
    cursorWidth = cursor?.offsetWidth || 3;
  };

  const updateBar = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
    targetX = p * Math.max(0, barWidth - cursorWidth);
    bar?.setAttribute("aria-valuenow", String(Math.round(p * 100)));
    updateChapterProgress();
  };

  const tick = () => {
    ghostX += (targetX - ghostX) * 0.075;
    if (cursor) cursor.style.transform = `translateX(${targetX.toFixed(2)}px)`;
    if (ghost) ghost.style.transform = `translateX(${ghostX.toFixed(2)}px)`;
    requestAnimationFrame(tick);
  };

  if (bar && cursor) {
    measureBar();
    updateBar();
    tick();
    window.addEventListener("resize", () => {
      measureBar();
      updateBar();
    }, { passive: true });
    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("load", () => {
      measureBar();
      updateBar();
    });
  }

  updateChapterProgress();
}

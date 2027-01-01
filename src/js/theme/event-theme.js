import { eventTheme } from "./event-theme-data.js";

(() => {
  const app = window.WWEApp;
  if (!app) return;

  const root = document.documentElement;
  const fallback = eventTheme.neutral;
  const VAR_NAMES = ["accent", "accent-rgb", "key", "fill", "rim", "bg", "border"];
  let activeId = "neutral";
  let selectedBrand = "";
  let scheduled = false;

  function hexToRgb(hex) {
    const value = String(hex || "#888888").replace("#", "");
    const valid = /^[0-9a-f]{3}$|^[0-9a-f]{6}$/i.test(value);
    const safe = valid ? value : "888888";
    const size = safe.length === 3 ? 2 : 1;
    const parts = safe.length === 3
      ? [safe[0] + safe[0], safe[1] + safe[1], safe[2] + safe[2]]
      : [safe.slice(0, 2), safe.slice(2, 4), safe.slice(4, 6)];
    return parts.map((part) => parseInt(part, size)).join(", ");
  }

  function paletteOf(id) {
    return eventTheme[id] || fallback;
  }

  function writeVars(target, palette) {
    target.style.setProperty("--event-accent", palette.accent);
    target.style.setProperty("--event-accent-rgb", hexToRgb(palette.accent));
    target.style.setProperty("--event-key", palette.key);
    target.style.setProperty("--event-fill", palette.fill);
    target.style.setProperty("--event-rim", palette.rim);
    target.style.setProperty("--event-bg", palette.bg);
    target.style.setProperty("--event-border", palette.border);
  }

  function clearVars(target) {
    VAR_NAMES.forEach((name) => target.style.removeProperty(`--event-${name}`));
  }

  // Temas de PLE são locais ao card/hero. O tema global só muda com marca explícita
  // ou quando a página é a de um evento (para acompanhar topo, controles e cena 3D).
  const themedElements = new Set();

  function applyScopedThemes() {
    document.querySelectorAll("[data-ple-theme]").forEach((el) => {
      const id = el.dataset.pleTheme || "neutral";
      if (!eventTheme[id]) {
        clearVars(el);
        themedElements.delete(el);
        return;
      }
      writeVars(el, eventTheme[id]);
      themedElements.add(el);
    });
    for (const el of [...themedElements]) {
      if (el.isConnected === false || !el.hasAttribute || !el.hasAttribute("data-ple-theme")) {
        clearVars(el);
        themedElements.delete(el);
      }
    }
  }

  function apply(id) {
    const palette = paletteOf(id);
    activeId = eventTheme[id] ? id : "neutral";
    if (activeId === "neutral") clearVars(root);
    else writeVars(root, palette);
    app.eventTheme = { id: activeId, palette };
    document.dispatchEvent(new CustomEvent("wwe-event-theme", {
      detail: app.eventTheme
    }));
  }

  function detect() {
    applyScopedThemes();
    if (selectedBrand && eventTheme[selectedBrand]) {
      apply(selectedBrand);
      return;
    }
    const explicit = document.body?.dataset.eventTheme;
    if (explicit) {
      apply(explicit);
      return;
    }
    const page = document.body?.dataset.page || "all";
    if (page === "ple") {
      const hero = document.querySelector("#ple-detail [data-ple-theme]");
      apply(hero ? hero.dataset.pleTheme || "neutral" : "neutral");
      return;
    }
    apply("neutral");
  }

  function scheduleDetect() {
    if (scheduled) return;
    scheduled = true;
    const run = () => {
      scheduled = false;
      detect();
    };
    if (typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(run);
    else window.setTimeout(run, 0);
  }

  function onBrandEnter(event) {
    const target = event.currentTarget;
    const brand = target.dataset.hubBrand || target.dataset.eventTheme;
    if (brand === "raw" || brand === "smackdown") apply(brand);
  }

  function onBrandLeave() {
    if (selectedBrand === "raw" || selectedBrand === "smackdown") apply(selectedBrand);
    else detect();
  }

  function onBrandClick(event) {
    const brand = event.currentTarget.dataset.hubBrand;
    selectedBrand = brand === "raw" || brand === "smackdown" ? brand : "";
    if (selectedBrand) apply(selectedBrand);
    else detect();
  }

  detect();
  const observer = new MutationObserver(scheduleDetect);
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["data-ple-theme", "data-event-theme", "data-section", "hidden"]
  });
  document.querySelectorAll('[data-hub-brand="raw"], [data-hub-brand="smackdown"]')
    .forEach((target) => {
      target.addEventListener("pointerenter", onBrandEnter);
      target.addEventListener("pointerleave", onBrandLeave);
      target.addEventListener("focusin", onBrandEnter);
      target.addEventListener("focusout", onBrandLeave);
    });
  document.querySelectorAll("[data-hub-brand]")
    .forEach((target) => target.addEventListener("click", onBrandClick));
  document.addEventListener("wwe-three-ready", () => {
    apply(activeId);
  });
})();

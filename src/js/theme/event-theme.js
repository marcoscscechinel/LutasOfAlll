import { eventTheme } from "./event-theme-data.js";

(() => {
  const app = window.WWEApp;
  if (!app) return;

  const root = document.documentElement;
  const fallback = eventTheme.neutral;
  let activeId = "neutral";
  let selectedBrand = "";

  function hexToRgb(hex) {
    const value = String(hex || "#888888").replace("#", "");
    const size = value.length === 3 ? 2 : 1;
    const parts = value.length === 3
      ? [value[0] + value[0], value[1] + value[1], value[2] + value[2]]
      : [value.slice(0, 2), value.slice(2, 4), value.slice(4, 6)];
    return parts.map((part) => parseInt(part, size)).join(", ");
  }

  function apply(id) {
    const palette = eventTheme[id] || fallback;
    activeId = eventTheme[id] ? id : "neutral";
    root.style.setProperty("--event-accent", palette.accent);
    root.style.setProperty("--event-accent-rgb", hexToRgb(palette.accent));
    root.style.setProperty("--event-key", palette.key);
    root.style.setProperty("--event-fill", palette.fill);
    root.style.setProperty("--event-rim", palette.rim);
    root.style.setProperty("--event-bg", palette.bg);
    root.style.setProperty("--event-border", palette.border);
    app.eventTheme = { id: activeId, palette };
    document.dispatchEvent(new CustomEvent("wwe-event-theme", {
      detail: app.eventTheme
    }));
  }

  function detect() {
    const ple = document.querySelector("[data-ple-theme]");
    if (ple) {
      apply(ple.dataset.pleTheme || "neutral");
      return;
    }
    const explicit = document.body.dataset.eventTheme;
    if (explicit) {
      apply(explicit);
      return;
    }
    apply("neutral");
  }

  function onBrandEnter(event) {
    const target = event.currentTarget;
    const brand = target.dataset.hubBrand || target.dataset.eventTheme;
    if (brand === "raw" || brand === "smackdown") apply(brand);
  }

  function onBrandLeave() {
    if (selectedBrand === "raw" || selectedBrand === "smackdown") {
      apply(selectedBrand);
    } else {
      detect();
    }
  }

  function onBrandClick(event) {
    const brand = event.currentTarget.dataset.hubBrand;
    selectedBrand = brand === "raw" || brand === "smackdown" ? brand : "";
    if (selectedBrand) apply(selectedBrand);
    else detect();
  }

  detect();
  const observer = new MutationObserver(detect);
  observer.observe(document.documentElement, {
    subtree: true,
    attributes: true,
    attributeFilter: ["data-ple-theme", "data-event-theme"]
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

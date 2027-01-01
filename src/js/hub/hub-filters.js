((app) => {
  function initHubFilters() {
    const toolbar = document.querySelector(".hub-toolbar");
    if (!toolbar || document.body.dataset.page !== "all") return;
    const brandButtons = Array.from(toolbar.querySelectorAll("[data-hub-brand]"));
    const division = document.getElementById("hub-division");
    const search = document.getElementById("hub-search");
    const spoiler = document.getElementById("hub-spoiler-toggle");
    const results = document.getElementById("hub-search-results");
    const params = new URLSearchParams(window.location.search);
    let brand = ["raw", "smackdown"].includes(params.get("brand"))
      ? params.get("brand")
      : "all";
    let spoilerOn = false;
    try { spoilerOn = window.localStorage?.getItem("wwe-spoiler-off") === "1"; } catch (_) {}
    document.body.classList.toggle("spoiler-off", spoilerOn);
    if (spoiler) {
      spoiler.setAttribute("aria-pressed", String(spoilerOn));
      spoiler.textContent = spoilerOn ? "Spoiler-off: ligado" : "Spoiler-off: desligado";
    }

    function apply() {
      const query = String(search?.value || "").trim().toLowerCase();
      const div = division?.value || "all";
      document.querySelectorAll("[data-hub-brand][data-hub-division]").forEach((el) => {
        const elBrand = el.dataset.hubBrand;
        const divisions = String(el.dataset.hubDivision || "all").split(/\s+/);
        const brandOk = brand === "all" || elBrand === "all" || elBrand === brand;
        const divisionOk = div === "all" || divisions.includes(div);
        const searchOk = !query || String(el.textContent || "").toLowerCase().includes(query);
        el.hidden = !(brandOk && divisionOk && searchOk);
      });
      brandButtons.forEach((btn) => {
        const active = btn.dataset.hubBrand === brand;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      document.body.dataset.eventTheme = brand === "all" ? "" : brand;
    }

    brandButtons.forEach((button) => button.addEventListener("click", () => {
      brand = button.dataset.hubBrand || "all";
      apply();
    }));
    division?.addEventListener("change", apply);
    search?.addEventListener("input", () => {
      apply();
      const query = String(search.value || "").trim().toLowerCase();
      if (!results) return;
      if (!query) {
        results.hidden = true;
        results.innerHTML = "";
        return;
      }
      const index = app.buildHubSearchIndex ? app.buildHubSearchIndex(query) : [];
      results.hidden = false;
      results.innerHTML = index.length
        ? index.map((item) => `<a href="${app.esc(item.href)}"><b>${app.esc(item.kind)}</b><span>${app.esc(item.label)}</span></a>`).join("")
        : `<p>Nenhum resultado para “${app.esc(search.value)}”.</p>`;
    });
    spoiler?.addEventListener("click", () => {
      spoilerOn = !spoilerOn;
      document.body.classList.toggle("spoiler-off", spoilerOn);
      spoiler.setAttribute("aria-pressed", String(spoilerOn));
      spoiler.textContent = spoilerOn ? "Spoiler-off: ligado" : "Spoiler-off: desligado";
      try { window.localStorage?.setItem("wwe-spoiler-off", spoilerOn ? "1" : "0"); } catch (_) {}
    });
    apply();
  }
  app.initHubFilters = initHubFilters;
})(window.WWEApp);

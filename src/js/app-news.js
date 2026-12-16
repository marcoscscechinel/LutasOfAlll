((app) => {
  const { REFERENCE_DATE, data, state, store } = app;
  const { esc } = app;

  /* ============================================================
     Notícias
     ============================================================ */

  const NEWS_CATEGORY_LABELS = {
    resultados: "Resultados",
    eventos: "Eventos",
    titulos: "Títulos",
    noticias: "Notícia"
  };

  function formatNewsDate(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  }

  function shortShowDate(label) {
    return String(label || "").split("•")[0].trim();
  }

  function weekCardForShow(showKey, showName, brandClass) {
    const matches = (data.weeklyMatches || []).filter((match) => match.show === showKey);
    if (!matches.length) return "";

    const dateLabel = matches[0].date;
    const sameDay = matches.filter((match) => match.date === dateLabel);
    const rows = sameDay
      .slice(0, 3)
      .map((match) => `<li><span class="news-winner">${esc(match.winnerLabel)}</span> <span class="news-beat">venceu</span> <span class="news-loser">${esc(match.loserLabel)}</span></li>`)
      .join("");

    return `
      <article class="news-week-card">
        <div class="news-week-head">
          <span class="${brandClass}">${esc(showName)}</span>
          <span class="news-date">${esc(shortShowDate(dateLabel))}</span>
        </div>
        <h3 class="news-week-title">${esc(sameDay[0] ? sameDay[0].showName : showName)}</h3>
        <ul class="news-results">${rows}</ul>
        <p class="news-week-foot">${sameDay.length} luta${sameDay.length === 1 ? "" : "s"} registrada${sameDay.length === 1 ? "" : "s"}</p>
      </article>`;
  }

  function weekCardForNextPle() {
    const todayIso = REFERENCE_DATE.toISOString().slice(0, 10);
    const nextPle = (data.ples || [])
      .filter((ple) => ple.status === "upcoming")
      .filter((ple) => !ple.dateIso || ple.dateIso >= todayIso)
      .slice()
      .sort((a, b) => String(a.dateIso || "9999-12-31").localeCompare(String(b.dateIso || "9999-12-31")))[0];
    if (!nextPle) return "";

    const announced = (nextPle.matches || []).slice(0, 3)
      .map((match) => `<li><span class="news-stip">${esc(match.stipulation)}</span><span class="news-match">${esc(match.match)}</span></li>`)
      .join("");

    return `
      <article class="news-week-card ple">
        <div class="news-week-head">
          <span class="badge badge-future">Próximo PLE</span>
          <span class="news-date">${esc(nextPle.date)}</span>
        </div>
        <h3 class="news-week-title">${esc(nextPle.name)}</h3>
        <p class="news-week-loc">${esc(nextPle.location)}</p>
        ${announced ? `<ul class="news-results">${announced}</ul>` : ""}
        <p class="news-week-foot">${(nextPle.matches || []).length} luta${(nextPle.matches || []).length === 1 ? "" : "s"} anunciada${(nextPle.matches || []).length === 1 ? "" : "s"}</p>
      </article>`;
  }

  function renderNewsList() {
    const container = document.getElementById("news-list");
    if (!container) return;

    const items = (store.news.items || []).filter(
      (item) => state.newsFilter === "all" || item.category === state.newsFilter
    );

    if (!items.length) {
      container.innerHTML = `<div class="empty-state">Nenhuma manchete coletada para este filtro.</div>`;
      return;
    }

    container.innerHTML = items
      .map((item) => {
        const label = NEWS_CATEGORY_LABELS[item.category] || "Notícia";
        const date = formatNewsDate(item.publishedAt);
        return `
          <a class="news-item" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
            <span class="news-cat cat-${esc(item.category)}">${esc(label)}</span>
            <h4 class="news-item-title">${esc(item.title)}</h4>
            ${item.summary ? `<p class="news-item-summary">${esc(item.summary)}</p>` : ""}
            <span class="news-item-meta">${esc(item.source || "")}${date ? ` • ${date}` : ""}</span>
          </a>`;
      })
      .join("");
  }

  function renderNewsAgenda() {
    const container = document.getElementById("news-agenda");
    if (!container) return;

    const todayIso = REFERENCE_DATE.toISOString().slice(0, 10);
    const upcoming = (data.upcomingMatches || [])
      .filter((match) => !match.dateIso || match.dateIso >= todayIso)
      .slice()
      .sort((a, b) => String(a.dateIso || "9999-12-31").localeCompare(String(b.dateIso || "9999-12-31")))
      .slice(0, 6);

    if (!upcoming.length) {
      container.innerHTML = `<div class="empty-state">Nenhuma luta anunciada para os próximos dias.</div>`;
      return;
    }

    container.innerHTML = upcoming
      .map((match) => `
        <article class="news-agenda-item">
          <div class="news-agenda-date">${esc(shortShowDate(match.date))}</div>
          <div class="news-agenda-body">
            <span class="news-stip">${esc(match.stipulation)}</span>
            <p class="news-agenda-match">${esc(match.labelA)} <span class="news-vs">vs.</span> ${esc(match.labelB)}</p>
            <p class="news-agenda-show">${esc(match.showName)}</p>
          </div>
        </article>`)
      .join("");
  }

  function renderHomeLead() {
    const section = document.getElementById("home-lead");
    if (!section) return;

    const lead = (store.news.items || []).find((item) => item.title);
    const nextPle = (data.ples || [])
      .filter((ple) => ple.status === "upcoming")
      .slice()
      .sort((a, b) => String(a.dateIso || "9999-12-31").localeCompare(String(b.dateIso || "9999-12-31")))[0];
    const category = document.getElementById("home-lead-category");
    const title = document.getElementById("home-lead-title");
    const summary = document.getElementById("home-lead-summary");
    const meta = document.getElementById("home-lead-meta");
    const link = document.getElementById("home-lead-link");
    const published = formatNewsDate(lead?.publishedAt);

    if (category) category.textContent = lead
      ? NEWS_CATEGORY_LABELS[lead.category] || "Notícia"
      : nextPle ? "Próximo evento" : "Arquivo da semana";
    if (title) title.textContent = lead?.title || nextPle?.name || "WWE em foco";
    if (summary) summary.textContent = lead?.summary
      || (nextPle ? `${nextPle.date} • ${nextPle.location}` : "Notícias, resultados e agenda em um só lugar.");
    if (meta) meta.textContent = lead
      ? [lead.source, published].filter(Boolean).join(" • ")
      : "Cobertura, resultados e agenda da semana";

    let destination = "noticias.html";
    if (lead?.url) {
      try {
        const url = new URL(lead.url, window.location.href);
        if (url.protocol === "https:" || url.protocol === "http:") destination = url.href;
      } catch {
        destination = "noticias.html";
      }
    }
    if (link) {
      link.href = destination;
      link.textContent = lead && destination !== "noticias.html" ? "Ler matéria" : "Ver cobertura";
      if (destination !== "noticias.html") {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.removeAttribute("target");
        link.removeAttribute("rel");
      }
    }
  }

  function renderNews() {
    const weekEl = document.getElementById("news-week");
    if (weekEl) {
      weekEl.innerHTML = [
        weekCardForShow("raw", "Monday Night Raw", "badge badge-raw"),
        weekCardForShow("smackdown", "Friday Night SmackDown", "badge badge-sd"),
        weekCardForNextPle()
      ].filter(Boolean).join("");
    }

    const metaEl = document.getElementById("news-meta");
    if (metaEl) {
      const total = (store.news.items || []).length;
      const generated = formatNewsDate(store.news.generatedAt);
      if (total && generated) {
        const active = (store.news.sources || []).filter((source) => source.status === "ok").length;
        metaEl.textContent = `${total} manchetes • ${active} fontes • atualizado em ${generated}`;
      } else {
        metaEl.textContent = "Resumo da semana e agenda de lutas";
      }
    }

    renderHomeLead();
    renderNewsList();
    renderNewsAgenda();
  }

  async function loadNews() {
    if (!window.location.protocol.startsWith("http")) return;
    try {
      const res = await fetch(`./data/news.json?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json && Array.isArray(json.items)) {
        store.news = {
          generatedAt: json.generatedAt || null,
          items: json.items,
          sources: Array.isArray(json.sources) ? json.sources : [],
          counts: json.counts || { total: json.items.length }
        };
      }

    } catch (_) {
      // Sem manchetes: a aba continua com o resumo da semana e a agenda.
    }

  }
  Object.assign(app, { loadNews, renderNews });
})(window.WWEApp);

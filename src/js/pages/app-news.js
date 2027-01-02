((app) => {
  const { REFERENCE_DATE, createEventBannerSvg, data, nextPle: pickNextPle, pleSlug, safeAssetUrl, safeExternalUrl, state, store, wrestlerSlug } = app;

  function safeItemUrl(raw) {
    return safeExternalUrl(raw);
  }

  function externalLinkAttrs(url) {
    return /^https?:\/\//i.test(String(url || "")) ? ' target="_blank" rel="noopener noreferrer"' : "";
  }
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

  function newsCopy(item) {
    if (typeof app.translateNewsItem === "function") return app.translateNewsItem(item);
    const title = String(item?.title || "");
    const summary = String(item?.summary || "");
    return {
      title,
      summary,
      originalTitle: title,
      originalSummary: summary,
      translatedTitle: false,
      translatedSummary: false,
      translated: false
    };
  }

  function localizeNewsTextPt(text) {
    if (typeof app.translateNewsToPt === "function") return app.translateNewsToPt(text);
    return String(text || "");
  }

  function classifyNewsCertainty(item) {
    const source = String(item?.source || "").toLowerCase();
    const text = `${item?.title || ""} ${item?.summary || ""}`.toLowerCase();
    if (/\bwwe(?:\.com)?\b/.test(source) && !/wrestling|pt|news/.test(source)) {
      return { key: "oficial", label: "Oficial" };
    }
    if (/\b(rumor|rumors|reportedly|speculation|backstage|expected to|could|might|possible|poss[íi]vel|especula|segundo relato|dave meltzer|fightful select)\b/i.test(text)) {
      return { key: "rumor", label: "Rumor" };
    }
    return { key: "reportado", label: "Reportado" };
  }

  function formatNewsDate(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric" });
  }

  function formatNewsDateTimeBrt(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function daysUntilIso(dateIso) {
    if (!dateIso) return null;
    const todayIso = REFERENCE_DATE.toISOString().slice(0, 10);
    const target = Date.parse(`${dateIso}T00:00:00Z`);
    const today = Date.parse(`${todayIso}T00:00:00Z`);
    if (Number.isNaN(target) || Number.isNaN(today)) return null;
    return Math.round((target - today) / (1000 * 60 * 60 * 24));
  }

  function shortShowDate(label) {
    return String(label || "").split("•")[0].trim();
  }

  function isDuplicateSummary(title, summary) {
    if (!summary) return true;
    const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
    const t = norm(title);
    const s = norm(summary);
    return Boolean(t && s && (s === t || (s.startsWith(t) && s.length <= t.length + 32)));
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
    const coverFallback = createEventBannerSvg(showName, shortShowDate(dateLabel), showKey);
    const coverImg = safeAssetUrl(data.showImages && data.showImages[showKey], coverFallback);

    return `
      <article class="news-week-card theme-${esc(showKey)}">
        <a class="news-week-cover-link" href="lutas.html">
          <img class="news-week-cover" src="${esc(coverImg)}" data-fallback-src="${esc(coverFallback)}" alt="${esc(showName)}" loading="lazy" />
        </a>
        <div class="news-week-head">
          <span class="${brandClass}">${esc(showName)}</span>
          <span class="news-date">${esc(shortShowDate(dateLabel))}</span>
        </div>
        <h3 class="news-week-title">${esc(sameDay[0] ? sameDay[0].showName : showName)}</h3>
        <ul class="news-results">${rows}</ul>
        <p class="news-week-foot">${sameDay.length} luta${sameDay.length === 1 ? "" : "s"} registrada${sameDay.length === 1 ? "" : "s"}</p>
      </article>`;
  }

  function findNextPle(todayIso) {
    if (typeof pickNextPle === "function") return pickNextPle(data.ples, todayIso);
    return (data.ples || [])
      .filter((ple) => ple.status === "upcoming")
      .filter((ple) => !ple.dateIso || ple.dateIso >= todayIso)
      .slice()
      .sort((a, b) => String(a.dateIso || "9999-12-31").localeCompare(String(b.dateIso || "9999-12-31")))[0] || null;
  }

  function pleCoverImage(ple) {
    const fallback = createEventBannerSvg(ple.name, ple.date, "ple");
    return { src: safeAssetUrl(ple.image, fallback), fallback };
  }

  function weekCardForNextPle() {
    const todayIso = REFERENCE_DATE.toISOString().slice(0, 10);
    const nextPle = findNextPle(todayIso);
    if (!nextPle) return "";

    const announced = (nextPle.matches || []).slice(0, 3)
      .map((match) => `<li><span class="news-stip">${esc(match.stipulation)}</span><span class="news-match">${esc(match.match)}</span></li>`)
      .join("");
    const cover = pleCoverImage(nextPle);

    return `
      <article class="news-week-card ple">
        <a class="news-week-cover-link" href="ple.html?id=${encodeURIComponent(pleSlug(nextPle))}">
          <img class="news-week-cover" src="${esc(cover.src)}" data-fallback-src="${esc(cover.fallback)}" alt="${esc(nextPle.name)}" loading="lazy" />
        </a>
        <div class="news-week-head">
          <span class="badge badge-future">Próximo PLE</span>
          <span class="news-date">${esc(nextPle.date)}</span>
        </div>
        <h3 class="news-week-title"><a class="inline-profile-link" href="ple.html?id=${encodeURIComponent(pleSlug(nextPle))}">${esc(nextPle.name)}</a></h3>
        <p class="news-week-loc">${esc(nextPle.location)}</p>
        ${announced ? `<ul class="news-results">${announced}</ul>` : ""}
        <p class="news-week-foot">${(nextPle.matches || []).length} luta${(nextPle.matches || []).length === 1 ? "" : "s"} anunciada${(nextPle.matches || []).length === 1 ? "" : "s"}</p>
      </article>`;
  }

  function findNewsEntities(item) {
    const text = ` ${item?.title || ""} ${item?.summary || ""} `.toLowerCase();
    const wrestlers = [];
    for (const w of data.roster || []) {
      if (wrestlers.length >= 3) break;
      const needle = w.name.toLowerCase();
      if (needle.length < 4) continue;
      if (text.includes(` ${needle} `) || text.includes(` ${needle}'`) || text.includes(` ${needle},`) || text.includes(` ${needle}.`) || text.includes(`"${needle}"`)) {
        wrestlers.push(w.name);
      }
    }
    const ples = [];
    for (const ple of data.ples || []) {
      if (ples.length >= 1) break;
      const shortName = ple.name.replace(/^WWE\s+/i, "").replace(/\s+\d{4}$/, "").toLowerCase();
      if (shortName.length >= 5 && text.includes(shortName)) {
        ples.push(ple);
      }
    }
    return { wrestlers, ples };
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
        const certainty = classifyNewsCertainty(item);
        const date = formatNewsDate(item.publishedAt);
        const entities = findNewsEntities(item);
        const entityChips = [
          ...entities.wrestlers.map((name) => `<a class="news-entity-chip" href="lutador.html?id=${encodeURIComponent(wrestlerSlug(name))}">${esc(name)}</a>`),
          ...entities.ples.map((ple) => `<a class="news-entity-chip ple" href="ple.html?id=${encodeURIComponent(pleSlug(ple))}">${esc(ple.name)}</a>`)
        ].join("");
        const safeUrl = safeItemUrl(item.url);
        const linkAttrs = externalLinkAttrs(safeUrl);
        const copy = newsCopy(item);
        const localizedSummary = !isDuplicateSummary(copy.title, copy.summary) ? copy.summary : "";
        const langNote = copy.translated ? "Traduzido para PT-BR" : "Em português";
        return `
          <article class="news-item" lang="pt-BR">
            <div class="news-item-badges">
              <span class="news-cat cat-${esc(item.category)}">${esc(label)}</span>
              <span class="news-cert cert-${esc(certainty.key)}">${esc(certainty.label)}</span>
            </div>
            <h4 class="news-item-title">
              <a class="news-item-link" href="${esc(safeUrl)}"${linkAttrs}>${esc(copy.title)}</a>
            </h4>
            ${localizedSummary ? `<p class="news-item-summary">${esc(localizedSummary)}</p>` : ""}
            ${entityChips ? `<div class="news-item-links">${entityChips}</div>` : ""}
            <span class="news-item-meta">${esc(item.source || "Fonte externa")}${date ? ` • Publicado em ${date}` : ""} • ${langNote} • <a class="inline-profile-link" href="${esc(safeUrl)}"${linkAttrs}>${linkAttrs ? "Ler matéria completa ↗" : "Ver notícias"}</a></span>
          </article>`;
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

  function renderHomeShowCard(container, showKey, showTitle, badgeClass) {
    if (!container) return;
    const matches = (data.weeklyMatches || []).filter((m) => m.show === showKey);
    const showFallback = createEventBannerSvg(showTitle, "", showKey);
    const showImg = safeAssetUrl(data.showImages && data.showImages[showKey], showFallback);

    if (!matches.length) {
      container.innerHTML = `
        <a class="home-now-banner-link" href="lutas.html">
          <img class="home-now-banner" src="${esc(showImg)}" data-fallback-src="${esc(showFallback)}" alt="${esc(showTitle)}" loading="lazy" />
        </a>
        <div class="home-now-head">
          <span class="${badgeClass}">${esc(showTitle)}</span>
          <span class="home-now-date">Sem registro recente</span>
        </div>
        <h3>${esc(showTitle)}</h3>
        <p class="home-now-empty">Nenhum resultado registrado na última semana.</p>
        <a class="home-now-link" href="lutas.html">Ver arquivo de lutas →</a>`;
      return;
    }

    const latestDate = matches[0].date;
    const sameNight = matches.filter((m) => m.date === latestDate);
    const storyBullets = [];
    const seenTexts = new Set();
    const pushBullet = (label, text) => {
      const clean = String(text || "").trim();
      if (!clean) return;
      const key = clean.toLowerCase().slice(0, 60);
      if (seenTexts.has(key)) return;
      seenTexts.add(key);
      storyBullets.push({ label, text: clean });
    };

    sameNight.forEach((m) => {
      if (m.summary) {
        pushBullet(m.stipulation || "No ringue", m.summary);
      }
    });

    (data.feuds || [])
      .filter((f) => f.brand === showKey)
      .slice(0, 2)
      .forEach((f) => {
        const text = f.current || f.summary || f.origin;
        if (text) pushBullet(f.title || "Rivalidade", text);
      });

    const showKeyword = showKey === "raw" ? "raw" : "smackdown";
    (store.news?.items || [])
      .filter((item) => item.title && item.title.toLowerCase().includes(showKeyword))
      .slice(0, 2)
      .forEach((item) => {
        const copy = newsCopy(item);
        const body = !isDuplicateSummary(copy.title, copy.summary) ? copy.summary : copy.title;
        pushBullet("Bastidores / repercussão", body);
      });

    const rowsHtml = storyBullets.length
      ? storyBullets
        .slice(0, 4)
        .map((b) => `<li><span class="home-now-stip">${esc(b.label)}</span>${esc(b.text)}</li>`)
        .join("")
      : `<li>Episódio registrado com ${sameNight.length} combate${sameNight.length === 1 ? "" : "s"} no arquivo.</li>`;

    container.innerHTML = `
      <a class="home-now-banner-link" href="lutas.html">
        <img class="home-now-banner" src="${esc(showImg)}" data-fallback-src="${esc(showFallback)}" alt="${esc(showTitle)}" loading="lazy" />
      </a>
      <div class="home-now-head">
        <span class="${badgeClass}">${esc(showTitle)}</span>
        <span class="home-now-date">${esc(shortShowDate(latestDate))}</span>
      </div>
      <h3>${esc(sameNight[0].showName || showTitle)}</h3>
      <p class="home-now-sub">Recap da noite • resultados, histórias e desdobramentos</p>
      <ul class="home-now-list">${rowsHtml}</ul>
      <a class="home-now-link" href="lutas.html">Ver resultados e lutas da noite (${sameNight.length}) →</a>`;
  }

  function renderHomeNow() {
    const rawCard = document.getElementById("home-raw");
    const sdCard = document.getElementById("home-smackdown");
    const pleCard = document.getElementById("home-next-ple");
    const newsCard = document.getElementById("home-headlines");
    if (!rawCard && !sdCard && !pleCard && !newsCard) return;

    renderHomeShowCard(rawCard, "raw", "Monday Night Raw", "badge badge-raw");
    renderHomeShowCard(sdCard, "smackdown", "Friday Night SmackDown", "badge badge-sd");

    const todayIso = REFERENCE_DATE.toISOString().slice(0, 10);
    const nextPle = findNextPle(todayIso);

    const heroPle = document.getElementById("hub-hero-ple");
    if (heroPle) {
      if (!nextPle) {
        heroPle.innerHTML = `
          <div class="hub-hero-ple-skeleton">
            <span class="hub-kicker">RAW × SMACKDOWN</span>
            <strong>WWE</strong>
            <small>Consulte o calendário de PLEs</small>
          </div>`;
      } else {
        const diff = daysUntilIso(nextPle.dateIso);
        const countdown = diff === null
          ? "Data a confirmar"
          : diff === 0
            ? "É hoje"
            : diff === 1
              ? "Falta 1 dia"
              : `Faltam ${diff} dias`;
        const cover = pleCoverImage(nextPle);
        heroPle.innerHTML = `
          <a class="hub-hero-ple-card" href="ple.html?id=${encodeURIComponent(pleSlug(nextPle))}"${nextPle.theme ? ` data-ple-theme="${esc(nextPle.theme)}"` : ""}>
            <div class="hub-hero-ple-art">
              <img src="${esc(cover.src)}" data-fallback-src="${esc(cover.fallback)}" alt="${esc(nextPle.name)}" loading="eager" />
              <span class="hub-hero-ple-count">${esc(countdown)}</span>
            </div>
            <div class="hub-hero-ple-meta">
              <span class="hub-kicker">Próximo PLE</span>
              <strong>${esc(nextPle.name)}</strong>
              <small>${esc(nextPle.date)}${nextPle.location ? ` • ${esc(nextPle.location)}` : ""}</small>
            </div>
          </a>`;
      }
    }

    const champsGrid = document.getElementById("home-champions-grid");
    if (champsGrid) {
      const champions = (data.champions || [])
        .filter((c) => c && Array.isArray(c.holders) && c.holders.length === 1)
        .slice(0, 6);
      champsGrid.innerHTML = champions.map((c) => {
        const holder = c.holders[0];
        const imgMap = data.wrestlerImages || {};
        const photo = safeAssetUrl(imgMap[holder] || "", "");
        const fallback = typeof app.createAvatarFallback === "function" ? app.createAvatarFallback(holder) : "";
        const brandKey = String(c.brand || "").toLowerCase();
        const brandLabel = brandKey === "raw" ? "Raw" : brandKey === "smackdown" ? "SmackDown" : "WWE";
        const brandClass = brandKey === "raw" ? "is-raw" : brandKey === "smackdown" ? "is-sd" : "is-cross";
        const profileUrl = `lutador.html?id=${encodeURIComponent(wrestlerSlug(holder))}`;
        const visualHtml = photo
          ? `<img src="${esc(photo)}"${fallback ? ` data-fallback-src="${esc(fallback)}"` : ""} alt="${esc(holder)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`
          : `<span class="home-champ-initials" aria-hidden="true">${esc(holder.split(/\s+/).map((p) => p[0]).slice(0, 2).join(""))}</span>`;
        return `
          <a class="home-champ-card ${brandClass}" href="${esc(profileUrl)}" data-hub-brand="${esc(brandKey || "all")}" data-hub-division="all mens womens">
            <div class="home-champ-photo">${visualHtml}</div>
            <div class="home-champ-info">
              <span class="home-champ-brand">${esc(brandLabel)}</span>
              <h3>${esc(holder)}</h3>
              <small>${esc(c.title)}</small>
            </div>
          </a>`;
      }).join("");
    }

    if (pleCard) {
      if (!nextPle) {
        pleCard.removeAttribute("data-ple-theme");
        pleCard.innerHTML = `
          <div class="home-now-head">
            <span class="badge badge-future">Próximo PLE</span>
            <span class="home-now-date">Sem data confirmada</span>
          </div>
          <h3>Nenhum PLE futuro</h3>
          <p class="home-now-sub">Consulte os eventos anteriores no calendário.</p>
          <a class="home-now-link" href="ples.html">Ver calendário →</a>`;
      } else {
        pleCard.removeAttribute("data-ple-theme");
        if (nextPle.theme) pleCard.dataset.pleTheme = nextPle.theme;
        const diff = daysUntilIso(nextPle.dateIso);
        const countdown = diff === null
          ? "Data a confirmar"
          : diff === 0
            ? "É hoje"
            : diff === 1
              ? "Falta 1 dia"
              : `Faltam ${diff} dias`;
        const matches = (nextPle.matches || []).slice(0, 3);
        const matchesHtml = matches.length
          ? `<ul class="home-now-list">${matches.map((m) => `<li><span class="home-now-stip">${esc(m.stipulation)}</span>${esc(m.match)}</li>`).join("")}</ul>`
          : `<p class="home-now-empty">Card ainda não anunciado pela WWE.</p>`;
        const cover = pleCoverImage(nextPle);
        const pleFallback = cover.fallback;
        const pleImg = cover.src;
        pleCard.innerHTML = `
          <a class="home-now-banner-link" href="ple.html?id=${encodeURIComponent(pleSlug(nextPle))}">
            <img class="home-now-banner" src="${esc(pleImg)}" data-fallback-src="${esc(pleFallback)}" alt="${esc(nextPle.name)}" loading="lazy" />
          </a>
          <div class="home-now-head">
            <span class="badge badge-ple-theme">Próximo PLE</span>
            <span class="home-now-countdown">${esc(countdown)}</span>
          </div>
          <h3><a class="inline-profile-link" href="ple.html?id=${encodeURIComponent(pleSlug(nextPle))}">${esc(nextPle.name)}</a></h3>
          <p class="home-now-sub">${esc(nextPle.date)}${nextPle.timeBrt ? ` • ${esc(nextPle.timeBrt)}` : ""}${nextPle.location ? ` • ${esc(nextPle.location)}` : ""}</p>
          ${nextPle.description ? `<p class="home-ple-desc">${esc(nextPle.description)}</p>` : ""}
          ${matchesHtml}
          <div class="home-now-actions">
            <a class="home-now-link" href="ple.html?id=${encodeURIComponent(pleSlug(nextPle))}">Abrir página do evento (${(nextPle.matches || []).length}) →</a>
            <a class="home-now-link muted" href="ples.html">Todos os PLEs</a>
          </div>`;
      }
    }

    if (newsCard) {
      const headlines = (store.news.items || []).filter((item) => item.title).slice(0, 4);
      const updatedBrt = formatNewsDateTimeBrt(store.news.generatedAt);
      if (!headlines.length) {
        newsCard.innerHTML = `
          <div class="home-now-head">
            <span class="badge badge-champ">Últimas notícias</span>
            <span class="home-now-date">Sem coleta</span>
          </div>
          <h3>Manchetes recentes</h3>
          <p class="home-now-empty">Nenhuma manchete disponível no momento.</p>
          <a class="home-now-link" href="noticias.html">Ir para notícias →</a>`;
      } else {
        const itemsHtml = headlines.map((item) => {
          const certainty = classifyNewsCertainty(item);
          const pubDate = formatNewsDate(item.publishedAt);
          const safeUrl = safeItemUrl(item.url);
          const copy = newsCopy(item);
          return `
            <li>
              <a href="${esc(safeUrl)}"${externalLinkAttrs(safeUrl)}>
                <span class="home-news-title">${esc(copy.title)}</span>
                <span class="home-news-meta">
                  <span class="news-cert cert-${esc(certainty.key)}">${esc(certainty.label)}</span>
                  ${esc(item.source || "Fonte")}${pubDate ? ` • ${pubDate}` : ""}${copy.translated ? " • PT-BR" : ""}
                </span>
              </a>
            </li>`;
        }).join("");
        newsCard.innerHTML = `
          <div class="home-now-head">
            <span class="badge badge-champ">Últimas notícias</span>
            ${updatedBrt ? `<span class="home-now-date">${esc(updatedBrt)} (Brasília)</span>` : ""}
          </div>
          <ul class="home-news-list">${itemsHtml}</ul>
          <a class="home-now-link" href="noticias.html">Ver todas as notícias →</a>`;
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
      const generated = formatNewsDateTimeBrt(store.news.generatedAt);
      if (total && generated) {
        const sources = store.news.sources || [];
        const active = sources.filter((source) => source.status === "ok").length;
        const failed = sources.filter((source) => source.status === "erro").length;
        const warn = failed > 0 ? ` • ${failed} fonte${failed === 1 ? "" : "s"} indisponível` : "";
        metaEl.textContent = `${total} manchetes • ${active} fontes • coleta em ${generated} (Brasília)${warn}`;
      } else {
        metaEl.textContent = "Resumo da semana e agenda de lutas";
      }
    }

    renderHomeNow();
    renderStatusUpdates();
    renderNewsList();
    renderNewsAgenda();
  }

  function renderStatusUpdates() {
    const container = document.getElementById("hub-status-list");
    if (!container) return;
    const items = (data.statusUpdates || []).filter((item) => item && item.name);
    if (!items.length) {
      container.innerHTML = `<p class="hub-status-empty">Nenhuma lesão, retorno ou mudança de marca confirmado no cadastro atual. Acompanhe Notícias e confirme a fonte antes de tratar uma informação como fato.</p>`;
      return;
    }
    container.innerHTML = items.slice(0, 6).map((item) => {
      const label = item.type === "lesao" ? "Lesão" : item.type === "retorno" ? "Retorno" : "Mudança de marca";
      const brand = item.brand === "raw" ? "Raw" : item.brand === "smackdown" ? "SmackDown" : "Interbrand";
      return `<article class="hub-status-card"><b>${esc(label)}</b><h3>${esc(item.name)}</h3><p>${esc(item.status === "confirmado" ? "Confirmado" : "A conferir")} • ${esc(brand)} • ${esc(item.date)}</p><small>Fonte: ${esc(item.source)}</small></article>`;
    }).join("");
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

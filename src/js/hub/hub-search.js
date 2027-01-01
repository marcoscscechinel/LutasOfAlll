((app) => {
  function buildHubSearchIndex(query) {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return [];

    const data = app.data || {};
    const store = app.store || {};
    const guideData = app.guideData || {};
    const index = [
      ...(data.roster || []).map((item) => ({
        label: item.name,
        kind: "Lutador",
        href: `lutador.html?id=${app.wrestlerSlug(item.name)}`
      })),
      ...(data.champions || []).flatMap((item) =>
        (item.holders || []).map((name) => ({
          label: `${item.title} • ${name}`,
          kind: "Campeão",
          href: "campeoes.html"
        }))
      ),
      ...(data.feuds || []).map((item) => ({
        label: item.title || item.summary,
        kind: "Rivalidade",
        href: "rivalidades.html"
      })),
      ...(data.tagTeams || []).map((item) => ({
        label: item.name || item.teamName,
        kind: "Dupla",
        href: "duplas.html"
      })),
      ...(data.groups || []).map((item) => ({
        label: item.name,
        kind: "Grupo",
        href: "grupos.html"
      })),
      ...(data.ples || []).map((item) => ({
        label: item.name,
        kind: "PLE",
        href: `ple.html?id=${app.pleSlug(item)}`
      })),
      ...(store.news?.items || []).map((item) => ({
        label: item.title,
        kind: "Notícia",
        href: app.safeExternalUrl(item.url)
      })),
      ...(guideData.matchTypes || []).map((item) => ({
        label: item.name,
        kind: "Tipo de combate",
        href: `guia.html?tipo=${item.id}`
      })),
      ...(guideData.glossary || []).map((item) => ({
        label: item.term,
        kind: "Termo",
        href: "guia.html"
      }))
    ];

    return index
      .filter((item) => item.label && String(item.label).toLowerCase().includes(q))
      .slice(0, 12);
  }

  app.buildHubSearchIndex = buildHubSearchIndex;
})(window.WWEApp);

const FALLBACK_FIELDS = [
  ["DATA_UPDATED_AT", "updatedAt"],
  ["STATUS_UPDATES", "statusUpdates"],
  ["WRESTLER_IMAGES", "wrestlerImages"],
  ["SHOW_IMAGES", "showImages"],
  ["CHAMPIONS", "champions"],
  ["ROSTER", "roster"],
  ["WEEKLY_MATCHES", "weeklyMatches"],
  ["MATCH_HISTORY", "matchHistory"],
  ["UPCOMING_MATCHES", "upcomingMatches"],
  ["PLES", "ples"],
  ["FEUDS", "feuds"],
  ["TAG_TEAMS", "tagTeams"],
  ["GROUPS", "groups"]
];

export const FALLBACK_CONSTANTS = FALLBACK_FIELDS.map(([name]) => name);

export function renderFallbackData(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("data.json precisa ser um objeto para gerar src/js/data/data.js.");
  }
  return FALLBACK_FIELDS.map(([name, key]) => {
    if (!(key in data)) throw new Error(`data.json não contém "${key}" para gerar ${name}.`);
    return `const ${name} = ${JSON.stringify(data[key], null, 2)};`;
  }).join("\n\n") + "\n";
}

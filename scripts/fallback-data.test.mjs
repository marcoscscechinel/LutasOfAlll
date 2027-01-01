import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { FALLBACK_CONSTANTS, renderFallbackData } from "./lib/fallback-data.mjs";
import { validateFallbackText } from "./update-wwe.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));

test("src/js/data/data.js matches data.json and exposes every dashboard constant", async () => {
  const data = JSON.parse(await fs.readFile(path.join(root, "data", "data.json"), "utf8"));
  const expected = renderFallbackData(data);
  const actual = (await fs.readFile(path.join(root, "src", "js", "data", "data.js"), "utf8")).replace(/\r\n/g, "\n");

  assert.equal(actual, expected, "run node scripts/build-pages.mjs after changing data.json");
  validateFallbackText(actual);
  for (const name of FALLBACK_CONSTANTS) {
    assert.match(actual, new RegExp(`^const\\s+${name}\\b`, "m"));
  }
  assert.ok(data.roster.length > 0);
  assert.ok(data.champions.length > 0);
});

test("fallback validation rejects a file missing dashboard constants", () => {
  assert.throws(
    () => validateFallbackText("const WRESTLER_IMAGES = {};\n"),
    /missing DATA_UPDATED_AT/
  );
});

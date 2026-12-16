import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { atomicWriteJson, parseJsonText, readJsonFile } from "./lib/atomic-json.mjs";

test("atomic JSON write leaves existing data untouched when validation fails", async (t) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "atomic-json-test-"));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const file = path.join(dir, "data.json");
  await fs.writeFile(file, '{"good":true}\n');

  await assert.rejects(
    atomicWriteJson(file, { good: false }, (value) => {
      if (!value.good) throw new Error("validation failed");
    }),
    /validation failed/
  );
  assert.deepEqual(await readJsonFile(file), { good: true });
  assert.deepEqual(await fs.readdir(dir), ["data.json"]);
});

test("JSON reader rejects BOM and malformed JSON with file context", () => {
  assert.throws(() => parseJsonText("\uFEFF{}", "sample.json"), /sample\.json.*BOM/);
  assert.throws(() => parseJsonText("{broken", "sample.json"), /sample\.json.*JSON inválido/);
});

test("JSON reader rejects invalid UTF-8 bytes", async (t) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "atomic-json-test-"));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const file = path.join(dir, "bad.json");
  await fs.writeFile(file, Buffer.from([0x7b, 0xff, 0x7d]));

  await assert.rejects(readJsonFile(file), /não está codificado em UTF-8 válido/);
});

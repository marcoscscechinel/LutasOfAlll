import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import { TextDecoder } from "node:util";

export function parseJsonText(text, filePath = "JSON") {
  if (text.charCodeAt(0) === 0xfeff) {
    throw new Error(`${filePath} contém BOM; esperado UTF-8 sem BOM.`);
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`${filePath} contém JSON inválido: ${error.message}`, { cause: error });
  }
}

export async function readJsonFile(filePath) {
  const contents = await fs.readFile(filePath);
  try {
    return parseJsonText(new TextDecoder("utf-8", { fatal: true }).decode(contents), filePath);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(`${filePath} não está codificado em UTF-8 válido.`, { cause: error });
    }
    throw error;
  }
}

export async function atomicWriteText(filePath, text) {
  if (text.charCodeAt(0) === 0xfeff) {
    throw new Error(`Recusado gravar ${filePath}: texto contém BOM.`);
  }
  const temporaryPath = `${filePath}.${process.pid}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(temporaryPath, text, { encoding: "utf8", flag: "wx" });
    await fs.rename(temporaryPath, filePath);
  } finally {
    await fs.rm(temporaryPath, { force: true });
  }
}

export async function atomicWriteJson(filePath, value, validate = () => {}) {
  const text = `${JSON.stringify(value, null, 2)}\n`;
  const parsed = parseJsonText(text, filePath);
  validate(parsed);
  await atomicWriteText(filePath, text);
}

import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { readJsonFile } from "./lib/atomic-json.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const schemaPath = path.join(root, "data", "data.schema.json");

function matchesType(value, type) {
  if (type === "null") return value === null;
  if (type === "array") return Array.isArray(value);
  if (type === "object") return value !== null && typeof value === "object" && !Array.isArray(value);
  if (type === "integer") return Number.isInteger(value);
  return typeof value === type;
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function validate(value, rule, location, errors) {
  if (rule.type) {
    const accepted = Array.isArray(rule.type) ? rule.type : [rule.type];
    if (!accepted.some((type) => matchesType(value, type))) {
      errors.push(`${location}: esperado ${accepted.join(" ou ")}`);
      return;
    }
  }
  if (rule.enum && !rule.enum.includes(value)) errors.push(`${location}: valor fora do enum`);
  if (rule.format === "date" && !validDate(value)) errors.push(`${location}: data ISO inválida`);
  if (rule.format === "uri") {
    try {
      const url = new URL(value);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      errors.push(`${location}: URL inválida`);
    }
  }
  if (typeof value === "string" && rule.minLength && value.length < rule.minLength) {
    errors.push(`${location}: texto vazio ou curto demais`);
  }
  if (Array.isArray(value)) {
    if (rule.minItems && value.length < rule.minItems) errors.push(`${location}: lista vazia ou incompleta`);
    if (rule.items) value.forEach((item, index) => validate(item, rule.items, `${location}[${index}]`, errors));
  }
  if (typeof value === "number" && rule.minimum != null && value < rule.minimum) {
    errors.push(`${location}: número abaixo do mínimo`);
  }
  if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const required of rule.required || []) {
      if (!(required in value)) errors.push(`${location}.${required}: campo obrigatório ausente`);
    }
    for (const [key, propertyRule] of Object.entries(rule.properties || {})) {
      if (key in value) validate(value[key], propertyRule, `${location}.${key}`, errors);
    }
    if (rule.additionalProperties && typeof rule.additionalProperties === "object") {
      for (const [key, propertyValue] of Object.entries(value)) {
        if (!(key in (rule.properties || {}))) {
          validate(propertyValue, rule.additionalProperties, `${location}.${key}`, errors);
        }
      }
    } else if (rule.additionalProperties === false) {
      for (const key of Object.keys(value)) {
        if (!(key in (rule.properties || {}))) errors.push(`${location}.${key}: campo não reconhecido`);
      }
    }
  }
}

export function validateData(data, schema) {
  const errors = [];
  validate(data, schema, "data.json", errors);

  for (const [index, ple] of (data?.ples || []).entries()) {
    if (ple.status === "upcoming" && !ple.dateIso && ple.revisaoPendente !== true) {
      errors.push(`data.json.ples[${index}]: evento sem dateIso precisa de revisaoPendente`);
    }
  }
  for (const [index, match] of (data?.upcomingMatches || []).entries()) {
    if (!match.dateIso && match.revisaoPendente !== true) {
      errors.push(`data.json.upcomingMatches[${index}]: luta sem dateIso precisa de revisaoPendente`);
    }
  }
  const names = (data?.roster || []).map((wrestler) => wrestler.name);
  const duplicateNames = names.filter((name, index) => names.indexOf(name) !== index);
  for (const name of new Set(duplicateNames)) errors.push(`roster: nome duplicado (${name})`);
  return errors;
}

export async function assertValidData(data, schema = null) {
  schema ||= await readJsonFile(schemaPath);
  const errors = validateData(data, schema);
  if (errors.length) {
    throw new Error(`Validação de data.json falhou (${errors.length} erro(s)):\n- ${errors.join("\n- ")}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const data = await readJsonFile(path.join(root, "data", "data.json"));
    await assertValidData(data);
    console.log(`data.json válido: ${data.roster.length} perfis com sete seções e datas verificadas.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

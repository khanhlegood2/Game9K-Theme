import type { Language } from "./translations";
import { enToVi, viToEn } from "./translations";

/** Translate one complete text node or attribute, retaining its surrounding whitespace. */
export function translateText(value: string, language: Language): string {
  const key = value.replace(/\s+/g, " ").trim();
  if (!key) return value;

  const result = language === "en" ? viToEn[key] : enToVi[key];
  if (result === undefined) return value;

  const leading = value.match(/^\s*/)?.[0] ?? "";
  const trailing = value.match(/\s*$/)?.[0] ?? "";
  return leading + result + trailing;
}

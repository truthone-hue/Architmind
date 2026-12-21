// Sauvegarde et chargement (JSON), export OBJ, brouillon local.
import type { Model, ModelJSON } from "../geometry/model";
import type { ModelView } from "../geometry/view";
export const FORMAT = "architmind-modeler";
export function toFile(model: Model): string { return JSON.stringify({ format: FORMAT, version: 1, unit: "m", model: model.toJSON() }); }
export function fromFile(text: string): ModelJSON {
  const j = JSON.parse(text); if (j && j.format === FORMAT && j.model && Array.isArray(j.model.v)) return j.model;
  throw new Error("Ce fichier n'est pas un modèle ArchitMind.");
}
export function download(name: string, data: Blob | string, type = "application/json") {
  const b = typeof data === "string" ? new Blob([data], { type }) : data, a = document.createElement("a");
  a.href = URL.createObjectURL(b); a.download = name; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
export function pickFile(accept: string): Promise<File | null> {
  return new Promise(res => { const i = document.createElement("input"); i.type = "file"; i.accept = accept; i.onchange = () => res(i.files?.[0] || null); i.click(); });
}
/** OBJ (axe Z vers le haut converti en Y vers le haut, comme attendu par la plupart des logiciels). */
export function toOBJ(model: Model, view: ModelView): string {
  const out = ["# ArchitMind — modèle exporté", "o architmind"]; let n = 0;
  for (const f of model.faces.values()) { let t; try { t = view.triangulate(f); } catch { continue; }
    for (let i = 0; i < t.length; i += 3) { for (let k = 0; k < 3; k++) { const p = t[i + k]; out.push(`v ${p[0].toFixed(4)} ${p[2].toFixed(4)} ${(-p[1]).toFixed(4)}`); } out.push(`f ${n + 1} ${n + 2} ${n + 3}`); n += 3; } }
  return out.join("\n") + "\n";
}
const KEY = "am_modeler_draft_v1";
export function saveDraft(model: Model) { try { localStorage.setItem(KEY, toFile(model)); } catch { /* stockage indisponible */ } }
export function loadDraft(): ModelJSON | null { try { const t = localStorage.getItem(KEY); return t ? fromFile(t) : null; } catch { return null; } }
export function clearDraft() { try { localStorage.removeItem(KEY); } catch { /* rien */ } }

// Unités : le modèle est toujours en mètres ; l'affichage suit le choix de l'utilisateur (m, cm, mm).
export type Units = "m" | "cm" | "mm";
const nf = (v: number, d: number) => v.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
export function fmt(m: number, u: Units): string {
  if (u === "cm") return nf(Math.round(m * 1000) / 10, 1) + " cm";
  if (u === "mm") return nf(Math.round(m * 1000), 0) + " mm";
  return nf(Math.round(m * 100) / 100, 2) + " m";
}
export function fmtArea(m2: number): string { return nf(Math.round(m2 * 100) / 100, 2) + " m²"; }
/** « 2,5 » « 2.5m » « 250 cm » « 2500mm » → mètres. Sans unité : l'unité affichée. */
export function parseLength(s: string, u: Units): number | null {
  const m = /^\s*(-?\d+(?:[.,]\d+)?|-?[.,]\d+)\s*(mm|cm|m)?\s*$/i.exec(s);
  if (!m) return null;
  const v = parseFloat(m[1].replace(",", "."));
  const unit = (m[2] || u).toLowerCase();
  return unit === "mm" ? v / 1000 : unit === "cm" ? v / 100 : v;
}
/** « 4;3 » « 4 x 3 » « 400cm*300cm » → [4, 3] */
export function parseLengths(s: string, u: Units): number[] | null {
  const parts = s.split(/\s*[;x×*]\s*|\s+/i).filter(Boolean);
  const out: number[] = [];
  for (const p of parts) { const v = parseLength(p, u); if (v === null) return null; out.push(v); }
  return out.length ? out : null;
}

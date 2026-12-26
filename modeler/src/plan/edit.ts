// Gestes sur le plan : cloison, porte intérieure, nom de pièce, effacer. Fonctions sans affichage (testables).
import type { Item, Door, Model } from "../geometry/model";
import type { Level, P2 } from "./section";
import { inRegion, segDist } from "./rooms";
const sub = (a: P2, b: P2): P2 => [a[0] - b[0], a[1] - b[1]], add = (a: P2, d: P2, k = 1): P2 => [a[0] + d[0] * k, a[1] + d[1] * k], dot = (a: P2, b: P2) => a[0] * b[0] + a[1] * b[1], left = (u: P2): P2 => [-u[1], u[0]], r5 = (x: number) => Math.round(x / 0.05) * 0.05;
const xy = (q: Item, i: number): P2 => [q.p[i][0], q.p[i][1]];
export const wallRect = (q: Item): P2[] => { const a = xy(q, 0), b = xy(q, 1), l = Math.hypot(...sub(b, a)) || 1, u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = left(u), s = q.w / 2; return [add(a, n, -s), add(b, n, -s), add(b, n, s), add(a, n, s)]; };
/** Première rencontre depuis o dans la direction d : mur extérieur (face intérieure) ou cloison. */
function ray(L: Level, o: P2, d: P2, skip?: number): { t: number; wall: boolean; cos: number } | null {
  let best: { t: number; wall: boolean; cos: number } | null = null;
  const test = (p: P2[], wall: boolean) => p.forEach((a, i) => { const b = p[(i + 1) % p.length], s = sub(b, a), D = d[0] * s[1] - d[1] * s[0]; if (Math.abs(D) < 1e-9) return; const w = sub(a, o), t = (w[0] * s[1] - w[1] * s[0]) / D, u = (w[0] * d[1] - w[1] * d[0]) / D; if (t > 1e-6 && u >= -1e-6 && u <= 1 + 1e-6 && (!best || t < best.t)) best = { t, wall, cos: Math.abs(D) / Math.hypot(...s) }; });
  for (const l of L.loops) if (l.closed && !l.solid) test(l.inner, true); else if (l.solid) test(l.p, false); for (const q of L.walls) if (q.id !== skip) test(wallRect(q), false); return best;
}
/** Direction principale de la maison : le plus long mur extérieur. */
function axes(L: Level): P2 { let m = 0, u: P2 = [1, 0]; for (const l of L.loops) if (l.outer) l.p.forEach((a, i) => { const s = sub(l.p[(i + 1) % l.p.length], a), k = Math.hypot(...s); if (k > m + 1e-6) { m = k; u = [s[0] / k, s[1] / k]; } }); return u; }
/** Cloison tirée de a à b : redressée, calée à 5 cm près des murs voisins, bouts prolongés jusqu'aux murs. tol = précision du doigt (m). */
export function fitWall(L: Level, a: P2, b: P2, tol: number, wall: number, w = 0.1): Item | string {
  let s = sub(b, a), l = Math.hypot(...s); if (l < 0.4) return "Faites glisser d'un mur à l'autre."; let u: P2 = [s[0] / l, s[1] / l]; const m = axes(L);
  for (const c of [m, left(m)]) if (Math.abs(dot(u, c)) > 0.966) { const k = dot(u, c) > 0 ? 1 : -1, mid = add(a, s, 0.5); u = [c[0] * k, c[1] * k]; a = add(mid, u, -l / 2); b = add(mid, u, l / 2); }
  const n = left(u), mid = add(a, u, l / 2); if (!L.rooms.some(r => inRegion(r, mid)) && !L.rooms.some(r => inRegion(r, add(mid, n, 0.15)) || inRegion(r, add(mid, n, -0.15)))) return "Tracez la cloison à l'intérieur de la maison.";
  // dans l'alignement d'une cloison existante, sinon distance ronde au mur le plus proche
  let off: number | null = null; for (const q of L.walls) { const c = xy(q, 0), v = sub(xy(q, 1), c), k = dot(sub(c, mid), n); if (Math.abs(v[0] * u[1] - v[1] * u[0]) < 0.02 * Math.hypot(...v) && Math.abs(k) < tol * 0.35 && (off === null || Math.abs(k) < Math.abs(off))) off = k; }
  if (off === null) { const p = ray(L, mid, n), q = ray(L, mid, [-n[0], -n[1]]), h = p && (!q || p.t < q.t) ? p : q; if (h) { const d = Math.max(0, r5(h.t - w / 2)); off = (h === p ? 1 : -1) * (h.t - w / 2 - d); } }
  if (off) { a = add(a, n, off); b = add(b, n, off); }
  // un bout arrêté à moins de 75 cm d'un mur est prolongé jusqu'à lui (au-delà, c'est un passage voulu)
  const end = (p: P2, d: P2): P2 => { const k = Math.min(tol, l * 0.45), h = ray(L, add(p, d, -k), d); return h && h.t < k + Math.max(k, 0.75) ? add(p, d, -k + h.t + (h.wall ? wall / Math.max(0.3, h.cos) - 0.02 : 0.05)) : p; };
  const A = end(a, [-u[0], -u[1]]), B = end(b, u); if (Math.hypot(...sub(B, A)) < 0.4) return "Trop court : au moins 0,40 m.";
  if (L.walls.some(q => { const R = [xy(q, 0), xy(q, 1)], t = R.map(p => dot(sub(p, A), u)), e = R.map(p => Math.abs(dot(sub(p, A), n))); return Math.max(...e) < 0.09 && Math.min(Math.max(...t), Math.hypot(...sub(B, A))) - Math.max(Math.min(...t), 0) > 0.15; })) return "Il y a déjà une cloison ici.";
  return { id: 0, k: "wall", p: [[A[0], A[1], L.z], [B[0], B[1], L.z]], w, h: L.height };
}
/** Distances libres de part et d'autre de la cloison (à gauche ou en bas d'abord). */
export function sides(L: Level, q: Item): { n: P2; d: number; name: string }[] {
  const a = xy(q, 0), b = xy(q, 1), l = Math.hypot(...sub(b, a)), u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; let n = left(u); const v = Math.abs(n[0]) > Math.abs(n[1]); if (v ? n[0] > 0 : n[1] > 0) n = [-n[0], -n[1]];
  return [n, [-n[0], -n[1]] as P2].map((k, i) => { const h = ray(L, add(a, u, l / 2), k, q.id); return { n: k, d: h ? h.t - q.w / 2 : NaN, name: v ? (i ? "droite" : "gauche") : i ? "haut" : "bas" }; });
}
/** Règle la distance libre du premier côté (gauche ou bas). */
export function setSide(L: Level, q: Item, d: number): Item | string { const [s, o] = sides(L, q); if (!(d >= 0 && Number.isFinite(s.d)) || (Number.isFinite(o.d) && d > s.d + o.d)) return "Cette distance ne tient pas dans la pièce."; return { ...q, p: q.p.map(p => [p[0] + s.n[0] * (s.d - d), p[1] + s.n[1] * (s.d - d), p[2]] as [number, number, number]) }; }
export interface Hit { q: Item; t: number; side: 1 | -1; door: number; d: number }
export function pick(L: Level, c: P2, tol: number): Hit | null {
  let best: Hit | null = null; for (const q of L.walls) { const a = xy(q, 0), b = xy(q, 1), d = Math.max(0, segDist(c, a, b) - q.w / 2), l = Math.hypot(...sub(b, a)), u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; if (d > tol || (best && d >= best.d)) continue; const t = dot(sub(c, a), u); best = { q, t, d, side: dot(sub(c, a), left(u)) >= 0 ? 1 : -1, door: (q.doors || []).findIndex(k => Math.abs(k.t - t) < k.w / 2) }; } return best;
}
/** Pose une porte dans la cloison visée, ou change le sens d'ouverture d'une porte déjà là. */
export function fitDoor(L: Level, h: Hit, w: number, wall: number): Item | string {
  const q = h.q, D = q.doors || []; if (h.door >= 0) { const o = D[h.door], n: Door = o.s === 1 ? { ...o, s: -1 } : { ...o, s: 1, r: o.r ? 0 : 1 }; return { ...q, doors: D.map((d, i) => (i === h.door ? n : d)) }; }
  const l = Math.hypot(...sub(xy(q, 1), xy(q, 0))), a = xy(q, 0), u: P2 = [(xy(q, 1)[0] - a[0]) / l, (xy(q, 1)[1] - a[1]) / l], inWall = (p: P2) => (L.loops.some(k => k.outer && k.p.some((c, i) => segDist(p, c, k.p[(i + 1) % k.p.length]) < 0.05)) ? wall : 0.05), lo = inWall(a) + 0.05 + w / 2, hi = l - inWall(xy(q, 1)) - 0.05 - w / 2;
  if (hi < lo - 1e-6) return "Cette cloison est trop courte pour cette porte."; const t = Math.max(lo, Math.min(hi, r5(h.t)));
  if (D.some(d => Math.abs(d.t - t) < (d.w + w) / 2 + 0.05)) return "Pas la place : il y a déjà une porte à côté.";
  // pas de porte à l'endroit où une autre cloison arrive
  if (L.walls.some(k => k.id !== q.id && [0, 1].some(i => { const p = xy(k, i), e = dot(sub(p, a), u); return segDist(p, a, xy(q, 1)) < 0.15 && Math.abs(e - t) < (w + k.w) / 2; }))) return "Pas la place : une autre cloison arrive ici.";
  return { ...q, doors: [...D, { t, w, h: Math.min(2.04, q.h - 0.05), s: h.side, r: 0 }] };
}
/** « Chambre », puis « Chambre 2 », « Chambre 3 »… */
export function roomName(m: Model, n: string, but?: number): string { const N = new Set([...m.items.values()].filter(q => q.k === "room" && q.id !== but).map(q => q.name)); if (!N.has(n)) return n; for (let i = 2; ; i++) if (!N.has(n + " " + i)) return n + " " + i; }

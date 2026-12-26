// Du modèle 3D aux plans : coupe horizontale de chaque niveau (murs, ouvertures, poteaux, garde-corps, terrasses).
import { Model, Opening, Item } from "../geometry/model";
import { V3, planeBasis, inPoly } from "../geometry/vec";
import { regions, inRegion, Region } from "./rooms";
import { wallRect } from "./edit";

export type P2 = [number, number];
export interface Loop { p: P2[]; closed: boolean; /** plein : poteau, cloison ou mur dessiné avec sa vraie épaisseur */ solid: boolean; outer: boolean; area: number; inner: P2[] }
export interface PlanOpening { k: "window" | "door"; c: P2; n: P2; u: P2; w: number; h: number; sill: number }
export interface Room extends Region { name: string; id?: number }
export interface Level { z: number; name: string; /** hauteur des cloisons */ height: number; walls: Item[]; rooms: Room[]; loops: Loop[]; openings: PlanOpening[]; posts: { c: P2; w: number }[]; rails: [P2, P2][]; below: P2[][]; above: P2[][]; terraces: { p: P2[]; area: number }[]; net: number; gross: number }
interface Seg { a: P2; b: P2 }

export const CUT = 1.2;
const d2 = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const area2 = (p: P2[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;

/** Traits de coupe à la hauteur c ; l'intérieur du volume est à gauche du trait a → b. */
function cut(m: Model, c: number): Seg[] {
  const out: Seg[] = []; c += 0.00137;
  for (const f of m.faces.values()) {
    const n = m.normal(f), l = Math.hypot(n[0], n[1]); if (l < 0.05) continue; const d: P2 = [-n[1] / l, n[0] / l], X: P2[] = [];
    for (const r of m.rings(f)) r.forEach((v, i) => { const a = m.p(v), b = m.p(r[(i + 1) % r.length]); if (a[2] > c !== b[2] > c) { const t = (c - a[2]) / (b[2] - a[2]); X.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } });
    X.sort((a, b) => (a[0] - b[0]) * d[0] + (a[1] - b[1]) * d[1]); for (let i = 0; i + 1 < X.length; i += 2) if (d2(X[i], X[i + 1]) > 1e-4) out.push({ a: X[i], b: X[i + 1] });
  }
  return out;
}
function chain(segs: Seg[]): { p: P2[]; closed: boolean }[] {
  const left = new Set(segs), out: { p: P2[]; closed: boolean }[] = [];
  while (left.size) {
    // on part de préférence d'un bout libre (mur isolé), sinon de n'importe quel trait d'un contour fermé
    const s = [...left].find(q => ![...left].some(r => r !== q && d2(r.b, q.a) < 2e-3)) || [...left][0]; left.delete(s); const p: P2[] = [s.a, s.b]; let closed = false;
    for (;;) { const e = p[p.length - 1]; if (p.length > 2 && d2(e, p[0]) < 2e-3) { p.pop(); closed = true; break; } const n = [...left].find(q => d2(q.a, e) < 2e-3); if (!n) break; left.delete(n); p.push(n.b); }
    // points alignés retirés
    for (let i = p.length - 1; i >= 0 && p.length > 2; i--) { if (!closed && (i === 0 || i === p.length - 1)) continue; const a = p[(i - 1 + p.length) % p.length], b = p[i], c = p[(i + 1) % p.length]; if (Math.abs((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) < 1e-6 * Math.max(1, d2(a, c))) p.splice(i, 1); }
    out.push({ p, closed });
  }
  return out;
}
/** Contour décalé de t vers l'intérieur (à gauche). */
export function offset(p: P2[], t: number, closed = true): P2[] {
  const N = p.length, dir = (i: number): P2 => { const a = p[(i + N) % N], b = p[(i + 1 + N) % N], l = d2(a, b) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  return p.map((q, i) => { const e = dir(!closed && i === N - 1 ? i - 1 : i), f = dir(!closed && i === 0 ? 0 : i - 1), k = 1 + e[0] * f[0] + e[1] * f[1], s = t / Math.max(0.2, k); return [q[0] - (e[1] + f[1]) * s, q[1] + (e[0] + f[0]) * s]; });
}
/** Point bien à l'intérieur d'un contour (pour y écrire). */
export function inside(p: P2[], avoid: P2[][] = []): P2 {
  const xs = p.map(q => q[0]), ys = p.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); let best: P2 = [(x0 + x1) / 2, (y0 + y1) / 2], bd = -1;
  const far = (q: P2, r: P2[]) => Math.min(...r.map((a, i) => { const b = r[(i + 1) % r.length], vx = b[0] - a[0], vy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * vx + (q[1] - a[1]) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(a[0] + vx * t - q[0], a[1] + vy * t - q[1]); }));
  for (let i = 1; i < 24; i++) for (let j = 1; j < 24; j++) { const q: P2 = [x0 + ((x1 - x0) * i) / 24, y0 + ((y1 - y0) * j) / 24]; if (!inPoly(q, p) || avoid.some(r => inPoly(q, r))) continue; const d = Math.min(far(q, p), ...avoid.map(r => far(q, r))) - 0.02 * d2(q, [(x0 + x1) / 2, (y0 + y1) / 2]); if (d > bd) { bd = d; best = q; } }
  return best;
}
export function levels(m: Model, wall = 0.2): Level[] {
  const B = m.bounds(); if (!B || !m.faces.size) return [];
  // copie sans fenêtres, portes, poteaux ni garde-corps : murs pleins
  const g = new Model(); g.load(JSON.parse(JSON.stringify(m.toJSON()))); for (const id of [...m.items.keys(), ...m.openings.keys()]) g.removeOpening(id);
  const flat = [...g.faces.values()].filter(f => Math.abs(g.normal(f)[2]) > 0.99).map(f => ({ z: g.p(f.loop[0])[2], up: g.normal(f)[2] > 0, area: g.area(f), p: f.loop.map(v => g.p(v).slice(0, 2) as P2) }));
  const vz = [...g.faces.values()].flatMap(f => f.loop.map(v => g.p(v)[2])); if (!vz.length) return []; const z0 = Math.min(...vz), span = (o: Opening) => { const z = m.openingCenter(o)[2]; return { lo: z - o.h / 2, mid: z }; };
  // niveaux : le sol, puis les dalles assez grandes et les bas de porte où une coupe rencontre des murs, à 2 m au moins les uns des autres
  const Z = [z0], cand = [...flat.filter(f => f.up && f.area > 4).map(f => ({ z: f.z, a: f.area })), ...[...m.openings.values()].filter(o => o.k === "door").map(o => ({ z: span(o).lo - 0.02, a: 1e3 }))].sort((a, b) => b.a - a.a);
  for (const c of cand) if (Z.every(z => Math.abs(z - c.z) > 1.99) && cut(g, c.z + CUT).length) Z.push(c.z);
  // fenêtres trop hautes pour le niveau du dessous : un étage sans dalle dessinée
  for (const o of [...m.openings.values()].sort((a, b) => span(a).mid - span(b).mid)) { const s = span(o), L = Math.max(...Z.filter(z => z <= s.mid)); if (s.mid - L > 3.3) { const z = Math.max(L + 2.2, Math.round((s.lo - 1) / 0.05) * 0.05); if (Z.every(q => Math.abs(q - z) > 1.99)) Z.push(z); } }
  Z.sort((a, b) => a - b);
  return Z.map((z, i) => {
    const top = Z[i + 1] ?? Infinity, C = z + CUT, raw = chain(cut(g, C));
    const loops: Loop[] = raw.map(({ p, closed }) => { const a = closed ? area2(p) : 0, per = p.reduce((s, q, k) => s + (closed || k < p.length - 1 ? d2(q, p[(k + 1) % p.length]) : 0), 0), inner = offset(p, closed ? wall : 0.1, closed); return { p, closed, area: a, inner, outer: false, solid: closed && a > 0 && ((2 * a) / per < 0.45 || area2(inner) < 0.05) }; });
    for (const l of loops) l.outer = l.closed && l.area > 0 && !l.solid && !loops.some(q => q !== l && q.closed && !q.solid && q.area > l.area && inPoly(inside(l.p), q.p));
    const room = loops.filter(l => l.outer), holes = loops.filter(l => l.closed && l.area < 0), inRoom = (q: P2) => room.some(l => inPoly(q, l.p)) && !holes.some(l => inPoly(q, l.p));
    const openings = [...m.openings.values()].filter(o => { const s = span(o).mid; return s >= z && s < top; }).map(o => { const n = m.normal(m.openingHost(o.id)!), c: V3 = m.openingCenter(o), u = planeBasis(n)[0]; return { k: o.k, c: [c[0], c[1]] as P2, n: [n[0], n[1]] as P2, u: [u[0], u[1]] as P2, w: o.w, h: o.h, sill: c[2] - o.h / 2 - z }; });
    const its = [...m.items.values()].filter(q => q.p[0][2] > z - 0.3 && q.p[0][2] < Math.min(top - 0.3, z + 2));
    const terraces = i ? flat.filter(f => f.up && Math.abs(f.z - z) < 0.05 && f.area > 1 && !inRoom(inside(f.p))).map(f => ({ p: f.p, area: f.area })) : [];
    const mine = [...m.items.values()].filter(q => Math.abs(q.p[0][2] - z) < 0.3), walls = mine.filter(q => q.k === "wall"), tags = mine.filter(q => q.k === "room");
    // hauteur : jusqu'au niveau suivant, sinon jusqu'au toit au-dessus du niveau
    const roof = flat.filter(f => f.z > z + 1.8 && room.some(l => inPoly(inside(l.p), f.p) || inPoly(inside(f.p), l.p))).map(f => f.z), height = Math.min(top, ...roof) - z, H = Number.isFinite(height) ? height : 2.8;
    const reg = regions(room.map(l => l.inner), [...holes.map(l => l.inner), ...loops.filter(l => l.solid).map(l => l.p), ...walls.map(wallRect)]); let k = 0;
    const rooms: Room[] = reg.map(r => { const t = tags.find(q => inRegion(r, [q.p[0][0], q.p[0][1]])); return { ...r, name: (t?.name && String(t.name).slice(0, 28)) || (reg.length > 1 ? "Pièce " + ++k : ""), id: t?.id }; });
    return { z, height: H, walls, rooms, name: i ? "Étage " + i : "Rez-de-chaussée", loops, openings, terraces,
      posts: its.filter(q => q.k === "post").map(q => ({ c: [q.p[0][0], q.p[0][1]] as P2, w: q.w })), rails: its.filter(q => q.k === "rail").map(q => q.p.map(p => [p[0], p[1]]) as [P2, P2]),
      below: flat.filter(f => f.up && f.z <= C && (i > 0 || f.z > z0 + 1e-3)).map(f => f.p), above: flat.filter(f => f.up && f.z > C).map(f => f.p),
      net: rooms.reduce((s, r) => s + r.area, 0), gross: room.reduce((s, l) => s + l.area, 0) + holes.reduce((s, l) => s + l.area, 0) };
  });
}

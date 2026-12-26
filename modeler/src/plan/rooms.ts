// Pièces : zones libres entre les murs et les cloisons. Découpe exacte en bandes verticales (trapèzes), sans quadrillage.
import type { P2 } from "./section";
import { inPoly } from "../geometry/vec";
export interface Trap { x0: number; x1: number; a0: number; a1: number; b0: number; b1: number }
export interface Region { traps: Trap[]; area: number; box: [number, number, number, number]; at: P2; /** distance libre autour du point d'écriture */ r: number }
/** Deux zones qui se touchent sur moins de 5 cm sont considérées séparées (petit jour au bout d'une cloison). */
const GAP = 0.05;
export const segDist = (q: P2, a: P2, b: P2) => { const vx = b[0] - a[0], vy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * vx + (q[1] - a[1]) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(a[0] + vx * t - q[0], a[1] + vy * t - q[1]); };
export const inTrap = (t: Trap, q: P2) => { if (q[0] < t.x0 || q[0] > t.x1) return false; const k = (q[0] - t.x0) / (t.x1 - t.x0 || 1); return q[1] >= t.a0 + (t.a1 - t.a0) * k && q[1] <= t.b0 + (t.b1 - t.b0) * k; };
export const inRegion = (r: Region, q: P2) => r.traps.some(t => inTrap(t, q));
export function regions(rooms: P2[][], blocks: P2[][], min = 0.3): Region[] {
  const E: [P2, P2][] = []; for (const p of [...rooms, ...blocks]) p.forEach((a, i) => E.push([a, p[(i + 1) % p.length]]));
  let xs = E.map(e => e[0][0]);
  for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) { const [a, b] = E[i], [c, d] = E[j], rx = b[0] - a[0], ry = b[1] - a[1], sx = d[0] - c[0], sy = d[1] - c[1], D = rx * sy - ry * sx; if (Math.abs(D) < 1e-12) continue; const t = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / D, u = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / D; if (t > 0 && t < 1 && u > 0 && u < 1) xs.push(a[0] + rx * t); }
  xs = xs.sort((a, b) => a - b).filter((x, i, r) => !i || x - r[i - 1] > 1e-7);
  const free = (q: P2) => rooms.some(p => inPoly(q, p)) && !blocks.some(p => inPoly(q, p)), T: Trap[] = [], up: number[] = [], find = (i: number): number => (up[i] === i ? i : (up[i] = find(up[i]))), join = (i: number, j: number) => { up[find(i)] = find(j); };
  let prev: number[] = [];
  for (let s = 0; s + 1 < xs.length; s++) {
    const x0 = xs[s], x1 = xs[s + 1], xm = (x0 + x1) / 2, Y = E.filter(([a, b]) => Math.min(a[0], b[0]) < xm && Math.max(a[0], b[0]) > xm).map(([a, b]) => { const y = (x: number) => a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); return [y(x0), y(xm), y(x1)]; }).sort((a, b) => a[1] - b[1]), cur: number[] = [];
    for (let i = 0; i + 1 < Y.length; i++) { const lo = Y[i], hi = Y[i + 1]; if (hi[1] - lo[1] < 1e-7 || !free([xm, (lo[1] + hi[1]) / 2])) continue; const k = T.length; T.push({ x0, x1, a0: lo[0], a1: lo[2], b0: hi[0], b1: hi[2] }); up.push(k); const last = cur[cur.length - 1]; if (last !== undefined && Math.abs(T[last].b0 - lo[0]) + Math.abs(T[last].b1 - lo[2]) < 1e-6) join(k, last); cur.push(k); }
    for (const p of prev) for (const c of cur) if (Math.min(T[p].b1, T[c].b0) - Math.max(T[p].a1, T[c].a0) > GAP) join(p, c);
    prev = cur;
  }
  const G = new Map<number, Trap[]>(); T.forEach((t, i) => { const g = find(i); (G.get(g) || G.set(g, []).get(g)!).push(t); });
  const out: Region[] = [];
  for (const t of G.values()) {
    const area = t.reduce((s, q) => s + ((q.b0 - q.a0 + q.b1 - q.a1) / 2) * (q.x1 - q.x0), 0); if (area < min) continue;
    const box: Region["box"] = [Math.min(...t.map(q => q.x0)), Math.min(...t.map(q => Math.min(q.a0, q.a1))), Math.max(...t.map(q => q.x1)), Math.max(...t.map(q => Math.max(q.b0, q.b1)))], mid: P2 = [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2];
    let at = mid, bs = -1, r = 0; const near = E.filter(([a, b]) => Math.max(a[0], b[0]) > box[0] - 0.1 && Math.min(a[0], b[0]) < box[2] + 0.1 && Math.max(a[1], b[1]) > box[1] - 0.1 && Math.min(a[1], b[1]) < box[3] + 0.1);
    for (let i = 1; i < 20; i++) for (let j = 1; j < 20; j++) { const q: P2 = [box[0] + ((box[2] - box[0]) * i) / 20, box[1] + ((box[3] - box[1]) * j) / 20]; if (!t.some(k => inTrap(k, q))) continue; const d = Math.min(...near.map(e => segDist(q, e[0], e[1]))), v = d - 0.03 * Math.hypot(q[0] - mid[0], q[1] - mid[1]); if (v > bs) { bs = v; at = q; r = d; } }
    out.push({ traps: t, area, box, at, r });
  }
  // de haut en bas puis de gauche à droite, comme on lit
  return out.sort((a, b) => (Math.abs(a.at[1] - b.at[1]) > 1 ? b.at[1] - a.at[1] : a.at[0] - b.at[0]));
}

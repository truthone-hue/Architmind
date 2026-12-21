// Petites opérations sur des vecteurs [x, y, z] (sans allocation d'objets three.js dans la géométrie).
export type V3 = [number, number, number];
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export const dist = (a: V3, b: V3) => len(sub(a, b));
export const norm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const lerp = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const EPS = 1e-5;
/** Normale d'un polygone (méthode de Newell), non normalisée : sa longueur vaut 2 × l'aire. */
export function newell(pts: V3[]): V3 {
  let x = 0, y = 0, z = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    x += (a[1] - b[1]) * (a[2] + b[2]); y += (a[2] - b[2]) * (a[0] + b[0]); z += (a[0] - b[0]) * (a[1] + b[1]);
  }
  return [x, y, z];
}
/** Base (u, v) d'un plan de normale n : u horizontal quand c'est possible. */
export function planeBasis(n: V3): [V3, V3] {
  const nn = norm(n);
  let u: V3 = Math.abs(nn[2]) > 0.999 ? [1, 0, 0] : norm(cross([0, 0, 1], nn));
  if (Math.abs(nn[2]) > 0.999 && nn[2] < 0) u = [1, 0, 0];
  const v = norm(cross(nn, u));
  return [u, v];
}
export const to2 = (p: V3, o: V3, u: V3, v: V3): [number, number] => { const d = sub(p, o); return [dot(d, u), dot(d, v)]; };
/** Point dans un polygone 2D (règle pair-impair). */
export function inPoly(p: [number, number], poly: [number, number][]): boolean {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
/** Segments 2D qui se coupent strictement (hors extrémités). */
export function segCross(a: [number, number], b: [number, number], c: [number, number], d: [number, number]): boolean {
  const o = (p: [number, number], q: [number, number], r: [number, number]) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  const d1 = o(a, b, c), d2 = o(a, b, d), d3 = o(c, d, a), d4 = o(c, d, b);
  const e = 1e-9;
  return ((d1 > e && d2 < -e) || (d1 < -e && d2 > e)) && ((d3 > e && d4 < -e) || (d3 < -e && d4 > e));
}
/** Paramètres (s, t) du rapprochement de deux segments [p, p+r] et [q, q+s]. */
export function closestSegSeg(p: V3, r: V3, q: V3, s: V3): [number, number] {
  const w = sub(p, q), a = dot(r, r), b = dot(r, s), c = dot(s, s), d = dot(r, w), e = dot(s, w), den = a * c - b * b;
  if (den < 1e-12) return [NaN, NaN];
  return [(b * e - c * d) / den, (a * e - b * d) / den];
}

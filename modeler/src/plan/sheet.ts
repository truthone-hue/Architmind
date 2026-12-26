// Mise en page A4 paysage (en mm) : mêmes traits pour l'écran (SVG) et pour le PDF.
import type { Model } from "../geometry/model";
import { Level, P2, levels, inside } from "./section";
import { wallRect } from "./edit";

export type Prim =
  | { t: "poly"; p: P2[]; close?: boolean; fill?: string; stroke?: string; w?: number; dash?: [number, number] }
  | { t: "text"; x: number; y: number; s: string; size: number; a?: number; al?: "s" | "m" | "e"; bold?: boolean; c?: string }
  | { t: "img"; x: number; y: number; w: number; h: number; jpg: Jpg };
export interface Jpg { bytes: Uint8Array; w: number; h: number; url: string }
/** ox, oy, k : du modèle (m) vers la page (mm). */
export interface Sheet { title: string; prims: Prim[]; scale?: number; level?: Level; ox?: number; oy?: number; k?: number }
export const W = 297, H = 210;
const INK = "#16181b", GREY = "#8a9099", DIM = "#3b5b8c", SCALES = [20, 25, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500, 750, 1000, 2000];
export const num = (v: number, d = 2) => v.toFixed(d).replace(".", ",");
/** Largeurs des lettres d'Helvetica (millièmes de la taille), pour centrer les textes du PDF. */
const WID = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015,
  667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333,
  556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];
export const textW = (s: string, size: number, bold = false) => { let t = 0; const B = bold ? 1.06 : 1; for (const ch of s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")) { const i = ch.charCodeAt(0) - 32; t += ch === "²" ? 333 : ch === "×" ? 584 : ch === "·" ? 278 : i < 32 ? WID[i] ?? 556 : (WID[i] ?? 556) * B; } return (t / 1000) * size; };

function frame(out: Prim[], title: string, sub: string, date: string, page: string) {
  out.push({ t: "poly", p: [[8, 8], [W - 8, 8], [W - 8, H - 8], [8, H - 8]], close: true, stroke: INK, w: 0.35 }, { t: "poly", p: [[8, H - 26], [W - 8, H - 26]], stroke: INK, w: 0.25 });
  out.push({ t: "text", x: 12, y: H - 18.5, s: title, size: 5, bold: true, c: INK }, { t: "text", x: 12, y: H - 12, s: sub, size: 3, c: INK }, { t: "text", x: W - 12, y: H - 18.5, s: "ArchitMind", size: 4.2, bold: true, al: "e", c: INK }, { t: "text", x: W - 12, y: H - 12, s: date + " · page " + page, size: 3, al: "e", c: INK });
  out.push({ t: "text", x: W / 2 + 28, y: H - 18.5, s: "Document indicatif tiré du dessin 3D.", size: 2.6, al: "m", c: GREY }, { t: "text", x: W / 2 + 28, y: H - 14, s: "À faire vérifier par un professionnel avant travaux.", size: 2.6, al: "m", c: GREY });
}
function planSheet(L: Level, date: string, page: string, wall: number): Sheet {
  const out: Prim[] = [], all: P2[] = [...L.loops.flatMap(l => l.p), ...L.posts.flatMap(q => [[q.c[0] - q.w / 2, q.c[1] - q.w / 2], [q.c[0] + q.w / 2, q.c[1] + q.w / 2]] as P2[]), ...L.rails.flat(), ...L.terraces.flatMap(t => t.p), ...L.above.flat(), ...L.below.flat()];
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const aw = W - 16 - 44, ah = H - 34 - 44, sc = SCALES.find(s => ((x1 - x0) * 1000) / s <= aw && ((y1 - y0) * 1000) / s <= ah) ?? Math.ceil(Math.max(((x1 - x0) * 1000) / aw, ((y1 - y0) * 1000) / ah) / 500) * 500, k = 1000 / sc;
  const ox = W / 2 - ((x0 + x1) / 2) * k, oy = 8 + (H - 34) / 2 + ((y0 + y1) / 2) * k, T = (p: P2): P2 => [ox + p[0] * k, oy - p[1] * k];
  const poly = (p: P2[], o: Partial<Extract<Prim, { t: "poly" }>>) => out.push({ t: "poly", p: p.map(T), ...o });
  const mv = (p: P2, d: P2, l: number): P2 => [p[0] + d[0] * l, p[1] + d[1] * l];
  for (const p of L.below) poly(p, { close: true, stroke: "#b9bec5", w: 0.13 });
  for (const t of L.terraces) poly(t.p, { close: true, fill: "#f3f1ec", stroke: GREY, w: 0.18 });
  // murs : contour extérieur rempli, puis intérieur évidé
  const room = L.loops.filter(l => l.closed && !l.solid && l.area > 0), courts = L.loops.filter(l => l.closed && l.area < 0);
  for (const l of room) poly(l.inner, { close: true, fill: "#ffffff" });
  // cloisons d'abord : les murs extérieurs passent par-dessus leurs bouts
  for (const q of L.walls) poly(wallRect(q), { close: true, fill: "#7c828b", stroke: INK, w: 0.18 });
  for (const q of L.walls) poly(wallRect(q), { close: true, fill: "#7c828b" });
  for (const q of L.walls) { const a: P2 = [q.p[0][0], q.p[0][1]], l = Math.hypot(q.p[1][0] - a[0], q.p[1][1] - a[1]), u: P2 = [(q.p[1][0] - a[0]) / l, (q.p[1][1] - a[1]) / l], n: P2 = [-u[1], u[0]], s = q.w / 2;
    for (const d of q.doors || []) { const A = mv(a, u, d.t - d.w / 2), B = mv(a, u, d.t + d.w / 2), [h, dir] = d.r ? [B, [-u[0], -u[1]] as P2] : [A, u], o: P2 = [n[0] * d.s, n[1] * d.s], H = mv(h, o, s);
      poly([mv(A, n, s + 0.012), mv(B, n, s + 0.012), mv(B, n, -s - 0.012), mv(A, n, -s - 0.012)], { close: true, fill: "#ffffff" }); for (const e of [A, B]) poly([mv(e, n, s), mv(e, n, -s)], { stroke: INK, w: 0.25 });
      poly([H, mv(H, o, d.w)], { stroke: INK, w: 0.3 }); poly(Array.from({ length: 17 }, (_, i) => { const t = (i / 16) * (Math.PI / 2); return mv(mv(H, o, Math.cos(t) * d.w), dir, Math.sin(t) * d.w); }), { stroke: GREY, w: 0.15 }); } }
  for (const l of [...room, ...courts]) { l.p.forEach((a, i) => { const j = (i + 1) % l.p.length; poly([a, l.p[j], l.inner[j], l.inner[i]], { close: true, fill: "#4a4e55", stroke: "#4a4e55", w: 0.1 }); }); poly(l.p, { close: true, stroke: INK, w: 0.3 }); poly(l.inner, { close: true, stroke: INK, w: 0.3 }); }
  // ce qui est au-dessus de la coupe, en pointillés : chaque bord une seule fois, sauf le long des murs
  const onWall = (q: P2) => L.loops.some(l => l.p.some((a, i) => { const b = l.p[(i + 1) % l.p.length], vx = b[0] - a[0], vy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * vx + (q[1] - a[1]) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(a[0] + vx * t - q[0], a[1] + vy * t - q[1]) < 0.02; })), seen = new Set<string>();
  for (const p of L.above) p.forEach((a, i) => { const b = p[(i + 1) % p.length], key = [a, b].map(q => q.map(v => v.toFixed(3)).join()).sort().join("|"); if (seen.has(key)) return; seen.add(key); if ([0.1, 0.5, 0.9].every(t => onWall([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]))) return; poly([a, b], { stroke: GREY, w: 0.18, dash: [2, 1.2] }); });
  for (const l of L.loops) if (l.solid) poly(l.p, { close: true, fill: "#4a4e55", stroke: INK, w: 0.3 }); else if (!l.closed) poly([...l.p, ...[...l.inner].reverse()], { close: true, fill: "#4a4e55", stroke: INK, w: 0.3 });
  for (const q of L.posts) { const s = q.w / 2, [a, b] = q.c; poly([[a - s, b - s], [a + s, b - s], [a + s, b + s], [a - s, b + s]], { close: true, fill: INK, stroke: INK, w: 0.2 }); }
  for (const [a, b] of L.rails) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n: P2 = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; for (const s of [-0.025, 0.025]) poly([mv(a, n, s), mv(b, n, s)], { stroke: DIM, w: 0.18 }); }
  const label = (p: P2, s: string, size: number, o: { a?: number; al?: "s" | "m" | "e"; bold?: boolean; c?: string } = {}) => { const [x, y] = T(p); out.push({ t: "text", x, y, s, size, c: INK, al: "m", ...o }); };
  for (const o of L.openings) {
    const a = mv(o.c, o.u, -o.w / 2), b = mv(o.c, o.u, o.w / 2), i: P2 = [-o.n[0], -o.n[1]], A = mv(a, i, wall), Bq = mv(b, i, wall), ang = Math.abs(o.u[0]) > 0.7 ? 0 : -90;
    poly([mv(a, o.n, 0.02), mv(b, o.n, 0.02), mv(Bq, i, 0.02), mv(A, i, 0.02)], { close: true, fill: "#ffffff" }); poly([a, A], { stroke: INK, w: 0.3 }); poly([b, Bq], { stroke: INK, w: 0.3 }); let far = wall;
    if (o.k === "window") { poly([a, b], { stroke: INK, w: 0.18 }); poly([A, Bq], { stroke: INK, w: 0.18 }); for (const t of [0.42, 0.58]) poly([mv(a, i, wall * t), mv(b, i, wall * t)], { stroke: "#2f7fb5", w: 0.18 }); }
    else { const two = o.w >= 1.3, r = two ? o.w / 2 : o.w; far += r; for (const [h, d] of (two ? [[A, o.u], [Bq, [-o.u[0], -o.u[1]]]] : [[A, o.u]]) as [P2, P2][]) { poly([h, mv(h, i, r)], { stroke: INK, w: 0.35 }); poly(Array.from({ length: 17 }, (_, q) => { const t = (q / 16) * (Math.PI / 2); return mv(mv(h, i, Math.cos(t) * r), d, Math.sin(t) * r); }), { stroke: GREY, w: 0.15 }); } }
    // dimensions de l'ouverture, écrites côté intérieur
    const txt = [`${o.k === "door" ? "P" : "F"} ${num(o.w)} × ${num(o.h)}`, ...(o.k === "window" ? [`allège ${num(o.sill)}`] : [])]; if (ang && o.n[0] > 0) txt.reverse(); const up = ang ? o.n[0] < 0 : o.n[1] > 0;
    txt.forEach((s, q) => { const [x, y] = T(mv(o.c, i, far)), dd = up ? 2.8 + (txt[0] === s || ang ? q : q) * 2.6 : 1.2 + (txt.length - 1 - q) * 2.6; out.push(ang ? { t: "text", x: o.n[0] < 0 ? x + 2.8 + q * 2.6 : x - 1.2 - q * 2.6, y, s, size: 2.1, a: -90, al: "m", c: INK } : { t: "text", x, y: up ? y + dd : y - dd, s, size: 2.1, al: "m", c: INK }); });
  }
  // cotes : une ligne de détail (angles et ouvertures) et une ligne totale de chaque côté
  const [px0, py1] = T([x0, y0]), [px1, py0] = T([x1, y1]);
  const dimLine = (a: P2, b: P2, n: P2, vals: number[], base: number) => {   // a, b en mm ; vals = positions en m depuis base
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], at = (v: number): P2 => mv(a, u, (v - base) * k); out.push({ t: "poly", p: [mv(a, u, -1.5), mv(b, u, 1.5)], stroke: DIM, w: 0.15 });
    vals.forEach(v => { const q = at(v); out.push({ t: "poly", p: [mv(q, n, -1.5), mv(q, n, 1.5)], stroke: DIM, w: 0.12 }, { t: "poly", p: [mv(mv(q, u, -0.9), n, -0.9), mv(mv(q, u, 0.9), n, 0.9)], stroke: DIM, w: 0.35 }); });
    let hi = false; for (let i = 0; i + 1 < vals.length; i++) { const s = num(vals[i + 1] - vals[i]), q = at((vals[i] + vals[i + 1]) / 2), tight = textW(s, 2.4) + 0.8 > (vals[i + 1] - vals[i]) * k; hi = tight && !hi; let g = (Math.atan2(u[1], u[0]) * 180) / Math.PI; if (g > 90 - 1e-6) g -= 180; if (g < -90 - 1e-6) g += 180; const r = (g * Math.PI) / 180, up: P2 = [Math.sin(r), -Math.cos(r)], [x, y] = mv(q, up, hi ? 3.2 : 0.8); out.push({ t: "text", x, y, s, size: 2.4, a: g, al: "m", c: DIM }); }
  };
  const uniq = (v: number[]) => [...v].sort((a, b) => a - b).filter((q, i, r) => !i || q - r[i - 1] > 0.015), free: [P2, P2, P2][] = [];
  const sides: { n: P2; v: number[] }[] = [{ n: [0, -1], v: [] }, { n: [0, 1], v: [] }, { n: [-1, 0], v: [] }, { n: [1, 0], v: [] }], side = (n: P2) => sides.find(s => s.n[0] * n[0] + s.n[1] * n[1] > 0.9998);
  for (const l of [...L.loops.filter(l => l.outer).map(l => l.p), ...L.terraces.map(t => t.p)]) l.forEach((a, i) => { const b = l[(i + 1) % l.length], q = Math.hypot(b[0] - a[0], b[1] - a[1]), n: P2 = [(b[1] - a[1]) / q, -(b[0] - a[0]) / q], s = side(n), c = n[0] ? 1 : 0; if (s) s.v.push(a[c], b[c]); else if (!L.terraces.some(t => t.p === l)) free.push([a, b, n]); });
  for (const o of L.openings) { const s = side(o.n); if (s) { const c = o.n[0] ? 1 : 0; s.v.push(o.c[c] - o.w / 2, o.c[c] + o.w / 2); } }
  for (const s of sides) { const v = uniq(s.v); if (v.length < 2) continue; const tot = [v[0], v[v.length - 1]], rows = v.length > 2 ? [v, tot] : [tot];
    rows.forEach((r, i) => { const e = 9 + i * 7; if (s.n[1]) { const y = s.n[1] < 0 ? py1 + e : py0 - e + 2; dimLine([ox + r[0] * k, y], [ox + r[r.length - 1] * k, y], [0, 1], r, r[0]); } else { const x = s.n[0] < 0 ? px0 - e + 2 : px1 + e; dimLine([x, oy - r[0] * k], [x, oy - r[r.length - 1] * k], [1, 0], r, r[0]); } }); }
  for (const [a, b, n] of free) { const A = T(a), B = T(b), m: P2 = [n[0], -n[1]], len = Math.hypot(b[0] - a[0], b[1] - a[1]); dimLine(mv(A, m, 6), mv(B, m, 6), m, [0, len], 0); }
  // nom, surface et dimensions de chaque pièce ; écriture réduite ou tournée si la pièce est étroite
  for (const q of L.rooms) {
    const [x, y] = T(q.at), bw = q.box[2] - q.box[0], bh = q.box[3] - q.box[1], rect = Math.abs(bw * bh - q.area) < 0.01 * q.area + 0.02, one = L.rooms.length === 1 && !q.name;
    const txt: [string, number, boolean][] = [[one ? L.name : q.name, 3.4, true], [(one ? "Surface intérieure : " : "") + num(q.area) + " m²", 2.7, false], ...(rect && !one ? [[`${num(bw)} × ${num(bh)}`, 2.3, false] as [string, number, boolean]] : [])];
    const wide = Math.max(...txt.map(t => textW(t[0], t[1], t[2]))), W1 = (rect ? bw : Math.min(bw, q.r * 3)) * k - 2, H1 = (rect ? bh : Math.min(bh, q.r * 3)) * k - 2, turn = wide > W1 && H1 > W1, z = Math.max(0.45, Math.min(1, (turn ? H1 : W1) / wide, (turn ? W1 : H1) / 10.5));
    const hw = (wide / 2 + 0.8) * z, box: P2[] = [[-hw, -4.6 * z], [hw, -4.6 * z], [hw, (txt.length > 2 ? 6.9 : 3.8) * z], [-hw, (txt.length > 2 ? 6.9 : 3.8) * z]], R = (a: number, b: number): P2 => (turn ? [x + b, y - a] : [x + a, y + b]);
    out.push({ t: "poly", p: box.map(b => R(...b)), close: true, fill: "#ffffff" }); [-1.2, 2.6, 5.9].forEach((dy, i) => { const t = txt[i]; if (!t) return; const [a, b] = R(0, dy * z); out.push({ t: "text", x: a, y: b, s: t[0], size: t[1] * z, bold: t[2], a: turn ? -90 : 0, al: "m", c: INK }); });
  }
  for (const t of L.terraces) { const c = inside(t.p); label(c, `Terrasse / toit : ${num(t.area)} m²`, 2.8); }
  // échelle graphique
  const unit = [0.5, 1, 2, 5, 10, 20, 50].find(q => q * k * 4 >= 32) ?? 100, bx = 14, by = H - 30; for (let i = 0; i < 4; i++) out.push({ t: "poly", p: [[bx + i * unit * k, by], [bx + (i + 1) * unit * k, by], [bx + (i + 1) * unit * k, by + 1.4], [bx + i * unit * k, by + 1.4]], close: true, fill: i % 2 ? "#ffffff" : INK, stroke: INK, w: 0.15 });
  for (const i of [0, 2, 4]) out.push({ t: "text", x: bx + i * unit * k, y: by - 1, s: num(i * unit, unit < 1 && i ? 0 : 0) + (i === 4 ? " m" : ""), size: 2.2, al: "m", c: INK });
  frame(out, `Plan · ${L.name}`, `Échelle 1:${sc} sur A4 · niveau ${L.z >= 0 ? "+" : ""}${num(L.z)} m · murs dessinés à ${num(wall)} m d'épaisseur`, date, page);
  return { title: L.name, prims: out, scale: sc, level: L, ox, oy, k };
}
/** Dernière page : la liste des pièces, sur trois colonnes. */
function roomSheet(Ls: Level[], date: string, page: string): Sheet {
  const out: Prim[] = []; let col = 0, y = 22; const X = () => 14 + col * 92, step = (h: number) => { y += h; if (y > H - 34) { col++; y = 22; } };
  for (const l of Ls) { if (y > H - 50) { col++; y = 22; } if (col > 2) break; out.push({ t: "text", x: X(), y, s: l.name, size: 3.8, bold: true, c: INK }); step(6.4);
    for (const q of [...l.rooms, null]) { if (col > 2) break; const s = q ? [q.name || l.name, num(q.area) + " m²"] : ["Total", num(l.net) + " m²"]; out.push({ t: "text", x: X(), y, s: s[0], size: 2.9, bold: !q, c: INK }, { t: "text", x: X() + 82, y, s: s[1], size: 2.9, al: "e", bold: !q, c: INK }, { t: "poly", p: [[X(), y + 1.8], [X() + 82, y + 1.8]], stroke: "#d5d8dc", w: 0.12 }); step(5.6); } step(5); }
  frame(out, "Surfaces des pièces", "Surfaces au sol entre les murs et les cloisons", date, page); return { title: "Pièces", prims: out };
}
export function sheets(m: Model, wall: number, date: string, view?: Jpg): Sheet[] {
  const Ls = levels(m, wall).filter(l => l.loops.length); if (!Ls.length) return []; const parts = Ls.some(l => l.rooms.length > 1 || l.rooms.some(q => q.name)), n = Ls.length + (parts ? 2 : 1), out: Prim[] = [];
  // première page : vue 3D et tableaux
  if (view) { const r = Math.min(168 / view.w, 150 / view.h), w = view.w * r, h = view.h * r; out.push({ t: "img", x: 14 + (168 - w) / 2, y: 20 + (150 - h) / 2, w, h, jpg: view }); }
  let y = 22; const row = (c: [string, number, ("s" | "e")?][], bold = false) => { c.forEach(([s, x, al]) => out.push({ t: "text", x, y, s, size: 2.9, al: al || "s", bold, c: INK })); out.push({ t: "poly", p: [[190, y + 1.8], [W - 12, y + 1.8]], stroke: "#d5d8dc", w: 0.12 }); y += 5.6; }, head = (s: string) => { out.push({ t: "text", x: 190, y, s, size: 3.8, bold: true, c: INK }); y += 6.4; };
  head("Surfaces"); row([["Niveau", 190], ["Intérieure", 252, "e"], ["Avec murs", W - 12, "e"]], true); for (const l of Ls) row([[l.name, 190], [num(l.net) + " m²", 252, "e"], [num(l.gross) + " m²", W - 12, "e"]]);
  if (Ls.length > 1) row([["Total", 190], [num(Ls.reduce((s, l) => s + l.net, 0)) + " m²", 252, "e"], [num(Ls.reduce((s, l) => s + l.gross, 0)) + " m²", W - 12, "e"]], true);
  const cnt = new Map<string, number>(); for (const o of m.openings.values()) { const q = `${o.k === "door" ? "Porte" : "Fenêtre"}|${num(o.w)} × ${num(o.h)} m`; cnt.set(q, (cnt.get(q) || 0) + 1); }
  for (const q of m.items.values()) for (const d of q.doors || []) { const t = `Porte intérieure|${num(d.w)} × ${num(d.h)} m`; cnt.set(t, (cnt.get(t) || 0) + 1); }
  if (cnt.size) { y += 5; head("Fenêtres et portes"); row([["Type", 190], ["Largeur × hauteur", 262, "e"], ["Nombre", W - 12, "e"]], true); const R = [...cnt].sort(); for (const [q, c] of R.slice(0, 16)) row([[q.split("|")[0], 190], [q.split("|")[1], 262, "e"], [String(c), W - 12, "e"]]); if (R.length > 16) row([[`et ${R.length - 16} autres tailles`, 190]]); }
  const posts = [...m.items.values()].filter(q => q.k === "post").length, rail = [...m.items.values()].filter(q => q.k === "rail").reduce((s, q) => s + Math.hypot(q.p[1][0] - q.p[0][0], q.p[1][1] - q.p[0][1]), 0);
  if (posts || rail) { y += 5; head("Autres éléments"); if (posts) row([["Poteaux", 190], [String(posts), W - 12, "e"]]); if (rail) row([["Garde-corps", 190], [num(rail) + " m", W - 12, "e"]]); }
  frame(out, "Projet · vue d'ensemble", "Surfaces calculées avec des murs de " + num(wall) + " m, cloisons déduites", date, `1/${n}`);
  return [{ title: "Vue d'ensemble", prims: out }, ...Ls.map((l, i) => planSheet(l, date, `${i + 2}/${n}`, wall)), ...(parts ? [roomSheet(Ls, date, `${n}/${n}`)] : [])];
}
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
export function toSVG(s: Sheet): string {
  const f = (v: number) => +v.toFixed(3);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.title)}"><rect width="${W}" height="${H}" fill="#fff"/>` + s.prims.map(q => q.t === "poly" ? `<path d="M${q.p.map(p => f(p[0]) + " " + f(p[1])).join("L")}${q.close ? "Z" : ""}" fill="${q.fill || "none"}" stroke="${q.stroke || "none"}" stroke-width="${q.w || 0}" stroke-linejoin="round"${q.dash ? ` stroke-dasharray="${q.dash}"` : ""}/>`
    : q.t === "text" ? `<text x="${f(q.x)}" y="${f(q.y)}" font-family="Helvetica,Arial,sans-serif" font-size="${q.size}" fill="${q.c || INK}"${q.bold ? ' font-weight="700"' : ""} text-anchor="${{ s: "start", m: "middle", e: "end" }[q.al || "s"]}"${q.a ? ` transform="rotate(${f(q.a)} ${f(q.x)} ${f(q.y)})"` : ""}>${esc(q.s)}</text>`
    : `<image x="${f(q.x)}" y="${f(q.y)}" width="${f(q.w)}" height="${f(q.h)}" href="${q.jpg.url}"/>`).join("") + "</svg>";
}

// Géométrie B-rep simplifiée : sommets, arêtes, faces (contour extérieur + trous).
// Toutes les modifications passent par ces méthodes ; l'historique enregistre l'état avant chaque commande.
import { V3, add, sub, mul, dot, cross, len, dist, norm, lerp, newell, planeBasis, to2, inPoly, segCross, closestSegSeg } from "./vec";

export interface Face { id: number; loop: number[]; holes: number[][]; color?: string; g?: number }
export type OpeningKind = "window" | "door";
/** Élément posé sur un mur. ring : contour du trou dans le mur (bas gauche, bas droite, haut droite, haut gauche). */
export interface Opening { id: number; k: OpeningKind; w: number; h: number; sill: number; ring: number[] }
/** Élément autonome : poteau (p = pied) ou garde-corps (p = les deux bouts). c : couleur choisie. */
export interface Item { id: number; k: "post" | "rail" | "wall" | "room"; p: V3[]; w: number; h: number; c?: string; name?: string; doors?: Door[] }
/** Porte dans une cloison : t = milieu (m depuis le premier bout), s = côté où elle s'ouvre, r = bout où sont les gonds. */
export interface Door { t: number; w: number; h: number; s: 1 | -1; r: 0 | 1 }
/** Ligne d'un garde-corps le long d'un bord, déjà décalée vers l'intérieur. */
export interface RailEdge { a: V3; b: V3 }
export interface Fit { face: number; k: OpeningKind; w: number; h: number; sill: number; left: number; x: number; y: number; ok: boolean; outer: V3[]; inner: V3[] }
export interface ModelJSON { v: number[][]; e: number[][]; f: { id: number; l: number[]; h?: number[][]; c?: string; g?: number }[]; n: number; o?: Opening[]; i?: Item[] }

const TOL = 1e-4; // 0,1 mm
// fenêtres et portes (mètres) : largeur et relief de l'encadrement, retrait du cadre dans le mur, seuil de porte ; couleurs
const SURROUND = 0.1, RELIEF = 0.04, RETRAIT = 0.12, SEUIL = 0.02;
const C_SUR = "#fdfcfa", C_FRAME = "#3a3d42", C_GLASS = "#8fb4cc", C_DOOR = "#7a4a2b", C_PANEL = "#8f5a36", C_HANDLE = "#d9d4cb", C_POST = "#dcd7cc", C_WALL = "#f6f3ec";
// garde-corps : décalage depuis le bord (m) ; PANE = verre transparent (voir view.ts)
const INSET = 0.06;
export const PANE = "#a9cfe3";
const cyc = <T>(r: T[], i: number) => r[(i + r.length) % r.length];

export class Model {
  verts = new Map<number, V3>();
  edges = new Map<number, [number, number]>();
  faces = new Map<number, Face>();
  openings = new Map<number, Opening>();
  items = new Map<number, Item>();
  /** Sommets des poteaux et garde-corps : jamais soudés au reste du dessin. */
  private solo = new Set<number>();
  private adj = new Map<number, Set<number>>();
  private grid = new Map<string, number>();
  nextId = 1;
  version = 0;

  // ---------- sommets et arêtes ----------
  private key(p: V3) { const q = (x: number) => Math.round(x / TOL); return q(p[0]) + "," + q(p[1]) + "," + q(p[2]); }
  p(id: number): V3 { return this.verts.get(id)!; }
  findVertex(p: V3): number | undefined { return this.grid.get(this.key(p)); }
  addVertex(p: V3): number {
    const k = this.key(p), ex = this.grid.get(k);
    if (ex !== undefined) return ex;
    const id = this.nextId++;
    this.verts.set(id, [p[0], p[1], p[2]]); this.grid.set(k, id); this.adj.set(id, new Set());
    return id;
  }
  moveVertex(id: number, p: V3) {
    const old = this.verts.get(id)!; if (this.grid.get(this.key(old)) === id) this.grid.delete(this.key(old));
    this.verts.set(id, [p[0], p[1], p[2]]); if (!this.solo.has(id)) this.grid.set(this.key(p), id);
  }
  edgeBetween(a: number, b: number): number | undefined {
    for (const e of this.adj.get(a) || []) { const [x, y] = this.edges.get(e)!; if ((x === a && y === b) || (x === b && y === a)) return e; }
  }
  addEdge(a: number, b: number): number {
    if (a === b) return -1;
    const ex = this.edgeBetween(a, b); if (ex !== undefined) return ex;
    const id = this.nextId++; this.edges.set(id, [a, b]); this.adj.get(a)!.add(id); this.adj.get(b)!.add(id);
    return id;
  }
  private dropEdge(e: number) {
    const ab = this.edges.get(e); if (!ab) return;
    this.edges.delete(e); this.adj.get(ab[0])?.delete(e); this.adj.get(ab[1])?.delete(e);
  }
  neighbors(v: number): number[] { return [...(this.adj.get(v) || [])].map(e => { const [a, b] = this.edges.get(e)!; return a === v ? b : a; }); }
  degree(v: number) { return this.adj.get(v)?.size || 0; }
  private usedByFace(v: number) { for (const f of this.faces.values()) for (const r of this.rings(f)) if (r.includes(v)) return true; return false; }
  private dropVertexIfOrphan(v: number) {
    if (this.degree(v) === 0 && !this.usedByFace(v)) { const p = this.verts.get(v); if (p && this.grid.get(this.key(p)) === v) this.grid.delete(this.key(p)); this.verts.delete(v); this.adj.delete(v); this.solo.delete(v); }
  }

  // ---------- faces ----------
  rings(f: Face): number[][] { return [f.loop, ...f.holes]; }
  private ringHas(r: number[], a: number, b: number) { for (let i = 0; i < r.length; i++) { const x = r[i], y = cyc(r, i + 1); if ((x === a && y === b) || (x === b && y === a)) return true; } return false; }
  facesOfEdge(e: number): Face[] { const [a, b] = this.edges.get(e)!; return [...this.faces.values()].filter(f => this.rings(f).some(r => this.ringHas(r, a, b))); }
  normal(f: Face): V3 { return norm(newell(f.loop.map(v => this.p(v)))); }
  area(f: Face): number { let a = len(newell(f.loop.map(v => this.p(v)))) / 2; for (const h of f.holes) a -= len(newell(h.map(v => this.p(v)))) / 2; return a; }
  private addFace(loop: number[], holes: number[][] = [], color?: string): Face {
    const f: Face = { id: this.nextId++, loop, holes, color };
    for (const r of this.rings(f)) for (let i = 0; i < r.length; i++) this.addEdge(r[i], cyc(r, i + 1));
    this.faces.set(f.id, f); return f;
  }
  private poly2(f: Face, ring: number[]) { const n = this.normal(f), [u, v] = planeBasis(n), o = this.p(f.loop[0]); return ring.map(i => to2(this.p(i), o, u, v)); }
  /** Point (dans le plan de la face) à l'intérieur de la face, trous exclus. */
  insideFace(f: Face, p: V3): boolean {
    const n = this.normal(f), o = this.p(f.loop[0]);
    if (Math.abs(dot(sub(p, o), n)) > 1e-3) return false;
    const [u, v] = planeBasis(n), q = to2(p, o, u, v);
    if (!inPoly(q, f.loop.map(i => to2(this.p(i), o, u, v)))) return false;
    return !f.holes.some(h => inPoly(q, h.map(i => to2(this.p(i), o, u, v))));
  }
  private coplanar(f: Face, g: Face) { const n = this.normal(f), m = this.normal(g); return Math.abs(Math.abs(dot(n, m)) - 1) < 1e-4 && Math.abs(dot(sub(this.p(g.loop[0]), this.p(f.loop[0])), n)) < 1e-3; }

  // ---------- dessin ----------
  /** Insère un point : sommet existant, coupure d'une arête, ou nouveau sommet. */
  insertPoint(p: V3): number {
    const ex = this.findVertex(p); if (ex !== undefined) return ex;
    for (const [e, [a, b]] of this.edges) {
      if (this.solo.has(a)) continue;
      const A = this.p(a), B = this.p(b), r = sub(B, A), L2 = dot(r, r); if (L2 < 1e-12) continue;
      const t = dot(sub(p, A), r) / L2; if (t <= 1e-6 || t >= 1 - 1e-6) continue;
      if (dist(add(A, mul(r, t)), p) < TOL) return this.splitEdge(e, p);
    }
    return this.addVertex(p);
  }
  splitEdge(e: number, p: V3): number {
    const [a, b] = this.edges.get(e)!, v = this.addVertex(p);
    if (v === a || v === b) return v;
    for (const f of this.faces.values()) for (const r of this.rings(f)) {
      for (let i = 0; i < r.length; i++) { const x = r[i], y = cyc(r, i + 1); if ((x === a && y === b) || (x === b && y === a)) { r.splice(i + 1, 0, v); break; } }
    }
    this.dropEdge(e); this.addEdge(a, v); this.addEdge(v, b);
    return v;
  }
  /** Trace un segment : coupe les arêtes croisées, crée les faces qui se ferment, divise les faces traversées. */
  drawSegment(pa: V3, pb: V3): number[] {
    const va = this.insertPoint(pa), vb = this.insertPoint(pb); if (va === vb) return [];
    const A = this.p(va), B = this.p(vb), r = sub(B, A), L2 = dot(r, r);
    const hits: { t: number; v?: number; e?: number; p?: V3 }[] = [];
    for (const [id, P] of this.verts) {
      if (id === va || id === vb || this.solo.has(id)) continue; const t = dot(sub(P, A), r) / L2;
      if (t > 1e-6 && t < 1 - 1e-6 && dist(add(A, mul(r, t)), P) < TOL) hits.push({ t, v: id });
    }
    for (const [e, [a, b]] of this.edges) {
      if (a === va || a === vb || b === va || b === vb || this.solo.has(a)) continue;
      const Q = this.p(a), s = sub(this.p(b), Q), [t, u] = closestSegSeg(A, r, Q, s);
      if (!(t > 1e-6 && t < 1 - 1e-6 && u > 1e-6 && u < 1 - 1e-6)) continue;
      const P1 = add(A, mul(r, t)), P2 = add(Q, mul(s, u)); if (dist(P1, P2) < TOL) hits.push({ t, e, p: P1 });
    }
    hits.sort((x, y) => x.t - y.t);
    const made: number[] = []; let prev = va;
    for (const h of hits) { const v = h.v ?? (this.edges.has(h.e!) ? this.splitEdge(h.e!, h.p!) : this.insertPoint(h.p!)); const e = this.link(prev, v); if (e >= 0) made.push(e); prev = v; }
    const e = this.link(prev, vb); if (e >= 0) made.push(e);
    this.version++;
    return made;
  }
  private link(a: number, b: number): number {
    if (a === b) return -1;
    const ex = this.edgeBetween(a, b); if (ex !== undefined) return ex;
    if (this.inOpening(lerp(this.p(a), this.p(b), 0.5))) return -1; // la ligne s'arrête au bord d'une fenêtre ou d'une porte
    const e = this.addEdge(a, b); this.afterEdge(a, b); return e;
  }
  private inOpening(c: V3): boolean {
    for (const q of this.openings.values()) { const P = q.ring.map(i => this.p(i)), n = norm(newell(P)); if (Math.abs(dot(sub(c, P[0]), n)) > 1e-3) continue; const [u, v] = planeBasis(n); if (inPoly(to2(c, P[0], u, v), P.map(i => to2(i, P[0], u, v)))) return true; }
    return false;
  }
  private afterEdge(a: number, b: number) {
    const pa = this.p(a), pb = this.p(b), mid = lerp(pa, pb, 0.5);
    // 1) la ligne traverse une face : on la divise en deux
    for (const f of [...this.faces.values()]) {
      const i = f.loop.indexOf(a), j = f.loop.indexOf(b);
      if (i < 0 || j < 0 || !this.insideFace(f, mid)) continue;
      const L = f.loop, l1: number[] = [], l2: number[] = [];
      for (let k = i; ; k = (k + 1) % L.length) { l1.push(L[k]); if (k === j) break; }
      for (let k = j; ; k = (k + 1) % L.length) { l2.push(L[k]); if (k === i) break; }
      if (l1.length < 3 || l2.length < 3) continue;
      this.faces.delete(f.id);
      const g1 = this.addFace(l1, [], f.color), g2 = this.addFace(l2, [], f.color);
      for (const h of f.holes) { const q = this.p(h[0]); (this.insideFace(g1, q) || !this.insideFace(g2, q) ? g1 : g2).holes.push(h); }
      return;
    }
    // 2) un contour se ferme : nouvelle face (une par plan possible)
    const planes: { n: V3; o: V3 }[] = [], d = sub(pb, pa);
    for (const c of [...this.neighbors(a), ...this.neighbors(b)]) {
      if (c === a || c === b) continue;
      const n = cross(d, sub(this.p(c), pa)); if (len(n) < 1e-9 * Math.max(1, dot(d, d))) continue;
      const nn = norm(n); if (planes.some(q => Math.abs(Math.abs(dot(q.n, nn)) - 1) < 1e-6)) continue;
      planes.push({ n: nn, o: pa });
    }
    for (const pl of planes) {
      const path = this.planePath(b, a, pl.n, pl.o); if (!path || path.length < 3) continue;
      if (!this.simple(path, pl.n)) continue;
      const sig = [...path].sort((x, y) => x - y).join(",");
      if ([...this.faces.values()].some(f => [...f.loop].sort((x, y) => x - y).join(",") === sig)) continue;
      // contour qui longe une fenêtre ou une porte : le mur existe déjà, pas de seconde face par-dessus
      if ([...this.openings.values()].some(q => q.ring.some(v => path.includes(v)) && this.openingHost(q.id) && path.every(v => Math.abs(dot(sub(this.p(v), this.p(q.ring[0])), this.normal(this.openingHost(q.id)!))) < 1e-3))) continue;
      this.newFace(path);
    }
  }
  private planePath(start: number, goal: number, n: V3, o: V3): number[] | null {
    const on = (v: number) => Math.abs(dot(sub(this.p(v), o), n)) < 1e-3;
    const prev = new Map<number, number>([[start, -1]]), q = [start];
    while (q.length) {
      const v = q.shift()!;
      for (const w of this.neighbors(v)) {
        if (v === start && w === goal) continue; // l'arête qu'on vient de tracer
        if (prev.has(w) || !on(w)) continue;
        prev.set(w, v);
        if (w === goal) { const path = [goal]; let x = v; while (x !== -1) { path.push(x); x = prev.get(x)!; } return path.reverse().reverse(); }
        q.push(w);
      }
    }
    return null;
  }
  private simple(loop: number[], n: V3): boolean {
    const [u, v] = planeBasis(n), o = this.p(loop[0]), P = loop.map(i => to2(this.p(i), o, u, v)), N = P.length;
    if (Math.abs(len(newell(loop.map(i => this.p(i))))) < 1e-8) return false;
    for (let i = 0; i < N; i++) for (let j = i + 2; j < N; j++) { if (i === 0 && j === N - 1) continue; if (segCross(P[i], P[(i + 1) % N], P[j], P[(j + 1) % N])) return false; }
    return true;
  }
  private centroid(skip?: Set<number>): V3 | null {
    let s: V3 = [0, 0, 0], k = 0; for (const [id, p] of this.verts) { if (skip?.has(id) || this.solo.has(id)) continue; s = add(s, p); k++; } return k ? mul(s, 1 / k) : null;
  }
  private newFace(loop: number[]) {
    const pts = loop.map(v => this.p(v)); let n = norm(newell(pts));
    const f = this.addFace(loop);
    // trou dans une face plus grande (fenêtre dessinée sur un mur), ou faces plus petites qui deviennent des trous de celle-ci
    const host = [...this.faces.values()].filter(g => g !== f && !this.items.has(g.g!) && this.coplanar(f, g) && !g.loop.some(v => loop.includes(v)) && loop.every(v => this.insideFace(g, this.p(v))))
      .sort((x, y) => this.area(x) - this.area(y))[0];
    let want: V3;
    if (host) want = this.normal(host);
    else if (Math.abs(n[2]) > 0.999) want = [0, 0, 1];
    else { const c = this.centroid(new Set(loop)); want = c && Math.abs(dot(sub(pts[0], c), n)) > 1e-3 ? (dot(sub(pts[0], c), n) > 0 ? n : mul(n, -1)) : n; }
    if (dot(n, want) < 0) { f.loop.reverse(); n = mul(n, -1); }
    if (host) host.holes.push([...f.loop].reverse());
    for (const g of [...this.faces.values()]) {
      if (g === f || this.items.has(g.g!) || !this.coplanar(f, g) || g.loop.some(v => loop.includes(v))) continue;
      if (!g.loop.every(v => this.insideFace(f, this.p(v)))) continue;
      const r = this.normal(g); f.holes.push(dot(r, n) > 0 ? [...g.loop].reverse() : [...g.loop]);
    }
  }

  // ---------- effacer ----------
  deleteFace(id: number) {
    const f = this.faces.get(id); if (!f) return; if (f.g) { this.removeOpening(f.g); return; }
    const op = this.openingsIn(f); this.faces.delete(id); op.forEach(o => this.removeOpening(o.id)); this.version++;
  }
  deleteEdge(e: number) {
    if (!this.edges.has(e)) return;
    const fs = this.facesOfEdge(e), [a, b] = this.edges.get(e)!, el = fs.find(f => f.g); if (el) { this.removeOpening(el.g!); return; }
    if (fs.length === 2 && this.coplanar(fs[0], fs[1]) && fs[0].loop.includes(a) && fs[1].loop.includes(a) && fs[0].loop.includes(b) && fs[1].loop.includes(b) && fs[0].holes.length + fs[1].holes.length === 0) this.merge(fs[0], fs[1], a, b);
    else { const op = fs.flatMap(f => this.openingsIn(f)); fs.forEach(f => this.faces.delete(f.id)); op.forEach(o => this.removeOpening(o.id)); this.dropEdge(e); }
    this.dropVertexIfOrphan(a); this.dropVertexIfOrphan(b); this.version++;
  }
  /** Fusionne deux faces coplanaires qui partagent l'arête a-b. */
  private merge(f: Face, g: Face, a: number, b: number) {
    if (dot(this.normal(f), this.normal(g)) < 0) g.loop.reverse();
    const rot = (L: number[], s: number, e: number) => { const i = L.indexOf(s); const out: number[] = []; for (let k = 0; k < L.length; k++) { out.push(cyc(L, i + k)); if (cyc(L, i + k) === e) break; } return out; };
    // f contient a→b ou b→a ; on parcourt f de b à a puis g de a à b (sans l'arête commune)
    const fa = f.loop.indexOf(a), fNext = cyc(f.loop, fa + 1);
    const [s, t] = fNext === b ? [b, a] : [a, b];
    const A = rot(f.loop, s, t), B = rot(g.loop, t, s);
    let L = [...A, ...B.slice(1, -1)];
    this.faces.delete(f.id); this.faces.delete(g.id); this.dropEdge(this.edgeBetween(a, b)!);
    L = this.cleanRing(L);
    const m = this.addFace(L, [...f.holes, ...g.holes], f.color);
    for (const v of [...m.loop]) this.heal(v);
  }
  private cleanRing(L: number[]): number[] {
    let ch = true;
    while (ch && L.length > 3) { ch = false; for (let i = 0; i < L.length; i++) { if (cyc(L, i - 1) === cyc(L, i + 1)) { const v = L[i], w = cyc(L, i + 1); const e = this.edgeBetween(v, w); L.splice(i, 1); const j = L.indexOf(w); L.splice(j, 1); if (e !== undefined && !this.facesOfEdge(e).length) { this.dropEdge(e); this.dropVertexIfOrphan(v); } ch = true; break; } } }
    return L;
  }
  /** Sommet au milieu de deux arêtes alignées : on le retire. */
  private heal(v: number) {
    if (this.degree(v) !== 2) return;
    const [x, y] = this.neighbors(v), P = this.p(v), d1 = norm(sub(this.p(x), P)), d2 = norm(sub(this.p(y), P));
    if (len(cross(d1, d2)) > 1e-6 || dot(d1, d2) > 0) return;
    for (const f of this.faces.values()) for (const r of this.rings(f)) { const i = r.indexOf(v); if (i >= 0) r.splice(i, 1); }
    this.dropEdge(this.edgeBetween(v, x)!); this.dropEdge(this.edgeBetween(v, y)!); this.addEdge(x, y); this.dropVertexIfOrphan(v);
  }

  // ---------- pousser / tirer ----------
  /** Extrude une face d'une distance d le long de sa normale. Renvoie false si l'opération est impossible. */
  pushPull(id: number, d: number): boolean {
    const f = this.faces.get(id); if (!f) return false; const n = this.normal(f), v0 = f.loop[0], o: V3 = [...this.p(v0)], L = f.loop.map(v => this.p(v));
    // ce qui est posé sur une dalle monte avec elle ; un garde-corps suit le mur dont il borde le haut
    const stand = n[2] > 0.99 ? [...this.items.values()].filter(q => this.insideFace(f, lerp(q.p[0], q.p[q.p.length - 1], 0.5))) : [], edge: [Item, number][] = [];
    if (Math.abs(n[2]) < 0.01) { const u = planeBasis(n)[0], us = L.map(p => dot(p, u)), u0 = Math.min(...us) - 0.1, u1 = Math.max(...us) + 0.1;
      for (const q of this.items.values()) if (q.k === "rail" || q.k === "wall") q.p.forEach((p, i) => { const t = dot(sub(p, o), n); if (t > -0.2 && t < 0.02 && dot(p, u) > u0 && dot(p, u) < u1 && L.some(w => Math.abs(w[2] - p[2]) < 1e-3)) edge.push([q, i]); }); }
    if (!this.push(id, d)) return false;
    const go = new Set<Item>(stand); for (const q of stand) q.p = q.p.map(p => add(p, mul(n, d)));
    if (this.verts.has(v0) && Math.abs(dot(sub(this.p(v0), o), n) - d) < 1e-6) for (const [q, i] of edge) { if (!i && q.doors) { const s = dot(mul(n, d), norm(sub(q.p[1], q.p[0]))); q.doors = q.doors.map(k => ({ ...k, t: k.t - s })); } q.p[i] = add(q.p[i], mul(n, d)); go.add(q); }
    for (const q of go) if (q.p.length > 1 && dist(q.p[0], q.p[1]) < 0.2) this.removeItem(q.id); else this.build(q);
    return true;
  }
  private push(id: number, d: number): boolean {
    const f = this.faces.get(id); if (!f || f.g || Math.abs(d) < 1e-6) return false;
    const n = this.normal(f), rings = this.rings(f), o = this.p(f.loop[0]);
    const edgeList: [number, number][] = []; rings.forEach(r => r.forEach((v, i) => edgeList.push([v, cyc(r, i + 1)])));
    const others = edgeList.map(([a, b]) => this.facesOfEdge(this.edgeBetween(a, b)!).filter(g => g !== f));
    // éléments posés (fenêtres, portes) : ils suivent leur mur ; une face voisine ne peut pas les écraser
    const own = this.openingsIn(f);
    for (const op of this.openings.values()) { if (own.includes(op)) continue; if (op.ring.some(v => f.loop.includes(v))) return false;
      if (others.some(x => x.some(g => this.holdsRing(g, op.ring))) && op.ring.some(v => dot(sub(this.p(v), o), n) > d - 0.02)) return false; }
    // face d'un volume ou d'un mur : toutes ses arêtes touchent une autre face (sinon c'est une face libre, posée au sol par exemple)
    const attached = others.every(x => x.length > 0);
    // face d'un volume dont tous les voisins sont perpendiculaires : on la déplace (le volume grandit ou rétrécit)
    if (attached && others.every(x => x.length > 0 && x.every(g => Math.abs(dot(this.normal(g), n)) < 1e-4))) {
      if (d < 0) { let lim = 0; for (const x of others) for (const g of x) for (const v of g.loop) lim = Math.min(lim, dot(sub(this.p(v), o), n)); if (d <= lim + 1e-3) return false; }
      const vs = new Set(rings.flat()); own.forEach(op => this.openingFaces(op.id).forEach(g => this.rings(g).flat().forEach(v => vs.add(v)))); for (const v of vs) this.moveVertex(v, add(this.p(v), mul(n, d)));
      this.version++; return true;
    }
    if (own.length) return false;
    const top = new Map<number, number>(); for (const v of new Set(rings.flat())) top.set(v, this.addVertex(add(this.p(v), mul(n, d))));
    const sgn = Math.sign(d), sides: Face[] = [];
    for (const r of rings) for (let i = 0; i < r.length; i++) {
      const a = r[i], b = cyc(r, i + 1), A = top.get(a)!, B = top.get(b)!;
      let L = [a, b, B, A]; const want = mul(cross(sub(this.p(b), this.p(a)), n), sgn);
      if (dot(newell(L.map(v => this.p(v))), want) < 0) L = L.reverse();
      sides.push(this.addFace(L, [], f.color));
    }
    const t = this.addFace(f.loop.map(v => top.get(v)!), f.holes.map(h => h.map(v => top.get(v)!)), f.color);
    if (attached) this.faces.delete(f.id);
    else {
      if (d < 0) { t.loop.reverse(); t.holes.forEach(h => h.reverse()); }
      else { f.loop.reverse(); f.holes.forEach(h => h.reverse()); }
    }
    // côtés dans le prolongement d'une face voisine : fusion (le mur grandit au lieu d'avoir une couture)
    for (const s of sides) {
      if (!this.faces.has(s.id)) continue;
      for (let i = 0; i < s.loop.length; i++) {
        const x = s.loop[i], y = cyc(s.loop, i + 1); if (top.has(x) === false || top.has(y) === false) continue;
        const e = this.edgeBetween(x, y); if (e === undefined) continue;
        const nb = this.facesOfEdge(e).filter(g => g !== s && g !== f && this.faces.has(g.id));
        if (nb.length === 1 && this.coplanar(s, nb[0]) && dot(this.normal(s), this.normal(nb[0])) > 0 && !nb[0].holes.length) { this.merge(nb[0], s, x, y); break; }
      }
    }
    this.version++; return true;
  }

  /** Déplace des sommets (outil Déplacer, étape suivante). */
  translate(vs: Iterable<number>, delta: V3) { for (const v of new Set(vs)) this.moveVertex(v, add(this.p(v), delta)); this.version++; }
  setColor(id: number, c: string | undefined) { const f = this.faces.get(id), it = f && this.items.get(f.g!); if (it) { it.c = c; this.build(it); this.version++; } else if (f) { f.color = c; this.version++; } }

  // ---------- fenêtres et portes ----------
  openingFaces(id: number) { return [...this.faces.values()].filter(f => f.g === id); }
  private holdsRing(f: Face, r: number[]) { return !f.g && (f.holes.some(h => h.includes(r[2]) && h.includes(r[3])) || (f.loop.includes(r[2]) && f.loop.includes(r[3]))); }
  private openingsIn(f: Face) { return f.g ? [] : [...this.openings.values()].filter(o => this.holdsRing(f, o.ring)); }
  openingHost(id: number): Face | undefined { const o = this.openings.get(id); return o && [...this.faces.values()].find(f => this.holdsRing(f, o.ring)); }
  /** Place d'une fenêtre ou d'une porte autour du point p d'un mur : position ajustée, et ok = elle tient. Texte = raison du refus. */
  fitOpening(faceId: number, p: V3, k: OpeningKind, w: number, h: number, exact = false): Fit | string {
    const f = this.faces.get(faceId); if (!f || f.g) return "Touchez un mur.";
    const n = this.normal(f); if (Math.abs(n[2]) > 0.01) return "Une fenêtre ou une porte se pose sur un mur vertical.";
    const [u, v] = planeBasis(n), o = this.p(f.loop[0]), P2 = (r: number[]) => r.map(i => to2(this.p(i), o, u, v)), L = P2(f.loop), H = f.holes.map(P2), [px, py] = to2(p, o, u, v);
    const S = SURROUND, G = 0.02, xs = L.map(q => q[0]), ys = L.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const cl = (t: number, a: number, b: number) => (a > b ? (a + b) / 2 : Math.max(a, Math.min(b, t)));
    // position arrondie à 5 cm depuis le bord gauche du mur
    const x = cl(exact ? px - w / 2 : x0 + Math.round((px - w / 2 - x0) / 0.05) * 0.05, x0 + S + G, x1 - w - S - G);
    let y: number, base = y0;
    if (k === "door") {
      // le sol de la porte : le bord horizontal du mur juste sous le pointeur
      const rings = new Set([...this.openings.values()].flatMap(q => [q.ring[2], q.ring[3]])), cx = x + w / 2; let best = -Infinity;
      const bord = (ax: number, bx: number, yy: number) => { let c = ax; for (let g = 0; g < 60; g++) { const i = L.findIndex((q, j) => { const r = cyc(L, j + 1); return Math.abs(q[1] - yy) < 1e-6 && Math.abs(r[1] - yy) < 1e-6 && q[0] <= c + 1e-6 && r[0] > c + 1e-6; }); if (i < 0) return false; c = cyc(L, i + 1)[0]; if (c >= bx - 1e-6) return true; } return false; };
      L.forEach((q, i) => { const r = cyc(L, i + 1); if (Math.abs(q[1] - r[1]) > 1e-6 || rings.has(f.loop[i]) || r[0] <= q[0]) return; if (q[0] <= cx && r[0] >= cx && q[1] <= py + 1e-6 && q[1] > best) best = q[1]; });
      if (best === -Infinity) return "Pas la place pour une porte ici : visez le bas d'un mur libre.";
      base = best; y = base + SEUIL; if (!bord(x - S, x + w + S, base)) return "Pas la place pour une porte ici : visez le bas d'un mur libre.";
    } else {
      // appui aligné sur les fenêtres voisines, sinon à 1 m du bas du mur quand on en est proche
      const cand = [...this.openingsIn(f).filter(q => q.k === "window").map(q => to2(this.p(q.ring[0]), o, u, v)[1] + S), y0 + 1], want = py - h / 2, near = cand.filter(c => Math.abs(c - want) < 0.3).sort((a, b) => Math.abs(a - want) - Math.abs(b - want))[0];
      y = cl(exact ? want : near ?? y0 + Math.round((want - y0) / 0.05) * 0.05, y0 + S + G, y1 - h - S - G);
    }
    const rect = (a: number, b: number, c: number, d: number): [number, number][] => [[a, b], [c, b], [c, d], [a, d]], low = k === "door" ? base : y - S;
    const T = rect(x - S - G + 1e-4, k === "door" ? base + 1e-3 : low - G + 1e-4, x + w + S + G - 1e-4, y + h + S + G - 1e-4);
    const ok = T.every(q => inPoly(q, L) && !H.some(r => inPoly(q, r))) && ![L, ...H].some(r => r.some((q, i) => inPoly(q, T) || T.some((t, j) => segCross(q, cyc(r, i + 1), t, T[(j + 1) % 4]))));
    const at = (R: [number, number][]) => R.map(([a, b]) => add(o, add(mul(u, a), mul(v, b))));
    return { face: faceId, k, w, h, sill: y - base, left: x - x0, x, y, ok, outer: at(rect(x - S, low, x + w + S, y + h + S)), inner: at(rect(x, y, x + w, y + h)) };
  }
  /** Pose l'élément : trou net dans le mur, encadrement en relief, embrasure, cadre et vitres (ou panneau de porte). */
  placeOpening(t: Fit, id = this.nextId++): boolean {
    const f = this.faces.get(t.face); if (!f || !t.ok) return false;
    const n = this.normal(f), [u, v] = planeBasis(n), o: V3 = [...this.p(f.loop[0])], { x, y, w, h } = t;
    const V = (a: number, b: number, d: number) => this.addVertex(add(o, add(add(mul(u, a), mul(v, b)), mul(n, d)))), move = (P: V3[], d: number) => P.map(q => this.addVertex(add(q, mul(n, d))));
    const O = t.outer.map((q, i) => (t.k === "door" && i < 2 ? this.insertPoint(q) : this.addVertex(q)));
    let seuil: number[] = []; // points déjà présents au pied du mur, sous la porte (cloison dessinée au sol, par exemple)
    if (t.k === "door") {
      const i = f.loop.indexOf(O[0]); if (i < 0 || !f.loop.includes(O[1])) return false;
      const R = [...f.loop.slice(i), ...f.loop.slice(0, i)]; seuil = R.slice(1, R.indexOf(O[1])); f.loop = [O[0], O[3], O[2], ...R.slice(R.indexOf(O[1]))]; this.addEdge(O[0], O[3]); this.addEdge(O[1], O[2]);
    } else f.holes.push([...O].reverse());
    const mk = (loop: number[], color: string, holes: number[][] = []) => { this.addFace(loop, holes, color).g = id; };
    const O1 = move(t.outer, RELIEF), I1 = move(t.inner, RELIEF), I = move(t.inner, -RETRAIT), q4 = [0, 1, 2, 3], nx = (i: number) => (i + 1) % 4;
    q4.forEach(i => mk([O[i], ...(i ? [] : seuil), O[nx(i)], O1[nx(i)], O1[i]], C_SUR)); mk(O1, C_SUR, [[...I1].reverse()]); q4.forEach(i => mk([I1[i], I1[nx(i)], I[nx(i)], I[i]], C_SUR));
    // panneaux du cadre
    const pan: { r: number[]; c: string }[] = [], box = (a: number, b: number, c: number, d: number, col: string) => pan.push({ r: [V(a, b, -RETRAIT), V(c, b, -RETRAIT), V(c, d, -RETRAIT), V(a, d, -RETRAIT)], c: col });
    const c = 0.06, win = t.k === "window", k = win ? (w < 0.8 ? 1 : w < 1.9 ? 2 : Math.min(6, Math.round(w / 0.9))) : w < 1.3 ? 1 : 2, m = win ? c : 0.11, pw = (w - m * (k + 1)) / k;
    for (let i = 0; i < k; i++) {
      const a = x + m + i * (pw + m);
      if (win) box(a, y + c, a + pw, y + h - c, C_GLASS);
      else if (h > 1.5) { box(a, y + 0.14, a + pw, y + h * 0.42, C_PANEL); box(a, y + h * 0.42 + 0.2, a + pw, y + h - 0.12, C_PANEL); }
      else box(a, y + 0.14, a + pw, y + h - 0.12, C_PANEL);
    }
    if (!win && h > 1.5) { const hy = y + h * 0.42 + 0.03, hx = k === 1 ? x + w - 0.085 : x + w / 2 - 0.02; box(hx, hy, hx + 0.04, hy + 0.14, C_HANDLE); }
    mk(I, win ? C_FRAME : C_DOOR, pan.map(q => [...q.r].reverse())); pan.forEach(q => mk(q.r, q.c));
    this.openings.set(id, { id, k: t.k, w, h, sill: t.sill, ring: O }); this.version++; return true;
  }
  /** Milieu de la fenêtre ou de la porte, dans le plan du mur. */
  openingCenter(q: Opening): V3 { const P = q.ring.map(i => this.p(i)); return q.k === "window" ? lerp(P[0], P[2], 0.5) : add(lerp(P[0], P[1], 0.5), [0, 0, SEUIL + q.h / 2]); }
  /** Déplace une fenêtre ou une porte (place cherchée sur une copie du modèle sans elle) ; garde ses couleurs. */
  moveOpening(id: number, t: Fit): boolean {
    if (!this.openings.has(id) || !t.ok) return false; const c = this.openingFaces(id).map(f => f.color); this.removeOpening(id);
    if (!this.placeOpening(t, id)) throw new Error("place introuvable"); // l'historique remet alors le modèle en l'état
    const n = this.openingFaces(id); if (n.length === c.length) n.forEach((f, i) => { f.color = c[i]; }); return true;
  }
  moveItem(q: Item): boolean { const it = this.items.get(q.id); if (!it || (it.h === q.h && it.p.every((p, i) => dist(p, q.p[i]) < 1e-6))) return false; it.p = q.p.map(p => [...p] as V3); it.h = q.h; this.build(it); this.version++; return true; }
  /** Vrai si p est au sol ou sur une face horizontale tournée vers le haut. */
  standsAt(p: V3): boolean { return Math.abs(p[2]) < 1e-6 || [...this.faces.values()].some(f => !f.g && this.normal(f)[2] > 0.99 && this.insideFace(f, p)); }
  /** Retire l'élément et referme le mur. */
  removeOpening(id: number) {
    if (this.items.has(id)) { this.removeItem(id); return; }
    const op = this.openings.get(id); if (!op) return; const r = op.ring, host = this.openingHost(id), vs = new Set<number>(r);
    const turn = (L: number[]) => { const i = L.indexOf(r[0]), R = [...L.slice(i), ...L.slice(0, i)]; return { R, j: R.indexOf(r[1]) }; };
    const bas = this.openingFaces(id).find(g => g.loop.includes(r[0]) && g.loop.includes(r[1])), tb = bas && turn(bas.loop), seuil = tb ? tb.R.slice(1, tb.j) : [];
    for (const g of this.openingFaces(id)) { this.rings(g).flat().forEach(q => vs.add(q)); this.faces.delete(g.id); }
    this.openings.delete(id);
    if (host) { const i = host.holes.findIndex(q => q.includes(r[2]) && q.includes(r[3])); if (i >= 0) host.holes.splice(i, 1); else { const t = turn(host.loop); host.loop = [r[0], ...seuil, ...t.R.slice(t.j)]; } }
    for (const [e, [a, b]] of [...this.edges]) if (vs.has(a) && vs.has(b) && !this.facesOfEdge(e).length) this.dropEdge(e);
    for (const q of vs) if (this.verts.has(q)) this.dropVertexIfOrphan(q);
    if (op.k === "door") for (const q of [r[0], r[1]]) if (this.verts.has(q)) this.heal(q);
    this.version++;
  }

  // ---------- poteaux et garde-corps ----------
  /** Poteau au point p (posé sur le sol ou une dalle). h = null : jusqu'à la dalle au-dessus, sinon 2,80 m. */
  fitPost(p: V3, w: number, h: number | null, exact = false): Item | string {
    const r = (x: number) => (exact ? x : Math.round(x / 0.05) * 0.05); let x = r(p[0]), y = r(p[1]); const posts = [...this.items.values()].filter(q => q.k === "post");
    if (!exact) for (const i of [0, 1]) { const c = posts.map(q => q.p[0][i]).filter(t => Math.abs(t - p[i]) < 0.2).sort((a, b) => Math.abs(a - p[i]) - Math.abs(b - p[i]))[0]; if (c !== undefined) i ? (y = c) : (x = c); }
    let top = Infinity; for (const f of this.faces.values()) { if (f.g || Math.abs(this.normal(f)[2]) < 0.99) continue; const z = this.p(f.loop[0])[2]; if (z > p[2] + 0.2 && z < top && this.insideFace(f, [x, y, z])) top = z; }
    const H = Math.min(top - p[2], h ?? (top < Infinity ? 12 : 2.8));
    if (posts.some(q => Math.abs(q.p[0][0] - x) < (q.w + w) / 2 - 1e-6 && Math.abs(q.p[0][1] - y) < (q.w + w) / 2 - 1e-6 && q.p[0][2] < p[2] + H - 1e-6 && q.p[0][2] + q.h > p[2] + 1e-6)) return "Il y a déjà un poteau ici.";
    return { id: 0, k: "post", p: [[x, y, p[2]]], w, h: H };
  }
  /** Bord d'une face horizontale le plus proche de p : ligne du garde-corps, coins raccordés. Texte = raison du refus. */
  railEdge(faceId: number, p: V3): RailEdge | string {
    const f = this.faces.get(faceId); if (!f || this.normal(f)[2] < 0.99) return "Touchez le bord d'un toit ou d'une dalle.";
    let bd = Infinity, R: V3[] = [], i = 0;
    for (const r of this.rings(f)) { const P = r.map(v => this.p(v)); P.forEach((a, j) => { const s = sub(cyc(P, j + 1), a), t = Math.max(0, Math.min(1, dot(sub(p, a), s) / dot(s, s))), q = dist(p, add(a, mul(s, t))); if (q < bd) { bd = q; R = P; i = j; } }); }
    const N = R.length, dir = (j: number) => norm(sub(cyc(R, j + 1), cyc(R, j))), d = dir(i), same = (j: number) => dot(dir(j), d) > 1 - 1e-6;
    let i0 = i, i1 = i; for (let k = 0; k < N && same(i0 - 1 + N); k++) i0 = (i0 - 1 + N) % N; for (let k = 0; k < N && same((i1 + 1) % N); k++) i1 = (i1 + 1) % N;
    const wall = (j: number) => [0.25, 0.5, 0.75].some(t => { const q = add(lerp(cyc(R, j), cyc(R, j + 1), t), [0, 0, 0.3]); return [...this.faces.values()].some(g => !this.items.has(g.g!) && Math.abs(this.normal(g)[2]) < 0.01 && this.insideFace(g, q)); });
    if (wall(i)) return "Il y a déjà un mur le long de ce bord.";
    const pv = (i0 - 1 + N) % N, nx = (i1 + 1) % N, turn = (a: V3, b: V3) => Math.atan2(a[0] * b[1] - a[1] * b[0], dot(a, b));
    const trim = (j: number, t: number) => (wall(j) ? 0.03 : Math.max(-0.5, Math.min(0.5, INSET * Math.tan(t / 2)))), inw = mul(cross([0, 0, 1], d), INSET);
    return { a: add(add(R[i0], inw), mul(d, trim(pv, turn(dir(pv), d)))), b: add(add(cyc(R, i1 + 1), inw), mul(d, -trim(nx, turn(d, dir(nx))))) };
  }
  fitRail(a: V3, b: V3, h: number): Item | string {
    const L = dist(a, b); if (L < 0.3) return "Trop court : au moins 0,30 m."; const u = mul(sub(b, a), 1 / L);
    for (const q of this.items.values()) { if (q.k !== "rail") continue; const s = q.p.map(p => { const d = sub(p, a), t = dot(d, u); return { t, e: len(sub(d, mul(u, t))) }; }); if (s.every(k => k.e < 0.05) && Math.min(L, Math.max(s[0].t, s[1].t)) - Math.max(0, Math.min(s[0].t, s[1].t)) > 0.1) return "Il y a déjà un garde-corps ici."; }
    return { id: 0, k: "rail", p: [a, b], w: 0.04, h };
  }
  /** Volumes simples d'un élément : 4 coins du bas puis 4 coins du haut. */
  itemBoxes(q: Item): { p: V3[]; c: string }[] {
    const out: { p: V3[]; c: string }[] = [], a = q.p[0];
    const box = (o: V3, u: V3, l0: number, l1: number, w: number, z0: number, z1: number, c: string) => { const v = cross([0, 0, 1], u), P = (z: number) => ([[l0, -w / 2], [l1, -w / 2], [l1, w / 2], [l0, w / 2]] as const).map(([s, t]) => add(add(o, [0, 0, z]), add(mul(u, s), mul(v, t)))); out.push({ p: [...P(z0), ...P(z1)], c }); };
    if (q.k === "room") return out;
    if (q.k === "post") { box(a, [1, 0, 0], -q.w / 2, q.w / 2, q.w, 0, q.h, q.c || C_POST); return out; }
    if (q.k === "wall") {
      const L = dist(a, q.p[1]), u = mul(sub(q.p[1], a), 1 / L), c = q.c || C_WALL, top = q.h - 0.12; let x = 0; // 12 cm sous le toit (la dalle) : rien ne dépasse dehors
      for (const d of [...(q.doors || [])].sort((p, r) => p.t - r.t)) { const l = Math.max(x, d.t - d.w / 2), r = Math.min(L, d.t + d.w / 2); if (r - l < 0.1) continue; if (l > x + 1e-6) box(a, u, x, l, q.w, 0, top, c); if (top > d.h + 0.01) box(a, u, l, r, q.w, d.h, top, c); box(a, u, l + 0.005, r - 0.005, 0.04, 0.01, d.h - 0.005, C_PANEL); x = r; }
      if (L > x + 1e-6) box(a, u, x, L, q.w, 0, top, c); return out;
    }
    const L = dist(a, q.p[1]), u = mul(sub(q.p[1], a), 1 / L), n = Math.max(1, Math.ceil(L / 1.3)), s = q.w / 2, m = q.c || C_FRAME, x = (i: number) => (L * i) / n;
    for (let i = 0; i <= n; i++) box(a, u, x(i) - s, x(i) + s, q.w, 0, q.h - 0.04, m);
    box(a, u, -0.025, L + 0.025, 0.05, q.h - 0.04, q.h, m);
    for (let i = 0; i < n; i++) if (x(i + 1) - x(i) > 0.15) box(a, u, x(i) + s + 0.02, x(i + 1) - s - 0.02, 0.012, 0.08, q.h - 0.08, PANE);
    return out;
  }
  /** Remplace un élément par sa nouvelle version (même numéro). */
  setItem(q: Item): boolean { if (!this.items.has(q.id)) return false; const n = JSON.parse(JSON.stringify(q)) as Item; this.items.set(q.id, n); this.build(n); this.version++; return true; }
  placeItem(t: Item): boolean { const q: Item = { ...t, p: t.p.map(p => [...p] as V3), id: this.nextId++ }; this.items.set(q.id, q); this.build(q); this.version++; return true; }
  /** (Re)construit les faces d'un élément à partir de ses points. */
  private build(q: Item) {
    this.clearItem(q.id);
    for (const b of this.itemBoxes(q)) {
      const v = b.p.map(p => { const id = this.nextId++; this.verts.set(id, [...p]); this.adj.set(id, new Set()); this.solo.add(id); return id; });
      for (const l of [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) this.addFace(l.map(i => v[i]), [], b.c).g = q.id;
    }
  }
  private clearItem(id: number) {
    const vs = new Set<number>(); for (const g of this.openingFaces(id)) { g.loop.forEach(v => vs.add(v)); this.faces.delete(g.id); }
    for (const v of vs) for (const e of [...(this.adj.get(v) || [])]) this.dropEdge(e);
    for (const v of vs) this.dropVertexIfOrphan(v);
  }
  removeItem(id: number) { this.clearItem(id); this.items.delete(id); this.version++; }

  bounds(): { min: V3; max: V3 } | null {
    if (!this.verts.size) return null; const min: V3 = [Infinity, Infinity, Infinity], max: V3 = [-Infinity, -Infinity, -Infinity];
    for (const p of this.verts.values()) for (let i = 0; i < 3; i++) { min[i] = Math.min(min[i], p[i]); max[i] = Math.max(max[i], p[i]); }
    return { min, max };
  }
  toJSON(): ModelJSON {
    return { ...(this.items.size ? { i: [...this.items.values()].map(q => ({ ...q, p: q.p.map(p => [...p] as V3) })) } : {}), ...(this.openings.size ? { o: [...this.openings.values()].map(o => ({ ...o, ring: [...o.ring] })) } : {}), n: this.nextId, v: [...this.verts].map(([id, p]) => [id, ...p]), e: [...this.edges].map(([id, [a, b]]) => [id, a, b]),
      f: [...this.faces.values()].map(f => ({ id: f.id, l: [...f.loop], ...(f.holes.length ? { h: f.holes.map(h => [...h]) } : {}), ...(f.color ? { c: f.color } : {}), ...(f.g ? { g: f.g } : {}) })) };
  }
  load(j: ModelJSON) {
    this.verts.clear(); this.edges.clear(); this.faces.clear(); this.adj.clear(); this.grid.clear(); this.openings.clear(); this.items.clear(); this.solo.clear();
    for (const q of j.i || []) this.items.set(q.id, { ...q, p: q.p.map(p => [...p] as V3) });
    for (const f of j.f) if (f.g && this.items.has(f.g)) f.l.forEach(v => this.solo.add(v));
    for (const [id, x, y, z] of j.v) { this.verts.set(id, [x, y, z]); if (!this.solo.has(id)) this.grid.set(this.key([x, y, z]), id); this.adj.set(id, new Set()); }
    for (const [id, a, b] of j.e) { this.edges.set(id, [a, b]); this.adj.get(a)!.add(id); this.adj.get(b)!.add(id); }
    for (const f of j.f) this.faces.set(f.id, { id: f.id, loop: [...f.l], holes: (f.h || []).map(h => [...h]), color: f.c, ...(f.g ? { g: f.g } : {}) });
    for (const o of j.o || []) this.openings.set(o.id, { ...o, ring: [...o.ring] });
    this.nextId = j.n; this.version++;
  }
  clear() { this.load({ v: [], e: [], f: [], n: 1 }); }
}

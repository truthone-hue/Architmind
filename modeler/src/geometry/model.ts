// Géométrie B-rep simplifiée : sommets, arêtes, faces (contour extérieur + trous).
// Toutes les modifications passent par ces méthodes ; l'historique enregistre l'état avant chaque commande.
import { V3, add, sub, mul, dot, cross, len, dist, norm, lerp, newell, planeBasis, to2, inPoly, segCross, closestSegSeg } from "./vec";

export interface Face { id: number; loop: number[]; holes: number[][]; color?: string }
export interface ModelJSON { v: number[][]; e: number[][]; f: { id: number; l: number[]; h?: number[][]; c?: string }[]; n: number }

const TOL = 1e-4; // 0,1 mm
const cyc = <T>(r: T[], i: number) => r[(i + r.length) % r.length];

export class Model {
  verts = new Map<number, V3>();
  edges = new Map<number, [number, number]>();
  faces = new Map<number, Face>();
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
    this.verts.set(id, [p[0], p[1], p[2]]); this.grid.set(this.key(p), id);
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
    if (this.degree(v) === 0 && !this.usedByFace(v)) { const p = this.verts.get(v); if (p && this.grid.get(this.key(p)) === v) this.grid.delete(this.key(p)); this.verts.delete(v); this.adj.delete(v); }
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
      if (id === va || id === vb) continue; const t = dot(sub(P, A), r) / L2;
      if (t > 1e-6 && t < 1 - 1e-6 && dist(add(A, mul(r, t)), P) < TOL) hits.push({ t, v: id });
    }
    for (const [e, [a, b]] of this.edges) {
      if (a === va || a === vb || b === va || b === vb) continue;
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
    const e = this.addEdge(a, b); this.afterEdge(a, b); return e;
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
    let s: V3 = [0, 0, 0], k = 0; for (const [id, p] of this.verts) { if (skip?.has(id)) continue; s = add(s, p); k++; } return k ? mul(s, 1 / k) : null;
  }
  private newFace(loop: number[]) {
    const pts = loop.map(v => this.p(v)); let n = norm(newell(pts));
    const f = this.addFace(loop);
    // trou dans une face plus grande (fenêtre dessinée sur un mur), ou faces plus petites qui deviennent des trous de celle-ci
    const host = [...this.faces.values()].filter(g => g !== f && this.coplanar(f, g) && !g.loop.some(v => loop.includes(v)) && loop.every(v => this.insideFace(g, this.p(v))))
      .sort((x, y) => this.area(x) - this.area(y))[0];
    let want: V3;
    if (host) want = this.normal(host);
    else if (Math.abs(n[2]) > 0.999) want = [0, 0, 1];
    else { const c = this.centroid(new Set(loop)); want = c && Math.abs(dot(sub(pts[0], c), n)) > 1e-3 ? (dot(sub(pts[0], c), n) > 0 ? n : mul(n, -1)) : n; }
    if (dot(n, want) < 0) { f.loop.reverse(); n = mul(n, -1); }
    if (host) host.holes.push([...f.loop].reverse());
    for (const g of [...this.faces.values()]) {
      if (g === f || !this.coplanar(f, g) || g.loop.some(v => loop.includes(v))) continue;
      if (!g.loop.every(v => this.insideFace(f, this.p(v)))) continue;
      const r = this.normal(g); f.holes.push(dot(r, n) > 0 ? [...g.loop].reverse() : [...g.loop]);
    }
  }

  // ---------- effacer ----------
  deleteFace(id: number) { this.faces.delete(id); this.version++; }
  deleteEdge(e: number) {
    if (!this.edges.has(e)) return;
    const fs = this.facesOfEdge(e), [a, b] = this.edges.get(e)!;
    if (fs.length === 2 && this.coplanar(fs[0], fs[1]) && fs[0].loop.includes(a) && fs[1].loop.includes(a) && fs[0].loop.includes(b) && fs[1].loop.includes(b) && fs[0].holes.length + fs[1].holes.length === 0) this.merge(fs[0], fs[1], a, b);
    else { fs.forEach(f => this.faces.delete(f.id)); this.dropEdge(e); }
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
    const f = this.faces.get(id); if (!f || Math.abs(d) < 1e-6) return false;
    const n = this.normal(f), rings = this.rings(f), o = this.p(f.loop[0]);
    const edgeList: [number, number][] = []; rings.forEach(r => r.forEach((v, i) => edgeList.push([v, cyc(r, i + 1)])));
    const others = edgeList.map(([a, b]) => this.facesOfEdge(this.edgeBetween(a, b)!).filter(g => g !== f));
    // face d'un volume ou d'un mur : toutes ses arêtes touchent une autre face (sinon c'est une face libre, posée au sol par exemple)
    const attached = others.every(x => x.length > 0);
    // face d'un volume dont tous les voisins sont perpendiculaires : on la déplace (le volume grandit ou rétrécit)
    if (attached && others.every(x => x.length > 0 && x.every(g => Math.abs(dot(this.normal(g), n)) < 1e-4))) {
      if (d < 0) { let lim = 0; for (const x of others) for (const g of x) for (const v of g.loop) lim = Math.min(lim, dot(sub(this.p(v), o), n)); if (d <= lim + 1e-3) return false; }
      const vs = new Set(rings.flat()); for (const v of vs) this.moveVertex(v, add(this.p(v), mul(n, d)));
      this.version++; return true;
    }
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
  setColor(id: number, c: string | undefined) { const f = this.faces.get(id); if (f) { f.color = c; this.version++; } }

  bounds(): { min: V3; max: V3 } | null {
    if (!this.verts.size) return null; const min: V3 = [Infinity, Infinity, Infinity], max: V3 = [-Infinity, -Infinity, -Infinity];
    for (const p of this.verts.values()) for (let i = 0; i < 3; i++) { min[i] = Math.min(min[i], p[i]); max[i] = Math.max(max[i], p[i]); }
    return { min, max };
  }
  toJSON(): ModelJSON {
    return { n: this.nextId, v: [...this.verts].map(([id, p]) => [id, ...p]), e: [...this.edges].map(([id, [a, b]]) => [id, a, b]),
      f: [...this.faces.values()].map(f => ({ id: f.id, l: [...f.loop], ...(f.holes.length ? { h: f.holes.map(h => [...h]) } : {}), ...(f.color ? { c: f.color } : {}) })) };
  }
  load(j: ModelJSON) {
    this.verts.clear(); this.edges.clear(); this.faces.clear(); this.adj.clear(); this.grid.clear();
    for (const [id, x, y, z] of j.v) { this.verts.set(id, [x, y, z]); this.grid.set(this.key([x, y, z]), id); this.adj.set(id, new Set()); }
    for (const [id, a, b] of j.e) { this.edges.set(id, [a, b]); this.adj.get(a)!.add(id); this.adj.get(b)!.add(id); }
    for (const f of j.f) this.faces.set(f.id, { id: f.id, loop: [...f.l], holes: (f.h || []).map(h => [...h]), color: f.c });
    this.nextId = j.n; this.version++;
  }
  clear() { this.load({ v: [], e: [], f: [], n: 1 }); }
}

// Outils Ligne, Rectangle et Cercle (polygone) : les faces se créent seules quand un contour se ferme.
import { BaseTool, ToolEvent } from "./base";
import { ICONS } from "../ui/icons";
import { V3, add, sub, mul, dot, len, norm, dist, planeBasis, cross } from "../geometry/vec";
import type { Snap } from "../snapping/snap";
import { AXIS_COLOR } from "../snapping/snap";
import { parseLength, parseLengths } from "../units";

const lockKey = (k: string): number | null | undefined => ({ ArrowRight: 0, ArrowLeft: 1, ArrowUp: 2, ArrowDown: 2, x: 0, X: 0, y: 1, Y: 1, z: 2, Z: 2 } as Record<string, number>)[k];

export class LineTool extends BaseTool {
  id = "line"; label = "Ligne"; key = "L"; icon = ICONS.line; vcb = "Longueur";
  hint = "Cliquez le point de départ. Flèches ou X / Y / Z : verrouiller un axe.";
  private pts: V3[] = []; private cur: Snap | null = null; private lock: number | null = null;
  reset() { this.pts = []; this.cur = null; this.lock = null; super.reset(); }
  private last() { return this.pts[this.pts.length - 1]; }
  onPointerMove(e: ToolEvent) {
    const s = this.c.snap.snap(e.x, e.y, { from: this.last(), lock: this.lock }); this.cur = s; this.c.ov.showSnap(s);
    this.c.store.getState().set({ cursor: s.p });
    if (this.last()) {
      const a = this.last(), col = s.axis != null ? AXIS_COLOR[s.axis] : "#1d1f22";
      this.c.ov.setLines([{ a, b: s.p, color: col }]); this.c.ov.setDim(mul(add(a, s.p), 0.5), this.c.fmt(dist(a, s.p)));
      this.c.store.getState().set({ vcbValue: "" });
    }
  }
  onPointerDown(e: ToolEvent) { if (e.button !== 0) return; const s = this.cur || this.c.snap.snap(e.x, e.y, { from: this.last(), lock: this.lock }); this.addPoint(s.p); }
  private addPoint(p: V3) {
    if (!this.last()) { this.pts = [p]; this.msg("Cliquez le point suivant, ou tapez une longueur puis Entrée. Échap : terminer."); return; }
    const a = this.last(); if (dist(a, p) < 1e-4) return;
    const before = this.c.model.faces.size;
    this.c.commit("Ligne", () => { this.c.model.drawSegment(a, p); });
    const closed = this.c.model.faces.size > before || dist(p, this.pts[0]) < 1e-4;
    if (closed) { this.reset(); this.msg("Face créée. Cliquez pour une nouvelle ligne."); return; }
    this.pts.push(p); this.lock = null;
  }
  onDoubleClick() { this.reset(); }
  onVCB(t: string) {
    const L = parseLength(t, this.units()); if (L === null || !this.last() || !this.cur) return false;
    const d = sub(this.cur.p, this.last()); if (len(d) < 1e-9) return false;
    this.addPoint(add(this.last(), mul(norm(d), L))); return true;
  }
  onKeyDown(e: KeyboardEvent) { const k = lockKey(e.key); if (k !== undefined && this.last()) { this.lock = this.lock === k ? null : k; this.msg(this.lock == null ? "Axe libéré." : "Axe verrouillé : appuyez à nouveau pour le libérer."); return true; } return super.onKeyDown(e); }
}

/** Plan de travail à partir d'un point accroché : la face survolée, sinon le plan horizontal. */
function workPlane(s: Snap): { o: V3; n: V3 } { return { o: s.p, n: s.normal && s.kind === "face" ? s.normal : [0, 0, 1] }; }

export class RectTool extends BaseTool {
  id = "rect"; label = "Rectangle"; key = "R"; icon = ICONS.rect; vcb = "Dimensions";
  hint = "Cliquez un premier coin (au sol ou sur une face).";
  private a: V3 | null = null; private pl: { o: V3; n: V3 } | null = null; private uv: [V3, V3] = [[1, 0, 0], [0, 1, 0]]; private d: [number, number] = [0, 0];
  reset() { this.a = null; this.pl = null; this.d = [0, 0]; super.reset(); }
  private corners(du: number, dv: number): V3[] { const a = this.a!, [u, v] = this.uv; return [a, add(a, mul(u, du)), add(add(a, mul(u, du)), mul(v, dv)), add(a, mul(v, dv))]; }
  onPointerMove(e: ToolEvent) {
    if (!this.a) { const s = this.c.snap.snap(e.x, e.y); this.c.ov.showSnap(s); this.c.store.getState().set({ cursor: s.p }); return; }
    const s = this.c.snap.snap(e.x, e.y, { plane: this.pl! }), q = sub(s.p, this.a), [u, v] = this.uv;
    this.d = [dot(q, u), dot(q, v)]; this.c.ov.showSnap(s.kind === "free" ? null : s);
    const P = this.corners(...this.d); this.c.ov.setLines(P.map((p, i) => ({ a: p, b: P[(i + 1) % 4] })));
    this.c.ov.setDim(P[2], this.c.fmt(Math.abs(this.d[0])) + " × " + this.c.fmt(Math.abs(this.d[1])));
    this.c.store.getState().set({ cursor: s.p });
  }
  onPointerDown(e: ToolEvent) {
    if (e.button !== 0) return;
    if (!this.a) { const s = this.c.snap.snap(e.x, e.y); this.a = s.p; this.pl = workPlane(s); this.uv = planeBasis(this.pl.n); this.msg("Cliquez le coin opposé, ou tapez « longueur;largeur » puis Entrée."); return; }
    this.finish(...this.d);
  }
  private finish(du: number, dv: number) {
    if (Math.abs(du) < 1e-4 || Math.abs(dv) < 1e-4) return;
    const P = this.corners(du, dv);
    this.c.commit("Rectangle", () => { for (let i = 0; i < 4; i++) this.c.model.drawSegment(P[i], P[(i + 1) % 4]); });
    this.reset();
  }
  onVCB(t: string) {
    const v = parseLengths(t, this.units()); if (!v || !this.a) return false;
    const [w, h] = v.length === 1 ? [v[0], v[0]] : v; this.finish(w * (Math.sign(this.d[0]) || 1), h * (Math.sign(this.d[1]) || 1)); return true;
  }
}

export class CircleTool extends BaseTool {
  id = "circle"; label = "Cercle / polygone"; key = "C"; icon = ICONS.circle; vcb = "Rayon";
  hint = "Cliquez le centre. Tapez « 12c » pour 12 côtés (24 par défaut).";
  private o: V3 | null = null; private pl: { o: V3; n: V3 } | null = null; private sides = 24; private r = 0; private dir: V3 = [1, 0, 0];
  reset() { this.o = null; this.pl = null; this.r = 0; super.reset(); }
  private ring(r: number): V3[] {
    const n = norm(this.pl!.n), u = norm(this.dir), v = cross(n, u), out: V3[] = [];
    for (let i = 0; i < this.sides; i++) { const t = (i / this.sides) * Math.PI * 2; out.push(add(this.o!, add(mul(u, Math.cos(t) * r), mul(v, Math.sin(t) * r)))); }
    return out;
  }
  onPointerMove(e: ToolEvent) {
    if (!this.o) { const s = this.c.snap.snap(e.x, e.y); this.c.ov.showSnap(s); return; }
    const s = this.c.snap.snap(e.x, e.y, { plane: this.pl! }), d = sub(s.p, this.o), n = this.pl!.n;
    const inPl = sub(d, mul(n, dot(d, n))); this.r = len(inPl); if (this.r > 1e-6) this.dir = inPl;
    const P = this.ring(this.r); this.c.ov.setLines([...P.map((p, i) => ({ a: p, b: P[(i + 1) % P.length] })), { a: this.o, b: P[0], color: "#6b7280" }]);
    this.c.ov.setDim(P[0], "R = " + this.c.fmt(this.r) + " · " + this.sides + " côtés");
  }
  onPointerDown(e: ToolEvent) {
    if (e.button !== 0) return;
    if (!this.o) { const s = this.c.snap.snap(e.x, e.y); this.o = s.p; this.pl = workPlane(s); this.dir = planeBasis(this.pl.n)[0]; this.msg("Cliquez pour le rayon, ou tapez-le puis Entrée."); return; }
    this.finish(this.r);
  }
  private finish(r: number) {
    if (r < 1e-3) return; const P = this.ring(r);
    this.c.commit(this.sides >= 12 ? "Cercle" : "Polygone", () => { for (let i = 0; i < P.length; i++) this.c.model.drawSegment(P[i], P[(i + 1) % P.length]); });
    this.reset();
  }
  onVCB(t: string) {
    const m = /^\s*(\d+)\s*[cs]\s*$/i.exec(t); if (m) { this.sides = Math.max(3, Math.min(96, +m[1])); this.msg(this.sides + " côtés."); return true; }
    const r = parseLength(t, this.units()); if (r === null || !this.o) return false; this.finish(r); return true;
  }
}

// Déplacer : on fait glisser une fenêtre, une porte, un poteau ou un garde-corps déjà posé.
import * as THREE from "three";
import { BaseTool, ToolEvent } from "./base";
import { ICONS } from "../ui/icons";
import { Model, Fit, Item, Opening } from "../geometry/model";
import { V3, add, sub, mul, dot, dist, norm, planeBasis, closestSegSeg } from "../geometry/vec";
import { parseLength } from "../units";

/** Élément saisi. ghost : copie du modèle sans cet élément, pour chercher sa nouvelle place. */
interface Grab { id: number; ghost: Model; at: V3; from: V3; off: [number, number]; op?: Opening; it?: Item; auto?: boolean; end?: 0 | 1; sx: number; sy: number }
interface Last { id: number; from: V3; dir: V3; end?: 0 | 1 }

export class MoveTool extends BaseTool {
  id = "move"; label = "Déplacer"; key = "M"; icon = ICONS.move; vcb = "Distance";
  hint = "Faites glisser une fenêtre, une porte, un poteau ou un garde-corps. Tirez le bout d'un garde-corps pour changer sa longueur.";
  private g: Grab | null = null; private fit: Fit | null = null; private item: Item | null = null; private last: Last | null = null;
  activate(...a: Parameters<BaseTool["activate"]>) { this.last = null; super.activate(...a); }
  reset() { this.g = null; this.fit = null; this.item = null; super.reset(); }
  private none(t: string) { this.fit = null; this.item = null; this.c.ov.setLines([]); this.c.ov.setDim(null); this.msg(t); }
  private grab(id: number, at: V3, x = 0, y = 0): Grab | null {
    const m = this.c.model, op = m.openings.get(id), it = m.items.get(id); if (!op && !it) return null;
    const ghost = new Model(); ghost.load(JSON.parse(JSON.stringify(m.toJSON()))); ghost.removeOpening(id);
    const g: Grab = { id, ghost, at, from: op ? m.openingCenter(op) : it!.p[0], off: [0, 0], op, it, sx: x, sy: y };
    if (op) { const [u, v] = planeBasis(m.normal(m.openingHost(id)!)), d = sub(g.from, at); g.off = [dot(d, u), dot(d, v)]; }
    if (it?.k === "post") { const r = ghost.fitPost(it.p[0], it.w, null, true); g.auto = typeof r !== "string" && Math.abs(r.h - it.h) < 1e-3; }
    if (it?.k === "rail") { const L = dist(it.p[0], it.p[1]), t = dot(sub(at, it.p[0]), norm(sub(it.p[1], it.p[0]))), z = Math.min(0.4, L * 0.25); if (t < z) g.end = 0; else if (t > L - z) g.end = 1; }
    return g;
  }
  onPointerDown(e: ToolEvent) {
    if (e.button !== 0) return; const m = this.c.model, ray = this.c.vp.rayAt(e.x, e.y), hit = this.c.view.pickFace(ray), id = hit && m.faces.get(hit.face)?.g; this.last = null;
    if (!hit || !id) { this.c.select([], []); this.msg("Touchez une fenêtre, une porte, un poteau ou un garde-corps, puis faites-le glisser."); return; }
    if (m.items.get(id)?.k === "wall") { this.msg("Une cloison se règle dans le bouton Plan, en haut."); return; }
    let p: V3 = [hit.point.x, hit.point.y, hit.point.z]; const host = m.openings.has(id) ? m.openingHost(id) : undefined;
    if (host) p = this.onPlane(e, m.p(host.loop[0]), m.normal(host)) || p;
    this.g = this.grab(id, p, e.x, e.y); this.c.select(m.openingFaces(id).map(f => f.id), []);
  }
  private onPlane(e: ToolEvent, o: V3, n: V3): V3 | null { const q = new THREE.Vector3(), r = this.c.vp.rayAt(e.x, e.y); return r.intersectPlane(new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(...n), new THREE.Vector3(...o)), q) && q.distanceTo(r.origin) < 500 ? [q.x, q.y, q.z] : null; }
  onPointerMove(e: ToolEvent) { if (this.g && (this.fit || this.item || Math.hypot(e.x - this.g.sx, e.y - this.g.sy) > 6)) this.aim(e); }
  private aim(e: ToolEvent) {
    const g = this.g!, m = this.c.model;
    if (g.op) {
      const hit = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y)), hg = hit ? m.faces.get(hit.face)?.g : undefined, wall = hg ? m.openingHost(hg) : hit ? m.faces.get(hit.face) : undefined;
      if (!wall || Math.abs(m.normal(wall)[2]) > 0.01) { this.none("Restez sur un mur."); return; }
      const n = m.normal(wall), [u, v] = planeBasis(n), q = this.onPlane(e, m.p(wall.loop[0]), n); if (!q) return;
      this.showOpening(g, wall.id, add(q, add(mul(u, g.off[0]), mul(v, g.off[1]))), false); return;
    }
    const it = g.it!;
    if (g.end !== undefined) {
      const r = this.c.vp.rayAt(e.x, e.y), a = it.p[1 - g.end], b = it.p[g.end], u = norm(sub(b, a)), z: V3 = [0, 0, g.at[2] - a[2]], [, t] = closestSegSeg([r.origin.x, r.origin.y, r.origin.z], [r.direction.x * 1e3, r.direction.y * 1e3, r.direction.z * 1e3], add(a, z), u);
      if (Number.isFinite(t)) this.showItem(g, this.stretch(g, Math.max(0.3, Math.round((t + dist(a, b) - dot(sub(g.at, a), u)) / 0.05) * 0.05))); return;
    }
    // glissement à l'horizontale ; en vue de face ou de côté, dans le plan de l'écran
    const cam = new THREE.Vector3(); this.c.vp.camera.getWorldDirection(cam); const flat = Math.abs(cam.z) < 0.1, q = this.onPlane(e, g.at, flat ? norm([cam.x, cam.y, 0]) : [0, 0, 1]); if (!q) return;
    const d = sub(q, g.at); d[2] = 0; if (it.k === "rail") { if (Math.abs(d[1]) < 0.2 * Math.abs(d[0])) d[1] = 0; else if (Math.abs(d[0]) < 0.2 * Math.abs(d[1])) d[0] = 0; d[0] = Math.round(d[0] / 0.05) * 0.05; d[1] = Math.round(d[1] / 0.05) * 0.05; }
    this.showItem(g, this.shift(g, d, false));
  }
  private stretch(g: Grab, L: number): Item | string {
    const it = g.it!, a = it.p[1 - g.end!], b = add(a, mul(norm(sub(it.p[g.end!], a)), L)), P: V3[] = g.end ? [a, b] : [b, a];
    if (!g.ghost.standsAt(b)) return "Le garde-corps doit rester sur la dalle."; const r = g.ghost.fitRail(P[0], P[1], it.h); return typeof r === "string" ? r : { ...it, p: P };
  }
  private shift(g: Grab, d: V3, exact: boolean): Item | string {
    const it = g.it!, P = it.p.map(p => add(p, d));
    if (it.k === "post") { const r = g.ghost.fitPost(P[0], it.w, g.auto ? null : it.h, exact); if (typeof r === "string") return r; return g.ghost.standsAt(r.p[0]) ? { ...it, p: r.p, h: r.h } : "Le poteau doit rester sur la dalle."; }
    if (!P.every(p => g.ghost.standsAt(p))) return "Le garde-corps doit rester sur la dalle.";
    const r = g.ghost.fitRail(P[0], P[1], it.h); return typeof r === "string" ? r : { ...it, p: P };
  }
  private showItem(g: Grab, r: Item | string) {
    if (typeof r === "string") { this.none(r); return; }
    this.item = r; this.c.ov.setLines(this.c.model.itemBoxes(r).flatMap(b => { const P = b.p; return [0, 1, 2, 3].flatMap(i => [{ a: P[i], b: P[(i + 1) % 4], color: "#2f6fdf" }, { a: P[i + 4], b: P[(i + 1) % 4 + 4], color: "#2f6fdf" }, { a: P[i], b: P[i + 4], color: "#2f6fdf" }]); }));
    this.c.ov.setDim(add(r.p[0], [0, 0, r.h]), g.end !== undefined ? "Longueur " + this.c.fmt(dist(r.p[0], r.p[1])) : "Déplacé de " + this.c.fmt(dist(r.p[0], g.from))); this.msg("Relâchez pour poser ici.");
  }
  private showOpening(g: Grab, face: number, p: V3, exact: boolean) {
    const o = g.op!, r = g.ghost.fitOpening(face, p, o.k, o.w, o.h, exact); if (typeof r === "string") { this.none(r); return; }
    this.fit = r; const col = r.ok ? "#2f6fdf" : "#d23c3c"; this.c.ov.setLines([r.outer, r.inner].flatMap(P => P.map((q, i) => ({ a: q, b: P[(i + 1) % 4], color: col }))));
    this.c.ov.setDim(r.outer[3], `à ${this.c.fmt(r.left)} du bord` + (o.k === "window" ? ` · allège ${this.c.fmt(r.sill)}` : "")); this.msg(r.ok ? "Relâchez pour poser ici." : "Pas la place ici.");
  }
  onPointerUp(e: ToolEvent) {
    const g = this.g; if (!g) return; if (this.c.vp.navigating) { this.reset(); return; }
    if (!this.fit && !this.item && Math.hypot(e.x - g.sx, e.y - g.sy) <= 6) { this.reset(); this.msg("Gardez le doigt ou le bouton appuyé et faites glisser l'élément."); return; }
    this.aim(e); if (!this.drop(g)) { this.reset(); this.msg("Pas la place à cet endroit : l'élément n'a pas bougé."); }
  }
  /** Applique la place trouvée, en une seule étape d'annulation. */
  private drop(g: Grab): boolean {
    const m = this.c.model, f = this.fit, it = this.item; if (!(f && f.ok) && !it) return false;
    const ok = this.c.commit("Déplacer", () => (f ? m.moveOpening(g.id, f) : m.moveItem(it!))); const op = m.openings.get(g.id), to = op ? m.openingCenter(op) : m.items.get(g.id)?.p[0]; this.reset();
    this.c.select(m.openingFaces(g.id).map(q => q.id), []); if (!ok || !to) { this.msg("L'élément est déjà à cette place."); return true; }
    const d = sub(to, g.from), sameWall = !op || Math.abs(dot(d, m.normal(m.openingHost(g.id)!))) < 1e-6;
    this.last = g.end !== undefined ? { id: g.id, from: g.from, dir: [0, 0, 0], end: g.end } : sameWall && dist(to, g.from) > 1e-6 ? { id: g.id, from: g.from, dir: norm(d), } : null;
    this.msg(g.end !== undefined ? "Longueur changée. Pour une longueur exacte, tapez-la puis Entrée." : this.last ? `Déplacé de ${this.c.fmt(dist(to, g.from))}. Pour une distance exacte, tapez-la puis Entrée.` : "Élément déplacé sur un autre mur."); return true;
  }
  onVCB(t: string) {
    const v = parseLength(t, this.units()), l = this.last; if (v === null) return false; if (!l) { this.msg("Faites d'abord glisser l'élément, puis tapez la distance exacte."); return true; }
    const m = this.c.model, g = this.grab(l.id, [0, 0, 0]); if (!g) { this.last = null; return true; }
    if (l.end !== undefined) { if (v < 0.3) { this.msg("Au moins 0,30 m."); return true; } g.end = l.end; this.showItem(g, this.stretch(g, v)); }
    else {
      const p = add(l.from, mul(l.dir, v)); if (g.op) { this.showOpening(g, m.openingHost(l.id)!.id, p, true); const r = this.fit as Fit | null; if (r && dist(mul(add(r.inner[0], r.inner[2]), 0.5), p) > 1e-3) this.fit = null; }
      else this.showItem(g, this.shift(g, sub(p, g.from), true));
      g.from = l.from;
    }
    if (!this.drop(g)) { this.reset(); this.last = l; this.msg("Pas la place à cette distance : l'élément n'a pas bougé."); } else if (!this.last) this.last = l; return true;
  }
}

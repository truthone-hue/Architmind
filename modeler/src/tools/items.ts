// Poteau et Garde-corps prêts à poser.
import * as THREE from "three";
import { BaseTool, ToolEvent } from "./base";
import { ICONS } from "../ui/icons";
import type { Item, RailEdge } from "../geometry/model";
import { V3, add, sub, mul, dist, closestSegSeg } from "../geometry/vec";
import { parseLength, parseLengths } from "../units";

abstract class ItemTool extends BaseTool {
  protected fit: Item | null = null; protected down: ToolEvent | null = null;
  reset() { this.fit = null; this.down = null; super.reset(); }
  protected none(t: string) { this.fit = null; this.c.ov.setLines([]); this.c.ov.setDim(null); this.msg(t); }
  protected plane(e: ToolEvent, z: number): V3 | null { const q = new THREE.Vector3(), r = this.c.vp.rayAt(e.x, e.y); return r.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), -z), q) && q.distanceTo(r.origin) < 300 ? [q.x, q.y, z] : null; }
  protected show(it: Item, text: string) {
    this.fit = it; this.c.ov.setLines(this.c.model.itemBoxes(it).flatMap(b => { const P = b.p; return [0, 1, 2, 3].flatMap(i => [{ a: P[i], b: P[(i + 1) % 4], color: "#2f6fdf" }, { a: P[i + 4], b: P[(i + 1) % 4 + 4], color: "#2f6fdf" }, { a: P[i], b: P[i + 4], color: "#2f6fdf" }]); }));
    this.c.ov.setDim(add(it.p[0], [0, 0, it.h]), text); this.msg(this.hint);
  }
  protected abstract aim(e: ToolEvent): void;
  onPointerMove(e: ToolEvent) { this.aim(e); }
  onPointerDown(e: ToolEvent) { if (e.button !== 0) return; this.down = null; this.aim(e); this.down = e; }
  onPointerUp(e: ToolEvent) {
    if (!this.down) return; if (this.c.vp.navigating) { this.reset(); return; }   // deux doigts : on déplaçait la vue
    this.aim(e); const f = this.fit; this.down = null; if (!f) return;
    const ok = this.c.commit(this.label, () => this.c.model.placeItem(f)); this.reset(); if (ok) this.msg(this.label + " posé. " + this.hint);
  }
}

export class PostTool extends ItemTool {
  id = "post"; label = "Poteau"; key = "K"; icon = ICONS.post; vcb = "Côté ; haut."; private w = 0.25; private h: number | null = null;
  hint = "Touchez le sol, une dalle ou un toit plat pour poser un poteau : il monte jusqu'à la dalle au-dessus. Autre taille : « côté;hauteur ».";
  protected aim(e: ToolEvent) {
    const hit = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y)), m = this.c.model;
    if (hit && (hit.normal.z < 0.99 || m.faces.get(hit.face)?.g)) { this.none("Un poteau se pose sur le sol, une dalle ou un toit plat."); return; }
    const p: V3 | null = hit ? [hit.point.x, hit.point.y, m.p(m.faces.get(hit.face)!.loop[0])[2]] : this.plane(e, 0); if (!p) { this.none(this.hint); return; }
    const r = m.fitPost(p, this.w, this.h); if (typeof r === "string") { this.none(r); return; }
    this.show(r, `${this.c.fmt(r.w)} × ${this.c.fmt(r.w)} · hauteur ${this.c.fmt(r.h)}`);
  }
  onVCB(t: string) {
    const v = parseLengths(t, this.units()); if (!v || v.length > 2) return false;
    if (!(v[0] >= 0.05 && v[0] <= 2) || (v.length > 1 && !(v[1] >= 0.2 && v[1] <= 12))) { this.msg("Taille possible : côté de 0,05 à 2 m, hauteur de 0,20 à 12 m."); return true; }
    this.w = v[0]; this.h = v.length > 1 ? v[1] : null; this.fit = null; this.c.ov.clear();
    this.msg(`Poteau de ${this.c.fmt(this.w)} de côté, ${this.h ? "hauteur " + this.c.fmt(this.h) : "hauteur automatique"} : touchez l'endroit où le poser.`); return true;
  }
}

export class RailTool extends ItemTool {
  id = "rail"; label = "Garde-corps"; key = "G"; icon = ICONS.rail; vcb = "Hauteur"; private h = 1; private s: { edge?: RailEdge; t: number; p: V3; face?: number } | null = null;
  hint = "Touchez le bord d'un toit ou d'une dalle pour protéger tout le bord, ou glissez pour n'en faire qu'une partie.";
  reset() { this.s = null; super.reset(); }
  /** Position (m) du pointeur le long de la ligne a → b. */
  private along(e: ToolEvent, a: V3, b: V3) { const r = this.c.vp.rayAt(e.x, e.y), L = dist(a, b), [, t] = closestSegSeg([r.origin.x, r.origin.y, r.origin.z], [r.direction.x * 1e3, r.direction.y * 1e3, r.direction.z * 1e3], a, sub(b, a)); const v = Math.max(0, Math.min(L, (Number.isFinite(t) ? t : 0) * L)); return v < 0.2 ? 0 : L - v < 0.2 ? L : Math.round(v / 0.05) * 0.05; }
  private edgeAt(e: ToolEvent): RailEdge | string | null {
    // bord visible le plus proche du pointeur (22 px au plus) parmi les faces horizontales
    const m = this.c.model, ray = this.c.vp.rayAt(e.x, e.y), o: V3 = [ray.origin.x, ray.origin.y, ray.origin.z], d: V3 = [ray.direction.x * 1e3, ray.direction.y * 1e3, ray.direction.z * 1e3], hit = this.c.view.pickFace(ray), hd = hit ? hit.point.distanceTo(ray.origin) : Infinity, sz = this.c.vp.size();
    let best: { f: number; p: V3 } | null = null, bd = 22;
    for (const f of m.faces.values()) {
      if (f.g || m.normal(f)[2] < 0.99) continue;
      for (const r of m.rings(f)) r.forEach((v, i) => {
        const a = m.p(v), s = sub(m.p(r[(i + 1) % r.length]), a), [, t] = closestSegSeg(o, d, a, s); if (!Number.isFinite(t)) return;
        const p = add(a, mul(s, Math.max(0.001, Math.min(0.999, t)))), q = this.c.vp.toScreen(p), k = Math.hypot(q[0] - (e.x - sz.left), q[1] - (e.y - sz.top));
        if (q[2] < 1 && k < bd && dist(o, p) <= hd + 0.5) { bd = k; best = { f: f.id, p }; }
      });
    }
    const b = best as { f: number; p: V3 } | null; return b && m.railEdge(b.f, b.p);
  }
  protected aim(e: ToolEvent) {
    const m = this.c.model, drag = this.down && Math.hypot(e.x - this.down.x, e.y - this.down.y) > 12; let a: V3, b: V3;
    if (!drag) {
      const r = this.edgeAt(e); this.s = null; if (typeof r === "string") { this.none(r); return; }
      if (!r) {
        const hit = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y)), up = hit && hit.normal.z > 0.99 && !m.faces.get(hit.face)?.g, p = up ? this.plane(e, m.p(m.faces.get(hit!.face)!.loop[0])[2]) : hit ? null : this.plane(e, 0);
        if (p) this.s = { p, t: 0, face: up ? hit!.face : undefined }; this.none(this.hint); return;
      }
      this.s = { edge: r, t: this.along(e, r.a, r.b), p: r.a }; a = r.a; b = r.b;
    } else {
      const s = this.s; if (!s) { this.none("Partez du bord d'un toit, d'une dalle ou du sol."); return; }
      if (s.edge) { const { a: A, b: B } = s.edge, u = mul(sub(B, A), 1 / dist(A, B)), t = this.along(e, A, B); a = add(A, mul(u, Math.min(s.t, t))); b = add(A, mul(u, Math.max(s.t, t))); }
      else {
        const q = this.plane(e, s.p[2]); if (!q) return; const r5 = (x: number) => Math.round(x / 0.05) * 0.05; a = [r5(s.p[0]), r5(s.p[1]), s.p[2]]; const d = sub(q, a);
        if (Math.abs(d[1]) < 0.12 * Math.abs(d[0])) d[1] = 0; else if (Math.abs(d[0]) < 0.12 * Math.abs(d[1])) d[0] = 0;
        b = [r5(a[0] + d[0]), r5(a[1] + d[1]), a[2]]; if (s.face && !(m.insideFace(m.faces.get(s.face)!, a) && m.insideFace(m.faces.get(s.face)!, b))) { this.none("Le garde-corps doit rester sur la dalle."); return; }
      }
    }
    const r = m.fitRail(a, b, this.h); if (typeof r === "string") { this.none(r); return; }
    this.show(r, `${this.c.fmt(dist(a, b))} · hauteur ${this.c.fmt(this.h)}`);
  }
  onVCB(t: string) {
    const v = parseLength(t, this.units()); if (v === null) return false;
    if (!(v >= 0.3 && v <= 3)) { this.msg("Hauteur possible : de 0,30 à 3 m."); return true; }
    this.h = v; this.fit = null; this.c.ov.clear(); this.msg(`Garde-corps de ${this.c.fmt(v)} de haut : touchez un bord.`); return true;
  }
}

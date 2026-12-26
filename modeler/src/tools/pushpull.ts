// Pousser / Tirer : transforme une face en volume (outil central, comme dans SketchUp).
import * as THREE from "three";
import { BaseTool, ToolEvent } from "./base";
import { ICONS } from "../ui/icons";
import { V3, add, mul, sub, dot, closestSegSeg } from "../geometry/vec";
import { parseLength } from "../units";

export class PushPullTool extends BaseTool {
  id = "pushpull"; label = "Pousser / Tirer"; key = "P"; icon = ICONS.pushpull; vcb = "Distance";
  hint = "Cliquez une face, montez ou descendez, puis cliquez. Double-clic : répéter la dernière distance.";
  private f: number | null = null; private n: V3 = [0, 0, 1]; private p0: V3 = [0, 0, 0]; private d = 0; private last = 0; private hover: number | null = null;
  reset() { this.f = null; this.d = 0; this.setHover(null); super.reset(); }
  private setHover(id: number | null) { if (id === this.hover) return; this.hover = id; this.c?.view.setHover(id); this.c?.vp.requestRender(); }
  private preview() {
    const m = this.c.model, f = m.faces.get(this.f!); if (!f) return;
    const off = mul(this.n, this.d), segs: { a: V3; b: V3; color?: string }[] = [];
    for (const r of m.rings(f)) r.forEach((v, i) => { const a = m.p(v), b = m.p(r[(i + 1) % r.length]), A = add(a, off), B = add(b, off); segs.push({ a: A, b: B, color: "#2f6fdf" }, { a, b: A, color: "#2f6fdf" }); });
    this.c.ov.setLines(segs); this.c.ov.setDim(add(this.p0, off), this.c.fmt(this.d));
  }
  onPointerMove(e: ToolEvent) {
    if (this.f == null) { const h = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y)); this.setHover(h ? h.face : null); return; }
    const s = this.c.snap.snap(e.x, e.y, { noFace: true });
    if (s.kind === "endpoint" || s.kind === "midpoint" || s.kind === "edge") { this.d = dot(sub(s.p, this.p0), this.n); this.c.ov.showSnap(s); }
    else {
      const ray = this.c.vp.rayAt(e.x, e.y), [, t] = closestSegSeg([ray.origin.x, ray.origin.y, ray.origin.z], [ray.direction.x * 1e4, ray.direction.y * 1e4, ray.direction.z * 1e4], this.p0, this.n);
      if (Number.isFinite(t)) this.d = t; this.c.ov.showSnap(null);
    }
    this.c.store.getState().set({ vcbValue: "" }); this.preview();
  }
  onPointerDown(e: ToolEvent) {
    if (e.button !== 0) return;
    if (this.f == null) {
      const h = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y)); if (!h) return;
      if (this.c.model.faces.get(h.face)?.g) { this.msg("Élément posé : pour le retirer, utilisez la Gomme. Pour pousser le mur ou la dalle, touchez-les à côté."); return; }
      this.f = h.face; this.n = [h.normal.x, h.normal.y, h.normal.z]; this.p0 = [h.point.x, h.point.y, h.point.z]; this.d = 0; this.setHover(null);
      this.msg("Déplacez la souris puis cliquez, ou tapez la distance puis Entrée."); return;
    }
    this.finish(this.d);
  }
  onDoubleClick(e: ToolEvent) {
    if (!this.last) return; const h = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y)); if (!h) return;
    // le double-clic a commencé un Pousser/Tirer sur la face : on applique la dernière distance
    this.f = null; this.c.commit("Pousser / Tirer", () => this.c.model.pushPull(h.face, this.last)); this.reset();
  }
  private finish(d: number) {
    if (this.f == null || Math.abs(d) < 1e-4) return;
    const ok = this.c.commit("Pousser / Tirer", () => this.c.model.pushPull(this.f!, d));
    if (ok) this.last = d; else this.msg("Impossible : le volume deviendrait plat ou retourné.");
    const keep = ok ? this.hint : "Impossible : le volume deviendrait plat ou retourné."; this.reset(); this.msg(keep);
  }
  onVCB(t: string) { const d = parseLength(t, this.units()); if (d === null || this.f == null) return false; this.finish(d * (this.d < 0 ? -1 : 1)); return true; }
}
void THREE;

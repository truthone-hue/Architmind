// Accrochage : extrémités, milieux, intersections, arêtes, faces, sol, et inférences d'axe depuis le point précédent.
import * as THREE from "three";
import type { Viewport } from "../scene/viewport";
import type { ModelView } from "../geometry/view";
import type { Model } from "../geometry/model";
import { V3, add, mul, sub, dot, closestSegSeg, lerp } from "../geometry/vec";

export type SnapKind = "endpoint" | "midpoint" | "intersection" | "edge" | "face" | "ground" | "axis" | "lock" | "free";
export interface Snap { p: V3; kind: SnapKind; label: string; color: string; face?: number; edge?: number; normal?: V3; axis?: number }
export const AXES: V3[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export const AXIS_COLOR = ["#d23c3c", "#2f9e44", "#2b62c9"], AXIS_NAME = ["rouge", "vert", "bleu"];
const R = 11; // tolérance en pixels

export class Snapper {
  enabled = true;
  constructor(private vp: Viewport, private view: ModelView, private model: Model) {}
  private closestOnLine(ray: THREE.Ray, o: V3, d: V3): V3 | null {
    const [, t] = closestSegSeg([ray.origin.x, ray.origin.y, ray.origin.z], [ray.direction.x * 1e4, ray.direction.y * 1e4, ray.direction.z * 1e4], o, d);
    return Number.isFinite(t) ? add(o, mul(d, t)) : null;
  }
  private sd(x: number, y: number, p: V3) { const s = this.vp.toScreen(p), r = this.vp.size(); return { d: Math.hypot(s[0] - (x - r.left), s[1] - (y - r.top)), z: s[2] }; }
  /** plane : plan de travail imposé (rectangle, cercle) ; from : point précédent (inférences) ; lock : axe verrouillé. */
  snap(x: number, y: number, o: { from?: V3; lock?: number | null; plane?: { o: V3; n: V3 }; noFace?: boolean } = {}): Snap {
    const ray = this.vp.rayAt(x, y), m = this.model, hit = o.noFace ? null : this.view.pickFace(ray);
    const camPos = (this.vp.camera as THREE.Camera).position, hitD = hit ? hit.point.distanceTo(camPos) : Infinity;
    const visible = (p: V3) => new THREE.Vector3(...p).distanceTo(camPos) <= hitD + 0.02 + hitD * 0.002;
    let best: Snap | null = null, bd = R;
    if (this.enabled) {
      for (const [id, p] of m.verts) { const s = this.sd(x, y, p); if (s.z < 1 && s.d < bd && visible(p)) { bd = s.d; best = { p, kind: "endpoint", label: "Extrémité", color: "#2f9e44" }; void id; } }
      if (!best) { bd = R; for (const [e, [a, b]] of m.edges) { const mp = lerp(m.p(a), m.p(b), 0.5), s = this.sd(x, y, mp); if (s.z < 1 && s.d < bd && visible(mp)) { bd = s.d; best = { p: mp, kind: "midpoint", label: "Milieu", color: "#0fa3b1", edge: e }; } } }
    }
    // verrouillage d'axe (flèches ou X/Y/Z) : le point reste sur l'axe ; une extrémité survolée donne la longueur
    if (o.from && o.lock != null) {
      const d = AXES[o.lock], q = best ? add(o.from, mul(d, dot(sub(best.p, o.from), d))) : this.closestOnLine(ray, o.from, d);
      if (q) return { p: q, kind: "lock", label: "Axe " + AXIS_NAME[o.lock] + " verrouillé", color: AXIS_COLOR[o.lock], axis: o.lock };
    }
    if (best) return best;
    // inférence : dans l'alignement d'un axe depuis le point précédent
    if (o.from && this.enabled) {
      let ab: Snap | null = null, ad = 8;
      AXES.forEach((d, i) => { const q = this.closestOnLine(ray, o.from!, d); if (!q) return; const s = this.sd(x, y, q); if (s.z < 1 && s.d < ad && Math.abs(dot(sub(q, o.from!), d)) > 1e-3) { ad = s.d; ab = { p: q, kind: "axis", label: "Sur l'axe " + AXIS_NAME[i], color: AXIS_COLOR[i], axis: i }; } });
      if (ab) return ab;
    }
    if (this.enabled) {
      let eb: Snap | null = null, ed = 7; const O: V3 = [ray.origin.x, ray.origin.y, ray.origin.z], D: V3 = [ray.direction.x * 1e4, ray.direction.y * 1e4, ray.direction.z * 1e4];
      for (const [e, [a, b]] of m.edges) {
        const A = m.p(a), B = m.p(b), [, t] = closestSegSeg(O, D, A, sub(B, A)); if (!(t > 0 && t < 1)) continue;
        const q = add(A, mul(sub(B, A), t)), s = this.sd(x, y, q); if (s.z < 1 && s.d < ed && visible(q)) { ed = s.d; eb = { p: q, kind: "edge", label: "Sur l'arête", color: "#d23c3c", edge: e }; }
      }
      if (eb) return eb;
    }
    if (o.plane) { const p = new THREE.Vector3(); if (ray.intersectPlane(new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(...o.plane.n), new THREE.Vector3(...o.plane.o)), p)) return { p: [p.x, p.y, p.z], kind: "free", label: "", color: "#6b7280", normal: o.plane.n }; }
    if (hit) return { p: [hit.point.x, hit.point.y, hit.point.z], kind: "face", label: "Sur la face", color: "#2b62c9", face: hit.face, normal: [hit.normal.x, hit.normal.y, hit.normal.z] };
    const g = new THREE.Vector3(); if (ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), g)) return { p: [g.x, g.y, 0], kind: "ground", label: "", color: "#6b7280", normal: [0, 0, 1] };
    const f = ray.at(20, new THREE.Vector3()); return { p: [f.x, f.y, f.z], kind: "free", label: "", color: "#6b7280" };
  }
}

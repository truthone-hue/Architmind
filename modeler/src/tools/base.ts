// Contrat commun des outils et outils partagés (calque d'aide visuelle, sélection d'arêtes à l'écran).
import * as THREE from "three";
import type { Viewport } from "../scene/viewport";
import type { Model } from "../geometry/model";
import type { ModelView } from "../geometry/view";
import type { Snapper, Snap } from "../snapping/snap";
import type { Store } from "../store";
import type { History } from "../history/history";
import { V3, sub, dot } from "../geometry/vec";
import { fmt } from "../units";

export interface ToolEvent { x: number; y: number; button: number; shift: boolean; ctrl: boolean; alt: boolean }
export interface Ctx {
  vp: Viewport; model: Model; view: ModelView; snap: Snapper; store: Store; history: History; ov: Overlay;
  commit(label: string, fn: () => boolean | void): boolean;
  refresh(): void; select(faces: number[], edges: number[]): void;
  pickEdge(x: number, y: number, tol?: number): number | null;
  fmt(m: number): string;
}
export interface Tool {
  id: string; label: string; key: string; icon: string; hint: string; vcb?: string; disabled?: string;
  activate(c: Ctx): void; deactivate(): void;
  onPointerDown(e: ToolEvent): void; onPointerMove(e: ToolEvent): void; onPointerUp(e: ToolEvent): void;
  onDoubleClick?(e: ToolEvent): void; onKeyDown(e: KeyboardEvent): boolean; onVCB?(text: string): boolean;
  /** Le clic gauche sert à naviguer (outils Orbite, Main). */
  nav?: "orbit" | "pan";
}
export abstract class BaseTool implements Tool {
  abstract id: string; abstract label: string; abstract key: string; abstract icon: string; abstract hint: string;
  vcb?: string; disabled?: string; nav?: "orbit" | "pan";
  protected c!: Ctx;
  activate(c: Ctx) { this.c = c; this.reset(); }
  deactivate() { if (!this.c) return; this.reset(); this.c.ov.clear(); }
  reset() { if (this.c) { this.c.ov.clear(); this.c.store.getState().set({ message: this.hint, vcbLabel: this.vcb || "", vcbValue: "" }); } }
  onPointerDown(_e: ToolEvent) {} onPointerMove(_e: ToolEvent) {} onPointerUp(_e: ToolEvent) {}
  onKeyDown(e: KeyboardEvent): boolean { if (e.key === "Escape") { this.reset(); return true; } return false; }
  protected msg(t: string) { this.c.store.getState().set({ message: t }); }
  protected units() { return this.c.store.getState().units; }
}

/** Aides visuelles : point d'accroche, étiquette, élastiques, cotes, cadre de sélection. */
export class Overlay {
  private lines: THREE.LineSegments; private marker: HTMLDivElement; private tip: HTMLDivElement; private dim: HTMLDivElement; private box: HTMLDivElement;
  private snapP: V3 | null = null; private dimP: V3 | null = null;
  constructor(private vp: Viewport, layer: HTMLElement) {
    this.lines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ vertexColors: true, depthTest: false, transparent: true }));
    this.lines.renderOrder = 10; this.lines.frustumCulled = false; vp.overlay.add(this.lines);
    const mk = (c: string) => { const d = document.createElement("div"); d.className = c; d.hidden = true; layer.appendChild(d); return d; };
    this.marker = mk("amod-mark"); this.tip = mk("amod-tip"); this.dim = mk("amod-dim"); this.box = mk("amod-box");
  }
  showSnap(s: Snap | null) {
    this.snapP = s && s.kind !== "free" && s.kind !== "ground" ? s.p : null;
    this.marker.hidden = !this.snapP; this.tip.hidden = !s || !s.label;
    if (s) { this.marker.style.setProperty("--c", s.color); this.marker.dataset.k = s.kind; this.tip.textContent = s.label; this.tip.style.setProperty("--c", s.color); }
    this.update();
  }
  setLines(segs: { a: V3; b: V3; color?: string }[]) {
    const p: number[] = [], c: number[] = [], col = new THREE.Color();
    for (const s of segs) { p.push(...s.a, ...s.b); col.set(s.color || "#1d1f22"); c.push(col.r, col.g, col.b, col.r, col.g, col.b); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
    this.lines.geometry.dispose(); this.lines.geometry = g; this.vp.requestRender();
  }
  setDim(p: V3 | null, text = "") { this.dimP = p; this.dim.hidden = !p; this.dim.textContent = text; this.update(); }
  setBox(r: { x0: number; y0: number; x1: number; y1: number } | null, crossing = false) {
    this.box.hidden = !r; if (!r) return; const s = this.vp.size();
    Object.assign(this.box.style, { left: Math.min(r.x0, r.x1) - s.left + "px", top: Math.min(r.y0, r.y1) - s.top + "px", width: Math.abs(r.x1 - r.x0) + "px", height: Math.abs(r.y1 - r.y0) + "px" });
    this.box.classList.toggle("cross", crossing);
  }
  /** Recalcule la position des éléments HTML après un mouvement de caméra. */
  update() {
    const place = (el: HTMLElement, p: V3 | null, dx = 0, dy = 0) => { if (!p) return; const [x, y, z] = this.vp.toScreen(p); el.style.transform = `translate(${x + dx}px,${y + dy}px)`; el.style.visibility = z < 1 ? "visible" : "hidden"; };
    place(this.marker, this.snapP); place(this.tip, this.snapP || this.dimP, 14, 12); place(this.dim, this.dimP);
  }
  clear() { this.showSnap(null); this.setLines([]); this.setDim(null); this.setBox(null); }
}

export const segLabel = (a: V3, b: V3, u: Parameters<typeof fmt>[1]) => fmt(Math.hypot(...sub(b, a)), u);
export const along = (a: V3, b: V3, d: V3) => dot(sub(b, a), d);

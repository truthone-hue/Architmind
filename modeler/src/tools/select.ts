// Sélection : clic, Maj pour ajouter / retirer, cadre (gauche → droite : objets entièrement dedans ; droite → gauche : objets touchés).
import { BaseTool, ToolEvent } from "./base";
import { ICONS } from "../ui/icons";
import type { Model } from "../geometry/model";

export class SelectTool extends BaseTool {
  id = "select"; label = "Sélection"; key = "Espace"; icon = ICONS.select;
  hint = "Cliquez une face ou une arête (Maj : ajouter). Glissez pour un cadre. Double-clic : face et ses arêtes ; triple-clic : tout l'objet.";
  private down: { x: number; y: number } | null = null; private drag = false; private clicks = 0; private lastT = 0;
  onPointerDown(e: ToolEvent) { if (e.button !== 0) return; this.down = { x: e.x, y: e.y }; this.drag = false; }
  onPointerMove(e: ToolEvent) {
    const s = this.c.snap.snap(e.x, e.y); this.c.store.getState().set({ cursor: s.p });
    if (!this.down) return;
    if (!this.drag && Math.hypot(e.x - this.down.x, e.y - this.down.y) > 5) this.drag = true;
    if (this.drag) this.c.ov.setBox({ x0: this.down.x, y0: this.down.y, x1: e.x, y1: e.y }, e.x < this.down.x);
  }
  onPointerUp(e: ToolEvent) {
    if (!this.down) return; const d = this.down; this.down = null; this.c.ov.setBox(null);
    const st = this.c.store.getState(), cur = st.selection;
    if (this.drag) { const r = this.inBox(d.x, d.y, e.x, e.y, e.x < d.x); this.apply(r.faces, r.edges, e.shift, cur); return; }
    const now = performance.now(); this.clicks = now - this.lastT < 380 ? this.clicks + 1 : 1; this.lastT = now;
    const edge = this.c.pickEdge(e.x, e.y, 6), hit = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y));
    if (this.clicks >= 3 && hit) { const all = connected(this.c.model, hit.face); this.c.select(all, []); return; }
    if (this.clicks === 2 && hit) { this.c.select([hit.face], []); return; }
    // fenêtre ou porte : on sélectionne tout l'élément
    const m = this.c.model, g = (edge != null ? m.facesOfEdge(edge).find(f => f.g)?.g : undefined) ?? (hit && edge == null ? m.faces.get(hit.face)?.g : undefined);
    if (g) { this.apply(m.openingFaces(g).map(f => f.id), [], e.shift, cur); return; }
    if (edge != null) this.apply([], [edge], e.shift, cur); else if (hit) this.apply([hit.face], [], e.shift, cur); else if (!e.shift) this.c.select([], []);
  }
  private apply(faces: number[], edges: number[], shift: boolean, cur: { faces: number[]; edges: number[] }) {
    if (!shift) { this.c.select(faces, edges); return; }
    const tog = (list: number[], x: number[]) => { const s = new Set(list); x.forEach(i => (s.has(i) ? s.delete(i) : s.add(i))); return [...s]; };
    this.c.select(tog(cur.faces, faces), tog(cur.edges, edges));
  }
  private inBox(x0: number, y0: number, x1: number, y1: number, crossing: boolean) {
    const s = this.c.vp.size(), L = Math.min(x0, x1) - s.left, R = Math.max(x0, x1) - s.left, T = Math.min(y0, y1) - s.top, B = Math.max(y0, y1) - s.top, m = this.c.model;
    const inside = (v: number) => { const [x, y, z] = this.c.vp.toScreen(m.p(v)); return z < 1 && x >= L && x <= R && y >= T && y <= B; };
    const test = (vs: number[]) => (crossing ? vs.some(inside) : vs.every(inside));
    const faces = [...m.faces.values()].filter(f => test(f.loop)).map(f => f.id), edges = [...m.edges].filter(([, ab]) => test(ab)).map(([id]) => id);
    return { faces, edges };
  }
  onKeyDown(e: KeyboardEvent) {
    if (e.key === "Delete" || e.key === "Backspace") { const s = this.c.store.getState().selection; if (!s.faces.length && !s.edges.length) return false;
      this.c.commit("Effacer", () => { s.faces.forEach(f => this.c.model.deleteFace(f)); s.edges.forEach(x => this.c.model.deleteEdge(x)); }); this.c.select([], []); return true; }
    if (e.key === "Escape") { this.c.select([], []); return true; }
    return false;
  }
}
/** Faces reliées par des arêtes communes (tout l'objet). */
export function connected(m: Model, start: number): number[] {
  const seen = new Set([start]), q = [start];
  while (q.length) { const f = m.faces.get(q.pop()!)!; for (const r of m.rings(f)) r.forEach((v, i) => { const e = m.edgeBetween(v, r[(i + 1) % r.length]); if (e === undefined) return; for (const g of m.facesOfEdge(e)) if (!seen.has(g.id)) { seen.add(g.id); q.push(g.id); } }); }
  return [...seen];
}

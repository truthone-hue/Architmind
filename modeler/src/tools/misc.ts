// Gomme, Mètre, Peinture, Orbite, Main, et les outils de l'étape 5 (annoncés).
import { BaseTool, ToolEvent } from "./base";
import { ICONS } from "../ui/icons";
import { V3, add, mul, dist } from "../geometry/vec";
import type { Snap } from "../snapping/snap";
import { MATERIALS, matOf } from "../geometry/materials";
import { connected } from "./select";

export class EraserTool extends BaseTool {
  id = "eraser"; label = "Gomme"; key = "E"; icon = ICONS.eraser;
  hint = "Cliquez ou glissez sur des arêtes pour les effacer (les faces qu'elles bordent partent avec). Clic sur une face : effacer la face.";
  private dragging = false; private marked = new Set<number>();
  reset() { this.dragging = false; this.marked.clear(); this.c?.select([], []); super.reset(); }
  onPointerDown(e: ToolEvent) { if (e.button !== 0) return; this.dragging = true; this.marked.clear(); this.mark(e); }
  onPointerMove(e: ToolEvent) { if (this.dragging) this.mark(e); else { const ed = this.c.pickEdge(e.x, e.y, 7); this.c.select([], ed != null ? [ed] : []); } }
  private mark(e: ToolEvent) { const ed = this.c.pickEdge(e.x, e.y, 7); if (ed != null) { this.marked.add(ed); this.c.select([], [...this.marked]); } }
  onPointerUp(e: ToolEvent) {
    if (!this.dragging) return; this.dragging = false;
    if (this.marked.size) { const list = [...this.marked]; this.c.commit("Gomme", () => list.forEach(x => this.c.model.deleteEdge(x))); }
    else { const h = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y)); if (h) this.c.commit("Effacer la face", () => this.c.model.deleteFace(h.face)); }
    this.marked.clear(); this.c.select([], []);
  }
}

export class TapeTool extends BaseTool {
  id = "tape"; label = "Mètre"; key = "T"; icon = ICONS.tape; hint = "Cliquez deux points pour mesurer la distance.";
  private a: V3 | null = null; private cur: Snap | null = null;
  reset() { this.a = null; super.reset(); }
  onPointerMove(e: ToolEvent) {
    const s = this.c.snap.snap(e.x, e.y, { from: this.a || undefined }); this.cur = s; this.c.ov.showSnap(s); this.c.store.getState().set({ cursor: s.p });
    if (this.a) { this.c.ov.setLines([{ a: this.a, b: s.p, color: "#b7791f" }]); this.c.ov.setDim(mul(add(this.a, s.p), 0.5), this.c.fmt(dist(this.a, s.p))); }
  }
  onPointerDown(e: ToolEvent) {
    if (e.button !== 0) return; const p = (this.cur || this.c.snap.snap(e.x, e.y)).p;
    if (!this.a) { this.a = p; this.msg("Cliquez le second point."); return; }
    const d = dist(this.a, p); this.a = null; this.c.ov.setLines([]); this.c.ov.setDim(null); this.msg("Distance mesurée : " + this.c.fmt(d) + ". Cliquez pour une nouvelle mesure.");
  }
}

export class PaintTool extends BaseTool {
  id = "paint"; label = "Peinture"; key = "B"; icon = ICONS.paint;
  hint = "Touchez une face pour la peindre. Deux fois de suite : tous les murs. Alt + clic : prendre la couleur d'une face.";
  reset() { super.reset(); if (this.c) { const m = MATERIALS[matOf(this.c.store.getState().paintColor)]; if (m) this.msg(m.name + " : touchez une face. Deux fois de suite : tous les murs."); } }
  private value() { const c = this.c.store.getState().paintColor; return c === "#f2efe9" ? undefined : c; }
  /** Double-clic : toutes les faces du volume de même sorte (tous les murs, ou tous les sols et toits plats). */
  onDoubleClick(e: ToolEvent) {
    const m = this.c.model, h = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y)); if (!h || e.alt || m.faces.get(h.face)?.g) return;
    const kind = (id: number) => { const z = m.normal(m.faces.get(id)!)[2]; return z > 0.99 ? 1 : z < -0.99 ? 2 : Math.abs(z) < 0.01 ? 0 : 3; }, k = kind(h.face);
    this.c.commit("Peinture", () => connected(m, h.face).filter(f => !m.faces.get(f)!.g && kind(f) === k).forEach(f => m.setColor(f, this.value())));
  }
  onPointerMove(e: ToolEvent) { const h = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y)); this.c.view.setHover(h ? h.face : null); this.c.vp.requestRender(); }
  onPointerDown(e: ToolEvent) {
    if (e.button !== 0) return; const h = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y)); if (!h) return;
    const st = this.c.store.getState();
    if (e.alt) { const f = this.c.model.faces.get(h.face); st.set({ paintColor: f?.color || "#f2efe9" }); return; }
    const sel = st.selection.faces.includes(h.face) ? st.selection.faces : [h.face];
    this.c.commit("Peinture", () => sel.forEach(f => this.c.model.setColor(f, this.value())));
  }
  deactivate() { this.c?.view.setHover(null); super.deactivate(); }
}

export class OrbitTool extends BaseTool { id = "orbit"; label = "Orbite"; key = "O"; icon = ICONS.orbit; hint = "Glissez pour tourner autour du modèle (ou clic molette avec n'importe quel outil)."; nav = "orbit" as const; }
export class PanTool extends BaseTool { id = "pan"; label = "Main"; key = "H"; icon = ICONS.pan; hint = "Glissez pour déplacer la vue (ou Maj + clic molette)."; nav = "pan" as const; }
class Soon extends BaseTool { id = ""; label = ""; key = ""; icon = ""; hint = ""; disabled = "Arrive à l'étape 5"; }
export class RotateTool extends Soon { id = "rotate"; label = "Rotation"; key = "Q"; icon = ICONS.rotate; }
export class ScaleTool extends Soon { id = "scale"; label = "Échelle"; key = "S"; icon = ICONS.scale; }

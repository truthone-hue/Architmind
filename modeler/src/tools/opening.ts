// Fenêtre et Porte prêtes à poser : on vise un mur, l'aperçu suit le pointeur, on clique (ou on relâche le doigt) pour poser.
import { BaseTool, ToolEvent } from "./base";
import { ICONS } from "../ui/icons";
import type { OpeningKind, Fit } from "../geometry/model";
import { parseLengths } from "../units";

abstract class OpeningTool extends BaseTool {
  vcb = "Larg. ; haut."; abstract kind: OpeningKind; abstract w: number; abstract h: number; private fit: Fit | null = null; private down = false;
  reset() { this.fit = null; this.down = false; super.reset(); }
  private aim(e: ToolEvent) {
    const m = this.c.model, hit = this.c.view.pickFace(this.c.vp.rayAt(e.x, e.y)); this.fit = null;
    if (!hit) { this.c.ov.setLines([]); this.c.ov.setDim(null); return; }
    // au-dessus d'un élément déjà posé : on vise le mur qui le porte
    const g = m.faces.get(hit.face)?.g, face = g ? m.openingHost(g)?.id ?? hit.face : hit.face;
    const r = m.fitOpening(face, [hit.point.x, hit.point.y, hit.point.z], this.kind, this.w, this.h);
    if (typeof r === "string") { this.c.ov.setLines([]); this.c.ov.setDim(null); this.msg(r); return; }
    this.fit = r; const col = r.ok ? "#2f6fdf" : "#d23c3c", seg = [r.outer, r.inner].flatMap(P => P.map((p, i) => ({ a: p, b: P[(i + 1) % 4], color: col })));
    this.c.ov.setLines(seg);
    this.c.ov.setDim(r.outer[3], `${this.c.fmt(this.w)} × ${this.c.fmt(this.h)} · à ${this.c.fmt(r.left)} du bord` + (this.kind === "window" ? ` · allège ${this.c.fmt(r.sill)}` : ""));
    this.msg(r.ok ? this.hint : "Pas la place ici : essayez un autre endroit ou une taille plus petite.");
  }
  onPointerMove(e: ToolEvent) { this.aim(e); }
  onPointerDown(e: ToolEvent) { if (e.button !== 0) return; this.down = true; this.aim(e); }
  onPointerUp(e: ToolEvent) {
    if (!this.down) return; this.down = false; if (this.c.vp.navigating) { this.reset(); return; }   // deux doigts : on déplaçait la vue
    this.aim(e); const f = this.fit; if (!f || !f.ok) return;
    const ok = this.c.commit(this.label, () => this.c.model.placeOpening(f)); this.reset(); if (ok) this.msg(this.label + " posée. Touchez un mur pour en poser une autre, ou tapez une autre taille.");
  }
  onVCB(t: string) {
    const v = parseLengths(t, this.units()); if (!v || v.length > 2) return false; const [w, h] = v.length === 1 ? [v[0], this.h] : v;
    if (!(w >= 0.4 && w <= 6 && h >= 0.4 && h <= 5)) { this.msg("Taille possible : de 0,40 à 6 m de large et de 0,40 à 5 m de haut."); return true; }
    this.w = w; this.h = h; this.fit = null; this.c.ov.clear(); this.msg(`${this.label} de ${this.c.fmt(w)} × ${this.c.fmt(h)} : touchez un mur pour la poser.`); return true;
  }
}
export class WindowTool extends OpeningTool { id = "window"; label = "Fenêtre"; key = "F"; icon = ICONS.window; kind = "window" as const; w = 1.2; h = 1.2; hint = "Touchez un mur pour poser la fenêtre. Autre taille : tapez « largeur;hauteur » puis Entrée."; }
export class DoorTool extends OpeningTool { id = "door"; label = "Porte"; key = "D"; icon = ICONS.door; kind = "door" as const; w = 0.9; h = 2.15; hint = "Touchez un mur pour poser la porte. Autre taille : tapez « largeur;hauteur » puis Entrée."; }

// Annuler / Rétablir illimité : chaque commande enregistre l'état du modèle avant et après.
import type { Model, ModelJSON } from "../geometry/model";
interface Step { label: string; before: string; after: string }
export class History {
  private undoS: Step[] = []; private redoS: Step[] = [];
  constructor(private model: Model, private onChange: () => void) {}
  /** Exécute une modification comme une seule commande (annulable en une fois). */
  exec(label: string, fn: () => boolean | void): boolean {
    const before = JSON.stringify(this.model.toJSON()), v0 = this.model.version;
    let ok: boolean | void;
    try { ok = fn(); } catch (e) { this.model.load(JSON.parse(before)); this.onChange(); console.error(e); return false; }
    if (ok === false || this.model.version === v0) return false;
    const after = JSON.stringify(this.model.toJSON()); if (after === before) return false;
    this.undoS.push({ label, before, after }); this.redoS = []; if (this.undoS.length > 500) this.undoS.shift();
    this.onChange(); return true;
  }
  undo() { const s = this.undoS.pop(); if (!s) return; this.model.load(JSON.parse(s.before) as ModelJSON); this.redoS.push(s); this.onChange(); }
  redo() { const s = this.redoS.pop(); if (!s) return; this.model.load(JSON.parse(s.after) as ModelJSON); this.undoS.push(s); this.onChange(); }
  get canUndo() { return this.undoS.length > 0; } get canRedo() { return this.redoS.length > 0; }
  get undoLabel() { return this.undoS[this.undoS.length - 1]?.label || ""; } get redoLabel() { return this.redoS[this.redoS.length - 1]?.label || ""; }
  clear() { this.undoS = []; this.redoS = []; this.onChange(); }
}

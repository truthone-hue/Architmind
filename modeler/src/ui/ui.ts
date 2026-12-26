// Interface : barre d'outils latérale, vues, fichier, barre d'état avec saisie des cotes, panneau Propriétés.
import type { Store, UIState } from "../store";
import type { Tool } from "../tools/base";
import { VIEWS } from "../scene/viewport";
import { ICONS } from "./icons";
import { CSS } from "./css";
import type { Units } from "../units";
import { fmt, fmtArea } from "../units";

import { MATERIALS, matId, paintMat } from "../geometry/materials";
export const PALETTE = ["#f2efe9", "#c9a27a", "#b85042", "#e7d8b8", "#8a9a5b", "#6b7f99", "#3a3d42", "#d9d4cb"];
export interface UIActions {
  activate(id: string): void; view(v: keyof typeof VIEWS): void; projection(p: "perspective" | "orthographic"): void; frameAll(): void; interior(): void;
  undo(): void; redo(): void; newModel(): void; open(): void; save(): void; png(): void; plan(): void; obj(): void; vcb(text: string): void;
}
const el = <K extends keyof HTMLElementTagNameMap>(t: K, cls?: string, html?: string) => { const e = document.createElement(t); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

export class UI {
  private toolBtns = new Map<string, HTMLButtonElement>(); private viewBtns = new Map<string, HTMLButtonElement>(); private projBtns = new Map<string, HTMLButtonElement>();
  private swBtns: HTMLButtonElement[] = []; private msg: HTMLDivElement; private xyz: HTMLDivElement; private vcbBox: HTMLLabelElement; private vcbLab: HTMLSpanElement; vcbInput: HTMLInputElement;
  private inB!: HTMLButtonElement; private undoB: HTMLButtonElement; private redoB: HTMLButtonElement; private info: HTMLDivElement; private unsub: () => void; private toastT = 0; private toastEl: HTMLDivElement | null = null;
  constructor(private root: HTMLElement, private store: Store, tools: Tool[], private act: UIActions, private describe: (s: UIState) => string) {
    if (!document.getElementById("amod-css")) { const st = el("style"); st.id = "amod-css"; st.textContent = CSS; document.head.appendChild(st); }
    const bar = el("div", "amod-tools amod-panel"); bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "Outils"); bar.setAttribute("aria-orientation", "vertical");
    const groups = [["select"], ["line", "rect", "circle"], ["window", "door", "post", "rail"], ["pushpull", "move", "rotate", "scale"], ["tape", "eraser", "paint"], ["orbit", "pan"]];
    groups.forEach((g, gi) => {
      if (gi) bar.appendChild(el("div", "sep"));
      for (const id of g) { const t = tools.find(x => x.id === id); if (!t) continue;
        const b = el("button", "", t.icon + `<i>${t.key === "Espace" ? "␣" : t.key}</i>`) as HTMLButtonElement; b.type = "button";
        b.title = `${t.label} (${t.key})${t.disabled ? " — " + t.disabled : ""}`; b.setAttribute("aria-label", t.label); b.setAttribute("aria-pressed", "false");
        if (t.disabled) b.disabled = true; b.addEventListener("click", () => act.activate(id)); bar.appendChild(b); this.toolBtns.set(id, b); }
      if (g.includes("paint")) { const sw = el("div", "amod-sw"); PALETTE.forEach(c => { const b = el("button") as HTMLButtonElement; b.type = "button"; b.style.background = c; b.title = "Couleur de peinture"; b.dataset.c = c; b.setAttribute("aria-label", "Couleur " + c);
        b.addEventListener("click", () => { store.getState().set({ paintColor: c }); act.activate("paint"); }); sw.appendChild(b); this.swBtns.push(b); });
        for (const m of MATERIALS) { const b = el("button") as HTMLButtonElement; b.type = "button"; b.className = "mat"; b.title = m.name; b.dataset.c = matId(m); b.setAttribute("aria-label", "Matériau " + m.name);
          // vignette : un morceau du motif
          const src = paintMat(m), t = document.createElement("canvas"); t.width = t.height = 48; t.getContext("2d")!.drawImage(src, 0, 0, 256, 256, 0, 0, 48, 48); b.appendChild(t);
          b.addEventListener("click", () => { store.getState().set({ paintColor: matId(m) }); act.activate("paint"); }); sw.appendChild(b); this.swBtns.push(b); }
        bar.appendChild(sw); }
    });
    const views = el("div", "amod-views amod-panel"); views.setAttribute("role", "toolbar"); views.setAttribute("aria-label", "Vues");
    (["persp", "top", "front", "right", "iso"] as const).forEach(v => { const b = el("button", "", VIEWS[v].label) as HTMLButtonElement; b.type = "button"; b.addEventListener("click", () => act.view(v)); views.appendChild(b); this.viewBtns.set(v, b); });
    views.appendChild(el("span", "sp"));
    this.inB = el("button", "", "Intérieur") as HTMLButtonElement; this.inB.type = "button"; this.inB.setAttribute("aria-label", "Intérieur"); this.inB.title = "Voir l'intérieur, niveau par niveau"; this.inB.setAttribute("aria-pressed", "false"); this.inB.addEventListener("click", () => act.interior()); views.append(this.inB, el("span", "sp"));
    ([["perspective", "Perspective"], ["orthographic", "Parallèle"]] as const).forEach(([p, l]) => { const b = el("button", "", l) as HTMLButtonElement; b.type = "button"; b.title = p === "perspective" ? "Projection en perspective" : "Projection parallèle (orthographique)"; b.addEventListener("click", () => act.projection(p)); views.appendChild(b); this.projBtns.set(p, b); });
    views.appendChild(el("span", "sp")); const fa = el("button", "", "Tout voir") as HTMLButtonElement; fa.type = "button"; fa.title = "Cadrer tout le modèle (Maj + Z)"; fa.addEventListener("click", () => act.frameAll()); views.appendChild(fa);
    const file = el("div", "amod-file amod-panel"); file.setAttribute("role", "toolbar"); file.setAttribute("aria-label", "Fichier");
    const fb = (icon: string, label: string, title: string, fn: () => void) => { const b = el("button", "", ICONS[icon] + `<span>${label}</span>`) as HTMLButtonElement; b.type = "button"; b.title = title; b.setAttribute("aria-label", label); b.addEventListener("click", fn); file.appendChild(b); return b; };
    this.undoB = fb("undo", "", "Annuler (Ctrl + Z)", act.undo); this.redoB = fb("redo", "", "Rétablir (Ctrl + Y)", act.redo); this.undoB.setAttribute("aria-label", "Annuler"); this.redoB.setAttribute("aria-label", "Rétablir");
    file.appendChild(el("span", "sp"));
    fb("file", "Nouveau", "Nouveau modèle", act.newModel); fb("open", "Ouvrir", "Ouvrir un modèle (.json) (Ctrl + O)", act.open); fb("save", "Enregistrer", "Enregistrer le modèle (.json) (Ctrl + S)", act.save);
    fb("plan", "Plan", "Plan 2D avec les cotes, et PDF", act.plan); fb("image", "Image", "Image PNG de la vue", act.png); fb("save", "OBJ", "Exporter en OBJ", act.obj);
    const status = el("div", "amod-status amod-panel"); this.msg = el("div", "msg") as HTMLDivElement; this.msg.setAttribute("aria-live", "polite");
    this.vcbBox = el("label", "vcb") as HTMLLabelElement; this.vcbLab = el("span"); this.vcbInput = el("input") as HTMLInputElement; this.vcbInput.inputMode = "decimal"; this.vcbInput.autocomplete = "off"; this.vcbInput.enterKeyHint = "done";
    // au doigt : clavier complet, car le clavier numérique n'a ni « Entrée » ni « ; » (cotes d'un rectangle : 4;3)
    if (matchMedia("(pointer: coarse)").matches) this.vcbInput.inputMode = "text";
    this.vcbInput.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); const v = this.vcbInput.value; this.vcbInput.value = ""; act.vcb(v); this.vcbInput.value = ""; store.getState().set({ vcbValue: "" }); } e.stopPropagation(); });
    this.vcbInput.addEventListener("input", () => store.getState().set({ vcbValue: this.vcbInput.value }));
    this.vcbBox.append(this.vcbLab, this.vcbInput);
    this.xyz = el("div", "xyz") as HTMLDivElement;
    const units = el("select") as HTMLSelectElement; units.setAttribute("aria-label", "Unités"); (["m", "cm", "mm"] as Units[]).forEach(u => units.add(new Option(u, u)));
    units.addEventListener("change", () => store.getState().set({ units: units.value as Units })); units.addEventListener("keydown", e => e.stopPropagation());
    status.append(this.msg, this.vcbBox, this.xyz, units);
    this.info = el("div", "amod-info amod-panel") as HTMLDivElement; this.info.setAttribute("aria-live", "polite");
    const help = el("div", "amod-help amod-panel", "<b>Navigation</b><br>Molette : zoom vers le curseur · Clic molette + glisser : orbite · Maj + clic molette : déplacer · Tactile : 1 doigt orbite, 2 doigts déplacer et pincer.<br><b>Dessin</b> : tapez une cote puis Entrée pendant le tracé.");
    const hx = el("button", "", "×") as HTMLButtonElement; hx.type = "button"; hx.setAttribute("aria-label", "Fermer l'aide"); hx.addEventListener("click", () => help.remove()); help.appendChild(hx);
    root.append(bar, views, file, this.info, help, status);
    this.unsub = store.subscribe(s => this.update(s)); this.update(store.getState());
  }
  setInterior(name: string | null) { this.inB.textContent = name || "Intérieur"; this.inB.setAttribute("aria-label", name ? "Intérieur : " + name : "Intérieur"); this.inB.setAttribute("aria-pressed", String(!!name)); }
  update(s: UIState) {
    this.root.dataset.tool = s.activeTool;
    this.toolBtns.forEach((b, id) => b.setAttribute("aria-pressed", String(id === s.activeTool)));
    this.viewBtns.forEach((b, id) => b.setAttribute("aria-pressed", String(id === s.view)));
    this.projBtns.forEach((b, id) => b.setAttribute("aria-pressed", String(id === s.projection)));
    this.swBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.c === s.paintColor)));
    this.msg.textContent = s.message; this.vcbBox.hidden = !s.vcbLabel; this.vcbLab.textContent = s.vcbLabel; this.vcbInput.placeholder = s.vcbLabel; this.vcbInput.setAttribute("aria-label", s.vcbLabel || "Cote");
    if (document.activeElement !== this.vcbInput && this.vcbInput.value !== s.vcbValue) this.vcbInput.value = s.vcbValue;
    const c = s.cursor; this.xyz.innerHTML = c ? `<i class="x">X</i> ${fmt(c[0], s.units)} &nbsp;<i class="y">Y</i> ${fmt(c[1], s.units)} &nbsp;<i class="z">Z</i> ${fmt(c[2], s.units)}` : "";
    this.undoB.disabled = !s.canUndo; this.redoB.disabled = !s.canRedo;
    this.undoB.title = s.canUndo ? `Annuler « ${s.undoLabel} » (Ctrl + Z)` : "Rien à annuler"; this.redoB.title = s.canRedo ? `Rétablir « ${s.redoLabel} » (Ctrl + Y)` : "Rien à rétablir";
    const t = this.describe(s); this.info.hidden = !t; this.info.innerHTML = t;
  }
  private same(a: string, hex: string) { const d = document.createElement("div"); d.style.background = hex; return d.style.background === a; }
  toast(t: string) { this.toastEl?.remove(); const d = el("div", "amod-toast", ""); d.textContent = t; this.root.appendChild(d); this.toastEl = d; clearTimeout(this.toastT); this.toastT = window.setTimeout(() => d.remove(), 2400); }
  dispose() { this.unsub(); }
}
export { fmtArea };

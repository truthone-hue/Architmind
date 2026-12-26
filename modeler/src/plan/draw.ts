// Dessin sur le plan : cloisons, portes intérieures et noms de pièces, au doigt ou à la souris.
import type { Model, Item } from "../geometry/model";
import type { Level, P2 } from "./section";
import type { Sheet } from "./sheet";
import { num } from "./sheet";
import { inRegion } from "./rooms";
import { fitWall, fitDoor, pick, sides, setSide, wallRect, roomName } from "./edit";
export interface Hist { exec(label: string, fn: () => boolean | void): boolean; undo(): void; redo(): void }
export interface Host { model: Model; hist: Hist; wall: () => number; sheet: () => Sheet; svg: () => SVGSVGElement; body: HTMLElement; /** redessine après un changement */ redraw: () => void }
type Mode = "view" | "wall" | "door" | "room" | "erase";
const NAMES = ["Salon", "Séjour", "Salle à manger", "Cuisine", "Chambre", "Salle de bain", "WC", "Couloir", "Entrée", "Bureau", "Débarras", "Buanderie", "Garage"];
const HELP: Record<Mode, string> = { view: "Choisissez Cloison pour tracer les murs intérieurs.", wall: "Glissez d'un mur à l'autre. Touchez une cloison pour la régler.", door: "Touchez une cloison. Touchez une porte pour changer son sens.", room: "Touchez une pièce, puis choisissez son nom.", erase: "Touchez une cloison, une porte ou un nom." };
let doorW = 0.8, wallW = 0.1;
export class Drawer {
  bar = document.createElement("div"); opt = document.createElement("div"); mode: Mode = "view";
  private btns = new Map<Mode, HTMLButtonElement>(); private undoB!: HTMLButtonElement; private redoB!: HTMLButtonElement; private done = 0; private undone = 0;
  private sel: number | null = null; private room: P2 | null = null; private msg = "";
  private from: { a: P2; x: number; y: number; id: number } | null = null; private two: { id: number; x: number; y: number } | null = null; private live: Item | null = null;
  constructor(private h: Host) {
    this.bar.className = "pedit"; this.bar.setAttribute("role", "toolbar"); this.bar.setAttribute("aria-label", "Dessiner sur le plan"); this.opt.className = "popt";
    for (const [m, t] of [["view", "Voir"], ["wall", "Cloison"], ["door", "Porte"], ["room", "Pièce"], ["erase", "Effacer"]] as [Mode, string][]) this.btns.set(m, this.btn(this.bar, t, t, () => this.set(m)));
    this.undoB = this.btn(this.bar, "↶", "Annuler sur le plan", () => this.undo()); this.redoB = this.btn(this.bar, "↷", "Rétablir sur le plan", () => this.redo()); this.undoB.className = this.redoB.className = "ic";
    const b = h.body; b.addEventListener("pointerdown", e => this.down(e)); b.addEventListener("pointermove", e => this.move(e)); b.addEventListener("pointerup", e => this.up(e)); b.addEventListener("pointercancel", () => this.stop()); b.addEventListener("click", e => this.tap(e));
  }
  private btn(to: HTMLElement, t: string, label: string, fn: () => void) { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.title = label; b.setAttribute("aria-label", label); b.addEventListener("click", fn); to.append(b); return b; }
  get level(): Level | undefined { return this.h.sheet().level; }
  set(m: Mode) { this.mode = m; this.sel = this.room = null; this.msg = ""; this.stop(); this.h.redraw(); }
  undo() { if (!this.done) return; this.done--; this.undone++; this.sel = this.room = null; this.msg = "Annulé."; this.h.hist.undo(); this.h.redraw(); }
  redo() { if (!this.undone) return; this.undone--; this.done++; this.sel = this.room = null; this.msg = "Rétabli."; this.h.hist.redo(); this.h.redraw(); }
  private run(label: string, fn: () => boolean | void, msg: string) { const ok = this.h.hist.exec(label, fn); if (ok) { this.done++; this.undone = 0; this.msg = msg; } this.h.redraw(); return ok; }
  private say(t: string) { this.msg = t; this.options(); }
  // ---------- du doigt au plan ----------
  private at(e: { clientX: number; clientY: number }): { p: P2; px: number } | null { const s = this.h.sheet(), m = this.h.svg().getScreenCTM(); if (!m || !s.k) return null; const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return { p: [(q.x - s.ox!) / s.k, (s.oy! - q.y) / s.k], px: 1 / (m.a * s.k) }; }
  private tol(e: PointerEvent | MouseEvent, px: number) { const f = (e as PointerEvent).pointerType === "mouse" ? 14 : 24; return Math.max(0.12, Math.min(0.7, f * px)); }
  private down(e: PointerEvent) {
    if (this.mode !== "wall" || !this.level || e.button > 0) return; if (this.from) { this.two = { id: e.pointerId, x: e.clientX, y: e.clientY }; this.live = null; this.overlay(); return; }
    const q = this.at(e); if (!q || !(e.target as Element).closest?.("svg")) return; e.preventDefault(); this.from = { a: q.p, x: e.clientX, y: e.clientY, id: e.pointerId }; try { this.h.body.setPointerCapture(e.pointerId); } catch { /* pointeur simulé */ }
  }
  private move(e: PointerEvent) {
    if (!this.from) return; if (this.two) { if (e.pointerId === this.two.id) { this.h.body.scrollLeft -= e.clientX - this.two.x; this.h.body.scrollTop -= e.clientY - this.two.y; this.two.x = e.clientX; this.two.y = e.clientY; } return; }
    const q = this.at(e); if (!q || Math.hypot(e.clientX - this.from.x, e.clientY - this.from.y) < 8) return; const r = fitWall(this.level!, this.from.a, q.p, this.tol(e, q.px), this.h.wall(), wallW); this.live = typeof r === "string" ? null : r; this.sel = null; this.overlay(typeof r === "string" ? [this.from.a, q.p] : undefined);
  }
  private up(e: PointerEvent) {
    const f = this.from; if (!f) return; if (this.two) { this.stop(); return; } const far = Math.hypot(e.clientX - f.x, e.clientY - f.y) >= 8, q = this.at(e), L = this.level!; this.stop(); if (!q) return;
    if (!far) { const h = pick(L, q.p, this.tol(e, q.px)); this.sel = h ? h.q.id : null; this.msg = h ? "" : "Glissez d'un mur à l'autre pour tracer une cloison."; this.h.redraw(); return; }
    const r = fitWall(L, f.a, q.p, this.tol(e, q.px), this.h.wall(), wallW); if (typeof r === "string") { this.say(r); return; }
    this.sel = this.h.model.nextId; if (!this.run("Cloison", () => this.h.model.placeItem(r), "Cloison posée.")) this.sel = null; else if (!this.h.model.items.has(this.sel!)) { this.sel = [...this.h.model.items.keys()].pop() ?? null; this.h.redraw(); }
  }
  private stop() { this.from = this.two = this.live = null; this.overlay(); }
  private tap(e: MouseEvent) {
    const L = this.level; if (!L || this.mode === "view" || this.mode === "wall" || !(e.target as Element).closest?.("svg")) return; const q = this.at(e); if (!q) return; const h = pick(L, q.p, this.tol(e, q.px)), m = this.h.model;
    if (this.mode === "room") { const r = L.rooms.find(r => inRegion(r, q.p)); this.room = r ? r.at : null; this.msg = r ? "" : "Touchez l'intérieur d'une pièce."; this.h.redraw(); return; }
    if (this.mode === "door") { if (!h) { this.say(L.walls.length ? "Touchez une cloison." : "Tracez d'abord une cloison. Les portes des façades se posent en 3D."); return; } const r = fitDoor(L, h, doorW, this.h.wall()); if (typeof r === "string") this.say(r); else this.run(h.door >= 0 ? "Sens de la porte" : "Porte intérieure", () => m.setItem(r), h.door >= 0 ? "Sens de la porte changé." : "Porte posée. Touchez-la pour changer son sens."); return; }
    if (h && h.door >= 0) { this.run("Effacer la porte", () => m.setItem({ ...h.q, doors: h.q.doors!.filter((_, i) => i !== h.door) }), "Porte effacée."); return; }
    if (h) { this.run("Effacer la cloison", () => m.removeItem(h.q.id), "Cloison effacée."); return; }
    const r = L.rooms.find(r => r.id && inRegion(r, q.p)); if (r) this.name(r.at, ""); else this.say("Rien à effacer ici.");
  }
  private name(at: P2, n: string) {
    const L = this.level!, r = L.rooms.find(r => inRegion(r, at)), m = this.h.model; if (!r) return; const old = [...m.items.values()].filter(q => q.k === "room" && Math.abs(q.p[0][2] - L.z) < 0.3 && inRegion(r, [q.p[0][0], q.p[0][1]])); n = n.trim().slice(0, 28);
    this.run("Nom de la pièce", () => { old.forEach(q => m.removeItem(q.id)); if (n) m.placeItem({ id: 0, k: "room", p: [[r.at[0], r.at[1], L.z]], w: 0, h: 0, name: roomName(m, n) }); }, n ? "Nom enregistré." : "Nom effacé.");
  }
  // ---------- affichage ----------
  /** Après chaque dessin de la page. */
  sync() {
    const L = this.level; this.bar.hidden = this.opt.hidden = !L; if (!L) return; this.btns.forEach((b, m) => b.setAttribute("aria-pressed", String(m === this.mode))); this.undoB.disabled = !this.done; this.redoB.disabled = !this.undone;
    if (this.sel !== null && !L.walls.some(q => q.id === this.sel)) this.sel = null; if (this.room && !L.rooms.some(r => inRegion(r, this.room!))) this.room = null;
    // en dessin : la maison remplit la page, sans le cadre ni les cotes extérieures
    const s = this.h.sheet(), svg = this.h.svg(); svg.style.touchAction = this.mode === "wall" ? "none" : ""; svg.style.cursor = this.mode === "view" ? "" : this.mode === "wall" ? "crosshair" : "pointer";
    if (this.mode !== "view") { const P = L.loops.flatMap(l => l.p), one = this.h.body.style.getPropertyValue("--z") === "1", X = P.map(p => s.ox! + p[0] * s.k!), Y = P.map(p => s.oy! - p[1] * s.k!), a = 6, x = Math.min(...X) - a, y = Math.min(...Y) - a; const w = Math.max(...X) + a - x, h = Math.max(...Y) + a - y; svg.setAttribute("viewBox", `${x} ${y} ${w} ${h}`); this.options(); svg.style.margin = "0 auto"; svg.style.width = one ? Math.min(this.h.body.clientWidth - 16, Math.max(150, this.h.body.clientHeight - 24) * (w / h)) + "px" : ""; } else this.options();
    this.overlay();
  }
  private options() {
    const o = this.opt, L = this.level; o.textContent = ""; if (!L) return; const m = this.h.model, t = document.createElement("span"); t.className = "pmsg"; t.setAttribute("aria-live", "polite"); t.textContent = this.msg || HELP[this.mode];
    const pickW = (label: string, vals: number[], v: number, fn: (v: number) => void) => { const l = document.createElement("label"), s = document.createElement("select"); l.textContent = label + " "; s.setAttribute("aria-label", label); for (const x of vals.includes(v) ? vals : [...vals, v]) s.add(new Option(Math.round(x * 100) + " cm", String(x), false, x === v)); s.addEventListener("change", () => fn(+s.value)); l.append(s); o.append(l); };
    const field = (label: string, v: string, fn: (v: string) => void, num = true) => { const l = document.createElement("label"), i = document.createElement("input"); l.textContent = label + " "; i.value = v; i.setAttribute("aria-label", label); i.autocomplete = "off"; i.enterKeyHint = "done"; if (num) { i.inputMode = "decimal"; i.className = "n"; } else i.maxLength = 28; i.addEventListener("focus", () => i.select()); i.addEventListener("keydown", e => { if (e.key === "Enter") i.blur(); if (e.key !== "Escape") e.stopPropagation(); }); i.addEventListener("change", () => fn(i.value)); l.append(i); o.append(l); return i; };
    const q = this.sel !== null ? L.walls.find(w => w.id === this.sel) : undefined;
    if (this.mode === "wall" && q) {
      const s = sides(L, q); s.forEach((k, i) => { if (!Number.isFinite(k.d)) return; field((k.name === "gauche" || k.name === "droite" ? "À " : "En ") + k.name, num(k.d), v => { let d = parseFloat(v.replace(",", ".")); if (i) d = s[0].d + s[1].d - d; const r = Number.isFinite(d) ? setSide(L, q, d) : "Écrivez une distance en mètres, par exemple 3,20."; if (typeof r === "string") this.say(r); else this.run("Déplacer la cloison", () => m.setItem(r), "Cloison déplacée."); }); });
      pickW("Épaisseur", [0.07, 0.1, 0.15, 0.2], q.w, w => { wallW = w; this.run("Épaisseur", () => m.setItem({ ...q, w }), "Épaisseur changée."); }); this.btn(o, "Supprimer", "Supprimer la cloison", () => this.run("Effacer la cloison", () => m.removeItem(q.id), "Cloison effacée."));
    } else if (this.mode === "wall") pickW("Épaisseur", [0.07, 0.1, 0.15, 0.2], wallW, w => { wallW = w; });
    if (this.mode === "door") pickW("Largeur", [0.7, 0.8, 0.9, 1.2], doorW, w => { doorW = w; });
    if (this.mode === "room" && this.room) { const at = this.room, c = document.createElement("div"); c.className = "pnames"; o.append(c); for (const n of NAMES) this.btn(c, n, n, () => this.name(at, n)); const r = L.rooms.find(r => inRegion(r, at)); field("Autre nom", r?.id ? r.name : "", v => this.name(at, v), false); }
    if (!(this.mode === "room" && this.room) || this.msg) o.append(t);
  }
  /** Tracé en cours, cloison choisie ou pièce choisie, par-dessus la page. */
  private overlay(bad?: [P2, P2]) {
    const svg = this.h.svg(); if (!svg) return; svg.querySelector(".pov")?.remove(); const L = this.level, s = this.h.sheet(); if (!L || !s.k) return; const T = (p: P2) => `${(s.ox! + p[0] * s.k!).toFixed(2)} ${(s.oy! - p[1] * s.k!).toFixed(2)}`, NS = "http://www.w3.org/2000/svg", g = document.createElementNS(NS, "g"); g.setAttribute("class", "pov"); g.setAttribute("pointer-events", "none");
    const path = (d: string, fill: string, stroke: string, w = 0.5) => { const e = document.createElementNS(NS, "path"); e.setAttribute("d", d); e.setAttribute("fill", fill); e.setAttribute("stroke", stroke); e.setAttribute("stroke-width", String(w)); g.append(e); };
    const r = this.mode === "room" && this.room ? L.rooms.find(r => inRegion(r, this.room!)) : undefined; if (r) path(r.traps.map(t => "M" + [[t.x0, t.a0], [t.x1, t.a1], [t.x1, t.b1], [t.x0, t.b0]].map(p => T(p as P2)).join("L") + "Z").join(""), "rgba(47,111,223,.18)", "none");
    if (bad) path(`M${T(bad[0])}L${T(bad[1])}`, "none", "#c0392b", 0.8);
    const q = this.live || (this.mode === "wall" && this.sel !== null ? L.walls.find(w => w.id === this.sel) : undefined);
    if (q) { path("M" + wallRect(q).map(T).join("L") + "Z", "rgba(47,111,223,.55)", "#2f6fdf"); const M: P2 = [(q.p[0][0] + q.p[1][0]) / 2, (q.p[0][1] + q.p[1][1]) / 2]; for (const k of sides(L, q)) { if (!Number.isFinite(k.d) || k.d < 0.05) continue; const a: P2 = [M[0] + (k.n[0] * q.w) / 2, M[1] + (k.n[1] * q.w) / 2], b: P2 = [a[0] + k.n[0] * k.d, a[1] + k.n[1] * k.d]; path(`M${T(a)}L${T(b)}`, "none", "#2f6fdf", 0.3); const t = document.createElementNS(NS, "text"), [x, y] = T([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]).split(" "); t.setAttribute("x", x); t.setAttribute("y", String(+y - 1)); t.setAttribute("font-size", "4.4"); t.setAttribute("font-weight", "700"); t.setAttribute("font-family", "Helvetica,Arial,sans-serif"); t.setAttribute("text-anchor", "middle"); t.setAttribute("fill", "#1f56b8"); t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", "1.2"); t.setAttribute("paint-order", "stroke"); t.textContent = num(k.d) + " m"; g.append(t); } }
    svg.append(g);
  }
}

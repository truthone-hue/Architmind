// ArchitMind — Modeleur 3D (point d'entrée). Chargé à la demande par la page « Modeleur 3D » du site.
import * as THREE from "three";
import { makeStore } from "./store";
import { Model } from "./geometry/model";
import { ModelView } from "./geometry/view";
import { Viewport } from "./scene/viewport";
import { Snapper } from "./snapping/snap";
import { History } from "./history/history";
import { Overlay, Tool, Ctx, ToolEvent } from "./tools/base";
import { SelectTool } from "./tools/select";
import { LineTool, RectTool, CircleTool } from "./tools/draw";
import { PushPullTool } from "./tools/pushpull";
import { EraserTool, TapeTool, PaintTool, OrbitTool, PanTool, MoveTool, RotateTool, ScaleTool } from "./tools/misc";
import { UI, fmtArea } from "./ui/ui";
import { toFile, fromFile, download, pickFile, toOBJ, saveDraft, loadDraft, clearDraft } from "./io/io";
import { fmt, Units } from "./units";
import { V3, sub, dot } from "./geometry/vec";

export const VERSION = "0.2.0 (étapes 1 à 4 et 6 : dessin, Pousser/Tirer, accrochage, annuler, sauvegarde)";

/** Petite maison de démonstration, construite avec les vrais outils du modeleur. */
function demo(m: Model) {
  const rect = (pts: V3[]) => pts.forEach((p, i) => m.drawSegment(p, pts[(i + 1) % pts.length]));
  rect([[0, 0, 0], [12, 0, 0], [12, 8, 0], [0, 8, 0]]);
  const base = [...m.faces.values()][0]; m.pushPull(base.id, 3);
  m.drawSegment([7, 0, 3], [7, 8, 3]);
  const top = [...m.faces.values()].find(f => m.normal(f)[2] > 0.99 && f.loop.every(v => m.p(v)[0] >= 7 - 1e-6)); if (top) m.pushPull(top.id, 2.8);
  rect([[1.5, 0, 1], [3.5, 0, 1], [3.5, 0, 2.2], [1.5, 0, 2.2]]); rect([[4.5, 0, 1], [6, 0, 1], [6, 0, 2.2], [4.5, 0, 2.2]]); rect([[8.5, 0, 0], [10.3, 0, 0], [10.3, 0, 2.3], [8.5, 0, 2.3]]);
  for (const f of [...m.faces.values()]) { const n = m.normal(f), a = m.area(f); if (n[1] < -0.99 && a < 5) m.pushPull(f.id, -0.25); }
  rect([[8.5, 0, 3.9], [10.5, 0, 3.9], [10.5, 0, 5.1], [8.5, 0, 5.1]]);
  for (const f of [...m.faces.values()]) { if (m.normal(f)[1] < -0.99 && Math.abs(m.area(f) - 2.4) < 1e-6) m.pushPull(f.id, -0.25); }
  for (const f of m.faces.values()) { const n = m.normal(f); if (n[1] < -0.99 && m.area(f) < 5 && m.p(f.loop[0])[1] > 0.1) f.color = "#6b7f99"; }
  m.version++;
}

export interface MountOptions { demo?: boolean; units?: Units }
export function mountModeler(host: HTMLElement, opts: MountOptions = {}) {
  const root = document.createElement("div"); root.className = "amod"; root.tabIndex = 0; root.setAttribute("role", "application"); root.setAttribute("aria-label", "Modeleur 3D ArchitMind");
  const stage = document.createElement("div"); stage.className = "amod-stage"; const layer = document.createElement("div"); layer.className = "amod-layer";
  root.append(stage, layer); host.appendChild(root);
  const store = makeStore(); if (opts.units) store.getState().set({ units: opts.units });
  const model = new Model(), view = new ModelView(model), vp = new Viewport(stage, store), snap = new Snapper(vp, view, model), ov = new Overlay(vp, layer);
  vp.content.add(view.group); vp.bbox = () => view.bounds();
  vp.pickPoint = (x, y) => view.pickFace(vp.rayAt(x, y))?.point || null;
  vp.onChange = () => ov.update();
  let saveT = 0;
  const refresh = () => {
    if (view.sync()) { const s = store.getState().selection, ok = (l: number[], M: Map<number, unknown>) => l.filter(i => M.has(i)); const f = ok(s.faces, model.faces), e = ok(s.edges, model.edges); store.getState().set({ selection: { faces: f, edges: e } }); view.setSelection(f, e); }
    store.getState().set({ canUndo: history.canUndo, canRedo: history.canRedo, undoLabel: history.undoLabel, redoLabel: history.redoLabel, stats: { faces: model.faces.size, edges: model.edges.size } });
    vp.requestRender(); clearTimeout(saveT); saveT = window.setTimeout(() => saveDraft(model), 400);
  };
  const history = new History(model, refresh);
  const ctx: Ctx = {
    vp, model, view, snap, store, history, ov,
    commit: (label, fn) => history.exec(label, fn), refresh,
    select: (faces, edges) => { store.getState().set({ selection: { faces, edges } }); view.setSelection(faces, edges); vp.requestRender(); },
    pickEdge: (x, y, tol = 6) => { const s = vp.size(), px = x - s.left, py = y - s.top; let best: number | null = null, bd = tol;
      const hit = view.pickFace(vp.rayAt(x, y)), camPos = vp.camera.position, hd = hit ? hit.point.distanceTo(camPos) : Infinity;
      for (const [id, [a, b]] of model.edges) { const A = vp.toScreen(model.p(a)), B = vp.toScreen(model.p(b)); if (A[2] > 1 || B[2] > 1) continue;
        const dx = B[0] - A[0], dy = B[1] - A[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((px - A[0]) * dx + (py - A[1]) * dy) / L)) : 0, d = Math.hypot(A[0] + dx * t - px, A[1] + dy * t - py);
        if (d < bd) { const P = model.p(a), Q = model.p(b), mid = new THREE.Vector3(P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t, P[2] + (Q[2] - P[2]) * t); if (mid.distanceTo(camPos) <= hd + 0.05) { bd = d; best = id; } } }
      return best; },
    fmt: (m) => fmt(m, store.getState().units),
  };
  const tools: Tool[] = [new SelectTool(), new LineTool(), new RectTool(), new CircleTool(), new PushPullTool(), new MoveTool(), new RotateTool(), new ScaleTool(), new TapeTool(), new EraserTool(), new PaintTool(), new OrbitTool(), new PanTool()];
  let active: Tool = tools[0];
  const activate = (id: string) => { const t = tools.find(x => x.id === id); if (!t || t.disabled) { if (t?.disabled) ui.toast(t.label + " : " + t.disabled.toLowerCase() + "."); return; }
    active.deactivate(); active = t; vp.leftNav = t.nav || null; vp.touchOrbitAllowed = () => !!t.nav || t.id === "select"; t.activate(ctx); store.getState().set({ activeTool: id }); root.focus({ preventScroll: true }); };
  const vcb = (text: string) => { if (active.onVCB && text.trim() && active.onVCB(text.trim())) store.getState().set({ vcbValue: "" }); else if (text.trim()) ui.toast("Valeur non comprise : « " + text + " »"); root.focus({ preventScroll: true }); };
  const io = {
    newModel: () => { if (model.faces.size && !confirm("Effacer le modèle et repartir de zéro ? (Ctrl + Z permet de revenir en arrière)")) return; history.exec("Nouveau modèle", () => { model.clear(); model.version++; }); },
    open: async () => { const f = await pickFile(".json,application/json"); if (!f) return; try { const j = fromFile(await f.text()); history.exec("Ouvrir " + f.name, () => { model.load(j); }); vp.applyView("persp"); ui.toast("Modèle ouvert."); } catch (e) { ui.toast(String((e as Error).message || e)); } },
    save: () => { download("architmind-modele.json", toFile(model)); ui.toast("Modèle enregistré."); },
    png: async () => { const b = await vp.snapshot(false); if (b) download("architmind-vue.png", b, "image/png"); },
    obj: () => download("architmind-modele.obj", toOBJ(model, view), "text/plain"),
  };
  const ui = new UI(root, store, tools, {
    activate, view: (v) => vp.applyView(v), projection: (p) => vp.setProjection(p), frameAll: () => vp.frameAll(),
    undo: () => history.undo(), redo: () => history.redo(), ...io, vcb,
  }, (s) => {
    const f = s.selection.faces, e = s.selection.edges; if (!f.length && !e.length) return `<b>${s.stats.faces}</b> faces · <b>${s.stats.edges}</b> arêtes`;
    const area = f.reduce((t, id) => t + (model.faces.has(id) ? model.area(model.faces.get(id)!) : 0), 0);
    const L = e.reduce((t, id) => { const ab = model.edges.get(id); return t + (ab ? Math.hypot(...sub(model.p(ab[0]), model.p(ab[1]))) : 0); }, 0);
    const parts = []; if (f.length) parts.push(`<b>${f.length}</b> face${f.length > 1 ? "s" : ""} · ${fmtArea(area)}`); if (e.length) parts.push(`<b>${e.length}</b> arête${e.length > 1 ? "s" : ""} · ${fmt(L, s.units)}`);
    if (f.length === 1) { const n = model.normal(model.faces.get(f[0])!); parts.push(Math.abs(n[2]) > 0.99 ? "Face horizontale" : Math.abs(n[2]) < 0.01 ? "Face verticale" : "Face inclinée"); }
    return "<b>Sélection</b><br>" + parts.join("<br>");
  });
  // ---------- souris et clavier ----------
  const evt = (e: PointerEvent | MouseEvent): ToolEvent => ({ x: e.clientX, y: e.clientY, button: e.button, shift: e.shiftKey, ctrl: e.ctrlKey || e.metaKey, alt: e.altKey });
  const canvas = vp.renderer.domElement; let leftDown = false;
  canvas.addEventListener("pointerdown", e => { root.focus({ preventScroll: true }); if (e.button !== 0 || active.nav || (e.pointerType === "touch" && vp.navigating)) return; leftDown = true; active.onPointerDown(evt(e)); });
  canvas.addEventListener("pointermove", e => { if (vp.navigating || active.nav) return; if (e.pointerType === "touch" && !leftDown && active.id === "select") return; active.onPointerMove(evt(e)); });
  window.addEventListener("pointerup", onUp); function onUp(e: PointerEvent) { if (!leftDown || e.button !== 0) return; leftDown = false; active.onPointerUp(evt(e)); }
  canvas.addEventListener("dblclick", e => active.onDoubleClick?.(evt(e)));
  canvas.addEventListener("pointerleave", () => { ov.showSnap(null); store.getState().set({ cursor: null }); });
  const SHORT: Record<string, string> = { " ": "select", l: "line", r: "rect", c: "circle", p: "pushpull", m: "move", q: "rotate", s: "scale", t: "tape", e: "eraser", b: "paint", o: "orbit", h: "pan" };
  root.addEventListener("keydown", e => {
    const st = store.getState(), k = e.key, ctrl = e.ctrlKey || e.metaKey;
    if (ctrl && k.toLowerCase() === "z") { e.preventDefault(); e.shiftKey ? history.redo() : history.undo(); return; }
    if (ctrl && k.toLowerCase() === "y") { e.preventDefault(); history.redo(); return; }
    if (ctrl && k.toLowerCase() === "s") { e.preventDefault(); io.save(); return; }
    if (ctrl && k.toLowerCase() === "o") { e.preventDefault(); io.open(); return; }
    if (ctrl && k.toLowerCase() === "a") { e.preventDefault(); ctx.select([...model.faces.keys()], [...model.edges.keys()]); return; }
    if (ctrl || e.altKey) return;
    // saisie des cotes : chiffres, puis unités et séparateurs une fois la saisie commencée
    if (st.vcbLabel) {
      const typing = st.vcbValue.length > 0;
      if (/^[0-9.,]$/.test(k) || (k === "-" && !typing) || (typing && /^[;xX*cmsCMS ]$/.test(k))) { e.preventDefault(); st.set({ vcbValue: st.vcbValue + k }); return; }
      if (typing && k === "Backspace") { e.preventDefault(); st.set({ vcbValue: st.vcbValue.slice(0, -1) }); return; }
      if (typing && k === "Enter") { e.preventDefault(); vcb(st.vcbValue); return; }
      if (typing && k === "Escape") { e.preventDefault(); st.set({ vcbValue: "" }); return; }
    }
    if (active.onKeyDown(e)) { e.preventDefault(); return; }
    if (k === "Z" && e.shiftKey) { e.preventDefault(); vp.frameAll(); return; }
    const id = SHORT[k.toLowerCase()]; if (id && !e.shiftKey) { e.preventDefault(); activate(id); }
  });
  // ---------- démarrage ----------
  const draft = loadDraft();
  if (draft && draft.f.length) model.load(draft); else if (opts.demo !== false) demo(model);
  view.sync(true); refresh(); history.clear(); vp.applyView("persp", true); activate("select");
  return {
    store, model, history, scene: vp, tools,
    setView: (v: Parameters<Viewport["applyView"]>[0]) => vp.applyView(v), setProjection: (p: "perspective" | "orthographic") => vp.setProjection(p),
    frameAll: () => vp.frameAll(), setActive: (on: boolean) => vp.setActive(on), activate,
    reset: () => { clearDraft(); model.clear(); if (opts.demo !== false) demo(model); view.sync(true); history.clear(); refresh(); },
    dispose: () => { window.removeEventListener("pointerup", onUp); ui.dispose(); vp.dispose(); root.remove(); },
  };
}
(globalThis as Record<string, unknown>).ArchitMindModeler = { mountModeler, VERSION };
void dot;

// Fenêtre « Plan 2D » : une page par niveau, réglage de l'épaisseur des murs, zoom et téléchargement du PDF.
import type { Model } from "../geometry/model";
import { sheets, toSVG, Jpg } from "./sheet";
import { toPDF } from "./pdf";
import { download } from "../io/io";
import { Drawer, Hist } from "./draw";
let wall = 0.2;
/** crop : partie utile de l'image (0 à 1), autour du modèle. */
export async function toJpg(b: Blob, crop = [0, 0, 1, 1]): Promise<Jpg> {
  const i = await createImageBitmap(b), c = document.createElement("canvas"), sx = crop[0] * i.width, sy = crop[1] * i.height, sw = (crop[2] - crop[0]) * i.width, sh = (crop[3] - crop[1]) * i.height, k = Math.min(1, 1800 / sw); c.width = Math.round(sw * k); c.height = Math.round(sh * k); const x = c.getContext("2d")!; x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, sx, sy, sw, sh, 0, 0, c.width, c.height);
  const url = c.toDataURL("image/jpeg", 0.88), bin = atob(url.slice(url.indexOf(",") + 1)); return { w: c.width, h: c.height, url, bytes: Uint8Array.from(bin, q => q.charCodeAt(0)) };
}
export function openPlan(root: HTMLElement, model: Model, view: Jpg | undefined, hist: Hist, onClose: () => void): boolean {
  const date = new Date().toLocaleDateString("fr-FR"); let S = sheets(model, wall, date, view); if (!S.length) return false;
  const box = document.createElement("div"); box.className = "amod-plan"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Plan 2D"); box.tabIndex = -1;
  const bar = document.createElement("div"); bar.className = "pbar"; const tabs = document.createElement("div"); tabs.className = "ptabs"; const act = document.createElement("div"); act.className = "pact"; const body = document.createElement("div"); body.className = "pbody"; const page = document.createElement("div"); page.className = "ppage"; body.append(page);
  const btn = (t: string, label: string, fn: () => void, to: HTMLElement) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.title = label; b.setAttribute("aria-label", label); b.addEventListener("click", fn); to.append(b); return b; };
  let cur = 1, zoom = 1; const show = () => { cur = Math.min(cur, S.length - 1); page.innerHTML = toSVG(S[cur]); draw.sync(); [...tabs.children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === cur))); };
  const setZoom = (z: number) => { const cx = (body.scrollLeft + body.clientWidth / 2) / body.scrollWidth, cy = (body.scrollTop + body.clientHeight / 2) / body.scrollHeight; zoom = Math.max(1, Math.min(6, z)); page.style.width = zoom * 100 + "%"; body.style.setProperty("--z", String(zoom)); draw.sync(); body.scrollLeft = cx * body.scrollWidth - body.clientWidth / 2; body.scrollTop = cy * body.scrollHeight - body.clientHeight / 2; };
  const draw = new Drawer({ model, hist, wall: () => wall, sheet: () => S[cur], svg: () => page.firstElementChild as SVGSVGElement, body, redraw: () => { S = sheets(model, wall, date, view); fill(); } }); body.style.setProperty("--z", "1");
  const fill = () => { tabs.textContent = ""; S.forEach((s, i) => btn(s.title, s.title, () => { cur = i; show(); }, tabs)); show(); };
  const lab = document.createElement("label"); lab.textContent = "Murs "; const sel = document.createElement("select"); sel.setAttribute("aria-label", "Épaisseur des murs"); for (const v of [0.1, 0.15, 0.2, 0.25, 0.3, 0.4]) sel.add(new Option(Math.round(v * 100) + " cm", String(v), false, v === wall)); sel.addEventListener("change", () => { wall = +sel.value; S = sheets(model, wall, date, view); fill(); }); lab.append(sel); act.append(lab);
  btn("−", "Réduire", () => setZoom(zoom / 1.5), act).className = "ic"; btn("+", "Agrandir", () => setZoom(zoom * 1.5), act).className = "ic";
  btn("PDF", "Télécharger le PDF", () => download("architmind-plan.pdf", new Blob([toPDF(S, "ArchitMind - plan") as BlobPart], { type: "application/pdf" })), act).className = "main";
  const close = () => { box.remove(); onClose(); }; btn("×", "Fermer le plan", close, act).className = "ic";
  box.addEventListener("keydown", e => { const k = e.key.toLowerCase(), c = e.ctrlKey || e.metaKey; if (c && k === "z" && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); e.shiftKey ? draw.redo() : draw.undo(); } else if (c && k === "y") { e.preventDefault(); draw.redo(); } if (e.key === "Escape") close(); e.stopPropagation(); });
  bar.append(tabs, act); box.append(bar, draw.bar, draw.opt, body); root.append(box); fill(); box.focus({ preventScroll: true }); return true;
}

// Matériaux : motifs dessinés par le code (aucune image à télécharger), répétés à l'échelle réelle.
// Une face garde « mat:brique » à la place d'une couleur « #rrggbb ».
type Ctx2 = CanvasRenderingContext2D;
export interface Mat { id: string; name: string; /** taille réelle du motif (m) */ w: number; h: number; rough: number; draw(c: Ctx2, W: number, H: number, r: () => number): void }
const rgb = (r: number, g: number, b: number, k = 1) => `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;
const fill = (c: Ctx2, W: number, H: number, s: string) => { c.fillStyle = s; c.fillRect(0, 0, W, H); };
/** Rectangle qui se raccorde à droite et à gauche du motif. */
const wrapX = (W: number, x: number, w: number, f: (x: number) => void) => { f(x); if (x + w > W) f(x - W); if (x < 0) f(x + W); };
/** Petites taches réparties au hasard, raccordées sur les bords. */
function grain(c: Ctx2, W: number, H: number, r: () => number, n: number, size: number, dark: number, light: number) {
  for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, s = size * (0.4 + r()); c.fillStyle = r() < 0.5 ? `rgba(0,0,0,${dark * r()})` : `rgba(255,255,255,${light * r()})`; for (const dx of [0, -W]) for (const dy of [0, -H]) if (x + dx + s > 0 && y + dy + s > 0) c.fillRect(x + dx, y + dy, s, s); }
}
export const MATERIALS: Mat[] = [
  { id: "brique", name: "Brique", w: 0.92, h: 0.6, rough: 0.9, draw(c, W, H, r) {
    fill(c, W, H, "#cfc5b8"); const bw = W / 4, bh = H / 8, j = H * 0.017;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { const k = 0.82 + r() * 0.32; c.fillStyle = rgb(168, 82, 58, k); wrapX(W, x * bw + (y % 2 ? bw / 2 : 0), bw, X => c.fillRect(X + j / 2, y * bh + j / 2, bw - j, bh - j)); }
    grain(c, W, H, r, 2600, 3, 0.16, 0.1); } },
  { id: "pierre", name: "Pierre", w: 1.6, h: 1.2, rough: 0.95, draw(c, W, H, r) {
    fill(c, W, H, "#8f877a"); const rows = 6, bh = H / rows, j = W * 0.009;
    for (let y = 0; y < rows; y++) { const cuts = [0, 0.2 + r() * 0.1, 0.45 + r() * 0.1, 0.72 + r() * 0.1, 1], o = r() * W; for (let i = 0; i < 4; i++) { const k = 0.84 + r() * 0.28, x = (cuts[i] * W + o) % W, w = (cuts[i + 1] - cuts[i]) * W, t = r() * 18; c.fillStyle = rgb(192 + t, 180 + t * 0.6, 160, k); wrapX(W, x, w, X => { c.beginPath(); c.roundRect(X + j, y * bh + j, w - 2 * j, bh - 2 * j, j * 2.2); c.fill(); }); } }
    grain(c, W, H, r, 3800, 5, 0.13, 0.13); } },
  { id: "bois", name: "Bois", w: 2.4, h: 1.2, rough: 0.75, draw(c, W, H, r) {
    const n = 8, ph = H / n;
    for (let i = 0; i < n; i++) { const k = 0.84 + r() * 0.28; c.fillStyle = rgb(164, 112, 68, k); c.fillRect(0, i * ph, W, ph);
      for (let q = 0; q < 16; q++) { const y = i * ph + 2 + r() * (ph - 5), a = 1 + Math.floor(r() * 2), p = r() * 6.28, am = r() * 2.2; c.strokeStyle = `rgba(66,36,14,${0.08 + r() * 0.2})`; c.lineWidth = 0.7 + r(); c.beginPath(); for (let x = 0; x <= W; x += W / 32) c.lineTo(x, y + Math.sin((x / W) * 6.2832 * a + p) * am); c.stroke(); }
      c.fillStyle = "rgba(34,18,8,.75)"; c.fillRect(0, i * ph, W, Math.max(2, ph * 0.05)); c.fillStyle = "rgba(255,230,200,.16)"; c.fillRect(0, i * ph + Math.max(2, ph * 0.05), W, 2); } } },
  { id: "crepi", name: "Crépi", w: 1, h: 1, rough: 1, draw(c, W, H, r) { fill(c, W, H, "#f3ead9"); grain(c, W, H, r, 9000, 5, 0.1, 0.32); } },
  { id: "beton", name: "Béton", w: 2.4, h: 2.4, rough: 0.9, draw(c, W, H, r) {
    fill(c, W, H, "#b3b2ad"); grain(c, W, H, r, 260, 60, 0.03, 0.04); grain(c, W, H, r, 5200, 3, 0.1, 0.1); c.fillStyle = "rgba(40,40,40,.4)"; c.fillRect(0, 0, W, 2); c.fillRect(0, H / 2, W, 2); c.fillRect(0, 0, 2, H);
    for (const x of [0.12, 0.88]) for (const y of [0.12, 0.38, 0.62, 0.88]) { c.beginPath(); c.arc(x * W, y * H, W * 0.008, 0, 7); c.fill(); } } },
  { id: "carrelage", name: "Carrelage", w: 1.2, h: 1.2, rough: 0.45, draw(c, W, H, r) {
    fill(c, W, H, "#a9a39a"); const j = W * 0.006; for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { c.fillStyle = rgb(222, 214, 200, 0.95 + r() * 0.08); c.fillRect((x * W) / 2 + j / 2, (y * H) / 2 + j / 2, W / 2 - j, H / 2 - j); } grain(c, W, H, r, 1600, 5, 0.05, 0.1); } },
  { id: "tuile", name: "Tuile", w: 1.2, h: 1.4, rough: 0.85, draw(c, W, H, r) {
    const nx = 6, ny = 4, tw = W / nx, th = H / ny;
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const k = 0.86 + r() * 0.24, g = c.createLinearGradient(x * tw, 0, (x + 1) * tw, 0); g.addColorStop(0, rgb(104, 48, 32, k)); g.addColorStop(0.45, rgb(198, 100, 68, k)); g.addColorStop(1, rgb(116, 54, 36, k)); c.fillStyle = g; c.fillRect(x * tw, y * th, tw, th); const s = c.createLinearGradient(0, y * th, 0, y * th + th * 0.22); s.addColorStop(0, "rgba(20,6,2,.6)"); s.addColorStop(1, "rgba(20,6,2,0)"); c.fillStyle = s; c.fillRect(x * tw, y * th, tw, th * 0.22); }
    grain(c, W, H, r, 1600, 3, 0.12, 0.08); } },
  { id: "herbe", name: "Herbe", w: 2, h: 2, rough: 1, draw(c, W, H, r) {
    fill(c, W, H, "#6d8a45"); grain(c, W, H, r, 300, 50, 0.05, 0.04); for (let i = 0; i < 9000; i++) { const x = r() * W, y = r() * H, k = 0.7 + r() * 0.6; c.fillStyle = rgb(108, 142, 66, k); c.fillRect(x, y, 1.5, 3 + r() * 6); } } },
];
export const matId = (m: Mat) => "mat:" + m.id;
export const matOf = (c?: string): number => (c && c.startsWith("mat:") ? MATERIALS.findIndex(m => m.id === c.slice(4)) : -1);
/** Dessine le motif (toujours identique d'un appareil à l'autre). */
const done = new Map<string, HTMLCanvasElement>();
export function paintMat(m: Mat, size = 512): HTMLCanvasElement {
  const old = done.get(m.id); if (old) return old;
  const e = document.createElement("canvas"); e.width = size; e.height = size; let s = 12345; const r = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  m.draw(e.getContext("2d")!, size, size, r); done.set(m.id, e); return e;
}

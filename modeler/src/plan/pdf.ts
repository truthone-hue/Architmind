// PDF écrit directement (traits nets à toute taille, aucune bibliothèque).
import { Sheet, W, H, textW, Jpg } from "./sheet";
const MM = 72 / 25.4, f = (v: number) => (Math.abs(v) < 5e-4 ? "0" : String(+v.toFixed(3)));
const rgb = (h: string) => [1, 3, 5].map(i => f(parseInt(h.slice(i, i + 2), 16) / 255)).join(" ");
const CP: Record<string, number> = { "—": 0x97, "–": 0x96, "’": 0x92, "œ": 0x9c, "Œ": 0x8c, "€": 0x80, "…": 0x85 };
const enc = (s: string) => [...s].map(c => { const k = CP[c] ?? c.charCodeAt(0); return k > 255 ? "?" : c === "(" || c === ")" || c === "\\" ? "\\" + c : k > 126 ? "\\" + k.toString(8).padStart(3, "0") : c; }).join("");
export function toPDF(sheets: Sheet[], title: string): Uint8Array {
  const parts: Uint8Array[] = [], off: number[] = []; let len = 0; const put = (d: string | Uint8Array) => { const b = typeof d === "string" ? Uint8Array.from(d, c => c.charCodeAt(0) & 255) : d; parts.push(b); len += b.length; };
  const obj = (id: number, d: string, bin?: Uint8Array) => { off[id] = len; put(`${id} 0 obj\n${d}`); if (bin) { put("\nstream\n"); put(bin); put("\nendstream"); } put("\nendobj\n"); };
  const imgs: Jpg[] = []; for (const s of sheets) for (const p of s.prims) if (p.t === "img" && !imgs.includes(p.jpg)) imgs.push(p.jpg);
  const n = sheets.length, page = (i: number) => 6 + i * 2, im = (i: number) => 6 + n * 2 + i, total = 6 + n * 2 + imgs.length;
  put("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"); obj(1, "<</Type/Catalog/Pages 2 0 R>>"); obj(2, `<</Type/Pages/Count ${n}/Kids[${sheets.map((_, i) => page(i) + " 0 R").join(" ")}]>>`);
  obj(3, "<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>"); obj(4, "<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>"); obj(5, `<</Title(${enc(title)})/Producer(ArchitMind)>>`);
  sheets.forEach((s, i) => {
    let c = `${f(MM)} 0 0 ${f(-MM)} 0 ${f(H * MM)} cm 1 j\n`;
    for (const q of s.prims) {
      if (q.t === "poly") { c += (q.fill ? rgb(q.fill) + " rg " : "") + (q.stroke ? `${rgb(q.stroke)} RG ${f(q.w || 0.2)} w [${q.dash ? q.dash.join(" ") : ""}] 0 d ` : "") + q.p.map((p, j) => `${f(p[0])} ${f(p[1])} ${j ? "l" : "m"}`).join(" ") + (q.close ? " h " : " ") + (q.fill && q.stroke ? "B" : q.fill ? "f" : "S") + "\n"; }
      else if (q.t === "text") { const w = textW(q.s, q.size, q.bold), d = q.al === "m" ? w / 2 : q.al === "e" ? w : 0, a = ((q.a || 0) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); c += `BT /${q.bold ? "F2" : "F1"} ${f(q.size)} Tf ${rgb(q.c || "#16181b")} rg ${f(C)} ${f(S)} ${f(S)} ${f(-C)} ${f(q.x - d * C)} ${f(q.y - d * S)} Tm (${enc(q.s)}) Tj ET\n`; }
      else c += `q ${f(q.w)} 0 0 ${f(-q.h)} ${f(q.x)} ${f(q.y + q.h)} cm /I${imgs.indexOf(q.jpg)} Do Q\n`;
    }
    obj(page(i), `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${f(W * MM)} ${f(H * MM)}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>/XObject<<${imgs.map((_, j) => `/I${j} ${im(j)} 0 R`).join(" ")}>>>>/Contents ${page(i) + 1} 0 R>>`);
    const b = Uint8Array.from(c, ch => ch.charCodeAt(0) & 255); obj(page(i) + 1, `<</Length ${b.length}>>`, b);
  });
  imgs.forEach((g, i) => obj(im(i), `<</Type/XObject/Subtype/Image/Width ${g.w}/Height ${g.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${g.bytes.length}>>`, g.bytes));
  const x = len; put(`xref\n0 ${total}\n0000000000 65535 f \n` + Array.from({ length: total - 1 }, (_, i) => String(off[i + 1]).padStart(10, "0") + " 00000 n \n").join("") + `trailer\n<</Size ${total}/Root 1 0 R/Info 5 0 R>>\nstartxref\n${x}\n%%EOF\n`);
  const out = new Uint8Array(len); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out;
}

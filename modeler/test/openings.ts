import { Model, Fit } from "../src/geometry/model";
import { V3, dot, sub } from "../src/geometry/vec";
const ok = (c: boolean, t: string) => { console.log((c ? "OK   " : "ÉCHEC") + " " + t); if (!c) process.exitCode = 1; };
const box = (W = 8, D = 6, H = 3) => { const m = new Model(), r: V3[] = [[0,0,0],[W,0,0],[W,D,0],[0,D,0]]; r.forEach((p, i) => m.drawSegment(p, r[(i + 1) % 4])); m.pushPull([...m.faces.keys()][0], H); return m; };
const wall = (m: Model, n: V3) => [...m.faces.values()].filter(f => !f.g && dot(m.normal(f), n) > 0.99).sort((a, b) => m.area(b) - m.area(a))[0];
const put = (m: Model, n: V3, p: V3, k: "window" | "door", w: number, h: number) => { const t = m.fitOpening(wall(m, n).id, p, k, w, h); return typeof t !== "string" && t.ok && m.placeOpening(t); };
const S: V3 = [0,-1,0];
// volume fermé : chaque arête est partagée par exactement 2 faces, et le volume signé est cohérent
const closed = (m: Model) => { let bad = 0; for (const [e, [a, b]] of m.edges) { let c = 0, s = 0; for (const f of m.faces.values()) for (const r of m.rings(f)) r.forEach((v, i) => { const w = r[(i + 1) % r.length]; if (v === a && w === b) { c++; s++; } if (v === b && w === a) { c++; s--; } }); if (c % 2 || s) bad++; } return bad; };
const sig = (m: Model) => [m.verts.size, m.edges.size, m.faces.size, [...m.faces.values()].reduce((s, f) => s + m.area(f), 0).toFixed(4)].join("/");
for (const [nm, n, p] of [["sud", S, [4,0,1.5]], ["nord", [0,1,0], [4,6,1.5]], ["est", [1,0,0], [8,3,1.5]], ["ouest", [-1,0,0], [0,3,1.5]]] as [string, V3, V3][]) for (const k of ["window", "door"] as const) {
  const m = box(), s0 = sig(m), a0 = m.area(wall(m, n)); ok(put(m, n, p, k, k === "door" ? 0.9 : 1.2, k === "door" ? 2.15 : 1.2), `${k} posée au ${nm}`);
  ok(closed(m) === 0, `  volume fermé, faces bien orientées (${closed(m)} arête en défaut)`); const cut = k === "door" ? 1.1 * 2.27 : 1.4 * 1.4; ok(Math.abs(a0 - m.area(wall(m, n)) - cut) < 1e-6, "  trou net dans le mur");
  const id = [...m.openings.keys()][0], j = JSON.stringify(m.toJSON()), m2 = new Model(); m2.load(JSON.parse(j)); ok(JSON.stringify(m2.toJSON()) === j && m2.openings.size === 1, "  enregistrer puis rouvrir : identique");
  m2.removeOpening(id); ok(sig(m2) === s0 && closed(m2) === 0, `  retirée : le mur est refermé comme avant (${sig(m2)} = ${s0})`);
}
{ const m = box(); ok(put(m, S, [2,0,1.5], "window", 1.2, 1.2) && put(m, S, [4,0,1], "door", 0.9, 2.15) && put(m, S, [6,0,1.5], "window", 1.2, 1.2) && put(m, S, [7.4,0,1], "door", 0.9, 2.15) === true, "2 fenêtres et 2 portes sur le même mur"); ok(closed(m) === 0, "volume fermé");
  ok(!put(m, S, [4.2,0,1], "door", 0.9, 2.15), "refus : porte sur une porte"); ok(!put(m, S, [2.3,0,1.6], "window", 1.2, 1.2), "refus : fenêtre sur une fenêtre"); ok(!put(m, S, [4,0,2.9], "window", 1, 2.95), "refus : trop haute"); ok(typeof m.fitOpening([...m.faces.values()].find(f => m.normal(f)[2] > 0.99 && !f.g)!.id, [4,3,3], "window", 1, 1) === "string", "refus : sur un toit");
  const x = [...m.openings.values()], sills = x.filter(o => o.k === "window").map(o => o.sill.toFixed(3)); ok(sills.every(v => v === "1.000"), "fenêtres alignées, allège 1 m");
  const v0 = (o: number[]) => m.p(o[0])[1], w = wall(m, S); ok(m.pushPull(w.id, 1) && x.every(o => Math.abs(v0(o.ring) + 1) < 1e-9) && closed(m) === 0, "tirer le mur de 1 m : fenêtres et portes suivent");
  const top = () => [...m.faces.values()].filter(f => !f.g && m.normal(f)[2] > 0.99).sort((a, b) => m.area(b) - m.area(a))[0]; ok(!m.pushPull(top().id, -1.5), "refus : baisser le toit sur les fenêtres"); ok(m.pushPull(top().id, 0.5) && closed(m) === 0, "monter le toit");
  ok(!m.pushPull(m.openingFaces(x[0].id)[0].id, 0.2), "refus : pousser une pièce de fenêtre"); const e = [...m.edges].find(([i]) => m.facesOfEdge(i).some(f => f.g === x[1].id))![0]; m.deleteEdge(e); ok(m.openings.size === 3 && closed(m) === 0, "gomme sur la porte : porte retirée, mur refermé");
  m.deleteFace(wall(m, S).id); ok(m.openings.size === 0 && ![...m.faces.values()].some(f => f.g), "mur effacé : ses fenêtres partent avec"); }
{ let s = 7, n = 0, bad = 0, un = 0; const R = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; const N: V3[] = [S, [0,1,0], [1,0,0], [-1,0,0]];
  for (let i = 0; i < 60; i++) { const m = box(4 + R() * 10, 4 + R() * 8, 2.6 + R() * 3), s0 = sig(m), B = m.bounds()!.max; for (let j = 0; j < 12; j++) { const q = N[Math.floor(R() * 4)], p: V3 = [q[0] ? (q[0] > 0 ? B[0] : 0) : R() * B[0], q[1] ? (q[1] > 0 ? B[1] : 0) : R() * B[1], 0.2 + R() * (B[2] - 0.3)], d = R() < 0.4; if (put(m, q, p, d ? "door" : "window", 0.5 + R() * 2, d ? 2 + R() * 0.3 : 0.5 + R())) n++; } if (closed(m)) bad++; [...m.openings.keys()].sort(() => R() - 0.5).forEach(o => m.removeOpening(o)); if (sig(m) !== s0) un++; }
  ok(bad === 0 && un === 0, `60 maisons au hasard, ${n} éléments posés puis retirés : ${bad} volume ouvert, ${un} mur mal refermé`); }
{ const m = box(); m.drawSegment([4,0,0], [4,6,0]); const s0 = sig(m); ok(put(m, S, [4,0,1], "door", 0.9, 2.15) && closed(m) === 0, "porte à cheval sur une cloison dessinée au sol"); m.removeOpening([...m.openings.keys()][0]); ok(closed(m) === 0 && Math.abs(m.area(wall(m, S)) - 24) < 1e-6, "retirée : mur refermé (" + sig(m) + " / " + s0 + ")"); }
{ const m = box(); put(m, S, [4,0,1.6], "window", 1.2, 1.2); const n = m.faces.size; m.drawSegment([0,0,1.6], [8,0,1.6]); ok(m.faces.size === n, "ligne tracée en travers d'une fenêtre : pas de face par-dessus"); m.removeOpening([...m.openings.keys()][0]); ok(m.openings.size === 0 && m.faces.size === 6 && Math.abs(m.area(wall(m, S)) - 24) < 1e-6, "fenêtre encore retirable ensuite"); }
void sub; void (0 as unknown as Fit);

import { Model, Fit } from "../src/geometry/model";
import { V3, dist } from "../src/geometry/vec";
const ok = (c: boolean, t: string) => { console.log((c ? "OK   " : "ÉCHEC") + " " + t); if (!c) process.exitCode = 1; };
const box = () => { const m = new Model(), r: V3[] = [[0,0,0],[8,0,0],[8,6,0],[0,6,0]]; r.forEach((p, i) => m.drawSegment(p, r[(i + 1) % 4])); m.pushPull([...m.faces.keys()][0], 3); return m; };
const wall = (m: Model, n: V3) => [...m.faces.values()].find(f => !f.g && dist(m.normal(f), n) < 1e-3)!;
const closed = (m: Model) => { let bad = 0; for (const [a, b] of m.edges.values()) { let c = 0, s = 0; for (const f of m.faces.values()) for (const r of m.rings(f)) r.forEach((v, i) => { const w = r[(i + 1) % r.length]; if (v === a && w === b) { c++; s++; } if (v === b && w === a) { c++; s--; } }); if (c % 2 || s) bad++; } return bad; };
const ghost = (m: Model, id: number) => { const g = new Model(); g.load(JSON.parse(JSON.stringify(m.toJSON()))); g.removeOpening(id); return g; };
const mv = (m: Model, id: number, n: V3, p: V3, exact = false) => { const o = m.openings.get(id)!, t = ghost(m, id).fitOpening(wall(m, n).id, p, o.k, o.w, o.h, exact); return typeof t !== "string" && t.ok && m.moveOpening(id, t); };
const S: V3 = [0,-1,0], W: V3 = [-1,0,0], sig = (m: Model) => [m.verts.size, m.edges.size, m.faces.size].join("/");
for (const k of ["window", "door"] as const) { const m = box(), t = m.fitOpening(wall(m, S).id, [2,0,1.6], k, 1, k === "door" ? 2.1 : 1.2) as Fit; m.placeOpening(t); const id = [...m.openings.keys()][0], s = sig(m), a = m.area(wall(m, S));
  m.openingFaces(id)[3].color = "#ff0000"; const c0 = m.openingCenter(m.openings.get(id)!);
  ok(mv(m, id, S, [2.3,0,c0[2]]) && Math.abs(m.openingCenter(m.openings.get(id)!)[0] - 2.3) < 1e-6 && closed(m) === 0, k + " : glissée de 30 cm, chevauchant son ancienne place");
  ok(sig(m) === s && Math.abs(m.area(wall(m, S)) - a) < 1e-6 && m.openingFaces(id)[3].color === "#ff0000", "  ancien trou refermé, couleur gardée");
  ok(mv(m, id, S, [3.337,0,c0[2]], true) && Math.abs(m.openingCenter(m.openings.get(id)!)[0] - 3.337) < 1e-6, "  distance exacte");
  ok(mv(m, id, W, [0,3,c0[2]]) && Math.abs(m.area(wall(m, S)) - 24) < 1e-6 && closed(m) === 0, "  passée sur un autre mur"); }
{ let s = 3, n = 0, bad = 0; const R = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, N: [V3, (u: number) => V3][] = [[S, u => [u * 8, 0, 0]], [W, u => [0, u * 6, 0]], [[1,0,0], u => [8, u * 6, 0]], [[0,1,0], u => [u * 8, 6, 0]]];
  const m = box(); for (let i = 0; i < 14; i++) { const [q, f] = N[i % 4], p = f(R()); p[2] = 1.5; const t = m.fitOpening(wall(m, q).id, p, i % 3 ? "window" : "door", 0.9, i % 3 ? 1 : 2.1); if (typeof t !== "string" && t.ok) m.placeOpening(t); }
  const k = m.openings.size, s0 = sig(m); for (let i = 0; i < 300; i++) { const ids = [...m.openings.keys()], [q, f] = N[Math.floor(R() * 4)], p = f(R()); p[2] = 0.6 + R() * 2; if (mv(m, ids[Math.floor(R() * ids.length)], q, p)) { n++; if (i % 5 === 0 && closed(m)) bad++; } }
  ok(n > 50 && !bad && !closed(m) && m.openings.size === k && sig(m) === s0, `${n} déplacements au hasard de ${k} éléments : aucun mur abîmé (${bad})`); }
{ const m = box(); m.placeItem(m.fitPost([10,1,0], 0.2, null) as any); const id = [...m.items.keys()][0], g = ghost(m, id); ok(g.items.size === 0 && m.moveItem({ ...m.items.get(id)!, p: [[11,2,0]] }) && m.openingFaces(id).length === 6 && closed(m) === 0, "poteau déplacé"); ok(!m.moveItem({ ...m.items.get(id)! }), "même place : rien à annuler");
  ok(m.standsAt([4,3,3]) && !m.standsAt([9,3,3]) && m.standsAt([9,3,0]), "un élément ne peut pas sortir de sa dalle"); }

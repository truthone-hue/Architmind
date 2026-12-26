// Affichage du modèle : toutes les faces dans un seul maillage (rapide même avec des milliers de faces),
// toutes les arêtes dans un seul tracé ; correspondance triangle → face pour la sélection à la souris.
import * as THREE from "three";
import { Model, Face, PANE } from "./model";
import { MATERIALS, matOf, paintMat } from "./materials";
import { V3, newell, norm, planeBasis, to2, dot, cross, sub } from "./vec";

export const FRONT = "#f2efe9", BACK = "#9fb0c8", SEL = "#2f6fdf";

export class ModelView {
  group = new THREE.Group();
  private front: THREE.Mesh; private back: THREE.Mesh; private lines: THREE.LineSegments;
  private selFaces: THREE.Mesh; private selLines: THREE.LineSegments; private hover: THREE.Mesh;
  triFace: number[] = []; edgeIds: number[] = []; private builtVersion = -1;
  /** Matières de rendu : 0 couleurs unies, 1 verre, puis un par matériau (créés au premier usage). */
  private mats: THREE.MeshStandardMaterial[] = [];
  private bbox: THREE.Box3 | null = null;
  /** Coupe « Intérieur » : on ne voit (et on ne touche) que ce qui est sous cette hauteur. */
  cut: number | null = null; private plane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0); private bm!: THREE.MeshStandardMaterial; private caps = new THREE.Mesh(new THREE.BufferGeometry(), [new THREE.MeshBasicMaterial({ color: 0x4a4e55, side: THREE.DoubleSide }), new THREE.MeshBasicMaterial({ color: 0xd8d3c8, side: THREE.DoubleSide })]);
  constructor(public model: Model) {
    const fm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0, side: THREE.FrontSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
    const bm = new THREE.MeshStandardMaterial({ color: BACK, roughness: 0.9, side: THREE.BackSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
    this.bm = bm;
    // verre des garde-corps : second groupe de triangles, transparent
    const gm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.2, metalness: 0, transparent: true, opacity: 0.4, depthWrite: false }), nm = new THREE.MeshBasicMaterial({ visible: false });
    this.mats = [fm, gm, ...MATERIALS.map(() => fm)]; this.front = new THREE.Mesh(new THREE.BufferGeometry(), this.mats); this.back = new THREE.Mesh(this.front.geometry, [bm, nm, ...MATERIALS.map(() => bm)]);
    this.front.castShadow = this.front.receiveShadow = true; this.back.castShadow = true; this.back.receiveShadow = true;
    this.lines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x1d1f22 }));
    this.selFaces = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: SEL, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    this.selLines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: SEL, depthTest: false, transparent: true }));
    this.hover = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: SEL, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    this.selLines.renderOrder = 5; this.group.add(this.front, this.back, this.lines, this.selFaces, this.selLines, this.hover, this.caps);
  }
  /** z = hauteur de coupe (null : tout voir) ; tops = dessus des cloisons coupées. */
  setCut(z: number | null, tops: [number, number][][] = [], floor: { p: [number, number][]; holes: [number, number][][] }[] = [], base = 0) {
    this.cut = z; if (z !== null) this.plane.constant = z; this.bm.color.set(z === null ? BACK : "#e9e4da"); this.clip();
    const p: number[] = []; if (z !== null) for (const [a, b, c, d] of tops) for (const q of [a, b, c, a, c, d]) p.push(q[0], q[1], z - 0.002);
    const nCap = p.length / 3, V = (q: [number, number]) => new THREE.Vector2(...q); if (z !== null) for (const f of floor) { const all = [...f.p, ...f.holes.flat()]; for (const t of THREE.ShapeUtils.triangulateShape(f.p.map(V), f.holes.map(h => h.map(V)))) for (const i of t) p.push(all[i][0], all[i][1], base + 0.02); }
    this.caps.geometry.dispose(); this.caps.geometry = new THREE.BufferGeometry(); this.caps.geometry.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); this.caps.geometry.addGroup(0, nCap, 0); this.caps.geometry.addGroup(nCap, p.length / 3 - nCap, 1); this.caps.visible = p.length > 0;
  }
  private clip() { for (const o of [this.front, this.back, this.lines, this.selFaces, this.selLines, this.hover]) for (const m of Array.isArray(o.material) ? o.material : [o.material]) { const on = !!m.clippingPlanes?.length; if (on === (this.cut !== null)) continue; m.clippingPlanes = this.cut === null ? null : [this.plane]; m.clipShadows = true; m.needsUpdate = true; } }
  private useMat(k: number) {
    if (this.mats[k + 2] !== this.mats[0]) return; const m = MATERIALS[k], t = new THREE.CanvasTexture(paintMat(m));
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / m.w, 1 / m.h); t.anisotropy = 8;
    this.mats[k + 2] = new THREE.MeshStandardMaterial({ map: t, roughness: m.rough, metalness: 0, side: THREE.FrontSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  }
  /** Triangles d'une face (positions), dans le bon sens. */
  triangulate(f: Face): V3[] {
    const m = this.model, pts = f.loop.map(v => m.p(v)), n = norm(newell(pts)), [u, w] = planeBasis(n), o = pts[0];
    const contour = pts.map(p => new THREE.Vector2(...to2(p, o, u, w))), holesP = f.holes.map(h => h.map(v => m.p(v)));
    const holes = holesP.map(h => h.map(p => new THREE.Vector2(...to2(p, o, u, w))));
    const all = [...pts, ...holesP.flat()], tris = THREE.ShapeUtils.triangulateShape(contour, holes), out: V3[] = [];
    for (const [a, b, c] of tris) { let A = all[a], B = all[b], C = all[c]; if (dot(cross(sub(B, A), sub(C, A)), n) < 0) [B, C] = [C, B]; out.push(A, B, C); }
    return out;
  }
  sync(force = false) {
    const m = this.model; if (!force && m.version === this.builtVersion) return false; this.builtVersion = m.version;
    const pos: number[] = [], nor: number[] = [], col: number[] = [], uv: number[] = [], tf: number[] = [], c = new THREE.Color();
    // une série de triangles par matière (couleurs unies, matériaux, puis verre transparent en dernier)
    const kind = (f: Face) => { const k = matOf(f.color); return k >= 0 ? k + 2 : f.color === PANE && m.items.has(f.g!) ? 1 : 0; }, sets = new Map<number, Face[]>([[0, []]]);
    for (const f of m.faces.values()) { const k = kind(f); (sets.get(k) || sets.set(k, []).get(k)!).push(f); }
    const groups: [number, number, number][] = [];
    for (const [k, list] of [...sets].sort((a, b) => (a[0] === 1 ? 1 : b[0] === 1 ? -1 : a[0] - b[0]))) { const start = pos.length / 3; if (k > 1) this.useMat(k - 2); for (const f of list) {
      let tris: V3[]; try { tris = this.triangulate(f); } catch { continue; }
      const n = norm(newell(f.loop.map(v => m.p(v)))), [U, W] = planeBasis(n); c.set(k > 1 ? "#ffffff" : f.color?.startsWith("#") ? f.color : FRONT);
      for (let i = 0; i < tris.length; i++) { pos.push(...tris[i]); nor.push(...n); col.push(c.r, c.g, c.b); uv.push(dot(tris[i], U), dot(tris[i], W)); if (i % 3 === 0) tf.push(f.id); }
    }
    groups.push([start, pos.length / 3 - start, k]); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); for (const q of groups) if (q[1]) g.addGroup(...q);
    g.computeBoundingSphere(); g.computeBoundingBox();
    this.clip(); this.front.geometry.dispose(); this.front.geometry = g; this.back.geometry = g; this.triFace = tf;
    const lp: number[] = [], ids: number[] = [];
    // bouts des cloisons : pas de traits, sinon ils se verraient à travers la façade toute proche
    const skip = new Set<number>(), near = (v: number, q: V3, w: number) => { const p = m.p(v); return Math.hypot(p[0] - q[0], p[1] - q[1]) < w / 2 + 0.01; };
    if ([...m.items.values()].some(q => q.k === "wall")) for (const f of m.faces.values()) { const q = f.g ? m.items.get(f.g) : undefined; if (q?.k === "wall") f.loop.forEach((a, i) => { const b = f.loop[(i + 1) % f.loop.length]; if (q.p.some(e => near(a, e, q.w) && near(b, e, q.w))) { const e = m.edgeBetween(a, b); if (e !== undefined) skip.add(e); } }); }
    for (const [id, [a, b]] of m.edges) { if (skip.has(id)) continue; lp.push(...m.p(a), ...m.p(b)); ids.push(id); }
    const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3)); this.lines.geometry.dispose(); this.lines.geometry = lg; this.edgeIds = ids;
    const b = m.bounds(); this.bbox = b ? new THREE.Box3(new THREE.Vector3(...b.min), new THREE.Vector3(...b.max)) : null;
    return true;
  }
  bounds() { return this.bbox; }
  /** Face sous le rayon : id, point, normale. */
  pickFace(ray: THREE.Ray): { face: number; point: THREE.Vector3; normal: THREE.Vector3 } | null {
    const rc = new THREE.Raycaster(ray.origin, ray.direction); const hits = rc.intersectObject(this.front, false).concat(rc.intersectObject(this.back, false)).sort((a, b) => a.distance - b.distance);
    const h = hits.find(q => this.cut === null || q.point.z <= this.cut); if (!h || h.faceIndex == null) return null;
    const id = this.triFace[h.faceIndex]; const f = this.model.faces.get(id); if (!f) return null;
    return { face: id, point: h.point, normal: new THREE.Vector3(...this.model.normal(f)) };
  }
  private facesGeom(ids: number[]) { const p: number[] = []; for (const id of ids) { const f = this.model.faces.get(id); if (f) try { for (const t of this.triangulate(f)) p.push(...t); } catch { /* face invalide */ } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); return g; }
  setSelection(faces: number[], edges: number[]) {
    this.selFaces.geometry.dispose(); this.selFaces.geometry = this.facesGeom(faces);
    const lp: number[] = []; const all = new Set(edges);
    for (const id of faces) { const f = this.model.faces.get(id); if (f) for (const r of this.model.rings(f)) r.forEach((v, i) => { const e = this.model.edgeBetween(v, r[(i + 1) % r.length]); if (e !== undefined) all.add(e); }); }
    for (const e of all) { const ab = this.model.edges.get(e); if (ab) lp.push(...this.model.p(ab[0]), ...this.model.p(ab[1])); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3)); this.selLines.geometry.dispose(); this.selLines.geometry = g;
  }
  setHover(face: number | null) { this.hover.geometry.dispose(); this.hover.geometry = this.facesGeom(face == null ? [] : [face]); }
}

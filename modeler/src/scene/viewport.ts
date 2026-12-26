// Scène 3D : rendu à la demande, caméras perspective / parallèle, grille, axes, lumière, ombres,
// navigation façon SketchUp (clic molette = orbite, Maj + clic molette = déplacer, molette = zoom vers le curseur).
import * as THREE from "three";
import type { Store, ViewName, Projection } from "../store";

THREE.Object3D.DEFAULT_UP.set(0, 0, 1);
export const VIEWS: Record<ViewName, { label: string; dir: [number, number, number] }> = {
  top: { label: "Dessus", dir: [0, -0.0001, 1] }, front: { label: "Face", dir: [0, -1, 0] }, right: { label: "Côté droit", dir: [1, 0, 0] },
  iso: { label: "Isométrique", dir: [1, -1, 0.82] }, persp: { label: "Vue 3D", dir: [1.15, -1.55, 0.95] },
};

export class Viewport {
  renderer: THREE.WebGLRenderer; scene = new THREE.Scene(); content = new THREE.Group(); overlay = new THREE.Group();
  persp: THREE.PerspectiveCamera; ortho: THREE.OrthographicCamera; camera: THREE.Camera;
  target = new THREE.Vector3(0, 0, 0); raycaster = new THREE.Raycaster();
  private sun: THREE.DirectionalLight; private shadowPlane: THREE.Mesh; private gridMinor!: THREE.LineSegments; private gridMajor!: THREE.LineSegments;
  private dirty = true; private raf = 0; private active = true; private anim: ((t: number) => boolean) | null = null;
  private ro: ResizeObserver; private nav: { mode: "orbit" | "pan" | null; x: number; y: number; pivot: THREE.Vector3 } = { mode: null, x: 0, y: 0, pivot: new THREE.Vector3() };
  private touches = new Map<number, { x: number; y: number }>(); private pinch = 0;
  /** Outil actif qui veut le clic gauche pour orbiter/déplacer (outils Orbite et Main, ou tactile). */
  leftNav: "orbit" | "pan" | null = null;
  onChange: (() => void) | null = null;
  bbox: () => THREE.Box3 | null = () => null;

  constructor(public host: HTMLElement, public store: Store) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.localClippingEnabled = true; this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace; this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.domElement.className = "amod-canvas"; host.appendChild(this.renderer.domElement);
    this.scene.background = new THREE.Color(0xeef1f4); this.scene.fog = new THREE.Fog(0xeef1f4, 180, 520);
    this.persp = new THREE.PerspectiveCamera(35, 1, 0.05, 2000); this.ortho = new THREE.OrthographicCamera(-10, 10, 10, -10, -1000, 2000);
    this.camera = this.persp; this.persp.position.set(18, -24, 14);
    // lumière douce + soleil avec ombres
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b1a4, 1.35));
    this.sun = new THREE.DirectionalLight(0xffffff, 1.9); this.sun.position.set(30, -20, 45); this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.02;
    this.scene.add(this.sun, this.sun.target);
    this.shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: 0.18 }));
    this.shadowPlane.position.z = -0.002; this.shadowPlane.receiveShadow = true; this.scene.add(this.shadowPlane);
    this.buildGrid(); this.buildAxes();
    this.scene.add(this.content, this.overlay);
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(host); this.resize();
    const c = this.renderer.domElement;
    c.addEventListener("pointerdown", this.onDown); window.addEventListener("pointermove", this.onMove); window.addEventListener("pointerup", this.onUp);
    c.addEventListener("wheel", this.onWheel, { passive: false }); c.addEventListener("contextmenu", e => e.preventDefault());
    c.addEventListener("auxclick", e => e.preventDefault());
    this.loop();
  }
  private buildGrid() {
    const mk = (step: number, size: number, color: number, op: number) => {
      const p: number[] = []; for (let i = -size; i <= size; i += step) { p.push(i, -size, 0, i, size, 0, -size, i, 0, size, i, 0); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
      const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false })); l.renderOrder = -2; return l;
    };
    this.gridMinor = mk(1, 60, 0x9aa3ad, 0.22); this.gridMajor = mk(5, 60, 0x7d8792, 0.32); this.scene.add(this.gridMinor, this.gridMajor);
  }
  private buildAxes() {
    const L = 120, add = (to: [number, number, number], color: number) => {
      for (const s of [1, -1]) {
        const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(to[0] * L * s, to[1] * L * s, to[2] * L * s)]);
        const m = s > 0 ? new THREE.LineBasicMaterial({ color }) : new THREE.LineDashedMaterial({ color, dashSize: 0.6, gapSize: 0.4, transparent: true, opacity: 0.7 });
        const l = new THREE.Line(g, m); if (s < 0) l.computeLineDistances(); l.renderOrder = -1; this.scene.add(l);
      }
    };
    add([1, 0, 0], 0xd23c3c); add([0, 1, 0], 0x2f9e44); add([0, 0, 1], 0x2b62c9);
  }
  // ---------- rendu à la demande ----------
  requestRender() { this.dirty = true; }
  setActive(on: boolean) { this.active = on; if (on) { this.dirty = true; this.loop(); } else cancelAnimationFrame(this.raf); }
  private loop = () => {
    if (!this.active) return; this.raf = requestAnimationFrame(this.loop);
    if (this.anim && !this.anim(performance.now())) { this.anim = null; }
    if (this.anim) this.dirty = true;
    if (!this.dirty) return; this.dirty = false; this.render();
  };
  render() { this.renderer.render(this.scene, this.camera); }
  private resize() {
    const w = Math.max(1, this.host.clientWidth), h = Math.max(1, this.host.clientHeight);
    this.renderer.setSize(w, h, false); this.persp.aspect = w / h; this.persp.updateProjectionMatrix(); this.syncOrtho(); this.requestRender();
  }
  size() { const r = this.renderer.domElement.getBoundingClientRect(); return { w: r.width, h: r.height, left: r.left, top: r.top }; }
  private syncOrtho() {
    const { w, h } = this.size(), d = this.persp.position.distanceTo(this.target), hh = Math.tan(THREE.MathUtils.degToRad(this.persp.fov / 2)) * d;
    this.ortho.left = -hh * (w / h); this.ortho.right = hh * (w / h); this.ortho.top = hh; this.ortho.bottom = -hh;
    this.ortho.position.copy(this.persp.position); this.ortho.quaternion.copy(this.persp.quaternion); this.ortho.zoom = 1; this.ortho.updateProjectionMatrix();
  }
  /** La caméra perspective porte toujours la position ; la caméra parallèle la suit. */
  private sync() { this.persp.lookAt(this.target); this.persp.updateMatrixWorld(); this.syncOrtho(); this.ortho.updateMatrixWorld(); this.fitShadow(); this.requestRender(); this.onChange?.(); }
  setProjection(p: Projection) { this.camera = p === "orthographic" ? this.ortho : this.persp; this.store.getState().set({ projection: p }); this.sync(); }
  private fitShadow() {
    const b = this.bbox(), c = b ? b.getCenter(new THREE.Vector3()) : new THREE.Vector3(), r = b ? Math.max(8, b.getSize(new THREE.Vector3()).length() * 0.75) : 20;
    this.sun.target.position.copy(c); this.sun.position.copy(c).add(new THREE.Vector3(0.55, -0.35, 0.76).multiplyScalar(r * 3));
    const s = this.sun.shadow.camera; s.left = -r; s.right = r; s.top = r; s.bottom = -r; s.near = 0.1; s.far = r * 7; s.updateProjectionMatrix();
    const g = Math.max(1, Math.pow(10, Math.floor(Math.log10(Math.max(1, this.persp.position.distanceTo(this.target) / 8)))));
    this.gridMinor.scale.setScalar(g); this.gridMajor.scale.setScalar(g);
  }
  // ---------- vues ----------
  private animateTo(pos: THREE.Vector3, target: THREE.Vector3, ms = 320) {
    const p0 = this.persp.position.clone(), t0 = this.target.clone(), start = performance.now(), d0 = p0.clone().sub(t0), d1 = pos.clone().sub(target);
    const r0 = d0.length(), r1 = d1.length(); d0.normalize(); d1.normalize();
    this.anim = (now) => {
      const k = Math.min(1, (now - start) / ms), e = 1 - Math.pow(1 - k, 3);
      this.target.lerpVectors(t0, target, e);
      const dir = d0.clone().lerp(d1, e); if (dir.lengthSq() < 1e-6) dir.copy(d1); dir.normalize();
      this.persp.position.copy(this.target).addScaledVector(dir, r0 + (r1 - r0) * e); this.sync(); return k < 1;
    };
    this.requestRender();
  }
  private fitDistance(b: THREE.Box3 | null) {
    const r = b ? Math.max(2, b.getBoundingSphere(new THREE.Sphere()).radius) : 10;
    const { w, h } = this.size(), fov = THREE.MathUtils.degToRad(this.persp.fov), hf = Math.min(fov, 2 * Math.atan(Math.tan(fov / 2) * w / h));
    return (r * 1.15) / Math.sin(hf / 2);
  }
  applyView(v: ViewName, instant = false) {
    const b = this.bbox(), c = b ? b.getCenter(new THREE.Vector3()) : new THREE.Vector3(), dir = new THREE.Vector3(...VIEWS[v].dir).normalize();
    const pos = c.clone().addScaledVector(dir, this.fitDistance(b));
    this.store.getState().set({ view: v });
    if (instant) { this.target.copy(c); this.persp.position.copy(pos); this.sync(); } else this.animateTo(pos, c);
  }
  frameAll() { const b = this.bbox(), c = b ? b.getCenter(new THREE.Vector3()) : new THREE.Vector3(); const dir = this.persp.position.clone().sub(this.target).normalize(); this.animateTo(c.clone().addScaledVector(dir, this.fitDistance(b)), c); }
  // ---------- rayons ----------
  ndc(x: number, y: number) { const s = this.size(); return new THREE.Vector2(((x - s.left) / s.w) * 2 - 1, -((y - s.top) / s.h) * 2 + 1); }
  rayAt(x: number, y: number) { this.raycaster.setFromCamera(this.ndc(x, y), this.camera); return this.raycaster.ray.clone(); }
  /** Position écran (px dans le canevas) d'un point 3D. */
  toScreen(p: THREE.Vector3 | [number, number, number]): [number, number, number] {
    const v = Array.isArray(p) ? new THREE.Vector3(p[0], p[1], p[2]) : p.clone(); v.project(this.camera); const s = this.size();
    return [(v.x + 1) / 2 * s.w, (1 - v.y) / 2 * s.h, v.z];
  }
  pickPoint: ((x: number, y: number) => THREE.Vector3 | null) | null = null;
  private groundAt(x: number, y: number) { const r = this.rayAt(x, y), p = new THREE.Vector3(); return r.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), p) ? p : null; }
  // ---------- navigation ----------
  private startNav(mode: "orbit" | "pan", x: number, y: number) {
    this.nav = { mode, x, y, pivot: (this.pickPoint && this.pickPoint(x, y)) || this.target.clone() };
    this.store.getState().set({ view: null });
  }
  private onDown = (e: PointerEvent) => {
    if (e.pointerType === "touch") { this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (this.touches.size === 2) { this.pinch = this.touchDist(); this.startNav("pan", ...this.touchMid()); } return; }
    const wantLeft = e.button === 0 && this.leftNav;
    if (e.button === 1 || wantLeft) { e.preventDefault(); this.renderer.domElement.setPointerCapture?.(e.pointerId); this.startNav(e.button === 1 ? (e.shiftKey ? "pan" : "orbit") : (this.leftNav === "pan" || e.shiftKey ? "pan" : "orbit"), e.clientX, e.clientY); }
  };
  /** Tactile : un doigt orbite quand l'outil Sélection ou Orbite est actif. */
  touchOrbitAllowed = () => true;
  private touchDist() { const t = [...this.touches.values()]; return Math.hypot(t[0].x - t[1].x, t[0].y - t[1].y); }
  private touchMid(): [number, number] { const t = [...this.touches.values()]; return [(t[0].x + t[1].x) / 2, (t[0].y + t[1].y) / 2]; }
  private onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch" && this.touches.has(e.pointerId)) {
      const old = this.touches.get(e.pointerId)!; this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.touches.size === 2) { const [mx, my] = this.touchMid(); this.pan(mx - this.nav.x, my - this.nav.y); this.nav.x = mx; this.nav.y = my; const d = this.touchDist(); if (this.pinch > 0) this.zoomAt(mx, my, this.pinch / d); this.pinch = d; }
      else if (this.touches.size === 1 && this.touchOrbitAllowed()) { if (!this.nav.mode) this.startNav("orbit", old.x, old.y); this.orbit(e.clientX - old.x, e.clientY - old.y); }
      return;
    }
    if (!this.nav.mode) return;
    const dx = e.clientX - this.nav.x, dy = e.clientY - this.nav.y; this.nav.x = e.clientX; this.nav.y = e.clientY;
    if (this.nav.mode === "orbit") this.orbit(dx, dy); else this.pan(dx, dy);
  };
  private onUp = (e: PointerEvent) => { if (e.pointerType === "touch") { this.touches.delete(e.pointerId); if (this.touches.size < 2) this.pinch = 0; if (!this.touches.size) this.nav.mode = null; return; } if (this.nav.mode) this.nav.mode = null; };
  get navigating() { return !!this.nav.mode || this.touches.size > 1; }
  orbit(dx: number, dy: number) {
    const piv = this.nav.pivot, cam = this.persp, k = 0.0065;
    const qz = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -dx * k);
    const off = cam.position.clone().sub(piv), toT = this.target.clone().sub(piv);
    off.applyQuaternion(qz); toT.applyQuaternion(qz);
    const right = new THREE.Vector3().crossVectors(this.target.clone().sub(cam.position), new THREE.Vector3(0, 0, 1)).normalize().applyQuaternion(qz);
    const dir = this.target.clone().sub(cam.position).applyQuaternion(qz).normalize(), pitch = Math.asin(THREE.MathUtils.clamp(dir.z, -1, 1));
    const da = THREE.MathUtils.clamp(-dy * k, -1.55 - pitch, 1.55 - pitch), qx = new THREE.Quaternion().setFromAxisAngle(right, da);
    off.applyQuaternion(qx); toT.applyQuaternion(qx);
    cam.position.copy(piv).add(off); this.target.copy(piv).add(toT); this.sync();
  }
  pan(dx: number, dy: number) {
    const { h } = this.size(), d = this.camera === this.ortho ? (this.ortho.top - this.ortho.bottom) / this.ortho.zoom : 2 * Math.tan(THREE.MathUtils.degToRad(this.persp.fov / 2)) * this.persp.position.distanceTo(this.nav.pivot);
    const s = d / h, m = new THREE.Matrix4().extractRotation(this.persp.matrixWorld);
    const r = new THREE.Vector3(1, 0, 0).applyMatrix4(m), u = new THREE.Vector3(0, 1, 0).applyMatrix4(m), mv = r.multiplyScalar(-dx * s).add(u.multiplyScalar(dy * s));
    this.persp.position.add(mv); this.target.add(mv); this.sync();
  }
  /** Zoom vers le point sous le curseur (f < 1 rapproche). */
  zoomAt(x: number, y: number, f: number) {
    const p = (this.pickPoint && this.pickPoint(x, y)) || this.groundAt(x, y) || this.target.clone();
    const cam = this.persp, dist = cam.position.distanceTo(p); if (f < 1 && dist * f < 0.3) f = 0.3 / Math.max(dist, 0.3);
    cam.position.sub(p).multiplyScalar(f).add(p); this.target.sub(p).multiplyScalar(f).add(p);
    if (this.target.distanceTo(cam.position) < 0.5) this.target.copy(cam.position).add(cam.getWorldDirection(new THREE.Vector3()).multiplyScalar(0.5));
    this.store.getState().set({ view: null }); this.sync();
  }
  private onWheel = (e: WheelEvent) => { e.preventDefault(); const f = Math.pow(1.0018, e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY); this.zoomAt(e.clientX, e.clientY, f); };
  /** Image PNG de la vue (avec ou sans grille). */
  snapshot(grid = false): Promise<Blob | null> {
    const g = [this.gridMinor.visible, this.gridMajor.visible]; this.gridMinor.visible = this.gridMajor.visible = grid;
    this.overlay.visible = false; this.render(); const c = this.renderer.domElement;
    return new Promise(res => c.toBlob(b => { this.gridMinor.visible = g[0]; this.gridMajor.visible = g[1]; this.overlay.visible = true; this.requestRender(); res(b); }, "image/png"));
  }
  dispose() {
    cancelAnimationFrame(this.raf); this.ro.disconnect(); window.removeEventListener("pointermove", this.onMove); window.removeEventListener("pointerup", this.onUp);
    this.renderer.dispose(); this.renderer.domElement.remove();
  }
}

"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { FLOORS, PAINTS, PLAN_ROOMS, WALLS, WINDOWS, type FloorId } from "./data";

/*
 * The apartment as a cut-away model. `progress` (0 → STAGES) is driven by
 * page scroll and plays the renovation; past FREE_AT the visitor takes over
 * (orbit, floor and paint choice).
 */
export const STAGES = 7;
export const FREE_AT = 6.2;

const U = 0.02; // plan unit → metres
const H = 1.5; // cut height of the walls
const px = (x: number) => (x - 300) * U;
const pz = (y: number) => (y - 210) * U;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (s: number, a: number, b: number) => clamp01((s - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const back = (t: number) => {
  const c = 1.6;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

/* ---------- procedural floor textures ---------- */
function canvasTex(size: number, draw: (c: CanvasRenderingContext2D, s: number) => void) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  draw(cv.getContext("2d")!, size);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function rnd(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}
const TEX: Record<FloorId | "old" | "bain", () => THREE.Texture> = {
  parquet: () =>
    canvasTex(512, (c, s) => {
      const r = rnd(7);
      const cw = s / 4;
      const ph = s / 16;
      for (let col = 0; col < 4; col++) {
        const dir = col % 2 ? 1 : -1;
        for (let row = -6; row < 22; row++) {
          const x = col * cw;
          const y = row * ph;
          const l = 48 + r() * 16;
          c.fillStyle = `hsl(${28 + r() * 8} ${42 + r() * 14}% ${l}%)`;
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(x + cw, y + dir * cw);
          c.lineTo(x + cw, y + dir * cw + ph);
          c.lineTo(x, y + ph);
          c.closePath();
          c.fill();
          c.strokeStyle = "rgba(40,22,8,.35)";
          c.lineWidth = 1.2;
          c.stroke();
        }
      }
    }),
  beton: () =>
    canvasTex(512, (c, s) => {
      const r = rnd(11);
      c.fillStyle = "#b9b1a4";
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 260; i++) {
        const g = c.createRadialGradient(r() * s, r() * s, 0, r() * s, r() * s, 60 + r() * 120);
        g.addColorStop(0, `rgba(${r() > 0.5 ? "255,250,240" : "90,82,72"},.07)`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = g;
        c.fillRect(0, 0, s, s);
      }
    }),
  damier: () =>
    canvasTex(512, (c, s) => {
      const n = 4;
      const t = s / n;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          c.fillStyle = (i + j) % 2 ? "#efe6d6" : "#2b2a28";
          c.fillRect(i * t, j * t, t, t);
          c.strokeStyle = "rgba(120,110,95,.8)";
          c.lineWidth = 3;
          c.strokeRect(i * t, j * t, t, t);
        }
    }),
  bain: () =>
    canvasTex(512, (c, s) => {
      const r = rnd(5);
      const n = 8;
      const t = s / n;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          c.fillStyle = `hsl(${32 + r() * 6} ${22 + r() * 10}% ${70 + r() * 10}%)`;
          c.fillRect(i * t, j * t, t, t);
          c.strokeStyle = "rgba(110,95,75,.7)";
          c.lineWidth = 2;
          c.strokeRect(i * t, j * t, t, t);
        }
    }),
  old: () =>
    canvasTex(256, (c, s) => {
      const r = rnd(3);
      c.fillStyle = "#857f72";
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 900; i++) {
        c.fillStyle = `rgba(${r() > 0.5 ? "0,0,0" : "255,255,255"},.05)`;
        c.fillRect(r() * s, r() * s, 2 + r() * 5, 2 + r() * 5);
      }
      c.strokeStyle = "rgba(0,0,0,.18)";
      c.strokeRect(0, 0, s, s);
    }),
};
const TEX_SIZE: Record<string, number> = { parquet: 1.6, beton: 4, damier: 1.6, bain: 1.6, old: 1.2 };

export default function Apartment3D({
  progress,
  floor,
  paint,
  onReady,
}: {
  progress: React.MutableRefObject<number>;
  floor: FloorId;
  paint: number;
  onReady?: (ok: boolean) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const choice = useRef({ floor, paint });
  choice.current = { floor, paint };

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      onReady?.(false);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = "pan-y";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = 1.3;
    controls.enabled = false;
    let grabbed = false;
    controls.addEventListener("start", () => (grabbed = true));

    /* lights */
    scene.add(new THREE.HemisphereLight(0xfff1dd, 0x2a221a, 0.9));
    const sun = new THREE.DirectionalLight(0xffe2bd, 2.4);
    sun.position.set(-7, 11, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 });
    sun.shadow.bias = -0.0005;
    sun.shadow.radius = 4;
    scene.add(sun);
    const lamp = new THREE.PointLight(0xffb070, 0, 9, 1.6);
    lamp.position.set(px(200), 1.3, pz(130));
    scene.add(lamp);

    /* slab */
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(11.2 + 0.5, 0.3, 7.6 + 0.5),
      new THREE.MeshStandardMaterial({ color: 0x24201b, roughness: 0.9 }),
    );
    slab.position.y = -0.152;
    slab.receiveShadow = true;
    scene.add(slab);

    /* floors */
    const tex = Object.fromEntries(Object.entries(TEX).map(([k, f]) => [k, f()])) as Record<string, THREE.Texture>;
    const floors = PLAN_ROOMS.map((r, i) => {
      const w = r.w * U;
      const d = r.h * U;
      const mat = new THREE.MeshStandardMaterial({ roughness: 0.75, emissive: 0xfdce3a, emissiveIntensity: 0 });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(px(r.x + r.w / 2), 0.002, pz(r.y + r.h / 2));
      m.receiveShadow = true;
      scene.add(m);
      const maps: Record<string, THREE.Texture> = {};
      const mapFor = (k: string) => {
        if (!maps[k]) {
          const t = tex[k].clone();
          t.needsUpdate = true;
          t.repeat.set(w / TEX_SIZE[k], d / TEX_SIZE[k]);
          t.offset.set(px(r.x) / TEX_SIZE[k], -pz(r.y) / TEX_SIZE[k]);
          maps[k] = t;
        }
        return maps[k];
      };
      return { mat, mapFor, bain: r.id === "sdb", at: 3.05 + i * 0.17, cur: "" };
    });

    /* walls */
    const capMat = new THREE.MeshStandardMaterial({ color: 0x1b1815, roughness: 1 });
    const oldPaint = new THREE.Color(0xcfc4a8);
    const walls = WALLS.map((w) => {
      const horiz = w.y1 === w.y2;
      const t = w.outer ? 0.24 : 0.12;
      const len = Math.hypot(w.x2 - w.x1, w.y2 - w.y1) * U + t;
      const side = new THREE.MeshStandardMaterial({ color: oldPaint, roughness: 0.95, transparent: w.kind !== "keep" });
      const g = new THREE.BoxGeometry(horiz ? len : t, H, horiz ? t : len);
      g.translate(0, H / 2, 0);
      const m = new THREE.Mesh(g, [side, side, capMat, capMat, side, side]);
      const cx = (w.x1 + w.x2) / 2;
      m.position.set(px(cx), 0, pz((w.y1 + w.y2) / 2));
      m.castShadow = m.receiveShadow = true;
      scene.add(m);
      return { m, side, kind: w.kind, sweep: (cx - 20) / 560 };
    });

    /* windows: sill + glass */
    const glass = new THREE.MeshStandardMaterial({ color: 0xa8d0e6, transparent: true, opacity: 0.28, roughness: 0.1 });
    const sills: THREE.MeshStandardMaterial[] = [];
    WINDOWS.forEach((w) => {
      const horiz = w.y1 === w.y2;
      const len = Math.hypot(w.x2 - w.x1, w.y2 - w.y1) * U;
      const sm = new THREE.MeshStandardMaterial({ color: oldPaint, roughness: 0.95 });
      sills.push(sm);
      const sill = new THREE.Mesh(new THREE.BoxGeometry(horiz ? len : 0.24, 0.5, horiz ? 0.24 : len), sm);
      sill.position.set(px((w.x1 + w.x2) / 2), 0.25, pz((w.y1 + w.y2) / 2));
      sill.castShadow = sill.receiveShadow = true;
      const pane = new THREE.Mesh(new THREE.BoxGeometry(horiz ? len : 0.04, H - 0.5, horiz ? 0.04 : len), glass);
      pane.position.set(sill.position.x, 0.5 + (H - 0.5) / 2, sill.position.z);
      scene.add(sill, pane);
    });

    /* furniture — each piece pops in on its own beat */
    const furn: { o: THREE.Object3D; at: number }[] = [];
    const std = (color: number, rough = 0.8) => new THREE.MeshStandardMaterial({ color, roughness: rough });
    const M = {
      blush: std(0xd8d2c8),
      wood: std(0xb07a4a, 0.6),
      dark: std(0x2c3531, 0.6),
      white: std(0xf4efe8),
      marble: std(0xf2efea, 0.25),
      clay: std(0xf2b62e),
      rug: std(0xe9dfcf, 1),
      green: std(0x4f7a52, 0.9),
      pot: std(0x8a5a3c),
      steel: std(0x9aa0a3, 0.3),
    };
    const group = (at: number, ...parts: THREE.Object3D[]) => {
      const g = new THREE.Group();
      parts.forEach((p) => g.add(p));
      g.scale.setScalar(0.0001);
      g.visible = false;
      scene.add(g);
      furn.push({ o: g, at });
      return g;
    };
    const box = (x1: number, y1: number, x2: number, y2: number, h: number, mat: THREE.Material, y0 = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry((x2 - x1) * U, h, (y2 - y1) * U), mat);
      m.position.set(px((x1 + x2) / 2), y0 + h / 2, pz((y1 + y2) / 2));
      m.castShadow = m.receiveShadow = true;
      return m;
    };
    // pieces scale from their own footprint centre
    const piece = (at: number, cx: number, cy: number, ...parts: THREE.Mesh[]) => {
      const g = group(at);
      g.position.set(px(cx), 0, pz(cy));
      parts.forEach((p) => {
        p.position.x -= px(cx);
        p.position.z -= pz(cy);
        g.add(p);
      });
    };
    piece(5.0, 120, 110, box(60, 62, 215, 165, 0.02, M.rug));
    piece(5.08, 100, 90,
      box(34, 32, 170, 82, 0.42, M.blush), box(34, 82, 82, 150, 0.42, M.blush),
      box(34, 32, 170, 44, 0.8, M.blush), box(34, 32, 46, 150, 0.8, M.blush));
    piece(5.16, 130, 115, box(105, 100, 155, 130, 0.06, M.wood, 0.28), box(122, 108, 138, 122, 0.28, M.dark));
    piece(5.24, 235, 193, box(190, 170, 280, 216, 0.06, M.wood, 0.7), box(225, 185, 245, 201, 0.7, M.dark));
    piece(5.32, 560, 135, box(546, 28, 574, 242, 0.86, M.dark), box(544, 28, 574, 242, 0.05, M.wood, 0.86));
    piece(5.4, 435, 82, box(385, 60, 485, 104, 0.86, M.blush), box(381, 57, 489, 107, 0.05, M.marble, 0.86));
    piece(5.48, 123, 266, box(28, 257, 218, 279, 1.42, M.wood));
    piece(5.56, 164, 349,
      box(118, 306, 210, 392, 0.34, M.white), box(118, 306, 210, 366, 0.1, M.clay, 0.34),
      box(124, 370, 160, 388, 0.1, M.white, 0.36), box(168, 370, 204, 388, 0.1, M.white, 0.36),
      box(114, 392, 214, 398, 0.9, M.wood));
    piece(5.64, 450, 267, box(412, 257, 488, 279, 0.8, M.wood), box(430, 259, 470, 277, 0.06, M.white, 0.8));
    piece(5.7, 540, 296, box(506, 256, 574, 336, 0.04, M.dark),
      (() => { const g = box(503, 300, 505, 338, 1.3, glass); g.castShadow = false; return g; })());
    {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.4, 20), M.pot);
      pot.position.y = 0.2;
      const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), M.green);
      leaf.position.y = 0.85;
      leaf.scale.y = 1.3;
      pot.castShadow = leaf.castShadow = true;
      const g = group(5.78, pot, leaf);
      g.position.set(px(305), 0, pz(52));
    }

    /* palette */
    const YELLOW = new THREE.Color(0xfdce3a);
    const RED = new THREE.Color(0xd8402f);
    const target = new THREE.Color();
    const tmp = new THREE.Color();

    /* camera path: [stage, azimuth, polar, distance factor] */
    const KEYS = [
      [0, 0.75, 0.95, 1.0],
      [1, 0.3, 0.5, 0.95],
      [2, 1.0, 0.75, 0.82],
      [3, 1.3, 0.8, 0.82],
      [4, 0.5, 0.42, 0.92],
      [5, -0.35, 0.85, 0.88],
      [6, 0.6, 0.95, 0.94],
      [7, 0.8, 1.0, 0.97],
    ];
    const cam = { az: KEYS[0][1] - 0.5, pol: KEYS[0][2], dist: 40 };
    let baseDist = 21;
    let shiftX = 0;
    const center = new THREE.Vector3();

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      const wide = aspect > 1.25;
      baseDist = wide ? 29 : 27 / aspect;
      // on wide screens the text sits on the left: shift the model right
      shiftX = wide ? 0.17 : 0;
      camera.setViewOffset(w, h, -shiftX * w, wide ? 0 : h * 0.13, w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    let raf = 0;
    let s = 0; // smoothed progress
    let wasFree = false;
    const clock = new THREE.Clock();
    onReady?.(true);

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const goal = progress.current;
      s += (goal - s) * Math.min(1, dt * 6);
      const { floor: fl, paint: pt } = choice.current;
      const newPaint = tmp.set(PAINTS[pt].hex);

      /* walls */
      for (const w of walls) {
        if (w.kind === "demo") {
          const mark = ease(ramp(s, 1.05, 1.35));
          const fall = ease(ramp(s, 1.45, 1.95));
          w.side.color.copy(oldPaint).lerp(YELLOW, mark);
          w.side.opacity = 1 - fall * 0.5;
          w.m.scale.y = Math.max(0.0001, 1 - fall);
          w.m.visible = fall < 0.999;
        } else if (w.kind === "new") {
          const rise = ease(ramp(s, 2.1, 2.6));
          const dry = ease(ramp(s, 4.1, 4.6));
          w.m.scale.y = Math.max(0.0001, rise);
          w.m.visible = rise > 0.001;
          w.side.opacity = 1;
          w.side.color.copy(RED).lerp(newPaint, dry);
        } else {
          const k = ease(ramp(s, 4.05 + w.sweep * 0.6, 4.3 + w.sweep * 0.6));
          w.side.color.copy(oldPaint).lerp(newPaint, k);
        }
      }
      target.copy(oldPaint).lerp(newPaint, ease(ramp(s, 4.2, 4.8)));
      sills.forEach((m) => m.color.copy(target));

      /* floors */
      for (const f of floors) {
        const want = s < f.at ? "old" : f.bain ? "bain" : fl;
        if (want !== f.cur) {
          if (f.cur) f.mat.emissiveIntensity = 0.55;
          f.cur = want;
          f.mat.map = f.mapFor(want);
          f.mat.roughness = want === "beton" ? 0.35 : want === "old" ? 0.95 : 0.6;
          f.mat.needsUpdate = true;
        }
        f.mat.emissiveIntensity *= 1 - Math.min(1, dt * 3);
      }

      /* furniture */
      for (const f of furn) {
        const k = ramp(s, f.at, f.at + 0.22);
        f.o.visible = k > 0.001;
        f.o.scale.setScalar(Math.max(0.0001, back(k)));
      }
      lamp.intensity = 14 * ease(ramp(s, 5.3, 6));

      /* camera */
      const free = goal >= FREE_AT;
      if (free !== wasFree) {
        wasFree = free;
        controls.enabled = free;
        grabbed = false;
        renderer.domElement.style.cursor = free ? "grab" : "";
        if (!free) {
          // resume the scripted path from wherever the visitor left the camera
          const off = camera.position.clone().sub(center);
          const sph = new THREE.Spherical().setFromVector3(off);
          cam.az = sph.theta;
          cam.pol = sph.phi;
          cam.dist = sph.radius;
        }
      }
      if (free) {
        controls.autoRotate = !grabbed;
        controls.autoRotateSpeed = 0.7;
        controls.update();
      } else {
        const i = Math.min(KEYS.length - 2, Math.floor(Math.max(0, s)));
        const t = ease(clamp01(s - i));
        const a = KEYS[i];
        const b = KEYS[i + 1];
        const k = Math.min(1, dt * 5);
        cam.az += (a[1] + (b[1] - a[1]) * t - cam.az) * k;
        cam.pol += (a[2] + (b[2] - a[2]) * t - cam.pol) * k;
        cam.dist += ((a[3] + (b[3] - a[3]) * t) * baseDist - cam.dist) * k;
        camera.position.setFromSphericalCoords(cam.dist, cam.pol, cam.az).add(center);
        camera.lookAt(center);
      }
      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      controls.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        (Array.isArray(m.material) ? m.material : m.material ? [m.material] : []).forEach((x) => x.dispose());
      });
      Object.values(tex).forEach((t) => t.dispose());
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={host} className="h-full w-full" />;
}

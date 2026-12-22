"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

/*
 * A realistic apartment model (baked lighting) played by page scroll:
 * finished flat → cut down to a white plan → walls rise → finishes sweep
 * across → furniture lands → room close-ups → free orbit.
 * `progress` is the scroll position in chapters (0 … 8).
 *
 * Model: "apartment floor plan" by SrMonteiro (Sketchfab), CC BY 4.0.
 */
export const FREE_AT = 7; // same moment the room buttons appear

// Rooms the visitor can fly to in free mode: [label, targetX, targetZ, distance factor]
export const ROOMS: [string, number, number, number][] = [
  ["Vue d'ensemble", 0, 0, 1],
  ["Séjour", -1.9, 2.6, 0.42],
  ["Cuisine", 1.1, 1.0, 0.4],
  ["Chambre", 2.3, -3.1, 0.38],
  ["Salle de bain", 0.2, -3.7, 0.3],
];

// Camera per chapter: [azimuth, polar, distance factor, targetX, targetZ]
const VIEWS = [
  [0.7, 0.9, 1.14, 0, 0],
  [0.0, 0.1, 1.04, 0, 0],
  [0.5, 0.72, 1.0, 0, 0],
  [-0.55, 0.75, 0.97, 0, 0],
  [0.85, 0.85, 0.94, 0, 0],
  [0.25, 0.72, 0.52, -0.3, 1.9],
  [-0.35, 0.5, 0.4, 0.9, -3.3],
  [0.7, 0.9, 1.0, 0, 0],
];

const FULL = 2.45; // clip height that shows the whole model
const PLAN = 0.1; // clip height of the "plan" cut
const EXTRAS = ["moveis", "cortina", "planta", "metais", "luz_ripado", "espelho", "vidro_escuro", "vidro"];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (s: number, a: number, b: number) => clamp01((s - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vW;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;
const FRAG = /* glsl */ `
  uniform sampler2D map;
  uniform bool uUseMap;
  uniform bool uCap;
  uniform vec3 uColor, uAccent;
  uniform float uClipY, uClay, uWipe, uGlow, uFade, uFlat;
  varying vec2 vUv;
  varying vec3 vW;
  void main() {
    if (vW.y > uClipY) discard;
    vec3 col = uUseMap ? texture2D(map, vUv).rgb : uColor;
    if (uCap && !gl_FrontFacing) col = vec3(0.015);
    // white-model look that keeps the baked shadows
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    vec3 clay = vec3(pow(lum, 0.5)) * vec3(1.0, 0.985, 0.955) * 0.9 + 0.06;
    // cut down to the plan: clean drawing, no baked shadows
    if (!(uCap && !gl_FrontFacing)) clay = mix(clay, vec3(0.93, 0.92, 0.9), uFlat);
    float m = uClay * smoothstep(uWipe - 0.3, uWipe + 0.3, vW.z);
    col = mix(col, clay, m);
    // bright line where the finishes arrive, and along the cut
    col += uAccent * uClay * (1.0 - smoothstep(0.0, 0.16, abs(vW.z - uWipe))) * 1.4;
    col = mix(col, uAccent, uGlow * (1.0 - smoothstep(0.0, 0.035, uClipY - vW.y)));
    gl_FragColor = vec4(col, uFade);
    #include <colorspace_fragment>
  }`;

export default function Apartment3D({
  progress,
  focus,
  onReady,
  onLoad,
}: {
  progress: React.MutableRefObject<number>;
  focus: number;
  onReady?: (ok: boolean) => void;
  onLoad?: (pct: number) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const focusRef = useRef(focus);
  focusRef.current = focus;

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
    renderer.toneMapping = THREE.NoToneMapping; // lighting is baked into the textures
    el.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = "pan-y";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.minPolarAngle = 0.15;
    controls.maxPolarAngle = 1.25;
    controls.enabled = false;

    const rgb = getComputedStyle(el).getPropertyValue("--rp-a").trim().split(/\s+/).map(Number);
    const accent = { value: rgb.length === 3 ? new THREE.Color(rgb[0] / 255, rgb[1] / 255, rgb[2] / 255) : new THREE.Color(1, 1, 1) };
    const shared = { uClipY: { value: FULL }, uClay: { value: 0 }, uWipe: { value: 99 }, uGlow: { value: 0 }, uFlat: { value: 0 } };
    const extras: { mesh: THREE.Mesh; y: number; fade?: { value: number }; at: number }[] = [];
    const disposables: { dispose(): void }[] = [];
    let loaded = false;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      "/site/models/apartment.glb",
      (gltf) => {
        const root = gltf.scene;
        const box = new THREE.Box3().setFromObject(root);
        const c = box.getCenter(new THREE.Vector3());
        root.position.set(-c.x, -box.min.y, -c.z);
        root.updateMatrixWorld(true);
        let n = 0;
        root.traverse((o) => {
          const mesh = o as THREE.Mesh;
          if (!mesh.isMesh) return;
          const src = mesh.material as THREE.MeshBasicMaterial;
          const extra = EXTRAS.includes(src.name);
          disposables.push(mesh.geometry, src);
          if (src.map) disposables.push(src.map);
          if (src.transparent) {
            // glass: keep as is, just show it with the furniture
            extras.push({ mesh, y: mesh.position.y, at: 4.1 });
            return;
          }
          const fade = { value: 1 };
          const mat = new THREE.ShaderMaterial({
            vertexShader: VERT,
            fragmentShader: FRAG,
            side: THREE.DoubleSide,
            transparent: extra, // furniture fades in; depth is still written
            uniforms: {
              map: { value: src.map },
              uUseMap: { value: !!src.map },
              uCap: { value: !extra },
              uColor: { value: src.color.clone() },
              uFade: fade,
              uAccent: accent,
              ...(extra ? { uClipY: { value: 99 }, uClay: { value: 0 }, uWipe: { value: 99 }, uGlow: { value: 0 }, uFlat: { value: 0 } } : shared),
            },
          });
          disposables.push(mat);
          mesh.material = mat;
          if (extra) extras.push({ mesh, y: mesh.position.y, fade, at: 4.1 + (n++ % 5) * 0.1 });
        });
        scene.add(root);
        loaded = true;
        onLoad?.(100);
      },
      (e) => e.total && onLoad?.(Math.min(99, Math.round((e.loaded / e.total) * 100))),
      () => onReady?.(false),
    );

    let baseDist = 22;
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      const wide = w >= 960; // same breakpoint as the text layout
      baseDist = wide ? Math.max(24, 38 / aspect) : 19.5 / aspect;
      // on wide screens the text sits on the left: shift the model right
      camera.setViewOffset(w, h, wide ? -0.2 * w : 0, wide ? 0 : h * 0.16, w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const cam = { az: VIEWS[0][0] - 0.6, pol: VIEWS[0][1], dist: baseDist * 1.5, tx: 0, tz: 0 };
    const target = new THREE.Vector3(0, 0.6, 0);
    const goal = new THREE.Vector3();
    const offset = new THREE.Vector3();
    let s = 0;
    let wasFree = false;
    let lastFocus = -1;
    let flying = false;
    let raf = 0;
    const clock = new THREE.Clock();
    onReady?.(true);

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible || !loaded) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const goalS = progress.current;
      s += (goalS - s) * Math.min(1, dt * 6);

      /* the model */
      shared.uClay.value = ease(ramp(s, 1.0, 1.4));
      shared.uClipY.value =
        s < 2 ? mix(FULL, PLAN, ease(ramp(s, 1.05, 1.55))) : mix(PLAN, FULL, ease(ramp(s, 2.1, 2.9)));
      shared.uFlat.value = 1 - ease(ramp(shared.uClipY.value, PLAN, 1.3));
      shared.uGlow.value = shared.uClipY.value < FULL - 0.05 ? 1 : 0;
      shared.uWipe.value = s < 3.1 ? -99 : s > 3.92 ? 99 : mix(-6.4, 6.4, ramp(s, 3.1, 3.9));
      for (const x of extras) {
        const k = s < 2 ? 1 - ramp(s, 1.0, 1.3) : ease(ramp(s, x.at, x.at + 0.45));
        x.mesh.visible = k > 0.01;
        x.mesh.position.y = x.y + (s < 2 ? 0 : (1 - k) * 1.4);
        if (x.fade) x.fade.value = k;
      }

      /* the camera */
      const free = goalS >= FREE_AT;
      if (free !== wasFree) {
        wasFree = free;
        controls.enabled = free;
        renderer.domElement.style.cursor = free ? "grab" : "";
        if (free) {
          controls.target.copy(target);
          lastFocus = focusRef.current;
          flying = true;
        } else {
          // resume the scripted path from wherever the visitor left the camera
          const sph = new THREE.Spherical().setFromVector3(offset.copy(camera.position).sub(controls.target));
          cam.az = sph.theta;
          cam.pol = sph.phi;
          cam.dist = sph.radius;
          cam.tx = controls.target.x;
          cam.tz = controls.target.z;
        }
      }
      if (free) {
        if (focusRef.current !== lastFocus) {
          lastFocus = focusRef.current;
          flying = true;
        }
        if (flying) {
          const r = ROOMS[lastFocus];
          goal.set(r[1], 0.6, r[2]);
          offset.copy(camera.position).sub(controls.target);
          const d = mix(offset.length(), r[3] * baseDist, Math.min(1, dt * 4));
          controls.target.lerp(goal, Math.min(1, dt * 4));
          camera.position.copy(controls.target).add(offset.setLength(d));
          if (controls.target.distanceTo(goal) < 0.02 && Math.abs(d - r[3] * baseDist) < 0.05) flying = false;
        }
        controls.update();
      } else {
        const c = Math.min(VIEWS.length - 1, Math.floor(Math.max(0, s)));
        const a = VIEWS[Math.max(0, c - 1)];
        const b = VIEWS[c];
        const t = ease(clamp01((s - c) / 0.6));
        const k = Math.min(1, dt * 4.5);
        const drift = s < 1 ? Math.sin(clock.elapsedTime * 0.25) * 0.14 : 0;
        cam.az += (mix(a[0], b[0], t) + drift - cam.az) * k;
        cam.pol += (mix(a[1], b[1], t) - cam.pol) * k;
        cam.dist += (mix(a[2], b[2], t) * baseDist - cam.dist) * k;
        cam.tx += (mix(a[3], b[3], t) - cam.tx) * k;
        cam.tz += (mix(a[4], b[4], t) - cam.tz) * k;
        target.set(cam.tx, 0.6, cam.tz);
        camera.position.setFromSphericalCoords(cam.dist, cam.pol, cam.az).add(target);
        camera.lookAt(target);
      }
      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={host} className="h-full w-full" />;
}

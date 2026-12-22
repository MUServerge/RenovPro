import * as THREE from "three";

/*
 * WebGL photo effects for the whole site, drawn by ONE renderer.
 * Every photo has its own 2D canvas in the page flow; each frame the
 * shared renderer draws the photo's shader and the result is copied into
 * that canvas. Photos therefore scroll natively (no lag on phones) while
 * still getting real shader effects:
 *   - a dissolve when they first appear,
 *   - a bend and colour split that follow the scroll speed,
 *   - a liquid ripple and lens under the pointer or finger.
 */

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }`;

const FRAG = /* glsl */ `
  uniform sampler2D map;
  uniform vec2 uRes, uImg, uMouse;
  uniform float uHover, uVel, uReveal, uTime;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    vec2 uv = vUv;
    float asp = uRes.x / uRes.y;

    // scroll speed bends the picture like a sheet
    uv.y += sin(uv.x * 3.14159) * uVel * 0.07;

    // pointer: travelling ripple + a soft lens
    vec2 d = uv - uMouse;
    d.x *= asp;
    float dist = length(d);
    float ring = sin(dist * 30.0 - uTime * 5.0) * exp(-dist * 4.5);
    uv += normalize(d + 1e-5) * ring * 0.014 * uHover;
    uv = mix(uv, uMouse + (uv - uMouse) * 0.86, uHover * smoothstep(0.55, 0.0, dist));

    // slow settle while appearing, slight push on fast scroll
    float zoom = 1.0 + (1.0 - uReveal) * 0.3 + abs(uVel) * 0.04;
    uv = (uv - 0.5) / zoom + 0.5;

    // object-fit: cover
    float ia = uImg.x / uImg.y;
    vec2 s = asp > ia ? vec2(1.0, ia / asp) : vec2(asp / ia, 1.0);
    vec2 c = (uv - 0.5) * s + 0.5;

    // colour split along the motion
    float sh = uVel * 0.014 + ring * 0.008 * uHover;
    vec3 col = vec3(texture2D(map, c + vec2(0.0, sh)).r, texture2D(map, c).g, texture2D(map, c - vec2(0.0, sh)).b);

    // dissolve in from the top with a ragged edge
    float n = noise(vUv * vec2(7.0, 5.0)) * 0.35 + noise(vUv * 28.0) * 0.08;
    float edge = uReveal * 1.5 - (1.0 - vUv.y) - n;
    float a = smoothstep(0.0, 0.06, edge);
    col += vec3(1.0) * (1.0 - smoothstep(0.0, 0.14, edge)) * 0.35 * a;

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
    gl_FragColor.rgb *= a;
    gl_FragColor.a = a;
  }`;

type Item = {
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;
  src: string;
  tex: THREE.Texture | null;
  loading: boolean;
  visible: boolean;
  drawn: boolean;
  hover: number;
  hoverTo: number;
  reveal: number;
  mx: number;
  my: number;
  vel: number;
};

let renderer: THREE.WebGLRenderer | null = null;
let failed = false;
let scene: THREE.Scene;
let camera: THREE.Camera;
let mat: THREE.ShaderMaterial;
let io: IntersectionObserver;
const items = new Set<Item>();
let raf = 0;
let lastY = 0;
let lastT = 0;
let vel = 0;
let bufW = 0;
let bufH = 0;

function init(): boolean {
  if (renderer) return true;
  if (failed) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    failed = true;
    return false;
  }
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, premultipliedAlpha: true });
  } catch {
    failed = true;
    return false;
  }
  renderer.setPixelRatio(1);
  renderer.setClearColor(0x000000, 0);
  scene = new THREE.Scene();
  camera = new THREE.Camera();
  mat = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthTest: false,
    uniforms: {
      map: { value: null },
      uRes: { value: new THREE.Vector2(1, 1) },
      uImg: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uVel: { value: 0 },
      uReveal: { value: 0 },
      uTime: { value: 0 },
    },
  });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const it = (e.target as HTMLElement & { __gl?: Item }).__gl;
        if (it) it.visible = e.isIntersecting;
      }
    },
    { rootMargin: "120px 0px" },
  );
  document.documentElement.classList.add("rp-has-gl");
  lastY = window.scrollY;
  lastT = performance.now();
  return true;
}

function load(it: Item) {
  it.loading = true;
  new THREE.TextureLoader().load(
    it.src,
    (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.minFilter = THREE.LinearFilter;
      t.generateMipmaps = false;
      it.tex = t;
    },
    undefined,
    () => it.host.classList.add("rp-gl-off"), // show the plain <img> instead
  );
}

function frame(now: number) {
  raf = items.size ? requestAnimationFrame(frame) : 0;
  if (!renderer) return;
  const real = Math.min(0.3, (now - lastT) / 1000) || 0.016; // slow devices still finish the reveal on time
  const dt = Math.min(0.05, real);
  lastT = now;
  const y = window.scrollY;
  const raw = Math.max(-1, Math.min(1, (y - lastY) / dt / 2600));
  lastY = y;
  vel += (raw - vel) * Math.min(1, dt * 9);
  if (Math.abs(vel) < 0.0005) vel = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  for (const it of items) {
    if (!it.visible) continue;
    if (!it.tex) {
      if (!it.loading) load(it);
      continue;
    }
    const k = Math.min(1, dt * 7);
    const hover0 = it.hover;
    it.hover += (it.hoverTo - it.hover) * k;
    if (it.hover < 0.002 && it.hoverTo === 0) it.hover = 0;
    const reveal0 = it.reveal;
    if (it.reveal < 1) it.reveal = Math.min(1, it.reveal + Math.max(dt, real) / 1.15);
    const moving = it.vel !== vel || vel !== 0;
    if (it.drawn && !moving && it.hover === 0 && hover0 === 0 && reveal0 === 1) continue;
    it.vel = vel;

    const w = Math.max(2, Math.round(it.host.clientWidth * dpr));
    const h = Math.max(2, Math.round(it.host.clientHeight * dpr));
    if (it.canvas.width !== w || it.canvas.height !== h) {
      it.canvas.width = w;
      it.canvas.height = h;
    }
    if (w > bufW || h > bufH) {
      bufW = Math.max(bufW, w);
      bufH = Math.max(bufH, h);
      renderer.setSize(bufW, bufH, false);
    }
    const u = mat.uniforms;
    const img = it.tex.image as HTMLImageElement;
    u.map.value = it.tex;
    u.uRes.value.set(w, h);
    u.uImg.value.set(img.naturalWidth || img.width, img.naturalHeight || img.height);
    u.uMouse.value.set(it.mx, it.my);
    u.uHover.value = it.hover;
    u.uVel.value = vel;
    // ease-out on the appearance
    u.uReveal.value = 1 - Math.pow(1 - it.reveal, 3);
    u.uTime.value = now / 1000;
    renderer.setViewport(0, 0, w, h);
    renderer.setScissor(0, 0, w, h);
    renderer.setScissorTest(true);
    renderer.clear();
    renderer.render(scene, camera);
    if (!it.ctx) it.ctx = it.canvas.getContext("2d");
    if (it.ctx) {
      it.ctx.clearRect(0, 0, w, h);
      it.ctx.drawImage(renderer.domElement, 0, bufH - h, w, h, 0, 0, w, h);
      it.drawn = true;
    }
  }
}

/** Attach the effect to a photo box. Returns a cleanup, or null when WebGL is unavailable. */
export function attach(host: HTMLElement, canvas: HTMLCanvasElement, src: string): (() => void) | null {
  if (!init()) return null;
  const it: Item = { host, canvas, ctx: null, src, tex: null, loading: false, visible: false, drawn: false, hover: 0, hoverTo: 0, reveal: 0, mx: 0.5, my: 0.5, vel: 0 };
  (host as HTMLElement & { __gl?: Item }).__gl = it;
  items.add(it);
  io.observe(host);

  const at = (x: number, y: number) => {
    const r = host.getBoundingClientRect();
    it.mx = (x - r.left) / r.width;
    it.my = 1 - (y - r.top) / r.height;
    it.hoverTo = 1;
  };
  const move = (e: PointerEvent) => at(e.clientX, e.clientY);
  const out = () => (it.hoverTo = 0);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerdown", move);
  host.addEventListener("pointerleave", out);
  host.addEventListener("pointercancel", out);
  host.addEventListener("pointerup", (e) => e.pointerType !== "mouse" && out());
  if (!raf) raf = requestAnimationFrame(frame);

  return () => {
    items.delete(it);
    io.unobserve(host);
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerdown", move);
    host.removeEventListener("pointerleave", out);
    host.removeEventListener("pointercancel", out);
    it.tex?.dispose();
  };
}

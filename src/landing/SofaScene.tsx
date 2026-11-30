import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Link } from "wouter";

/* ───────────────────────── labels (tie 3D parts to DTC ranges) ───────────────────────── */
export type PartLabel = {
  id: string;
  n: string;
  name: string;
  note: string;
  href: string;
  chapters: number[];
  side: "l" | "r";
};

export const PART_LABELS: PartLabel[] = [
  { id: "seat", n: "01", name: "Seat & foam", note: "Fabric · foam · adhesives", href: "/products#elastic-fabric", chapters: [1, 2], side: "r" },
  { id: "back", n: "02", name: "Back & zips", note: "Zip runners · tape · thread", href: "/products#zip-runners", chapters: [1, 3], side: "l" },
  { id: "springs", n: "03", name: "Springs", note: "Zig-zag · pocket · hog rings", href: "/products#springs-staples", chapters: [1, 4], side: "r" },
  { id: "frame", n: "04", name: "Frame", note: "Frames · bases · swivels", href: "/products#chairs-frames", chapters: [1, 5], side: "l" },
  { id: "legs", n: "05", name: "Legs", note: "Fancy & sofa legs", href: "/products#fancy-legs", chapters: [1, 6], side: "r" },
  { id: "trim", n: "06", name: "Studs & trims", note: "Nails · piping · braid", href: "/products#fancy-items", chapters: [1, 7], side: "l" },
];

/* ───────────────────────── helpers ───────────────────────── */
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type KF = { p: number; pos: [number, number, number]; tgt: [number, number, number]; shift: number };
// shift: fraction of the viewport the sofa is pushed to the right (negative = left)
const KFS: KF[] = [
  { p: 0.0, pos: [3.1, 1.55, 4.3], tgt: [0, 0.42, 0], shift: 0.17 },
  { p: 0.1, pos: [3.0, 1.6, 4.5], tgt: [0, 0.45, 0], shift: 0.17 },
  { p: 0.16, pos: [4.3, 2.4, 6.6], tgt: [0, 0.55, 0], shift: 0.08 },
  { p: 0.275, pos: [2.6, 2.35, 3.6], tgt: [0.35, 1.55, 0.2], shift: 0.15 },
  { p: 0.385, pos: [3.4, 1.7, -2.9], tgt: [0, 1.0, -1.1], shift: -0.15 },
  { p: 0.495, pos: [2.5, 1.65, 3.2], tgt: [0.25, 0.92, 0.1], shift: 0.15 },
  { p: 0.605, pos: [2.2, 0.95, 3.3], tgt: [0.15, 0.32, 0.2], shift: -0.15 },
  { p: 0.715, pos: [-0.3, -0.1, 2.7], tgt: [-1.1, -0.42, 0.45], shift: 0.15 },
  { p: 0.825, pos: [4.3, 0.95, 1.7], tgt: [2.05, 0.66, 0.05], shift: -0.15 },
  { p: 0.94, pos: [3.0, 1.5, 4.9], tgt: [0, 0.45, 0], shift: 0 },
  { p: 1.0, pos: [3.0, 1.5, 4.9], tgt: [0, 0.45, 0], shift: 0 },
];

function sampleCam(p: number) {
  let i = 0;
  while (i < KFS.length - 2 && p > KFS[i + 1].p) i++;
  const a = KFS[i];
  const b = KFS[i + 1];
  const t = ease(clamp((p - a.p) / (b.p - a.p)));
  return {
    pos: a.pos.map((v, k) => lerp(v, b.pos[k], t)) as [number, number, number],
    tgt: a.tgt.map((v, k) => lerp(v, b.tgt[k], t)) as [number, number, number],
    shift: lerp(a.shift, b.shift, t),
  };
}

const BG_VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

// "Raycast" style light shafts: a warm source above the stage, fanned beams, emerald floor glow, grain.
const BG_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime; uniform float uProg; uniform float uAspect; uniform vec2 uMouse;
float hash(float n){ return fract(sin(n) * 43758.5453); }
void main(){
  vec2 p = vUv - 0.5; p.x *= uAspect;
  float sx = mix(0.32, -0.22, smoothstep(0.08, 0.45, uProg));
  sx = mix(sx, 0.05, smoothstep(0.84, 0.97, uProg));
  vec2 o = vec2(sx * uAspect * 0.6 + uMouse.x * 0.08, 0.66);
  vec2 d = p - o;
  float r = length(d);
  float a = atan(d.x, -d.y);
  float b = 0.0;
  b += smoothstep(0.30, 1.0, sin(a * 17.0 + uTime * 0.14) * 0.5 + 0.5) * 0.62;
  b += smoothstep(0.50, 1.0, sin(a * 8.0 - uTime * 0.09 + 1.7) * 0.5 + 0.5) * 0.72;
  b += smoothstep(0.62, 1.0, sin(a * 39.0 + uTime * 0.22) * 0.5 + 0.5) * 0.28;
  float fall = exp(-r * 1.25);
  float core = exp(-r * 3.1);
  vec3 ink = vec3(0.039, 0.035, 0.031);
  vec3 amber = vec3(0.86, 0.65, 0.34);
  vec3 ember = vec3(0.45, 0.21, 0.09);
  vec3 col = ink;
  col += mix(ember, amber, core) * (b * fall * 0.34 + core * 0.32);
  float g = exp(-length((p - vec2(-0.45 * uAspect * 0.7, -0.56)) * vec2(0.8, 1.5)) * 2.1);
  col += vec3(0.025, 0.14, 0.10) * g * (0.45 + 0.25 * smoothstep(0.1, 0.4, uProg));
  col *= smoothstep(1.4, 0.3, length(p * vec2(0.85, 1.0)));
  col += (hash(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uTime) - 0.5) * 0.028;
  gl_FragColor = vec4(col, 1.0);
}
`;

type Props = {
  progressRef: React.MutableRefObject<number>;
  chapter: number;
  cssTarget: React.RefObject<HTMLElement | null>;
  reduced: boolean;
  onFail: () => void;
};

export function SofaScene({ progressRef, chapter, cssTarget, reduced, onFail }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      onFail();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    /* ── main scene ── */
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.85;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);

    scene.add(new THREE.HemisphereLight(0xfffbe6, 0x2f5a32, 0.85));
    const key = new THREE.DirectionalLight(0xfff5e4, 2.2);
    key.position.set(4, 6, 3);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -4;
    key.shadow.camera.right = 4;
    key.shadow.camera.top = 4;
    key.shadow.camera.bottom = -4;
    key.shadow.bias = -0.0005;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xdcae4f, 0.55);
    rim.position.set(-5, 3, -4);
    scene.add(rim);

    /* ── procedural PBR textures ── */
    const textures: THREE.Texture[] = [];
    const trackTex = <T extends THREE.Texture>(t: T) => {
      textures.push(t);
      return t;
    };

    const makeFabricNormal = () => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext("2d")!;
      const img = ctx.createImageData(256, 256);
      for (let y = 0; y < 256; y++) {
        for (let x = 0; x < 256; x++) {
          const i = (y * 256 + x) * 4;
          const weave = Math.sin(x * 1.4) * Math.cos(y * 1.4) * 14;
          const nap = (Math.sin(x * 0.37 + y * 0.71) + Math.cos(x * 0.83 - y * 0.29)) * 10;
          const grain = (((x * 73856093) ^ (y * 19349663)) & 255) / 255 - 0.5;
          img.data[i] = clamp(128 + weave + grain * 18, 0, 255);
          img.data[i + 1] = clamp(128 + nap + grain * 18, 0, 255);
          img.data[i + 2] = 245;
          img.data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      const tex = trackTex(new THREE.CanvasTexture(c));
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(6, 6);
      return tex;
    };

    const makeWoodTex = () => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = "#52331d";
      ctx.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y++) {
        const wave = Math.sin(y * 0.14) * 14 + Math.sin(y * 0.43) * 5;
        const shade = Math.floor(18 + Math.sin(y * 0.27 + wave * 0.1) * 14);
        ctx.fillStyle = shade > 18 ? "rgba(110, 72, 42, 0.28)" : "rgba(38, 22, 12, 0.32)";
        ctx.fillRect(0, y, 256, 1.5);
      }
      const tex = trackTex(new THREE.CanvasTexture(c));
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(2, 2);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const makeBrushedTex = () => {
      const c = document.createElement("canvas");
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = "#888";
      ctx.fillRect(0, 0, 128, 128);
      for (let y = 0; y < 128; y++) {
        const v = 115 + ((y * 37) % 42);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(0, y, 128, 1);
      }
      const tex = trackTex(new THREE.CanvasTexture(c));
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(2, 4);
      return tex;
    };

    const fabricNormal = makeFabricNormal();
    const woodMap = makeWoodTex();
    const brushedMap = makeBrushedTex();

    /* ── materials ── */
    const velvet = new THREE.MeshPhysicalMaterial({
      color: 0x133c2b,
      roughness: 0.88,
      normalMap: fabricNormal,
      normalScale: new THREE.Vector2(0.35, 0.35),
      sheen: 0.72,
      sheenColor: new THREE.Color(0x418264),
      sheenRoughness: 0.62,
    });
    const brass = new THREE.MeshStandardMaterial({
      color: 0xc9983b,
      metalness: 0.92,
      roughness: 0.3,
      roughnessMap: brushedMap,
    });
    const timber = new THREE.MeshStandardMaterial({
      map: woodMap,
      roughness: 0.68,
    });
    const steel = new THREE.MeshStandardMaterial({
      color: 0xb4b9c0,
      metalness: 0.9,
      roughness: 0.32,
      roughnessMap: brushedMap,
    });
    const darkRubber = new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.85 });
    const zipTape = new THREE.MeshStandardMaterial({ color: 0x0d261b, roughness: 0.9 });
    const thread = new THREE.MeshStandardMaterial({ color: 0x1f523c, roughness: 0.78 });

    const root = new THREE.Group();
    scene.add(root);

    type Part = { obj: THREE.Object3D; base: THREE.Vector3; off: THREE.Vector3; s: number };
    const parts: Part[] = [];
    const anchors: Record<string, THREE.Object3D> = {};
    const addPart = (obj: THREE.Object3D, base: [number, number, number], off: [number, number, number], s: number) => {
      obj.position.set(...base);
      root.add(obj);
      parts.push({ obj, base: new THREE.Vector3(...base), off: new THREE.Vector3(...off), s });
    };
    const anchor = (id: string, parent: THREE.Object3D, at: [number, number, number]) => {
      const o = new THREE.Object3D();
      o.position.set(...at);
      parent.add(o);
      anchors[id] = o;
    };
    const shadowed = <T extends THREE.Mesh>(m: T) => {
      m.castShadow = true;
      return m;
    };
    const cushionBox = (w: number, h: number, d: number, r: number, crown: number, mat: THREE.Material) => {
      const geo = new RoundedBoxGeometry(w, h, d, 8, r);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const nx = x / (w * 0.5);
        const nz = z / (d * 0.5);
        const bulge = Math.max(0, 1 - nx * nx * 0.72) * Math.max(0, 1 - nz * nz * 0.72);
        if (y > 0) pos.setY(i, y + bulge * crown);
      }
      geo.computeVertexNormals();
      return shadowed(new THREE.Mesh(geo, mat));
    };
    const plainBox = (w: number, h: number, d: number, mat: THREE.Material) =>
      shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat));

    const piping = (w: number, d: number, radius: number) => {
      const pts: THREE.Vector3[] = [];
      const n = 48;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const c = Math.cos(a);
        const s = Math.sin(a);
        pts.push(
          new THREE.Vector3(
            Math.sign(c) * Math.pow(Math.abs(c), 1 / 3) * (w / 2),
            0,
            Math.sign(s) * Math.pow(Math.abs(s), 1 / 3) * (d / 2),
          ),
        );
      }
      return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 160, radius, 6, true), thread);
    };

    /* legs: turned brass lathe profile + top mounting plate + floor glide */
    const legProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.022, 0.0),
      new THREE.Vector2(0.024, 0.012),
      new THREE.Vector2(0.021, 0.022),
      new THREE.Vector2(0.039, 0.195),
      new THREE.Vector2(0.044, 0.205),
      new THREE.Vector2(0.044, 0.218),
      new THREE.Vector2(0.0, 0.218),
    ];
    const legGeo = new THREE.LatheGeometry(legProfile, 32);
    legGeo.translate(0, -0.109, 0);

    const legSpots: [number, number][] = [
      [-0.93, 0.32],
      [0.93, 0.32],
      [-0.93, -0.32],
      [0.93, -0.32],
    ];
    legSpots.forEach(([x, z], i) => {
      const leg = new THREE.Group();
      leg.add(shadowed(new THREE.Mesh(legGeo, brass)));
      const glide = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.025, 0.01, 24), darkRubber));
      glide.position.y = -0.112;
      leg.add(glide);
      const plate = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.008, 0.11), steel));
      plate.position.y = 0.112;
      leg.add(plate);
      leg.rotation.z = Math.sign(x) * 0.08;
      leg.rotation.x = -Math.sign(z) * 0.08;
      addPart(leg, [x, 0.11, z], [Math.sign(x) * 0.15, -0.55, Math.sign(z) * 0.15], 0.28 + i * 0.015);
      if (i === 0) anchor("legs", leg, [0, 0, 0]);
    });

    /* timber frame + corner gusset brackets */
    const frame = new THREE.Group();
    const fr1 = plainBox(2.0, 0.14, 0.07, timber);
    fr1.position.z = 0.385;
    const fr2 = plainBox(2.0, 0.14, 0.07, timber);
    fr2.position.z = -0.385;
    const fs1 = plainBox(0.07, 0.14, 0.7, timber);
    fs1.position.x = -0.965;
    const fs2 = plainBox(0.07, 0.14, 0.7, timber);
    fs2.position.x = 0.965;
    frame.add(fr1, fr2, fs1, fs2);
    for (let i = 0; i < 7; i++) {
      const slat = plainBox(0.06, 0.035, 0.7, timber);
      slat.position.set(-0.84 + i * 0.28, 0.04, 0);
      frame.add(slat);
    }
    [
      [-0.91, 0.33],
      [0.91, 0.33],
      [-0.91, -0.33],
      [0.91, -0.33],
    ].forEach(([cx, cz]) => {
      const gusset = plainBox(0.12, 0.05, 0.12, steel);
      gusset.position.set(cx, -0.045, cz);
      frame.add(gusset);
    });
    addPart(frame, [0, 0.29, 0], [0, 0, 0], 0.32);
    anchor("frame", frame, [0.5, 0, 0.42]);

    /* springs + mounting S-clips */
    const springs = new THREE.Group();
    const zig: THREE.Vector3[] = [];
    for (let i = 0; i <= 16; i++) zig.push(new THREE.Vector3(0, (i % 2 ? 1 : -1) * 0.035, -0.34 + i * (0.68 / 16)));
    const zigGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(zig, false, "catmullrom", 0.3), 160, 0.0075, 8, false);
    for (let i = 0; i < 7; i++) {
      const sp = shadowed(new THREE.Mesh(zigGeo, steel));
      sp.position.x = -0.84 + i * 0.28;
      springs.add(sp);
      [-0.35, 0.35].forEach((cz) => {
        const clip = plainBox(0.024, 0.018, 0.028, darkRubber);
        clip.position.set(-0.84 + i * 0.28, -0.025, cz);
        springs.add(clip);
      });
    }
    [-0.22, 0.22].forEach((z) => {
      const wire = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 1.7, 8), steel));
      wire.rotation.z = Math.PI / 2;
      wire.position.set(0, 0.04, z);
      springs.add(wire);
    });
    addPart(springs, [0, 0.43, 0], [0, 0.5, 0], 0.1);
    anchor("springs", springs, [0.6, 0.04, 0.2]);

    /* upholstered lower apron (covers timber frame & springs when assembled) */
    const apron = cushionBox(2.02, 0.17, 0.82, 0.035, 0.0, velvet);
    addPart(apron, [0, 0.305, 0], [0, -0.22, 0.45], 0.06);

    /* seat cushions */
    [-1, 1].forEach((sx, i) => {
      const seat = new THREE.Group();
      seat.add(cushionBox(0.93, 0.19, 0.78, 0.065, 0.028, velvet));
      const pp = piping(0.89, 0.74, 0.0045);
      pp.position.y = 0.092;
      seat.add(pp);
      const pb = piping(0.89, 0.74, 0.0045);
      pb.position.y = -0.092;
      seat.add(pb);
      addPart(seat, [sx * 0.47, 0.48, 0.04], [sx * 0.14, 1.15, 0.2], 0 + i * 0.05);
      if (sx === 1) anchor("seat", seat, [0.1, 0.1, 0.25]);
    });

    /* back cushions */
    [-1, 1].forEach((sx, i) => {
      const back = new THREE.Group();
      back.add(cushionBox(0.93, 0.5, 0.19, 0.08, 0.022, velvet));
      back.rotation.x = -0.18;
      addPart(back, [sx * 0.47, 0.72, -0.24], [sx * 0.14, 1.25, -0.2], 0.12 + i * 0.05);
    });

    /* back shell + zip tape + slider pull */
    const shell = new THREE.Group();
    shell.add(cushionBox(2.0, 0.62, 0.16, 0.055, 0.008, velvet));
    const tape = plainBox(0.96, 0.028, 0.004, zipTape);
    tape.position.set(0.3, 0.2, -0.081);
    shell.add(tape);
    const zip = plainBox(0.9, 0.005, 0.005, brass);
    zip.position.set(0.3, 0.2, -0.083);
    shell.add(zip);
    for (let k = 0; k < 26; k++) {
      const tooth = plainBox(0.007, 0.011, 0.006, steel);
      tooth.position.set(-0.15 + k * 0.0345, 0.2, -0.083);
      shell.add(tooth);
    }
    const slider = plainBox(0.024, 0.016, 0.014, brass);
    slider.position.set(0.75, 0.2, -0.086);
    const pullTab = plainBox(0.01, 0.026, 0.004, brass);
    pullTab.position.set(0.75, 0.184, -0.09);
    shell.add(slider, pullTab);
    addPart(shell, [0, 0.67, -0.43], [0, 0.3, -0.85], 0.22);
    anchor("back", shell, [-0.55, 0.12, -0.09]);

    /* arms + domed nailhead tacks */
    const studGeo = new THREE.SphereGeometry(0.011, 14, 10);
    studGeo.scale(0.45, 1, 1);
    [-1, 1].forEach((sx, i) => {
      const arm = new THREE.Group();
      arm.add(cushionBox(0.22, 0.52, 0.92, 0.07, 0.012, velvet));
      [-0.19, 0.17].forEach((y) => {
        for (let k = 0; k < 9; k++) {
          const stud = shadowed(new THREE.Mesh(studGeo, brass));
          stud.position.set(sx * 0.111, y, -0.38 + k * 0.095);
          arm.add(stud);
        }
      });
      addPart(arm, [sx * 1.11, 0.62, 0], [sx * 0.95, 0.12, 0], 0.2 + i * 0.05);
      if (sx === 1) anchor("trim", arm, [0.11, -0.19, 0.1]);
    });

    /* ground: soft contact shadow + subtle brass rings */
    const ground = new THREE.Group();
    const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.45 }));
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.receiveShadow = true;
    ground.add(shadowPlane);
    [
      [2.35, 2.37, 0.24],
      [3.4, 3.41, 0.11],
      [4.6, 4.61, 0.05],
    ].forEach(([r0, r1, op]) => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(r0, r1, 160),
        new THREE.MeshBasicMaterial({ color: 0xdcae4f, transparent: true, opacity: op, side: THREE.DoubleSide }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.002;
      ground.add(ring);
    });
    scene.add(ground);

    /* ── sizing ── */
    let W = 1;
    let H = 1;
    const resize = () => {
      W = Math.max(1, wrap.clientWidth);
      H = Math.max(1, wrap.clientHeight);
      renderer.setSize(W, H, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    /* ── input / visibility ── */
    const mouse = new THREE.Vector2();
    const mouseS = new THREE.Vector2();
    const onMove = (e: PointerEvent) => {
      mouse.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { threshold: 0 });
    io.observe(wrap);

    /* ── loop ── */
    const v = new THREE.Vector3();
    const clock = new THREE.Clock();
    let sp = 0;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const target = reduced ? 0 : progressRef.current;
      sp += (target - sp) * (1 - Math.pow(0.0015, dt));

      const eAll = clamp(smooth(0.08, 0.2, sp) - smooth(0.88, 0.97, sp));
      let legK = 0;
      parts.forEach((pt, idx) => {
        const k = smooth(0, 1, clamp((eAll - pt.s) / (1 - pt.s)));
        pt.obj.position.copy(pt.base).addScaledVector(pt.off, k);
        pt.obj.position.y += Math.sin(t * 0.9 + idx) * 0.012 * k;
        if (idx === 0) legK = k;
      });
      ground.position.y = -0.55 * legK - 0.002;

      mouseS.lerp(mouse, 0.05);
      root.rotation.y = Math.sin(t * 0.25) * 0.05 + mouseS.x * 0.07;
      root.rotation.x = mouseS.y * 0.015;
      root.updateMatrixWorld(true);

      const narrow = W / H < 0.9;
      const cam = sampleCam(sp);
      camera.fov = narrow ? 56 : 32;
      camera.aspect = W / H;
      const distScale = narrow ? 1.18 : 1;
      camera.position.set(cam.pos[0] * distScale, cam.pos[1] * distScale, cam.pos[2] * distScale);
      camera.lookAt(cam.tgt[0], cam.tgt[1], cam.tgt[2]);
      camera.setViewOffset(W, H, narrow ? 0 : -cam.shift * W, narrow ? H * 0.22 : 0, W, H);
      camera.updateMatrixWorld();

      PART_LABELS.forEach((lb, i) => {
        const el = labelRefs.current[i];
        const a = anchors[lb.id];
        if (!el || !a) return;
        a.getWorldPosition(v);
        v.project(camera);
        el.style.transform = `translate3d(${((v.x * 0.5 + 0.5) * W).toFixed(1)}px, ${((-v.y * 0.5 + 0.5) * H).toFixed(1)}px, 0)`;
      });

      cssTarget.current?.style.setProperty("--p", sp.toFixed(4));

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      const geos = new Set<THREE.BufferGeometry>();
      const mats = new Set<THREE.Material>();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) geos.add(m.geometry);
        if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => mats.add(x));
      });
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="l26-canvas-wrap" ref={wrapRef} aria-hidden="true">
      <canvas ref={canvasRef} className="l26-canvas" />
      <div className="l26-labels">
        {PART_LABELS.map((lb, i) => (
          <div
            key={lb.id}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            className={`l26-lbl s-${lb.side} ${lb.chapters.includes(chapter) ? "on" : ""}`}
          >
            <span className="l26-dot" />
            <Link href={lb.href} className="l26-card" tabIndex={lb.chapters.includes(chapter) ? 0 : -1}>
              <b>
                {lb.n} · {lb.name}
              </b>
              <small>{lb.note}</small>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

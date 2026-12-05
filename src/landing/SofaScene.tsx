import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Link } from "wouter";
import { STORY_CHAPTERS } from "./storyConfig";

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
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const _camPos = new THREE.Vector3();
const _camTgt = new THREE.Vector3();
const _targetPos = new THREE.Vector3();
const _targetTgt = new THREE.Vector3();
const _nextPos = new THREE.Vector3();
const _nextTgt = new THREE.Vector3();

const BG_VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

// Diagonal translucent green jelly-like plastic strips over black -> charcoal -> smoky white flowing gradient
const BG_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uProg;
uniform float uAspect;
uniform vec2 uMouse;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
  float t = uTime * 0.14;
  vec2 m = uMouse * 0.12;
  float scrollShift = uProg * 0.6;

  float diag = clamp(uv.x * 0.72 + uv.y * 0.55 - 0.18, 0.0, 1.0);
  float textSafe = smoothstep(0.08, 0.68, uv.x * 0.8 + uv.y * 0.35);

  vec2 flow = vec2(-t * 0.45, -t * 0.32) + m + vec2(scrollShift * 0.25, 0.0);
  float w1 = fbm(p * 1.15 + flow);
  float w2 = fbm(p * 1.85 - flow * 0.7 + vec2(w1 * 1.35, w1 * 1.35));
  float smoke = smoothstep(0.22, 0.85, diag * 0.78 + w2 * 0.45);

  vec3 pureBlack  = vec3(0.024, 0.024, 0.027);
  vec3 charcoal   = vec3(0.110, 0.114, 0.122);
  vec3 midSmoke   = vec3(0.320, 0.328, 0.338);
  vec3 smokyWhite = vec3(0.760, 0.768, 0.775);

  vec3 baseCol = mix(pureBlack, charcoal, smoothstep(0.05, 0.52, smoke));
  baseCol = mix(baseCol, midSmoke, smoothstep(0.45, 0.82, smoke) * textSafe);
  baseCol = mix(baseCol, smokyWhite, smoothstep(0.68, 0.98, smoke) * textSafe * 0.82);

  // Diagonal translucent green jelly-like plastic strips
  float wobble = sin(p.y * 1.8 - p.x * 1.2 + t * 1.3) * 0.12 + (w1 - 0.5) * 0.18;
  float stripCoord = (p.x * 0.72 - p.y * 0.69) * 2.8 + wobble + scrollShift * 1.2;
  float stripF = fract(stripCoord);
  float jellyProfile = sin(stripF * 3.14159);
  float jellySlope = cos(stripF * 3.14159);

  float stripMask = smoothstep(0.22, 0.34, jellyProfile);
  float edgeShadow = smoothstep(0.20, 0.28, jellyProfile) * (1.0 - smoothstep(0.28, 0.42, jellyProfile));

  vec2 refractP = p + vec2(jellySlope * 0.08, -jellySlope * 0.06) * stripMask;
  float rw = fbm(refractP * 1.6 + flow);
  vec3 refractedBg = mix(baseCol, smokyWhite * 0.55, rw * 0.45 * textSafe);

  vec3 jellyCore = vec3(0.09, 0.34, 0.15);
  vec3 jellyGlow = vec3(0.26, 0.72, 0.36);
  vec3 jellyBody = mix(jellyCore, jellyGlow, smoothstep(0.3, 0.95, jellyProfile)) + refractedBg * 0.45;

  float spec1 = pow(max(0.0, jellyProfile * 0.75 + jellySlope * 0.55), 18.0) * stripMask;
  float spec2 = pow(max(0.0, jellyProfile * 0.65 - jellySlope * 0.60), 28.0) * stripMask;

  vec3 col = mix(baseCol, jellyBody, stripMask * (0.45 + 0.45 * textSafe));
  col *= 1.0 - edgeShadow * 0.45;
  col += vec3(0.82, 1.0, 0.85) * spec1 * (0.45 + 0.45 * textSafe);
  col += vec3(0.55, 0.92, 0.64) * spec2 * 0.35;

  float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.022;
  col += grain;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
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
  const chapterRef = useRef(chapter);
  chapterRef.current = chapter;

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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;

    /* ── main scene ── */
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.72;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);

    scene.add(new THREE.HemisphereLight(0xf2efe4, 0x0b160d, 0.42));
    const key = new THREE.DirectionalLight(0xfff1dc, 2.5);
    key.position.set(4, 6, 3);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xd9e8dc, 0.9);
    rim.position.set(-5, 3, -4);
    scene.add(rim);

    /* ── procedural PBR textures ── */
    const textures: THREE.Texture[] = [];
    const trackTex = <T extends THREE.Texture>(t: T) => {
      textures.push(t);
      return t;
    };

    const makeFabricTextures = () => {
      const size = 512;
      const nc = document.createElement("canvas");
      const cc = document.createElement("canvas");
      const rc = document.createElement("canvas");
      nc.width = cc.width = rc.width = size;
      nc.height = cc.height = rc.height = size;
      const nctx = nc.getContext("2d")!;
      const cctx = cc.getContext("2d")!;
      const rctx = rc.getContext("2d")!;
      const nimg = nctx.createImageData(size, size);
      const cimg = cctx.createImageData(size, size);
      const rimg = rctx.createImageData(size, size);

      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const i = (y * size + x) * 4;
          // Twill / woven upholstery pattern + subtle velvet pile mottling
          const twill = Math.sin((x + y * 0.5) * 1.15) * 0.5 + Math.cos((x * 0.5 - y) * 1.15) * 0.5;
          const pile = Math.sin(x * 0.045 + Math.cos(y * 0.035) * 2.1) * Math.cos(y * 0.042);
          const grain = (((x * 73856093) ^ (y * 19349663)) & 255) / 255 - 0.5;

          // Normal map
          nimg.data[i] = clamp(128 + twill * 26 + grain * 14, 0, 255);
          nimg.data[i + 1] = clamp(128 + pile * 16 - twill * 18 + grain * 14, 0, 255);
          nimg.data[i + 2] = 242;
          nimg.data[i + 3] = 255;

          // Rich emerald-velvet albedo variation
          const shade = 1.0 + pile * 0.1 + twill * 0.05 + grain * 0.04;
          cimg.data[i] = clamp(28 * shade, 0, 255);
          cimg.data[i + 1] = clamp(74 * shade, 0, 255);
          cimg.data[i + 2] = clamp(43 * shade, 0, 255);
          cimg.data[i + 3] = 255;

          // Roughness variation (matte weave vs soft sheen pile)
          const rVal = clamp(185 + twill * 22 - pile * 18 + grain * 12, 120, 245);
          rimg.data[i] = rVal;
          rimg.data[i + 1] = rVal;
          rimg.data[i + 2] = rVal;
          rimg.data[i + 3] = 255;
        }
      }
      nctx.putImageData(nimg, 0, 0);
      cctx.putImageData(cimg, 0, 0);
      rctx.putImageData(rimg, 0, 0);

      const nTex = trackTex(new THREE.CanvasTexture(nc));
      const cTex = trackTex(new THREE.CanvasTexture(cc));
      const rTex = trackTex(new THREE.CanvasTexture(rc));
      [nTex, cTex, rTex].forEach((tx) => {
        tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
        tx.repeat.set(9, 9);
      });
      cTex.colorSpace = THREE.SRGBColorSpace;
      return { nTex, cTex, rTex };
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

    const { nTex: fabricNormal, cTex: fabricMap, rTex: fabricRough } = makeFabricTextures();
    const woodMap = makeWoodTex();
    const brushedMap = makeBrushedTex();

    /* ── materials ── */
    const velvet = new THREE.MeshPhysicalMaterial({
      map: fabricMap,
      roughnessMap: fabricRough,
      roughness: 0.86,
      normalMap: fabricNormal,
      normalScale: new THREE.Vector2(0.55, 0.55),
      sheen: 0.7,
      sheenColor: new THREE.Color(0x5da373),
      sheenRoughness: 0.52,
    });
    const brass = new THREE.MeshStandardMaterial({
      color: 0xa6833c,
      metalness: 0.9,
      roughness: 0.34,
      roughnessMap: brushedMap,
    });
    const timber = new THREE.MeshStandardMaterial({
      map: woodMap,
      color: 0x8c6d53,
      roughness: 0.62,
    });
    const steel = new THREE.MeshStandardMaterial({
      color: 0x9ea4ab,
      metalness: 0.88,
      roughness: 0.32,
      roughnessMap: brushedMap,
    });
    const darkRubber = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.88 });
    const zipTape = new THREE.MeshStandardMaterial({ color: 0x0e2215, roughness: 0.88 });
    const thread = new THREE.MeshStandardMaterial({ color: 0x143620, roughness: 0.72 });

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
    const cushionBox = (
      w: number,
      h: number,
      d: number,
      r: number,
      crown: number,
      mat: THREE.Material,
      tufts: [number, number][] = [],
    ) => {
      const geo = new RoundedBoxGeometry(w, h, d, 10, r);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const nx = x / (w * 0.5);
        const nz = z / (d * 0.5);
        const bulge = Math.max(0, 1 - nx * nx * 0.72) * Math.max(0, 1 - nz * nz * 0.72);
        if (y > 0) {
          let dy = bulge * crown;
          for (const [tx, tz] of tufts) {
            const d2 = (x - tx) * (x - tx) + (z - tz) * (z - tz);
            dy -= Math.exp(-d2 * 95) * 0.022;
          }
          pos.setY(i, y + dy);
        }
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
    const apron = cushionBox(2.02, 0.16, 0.82, 0.018, 0.0, velvet);
    addPart(apron, [0, 0.305, 0], [0, -0.22, 0.45], 0.06);

    /* seat cushions with tailored tufting dimples & buttons */
    const tuftGeo = new THREE.SphereGeometry(0.013, 14, 8);
    tuftGeo.scale(1, 0.4, 1);
    const seatTufts: [number, number][] = [
      [-0.2, 0.02],
      [0.2, 0.02],
    ];
    [-1, 1].forEach((sx, i) => {
      const seat = new THREE.Group();
      seat.add(cushionBox(0.95, 0.18, 0.78, 0.028, 0.018, velvet, seatTufts));
      const pp = piping(0.91, 0.74, 0.003);
      pp.position.y = 0.088;
      seat.add(pp);
      const pb = piping(0.91, 0.74, 0.003);
      pb.position.y = -0.088;
      seat.add(pb);
      seatTufts.forEach(([tx, tz]) => {
        const btn = shadowed(new THREE.Mesh(tuftGeo, velvet));
        btn.position.set(tx, 0.086, tz);
        seat.add(btn);
      });
      addPart(seat, [sx * 0.48, 0.475, 0.04], [sx * 0.14, 1.15, 0.2], 0 + i * 0.05);
      if (sx === 1) anchor("seat", seat, [0.1, 0.1, 0.25]);
    });

    /* back cushions */
    [-1, 1].forEach((sx, i) => {
      const back = new THREE.Group();
      back.add(cushionBox(0.95, 0.48, 0.17, 0.032, 0.014, velvet));
      back.rotation.x = -0.16;
      addPart(back, [sx * 0.48, 0.71, -0.25], [sx * 0.14, 1.25, -0.2], 0.12 + i * 0.05);
    });

    /* back shell + zip tape + slider pull */
    const shell = new THREE.Group();
    shell.add(cushionBox(2.0, 0.6, 0.14, 0.024, 0.004, velvet));
    const tape = plainBox(0.96, 0.026, 0.004, zipTape);
    tape.position.set(0.3, 0.2, -0.071);
    shell.add(tape);
    const zip = plainBox(0.9, 0.005, 0.005, brass);
    zip.position.set(0.3, 0.2, -0.073);
    shell.add(zip);
    for (let k = 0; k < 26; k++) {
      const tooth = plainBox(0.006, 0.01, 0.006, steel);
      tooth.position.set(-0.15 + k * 0.0345, 0.2, -0.073);
      shell.add(tooth);
    }
    const slider = plainBox(0.022, 0.015, 0.012, brass);
    slider.position.set(0.75, 0.2, -0.076);
    const pullTab = plainBox(0.009, 0.024, 0.004, brass);
    pullTab.position.set(0.75, 0.184, -0.08);
    shell.add(slider, pullTab);
    addPart(shell, [0, 0.66, -0.43], [0, 0.3, -0.85], 0.22);
    anchor("back", shell, [-0.55, 0.12, -0.09]);

    /* tailored track arms + subtle antique-brass tacks */
    const studGeo = new THREE.SphereGeometry(0.0075, 12, 8);
    studGeo.scale(0.4, 1, 1);
    [-1, 1].forEach((sx, i) => {
      const arm = new THREE.Group();
      arm.add(cushionBox(0.16, 0.54, 0.9, 0.026, 0.006, velvet));
      [-0.17, 0.19].forEach((y) => {
        for (let k = 0; k < 9; k++) {
          const stud = shadowed(new THREE.Mesh(studGeo, brass));
          stud.position.set(sx * 0.081, y, -0.36 + k * 0.09);
          arm.add(stud);
        }
      });
      addPart(arm, [sx * 1.07, 0.49, 0], [sx * 0.95, 0.12, 0], 0.2 + i * 0.05);
      if (sx === 1) anchor("trim", arm, [0.08, -0.17, 0.1]);
    });

    /* ground: baked soft contact shadow (zero shadow-map pass overhead) */
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext("2d")!;
    const sgrad = sctx.createRadialGradient(128, 64, 12, 128, 64, 120);
    sgrad.addColorStop(0, "rgba(0, 0, 0, 0.48)");
    sgrad.addColorStop(0.6, "rgba(0, 0, 0, 0.18)");
    sgrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 256, 128);
    const shadowTex = trackTex(new THREE.CanvasTexture(shadowCanvas));
    const ground = new THREE.Group();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 1.9),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    ground.add(shadowPlane);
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

    /* ── loop (threshold-driven uniform speed transitions) ── */
    const v = new THREE.Vector3();
    const clock = new THREE.Clock();
    const initCam = STORY_CHAPTERS[0].camera;
    _camPos.set(...initCam.pos);
    _camTgt.set(...initCam.tgt);
    let curShift = initCam.shift;
    let eCur = 0;
    let sp = 0;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const alpha = 1 - Math.exp(-6.5 * dt);

      const chIdx = reduced ? 0 : chapterRef.current;
      const chCfg = STORY_CHAPTERS[chIdx] ?? STORY_CHAPTERS[0];
      const nextCfg = STORY_CHAPTERS[Math.min(STORY_CHAPTERS.length - 1, chIdx + 1)];
      const curThresh = chCfg.threshold;
      const nextThresh = chIdx < STORY_CHAPTERS.length - 1 ? nextCfg.threshold : 1;
      const localT = clamp((sp - curThresh) / Math.max(0.001, nextThresh - curThresh));

      // Blend chapter pose with subtle continuous intra-chapter drift so every pixel of scroll gives immediate feedback
      const drift = localT * 0.16;
      const eTarget = chCfg.exploded ? 1 : chIdx === 0 ? clamp(localT * 0.35) : 0;
      eCur += (eTarget - eCur) * alpha;
      sp += ((reduced ? 0 : progressRef.current) - sp) * (1 - Math.exp(-12 * dt));

      let legK = 0;
      parts.forEach((pt, idx) => {
        const k = smooth(0, 1, clamp((eCur - pt.s) / (1 - pt.s)));
        pt.obj.position.copy(pt.base).addScaledVector(pt.off, k);
        if (idx === 0) legK = k;
      });
      ground.position.y = -0.55 * legK - 0.002;
      shadowPlane.material.opacity = 1 - eCur * 0.45;

      mouseS.lerp(mouse, 0.05);
      root.rotation.y = Math.sin(t * 0.25) * 0.04 + mouseS.x * 0.06 + (sp - curThresh) * 0.35;
      root.rotation.x = mouseS.y * 0.015;
      root.updateMatrixWorld(true);

      _nextPos.set(...nextCfg.camera.pos);
      _nextTgt.set(...nextCfg.camera.tgt);
      _targetPos.set(...chCfg.camera.pos).lerp(_nextPos, drift);
      _targetTgt.set(...chCfg.camera.tgt).lerp(_nextTgt, drift);
      _camPos.lerp(_targetPos, alpha);
      _camTgt.lerp(_targetTgt, alpha);
      const targetShift = chCfg.camera.shift + (nextCfg.camera.shift - chCfg.camera.shift) * drift;
      curShift += (targetShift - curShift) * alpha;

      const narrow = W / H < 0.9;
      camera.fov = narrow ? 56 : 32;
      camera.aspect = W / H;
      const distScale = narrow ? 1.18 : 1;
      camera.position.set(_camPos.x * distScale, _camPos.y * distScale, _camPos.z * distScale);
      camera.lookAt(_camTgt.x, _camTgt.y, _camTgt.z);
      camera.setViewOffset(W, H, narrow ? 0 : -curShift * W, narrow ? H * 0.13 : 0, W, H);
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

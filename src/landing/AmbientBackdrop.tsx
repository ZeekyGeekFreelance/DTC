import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Smooth organic silk/light-caustic mesh on warm cream with subtle paper grain.
const FRAG = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
uniform vec2 uMouse;
uniform float uProg;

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
  float t = uTime * 0.12;

  // Gentle mouse & scroll drift
  vec2 m = uMouse * 0.14;
  float scrollShift = uProg * 0.6;

  vec2 q = vec2(
    fbm(p * 1.15 + vec2(t, scrollShift * 0.4)),
    fbm(p * 1.15 + vec2(-t * 0.8, 2.3) + m)
  );
  float f = fbm(p * 1.35 + q * 1.4 + vec2(0.0, t * 0.5));

  // Bold diagonal translucent green jelly-like plastic strips over black -> charcoal -> smoky white gradient
  float diag = clamp(uv.x * 0.72 + uv.y * 0.55 - 0.18, 0.0, 1.0);
  float textSafe = smoothstep(0.08, 0.68, uv.x * 0.8 + uv.y * 0.35);

  // Flowing smoky FBM drift along the diagonal
  vec2 flow = vec2(-t * 0.45, -t * 0.32) + m * 0.12 + vec2(scrollShift * 0.25, 0.0);
  float w1 = fbm(p * 1.15 + flow);
  float w2 = fbm(p * 1.85 - flow * 0.7 + vec2(w1 * 1.35));
  float smoke = smoothstep(0.22, 0.85, diag * 0.78 + w2 * 0.45);

  vec3 pureBlack  = vec3(0.024, 0.024, 0.027);
  vec3 charcoal   = vec3(0.110, 0.114, 0.122);
  vec3 midSmoke   = vec3(0.320, 0.328, 0.338);
  vec3 smokyWhite = vec3(0.760, 0.768, 0.775);

  vec3 baseCol = mix(pureBlack, charcoal, smoothstep(0.05, 0.52, smoke));
  baseCol = mix(baseCol, midSmoke, smoothstep(0.45, 0.82, smoke) * textSafe);
  baseCol = mix(baseCol, smokyWhite, smoothstep(0.68, 0.98, smoke) * textSafe * 0.82);

  // Wide diagonal jelly strips with organic wobble
  float wobble = sin(p.y * 1.8 - p.x * 1.2 + t * 1.3) * 0.12 + (w1 - 0.5) * 0.18;
  float stripCoord = (p.x * 0.72 - p.y * 0.69) * 2.8 + wobble + scrollShift * 1.2;
  float stripF = fract(stripCoord);
  float jellyProfile = sin(stripF * 3.14159);
  float jellySlope = cos(stripF * 3.14159);

  // Distinct rounded jelly bars with clean dark gaps
  float stripMask = smoothstep(0.22, 0.34, jellyProfile);
  float edgeShadow = smoothstep(0.20, 0.28, jellyProfile) * (1.0 - smoothstep(0.28, 0.42, jellyProfile));

  // Refracted smoky background inside each jelly strip
  vec2 refractP = p + vec2(jellySlope * 0.08, -jellySlope * 0.06) * stripMask;
  float rw = fbm(refractP * 1.6 + flow);
  vec3 refractedBg = mix(baseCol, smokyWhite * 0.55, rw * 0.45 * textSafe);

  // Vibrant translucent emerald jelly tint + glossy plastic specular
  vec3 jellyCore = vec3(0.09, 0.34, 0.15);
  vec3 jellyGlow = vec3(0.26, 0.72, 0.36);
  vec3 jellyBody = mix(jellyCore, jellyGlow, smoothstep(0.3, 0.95, jellyProfile)) + refractedBg * 0.45;

  float spec1 = pow(max(0.0, jellyProfile * 0.75 + jellySlope * 0.55), 18.0) * stripMask;
  float spec2 = pow(max(0.0, jellyProfile * 0.65 - jellySlope * 0.60), 28.0) * stripMask;

  vec3 col = mix(baseCol, jellyBody, stripMask * (0.45 + 0.45 * textSafe));
  col *= 1.0 - edgeShadow * 0.45;
  col += vec3(0.82, 1.0, 0.85) * spec1 * (0.45 + 0.45 * textSafe);
  col += vec3(0.55, 0.92, 0.64) * spec2 * 0.35;

  // Fine film grain
  float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.022;
  col += grain;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function AmbientBackdrop({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "uTime");
    const uAspect = gl.getUniformLocation(prog, "uAspect");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uProg = gl.getUniformLocation(prog, "uProg");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform1f(uAspect, w / h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let mx = 0;
    let my = 0;
    let smx = 0;
    let smy = 0;
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      if (!reduced) raf = requestAnimationFrame(tick);
      smx += (mx - smx) * 0.05;
      smy += (my - smy) * 0.05;
      gl.uniform1f(uTime, reduced ? 0 : (now - start) * 0.001);
      gl.uniform2f(uMouse, smx, smy);
      gl.uniform1f(uProg, progressRef.current);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [progressRef]);

  return <canvas ref={canvasRef} className="l26-unicorn" aria-hidden="true" />;
}

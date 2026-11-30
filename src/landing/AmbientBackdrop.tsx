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

  // Sleek dark obsidian-charcoal studio gradient with subtle localized spotlight
  vec3 bgDark = vec3(0.035, 0.037, 0.041);     // #09090b
  vec3 bgMid = vec3(0.067, 0.075, 0.082);      // #111315
  vec3 spotLight = vec3(0.110, 0.135, 0.125);  // subtle cool-emerald studio fill

  float grad = smoothstep(-0.6, 0.8, p.y * 0.6 + p.x * 0.25);
  vec3 col = mix(bgDark, bgMid, grad);

  // Soft studio spotlight behind the sofa
  float spot = exp(-length((p - vec2(0.18, 0.12) - m * 0.25) * vec2(0.85, 1.15)) * 1.45);
  col = mix(col, spotLight, spot * (0.65 + 0.2 * sin(t + f * 2.0)));

  // Subtle ambient vignette
  float vig = smoothstep(1.5, 0.35, length(p * vec2(0.75, 1.0)));
  col *= mix(0.72, 1.0, vig);

  // Ultra-fine film grain
  float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.018;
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

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const IMAGES = [
  "/journey/discover.jpg",
  "/journey/architect.jpg",
  "/journey/build.jpg",
  "/journey/scale.jpg",
];

// Shared vertex logic: particles fly from a scattered start to their
// image position (uProgress 0→1), then drift gently.
const VERT = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  attribute vec3 aScatter;
  attribute vec3 aColor;
  attribute float aRand;
  varying vec3 vColor;
  void main() {
    vColor = aColor;
    float p = clamp(uProgress, 0.0, 1.0);
    p = p * p * (3.0 - 2.0 * p);
    vec3 pos = mix(aScatter, position, p);
    float d = 0.022 * (1.0 - p * 0.8);
    pos.x += sin(uTime * 0.6 + aRand * 6.2831) * d;
    pos.y += cos(uTime * 0.55 + aRand * 6.2831) * d;
    pos.z += sin(uTime * 0.5 + aRand * 3.1415) * d * 1.5;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (34.0 / -mv.z);
  }
`;
const POINT_FRAG = /* glsl */ `
  precision mediump float;
  varying vec3 vColor;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float r = length(uv);
    if (r > 0.5) discard;
    // Tighter falloff → crisper dots that resolve fine detail.
    float a = smoothstep(0.5, 0.42, r);
    gl_FragColor = vec4(vColor, a);
  }
`;
const LINE_FRAG = /* glsl */ `
  precision mediump float;
  varying vec3 vColor;
  void main() { gl_FragColor = vec4(vColor, 0.09); }
`;

type Sampled = {
  pPos: Float32Array; pScatter: Float32Array; pColor: Float32Array; pRand: Float32Array;
  lPos: Float32Array; lScatter: Float32Array; lColor: Float32Array; lRand: Float32Array;
};

function useImageNetwork(url: string): Sampled | null {
  const [data, setData] = useState<Sampled | null>(null);
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.src = url;
    img.onload = () => {
      const cw = 460;
      const ch = Math.max(1, Math.round((cw * img.height) / img.width));
      const cv = document.createElement("canvas");
      cv.width = cw; cv.height = ch;
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, cw, ch);
      const px = ctx.getImageData(0, 0, cw, ch).data;

      const step = 3;
      const W = 9.2, H = (W * ch) / cw;
      const gw = Math.ceil(cw / step);
      const gh = Math.ceil(ch / step);
      type Cell = { pos: [number, number, number]; col: [number, number, number]; scat: [number, number, number]; rand: number };
      const cells = new Map<number, Cell>();

      const pPos: number[] = [], pScatter: number[] = [], pColor: number[] = [], pRand: number[] = [];
      for (let gy = 0; gy < gh; gy++) {
        for (let gx = 0; gx < gw; gx++) {
          const x = gx * step, y = gy * step;
          const i = (y * cw + x) * 4;
          const r = px[i] / 255, g = px[i + 1] / 255, b = px[i + 2] / 255, a = px[i + 3] / 255;
          if (a < 0.3) continue;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          if (lum < 0.09) continue;
          const boost = 1.28;
          const pos: [number, number, number] = [(x / cw - 0.5) * W, -(y / ch - 0.5) * H, 0];
          const scat: [number, number, number] = [(Math.random() - 0.5) * 15, (Math.random() - 0.5) * 11, (Math.random() - 0.5) * 7];
          const col: [number, number, number] = [Math.min(1, r * boost), Math.min(1, g * boost), Math.min(1, b * boost)];
          const rand = Math.random();
          cells.set(gy * gw + gx, { pos, col, scat, rand });
          pPos.push(...pos); pScatter.push(...scat); pColor.push(...col); pRand.push(rand);
        }
      }

      // Connect each node to its right and down neighbour → network map.
      const lPos: number[] = [], lScatter: number[] = [], lColor: number[] = [], lRand: number[] = [];
      const link = (a: Cell, b: Cell) => {
        lPos.push(...a.pos, ...b.pos);
        lScatter.push(...a.scat, ...b.scat);
        lColor.push(...a.col, ...b.col);
        lRand.push(a.rand, b.rand);
      };
      for (let gy = 0; gy < gh; gy++) {
        for (let gx = 0; gx < gw; gx++) {
          const c = cells.get(gy * gw + gx);
          if (!c) continue;
          const right = cells.get(gy * gw + gx + 1);
          const down = cells.get((gy + 1) * gw + gx);
          if (right) link(c, right);
          if (down) link(c, down);
        }
      }

      if (cancelled) return;
      setData({
        pPos: new Float32Array(pPos), pScatter: new Float32Array(pScatter), pColor: new Float32Array(pColor), pRand: new Float32Array(pRand),
        lPos: new Float32Array(lPos), lScatter: new Float32Array(lScatter), lColor: new Float32Array(lColor), lRand: new Float32Array(lRand),
      });
    };
    return () => { cancelled = true; };
  }, [url]);
  return data;
}

function Network({ url }: { url: string }) {
  const data = useImageNetwork(url);
  const pMat = useRef<THREE.ShaderMaterial>(null);
  const lMat = useRef<THREE.ShaderMaterial>(null);
  const grp = useRef<THREE.Group>(null);
  const t = useRef(0);
  const { pointer } = useThree();

  const pointsGeo = useMemo(() => {
    if (!data) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(data.pPos, 3));
    g.setAttribute("aScatter", new THREE.BufferAttribute(data.pScatter, 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(data.pColor, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(data.pRand, 1));
    return g;
  }, [data]);

  const linesGeo = useMemo(() => {
    if (!data) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(data.lPos, 3));
    g.setAttribute("aScatter", new THREE.BufferAttribute(data.lScatter, 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(data.lColor, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(data.lRand, 1));
    return g;
  }, [data]);

  const pUniforms = useMemo(() => ({ uProgress: { value: 0 }, uTime: { value: 0 }, uSize: { value: 0.92 } }), []);
  const lUniforms = useMemo(() => ({ uProgress: { value: 0 }, uTime: { value: 0 }, uSize: { value: 0.7 } }), []);

  useFrame((s, dt) => {
    t.current = Math.min(1, t.current + dt * 0.5);
    const time = s.clock.elapsedTime;
    if (pMat.current) { pMat.current.uniforms.uTime.value = time; pMat.current.uniforms.uProgress.value = t.current; }
    if (lMat.current) { lMat.current.uniforms.uTime.value = time; lMat.current.uniforms.uProgress.value = t.current; }
    if (grp.current) {
      grp.current.rotation.y = Math.sin(time * 0.1) * 0.16 + pointer.x * 0.22;
      grp.current.rotation.x = pointer.y * -0.13;
    }
  });

  if (!pointsGeo || !linesGeo) return null;
  return (
    <group ref={grp}>
      <lineSegments geometry={linesGeo}>
        <shaderMaterial ref={lMat} uniforms={lUniforms} vertexShader={VERT} fragmentShader={LINE_FRAG} transparent depthWrite={false} blending={THREE.NormalBlending} />
      </lineSegments>
      <points geometry={pointsGeo}>
        <shaderMaterial ref={pMat} uniforms={pUniforms} vertexShader={VERT} fragmentShader={POINT_FRAG} transparent depthWrite={false} blending={THREE.NormalBlending} />
      </points>
    </group>
  );
}

export default function JourneyScene({ stage }: { stage: number }) {
  const url = IMAGES[stage] ?? IMAGES[0];
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Network key={url} url={url} />
    </Canvas>
  );
}

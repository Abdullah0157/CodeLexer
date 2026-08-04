"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Lexer Field, a particle cloud that starts as scattered "raw source"
 * and crystallizes into a structured lattice as the visitor arrives.
 * The whole transition runs on the GPU (one shader, one draw call).
 * Rendered only behind a capability gate (see HeroCanvas).
 */

const vertexShader = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  attribute vec3 aScatter;
  attribute vec3 aTarget;
  attribute float aRand;
  varying float vRand;

  void main() {
    vRand = aRand;
    float p = clamp(uProgress, 0.0, 1.0);
    p = p * p * (3.0 - 2.0 * p);              // smoothstep ease
    vec3 pos = mix(aScatter, aTarget, p);

    // subtle living drift, stronger while still scattered
    float d = 0.08 * (1.0 - p * 0.55);
    pos.x += sin(uTime * 0.6 + aRand * 6.2831) * d;
    pos.y += cos(uTime * 0.5 + aRand * 6.2831) * d;
    pos.z += sin(uTime * 0.4 + aRand * 3.1415) * d;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.6 + aRand * 1.4) * (34.0 / -mv.z);
  }
`;

const fragmentShader = /* glsl */ `
  precision mediump float;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vRand;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, dist);
    vec3 col = mix(uColorA, uColorB, vRand);
    gl_FragColor = vec4(col, alpha * 0.85);
  }
`;

function isLightTheme() {
  if (typeof document === "undefined") return false;
  const t = document.documentElement.getAttribute("data-theme");
  if (t === "light") return true;
  if (t === "dark") return false;
  return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: light)").matches;
}

function Particles({ count, light }: { count: number; light: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const groupRef = useRef<THREE.Points>(null);
  const start = useRef<number | null>(null);
  const { gl } = useThree();

  // Drag-to-rotate with momentum (like the globe).
  const rot = useRef({ x: 0, y: 0 });
  const vel = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);

  useEffect(() => {
    const el = gl.domElement;
    let lastX = 0, lastY = 0;
    // Start a drag anywhere inside the hero, except over buttons / links / inputs.
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return; // let touch scroll the page
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, select, label, [role=button], [role=link]")) return;
      const r = el.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      dragging.current = true;
      lastX = e.clientX; lastY = e.clientY;
      vel.current.x = 0; vel.current.y = 0;
      el.style.cursor = "grabbing";
      e.preventDefault();
    };
    const move = (e: PointerEvent) => {
      if (!dragging.current) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      rot.current.y += dx * 0.006;
      rot.current.x += dy * 0.006;
      vel.current.y = dx * 0.006;
      vel.current.x = dy * 0.006;
    };
    const up = () => { dragging.current = false; el.style.cursor = "grab"; };
    el.style.cursor = "grab";
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [gl]);

  const { geometry, uniforms } = useMemo(() => {
    const scatter = new Float32Array(count * 3);
    const target = new Float32Array(count * 3);
    const rand = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // scattered: random inside a wide box ("raw source")
      scatter[i * 3] = (Math.random() - 0.5) * 12;
      scatter[i * 3 + 1] = (Math.random() - 0.5) * 12;
      scatter[i * 3 + 2] = (Math.random() - 0.5) * 12;

      // target: even fibonacci-sphere shell + slight radial jitter ("structure")
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 3.2 + (Math.random() - 0.5) * 0.5;
      target[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      target[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * r;
      target[i * 3 + 2] = Math.cos(phi) * r;

      rand[i] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    // position is required by three; we drive real position in the shader
    geo.setAttribute("position", new THREE.BufferAttribute(target.slice(), 3));
    geo.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
    geo.setAttribute("aTarget", new THREE.BufferAttribute(target, 3));
    geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));

    const u = {
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: light ? 1.7 : 1.5 },
      // On white (light theme) additive blending washes out, so we use
      // normal blending with deeper, saturated colours that read on white.
      // Both ends stay in the purple family (no magenta).
      uColorA: { value: new THREE.Color(light ? "#7C5FE8" : "#A98BFF") },
      uColorB: { value: new THREE.Color(light ? "#4B34C2" : "#6E56F0") },
    };
    return { geometry: geo, uniforms: u };
  }, [count, light]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (start.current === null) start.current = t;
    const elapsed = t - start.current;

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uProgress.value = Math.min(elapsed / 2.6, 1);
    }
    const g = groupRef.current;
    if (g) {
      if (!dragging.current) {
        // momentum decay + a slow idle spin when released
        vel.current.y *= 0.94;
        vel.current.x *= 0.94;
        rot.current.y += vel.current.y + 0.0016;
        rot.current.x += vel.current.x;
        rot.current.x = Math.max(-0.7, Math.min(0.7, rot.current.x));
      }
      g.rotation.y = rot.current.y;
      g.rotation.x = rot.current.x;
    }
  });

  return (
    <points ref={groupRef} geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={light ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function LexerField({ count = 3200 }: { count?: number }) {
  const light = isLightTheme();
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "auto", cursor: "grab", touchAction: "pan-y" }}
    >
      <Particles count={count} light={light} />
    </Canvas>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import GlobeBase from "react-globe.gl";
import * as THREE from "three";

// react-globe.gl's shipped types omit several valid props
// (pointThreeObject, ref forwarding, etc.). Cast to keep the full
// runtime API available.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Globe = GlobeBase as any;
import { marketsGeo } from "@/content/site";
import { globeArcs } from "@/content/globalReach";
import { useMotion } from "@/components/motion/MotionProvider";

/** Premium marker: a glowing violet orb with a soft halo (occludes
 *  correctly because it's a real 3D object in the scene). */
function makeMarker() {
  const grp = new THREE.Group();
  const color = new THREE.Color("#8B7CFF");
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(1.5, 20, 20),
    new THREE.MeshBasicMaterial({ color })
  );
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(3.4, 20, 20),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.15, depthWrite: false })
  );
  const halo2 = new THREE.Mesh(
    new THREE.SphereGeometry(2.3, 20, 20),
    new THREE.MeshBasicMaterial({ color: new THREE.Color("#E07CC8"), transparent: true, opacity: 0.28, depthWrite: false })
  );
  grp.add(halo, halo2, core);
  return grp;
}

/**
 * InteractiveGlobe, a colourful, draggable globe (react-globe.gl).
 * The ten markets are geo-anchored points that rotate WITH the globe,
 * pulse, and show the country name on hover. Auto-rotates; the visitor
 * can grab and spin it. Dynamically imported (ssr:false) and mounted
 * only when the section is in view (see GlobeStage).
 */
export default function InteractiveGlobe() {
  const globeRef = useRef<any>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(0);
  const { reducedMotion } = useMotion();

  // Size the canvas to its square container.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => setSize(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Configure controls once the globe instance exists.
  useEffect(() => {
    const g = globeRef.current;
    if (!g || !size) return;
    const c = g.controls();
    c.autoRotate = !reducedMotion;
    c.autoRotateSpeed = 0.45;
    // Free spin in any direction, with momentum after you let go.
    // Set props for whichever control type globe.gl uses (Trackball/Orbit).
    if ("staticMoving" in c) {
      c.staticMoving = false;          // TrackballControls → inertia
      c.dynamicDampingFactor = 0.12;
      c.rotateSpeed = 2.4;
      c.noZoom = true;
      c.noPan = true;
    } else {
      c.enableDamping = true;          // OrbitControls → inertia
      c.dampingFactor = 0.12;
      c.rotateSpeed = 0.9;
      c.enableZoom = false;
      c.enablePan = false;
      if ("minPolarAngle" in c) { c.minPolarAngle = 0; c.maxPolarAngle = Math.PI; } // full vertical
    }
    g.pointOfView({ lat: 24, lng: 12, altitude: 2.2 }, 0);
  }, [size, reducedMotion]);

  // Fly to a country when its list item is clicked.
  useEffect(() => {
    let resume = 0;
    const onFocus = (e: Event) => {
      const g = globeRef.current;
      if (!g) return;
      const { lat, lng } = (e as CustomEvent).detail as { lat: number; lng: number };
      const c = g.controls();
      if (c) c.autoRotate = false;
      g.pointOfView({ lat, lng, altitude: 1.45 }, 1100);
      window.clearTimeout(resume);
      resume = window.setTimeout(() => {
        if (globeRef.current && !reducedMotion) globeRef.current.controls().autoRotate = true;
      }, 5000);
    };
    window.addEventListener("cl-focus-market", onFocus);
    return () => { window.removeEventListener("cl-focus-market", onFocus); window.clearTimeout(resume); };
  }, [reducedMotion]);

  const points = useMemo(() => marketsGeo, []);

  const pointLabel = (d: object) => {
    const m = d as { name: string };
    return `<div style="font-family:ui-monospace,monospace;font-size:12px;padding:4px 9px;border-radius:8px;background:#0C0E13;color:#EEF1F6;border:1px solid rgba(255,255,255,.16);white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,.5)">${m.name}</div>`;
  };

  return (
    <div ref={wrapRef} className="relative mx-auto aspect-square w-full max-w-[820px] cursor-grab active:cursor-grabbing">
      {size > 0 ? (
        <Globe
          ref={globeRef}
          width={size}
          height={size}
          backgroundColor="rgba(0,0,0,0)"
          globeImageUrl="/globe/earth-blue-marble.jpg"
          bumpImageUrl="/globe/earth-topology.png"
          showAtmosphere
          atmosphereColor="#8B7CFF"
          atmosphereAltitude={0.2}
          arcsData={reducedMotion ? [] : globeArcs}
          arcStartLat="startLat"
          arcStartLng="startLng"
          arcEndLat="endLat"
          arcEndLng="endLng"
          arcColor={() => ["rgba(139,124,255,0)", "rgba(167,139,250,0.95)", "rgba(139,124,255,0)"]}
          arcDashLength={0.4}
          arcDashGap={2}
          arcDashInitialGap={() => Math.random() * 4}
          arcDashAnimateTime={2400}
          arcStroke={0.5}
          arcAltitudeAutoScale={0.42}
          pointsData={points}
          pointLat="lat"
          pointLng="lng"
          pointAltitude={0.02}
          pointLabel={pointLabel}
          pointThreeObject={makeMarker}
          pointThreeObjectExtend={false}
          // Always-on country names (3D text, occludes behind the globe).
          labelsData={points}
          labelLat="lat"
          labelLng="lng"
          labelText={(d: object) => (d as { name: string }).name}
          labelSize={0.85}
          labelDotRadius={0}
          labelIncludeDot={false}
          labelColor={() => "rgba(238,241,246,0.92)"}
          labelResolution={2}
          labelAltitude={0.025}
          ringsData={reducedMotion ? [] : points}
          ringLat="lat"
          ringLng="lng"
          ringColor={() => (t: number) => `rgba(139,124,255,${1 - t})`}
          ringMaxRadius={2.6}
          ringPropagationSpeed={1.4}
          ringRepeatPeriod={1600}
        />
      ) : null}
    </div>
  );
}

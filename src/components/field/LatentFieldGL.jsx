/* eslint-disable react/no-unknown-property -- R3F elements take three.js props */
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  buildField,
  cameraAt,
  CLUSTER_CENTRES,
  FIELD_COLOURS,
  project,
  smoothstep,
} from "./fieldModel";

const vertexShader = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 aCluster;
  attribute float aNear;
  attribute float aHot;
  attribute float aSeed;
  varying float vGold;
  varying float vAlpha;

  void main() {
    // Each point settles at its own moment, so the field resolves gradually
    float start = aSeed * 0.4;
    float p = smoothstep(start, start + 0.6, uProgress);
    vec3 pos = mix(position, aCluster, p);

    // Slow drift, strongest while diffuse
    float drift = mix(0.18, 0.04, p);
    pos.x += sin(uTime * 0.21 + aSeed * 40.0) * drift;
    pos.y += cos(uTime * 0.17 + aSeed * 27.0) * drift;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = uSize * mix(0.8, 1.25, aNear * p) * (1.0 + aHot * (1.0 - p) * 0.8);
    gl_PointSize = size * uPixelRatio * (24.0 / -mv.z);

    vGold = mix(aHot, aNear * aNear, p);
    vAlpha = mix(0.55, mix(0.25, 0.95, aNear), p);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uViolet;
  uniform vec3 uLavender;
  uniform vec3 uGold;
  varying float vGold;
  varying float vAlpha;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.15, d);
    vec3 base = mix(uViolet, uLavender, 0.35);
    vec3 col = mix(base, uGold, vGold);
    gl_FragColor = vec4(col, soft * vAlpha);
  }
`;

function Points({ state, count, labelRefs }) {
  const material = useRef();
  const { camera, size, gl } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const eased = useRef({ x: 0, y: 0, progress: 0 });

  const geometry = useMemo(() => {
    const f = buildField(count);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(f.diffuse, 3));
    g.setAttribute("aCluster", new THREE.BufferAttribute(f.cluster, 3));
    g.setAttribute("aNear", new THREE.BufferAttribute(f.near, 1));
    g.setAttribute("aHot", new THREE.BufferAttribute(f.hot, 1));
    g.setAttribute("aSeed", new THREE.BufferAttribute(f.seed, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 30);
    return g;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: count > 2000 ? 2.6 : 3.2 },
      uPixelRatio: { value: gl.getPixelRatio() },
      uViolet: { value: new THREE.Color(...FIELD_COLOURS.violet) },
      uLavender: { value: new THREE.Color(...FIELD_COLOURS.lavender) },
      uGold: { value: new THREE.Color(...FIELD_COLOURS.gold) },
    }),
    [count, gl]
  );

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    const e = eased.current;
    const k = 1 - Math.pow(0.001, delta); // frame-rate independent easing
    e.x += (pointer.current.x - e.x) * k * 0.5;
    e.y += (pointer.current.y - e.y) * k * 0.5;
    e.progress += (state.current.progress - e.progress) * Math.min(1, k * 2.5);

    const cam = cameraAt(e.progress, e);
    camera.position.set(cam.x, cam.y, cam.z);
    camera.lookAt(cam.x * 0.6, 0, 0);
    camera.updateMatrixWorld();

    uniforms.uProgress.value = e.progress;
    uniforms.uTime.value += delta;

    // Keep the DOM labels pinned to their clusters
    if (labelRefs?.current) {
      const v = new THREE.Vector3();
      const labelAlpha = smoothstep(0.7, 0.95, e.progress);
      CLUSTER_CENTRES.forEach((c, i) => {
        const el = labelRefs.current[i];
        if (!el) return;
        v.set(c[0], c[1] + 0.95, c[2]).project(camera);
        const x = (v.x * 0.5 + 0.5) * size.width;
        const y = (1 - (v.y * 0.5 + 0.5)) * size.height;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
        el.style.opacity = labelAlpha.toFixed(3);
      });
    }
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function LatentFieldGL({ state, count, dpr, active, labelRefs }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 40, near: 0.1, far: 60, position: [0, 0, 15] }}
      aria-hidden="true"
    >
      <Points state={state} count={count} labelRefs={labelRefs} />
    </Canvas>
  );
}

// Re-export for the fallback so it can mirror label placement
export { project };

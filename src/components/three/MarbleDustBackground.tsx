"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  attribute float a_seed;
  varying float v_seed;
  varying float v_alpha;
  uniform float u_time;
  uniform vec2 u_res;
  uniform vec2 u_mouse;
  void main() {
    v_seed = a_seed;
    vec3 pos = position;
    float t = u_time * 0.08 + a_seed * 6.28;
    pos.x += sin(t) * 0.06;
    pos.y += cos(t * 1.1) * 0.06;
    pos.y += mod(u_time * 0.012 + a_seed, 1.0) - 0.5;
    pos.x = mod(pos.x + 1.0, 2.0) - 1.0;
    pos.y = mod(pos.y + 1.0, 2.0) - 1.0;
    pos.x += (u_mouse.x - 0.5) * 0.15;

    vec4 mv = vec4(pos, 1.0);
    gl_Position = mv;
    float distFromCenter = length(pos.xy);
    v_alpha = smoothstep(1.4, 0.2, distFromCenter);
    gl_PointSize = (4.0 + 4.0 * a_seed) * (u_res.y / 800.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying float v_seed;
  varying float v_alpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    vec3 gold = vec3(0.83, 0.66, 0.34);
    vec3 emeraldLight = vec3(0.30, 0.62, 0.52);
    vec3 cream = vec3(0.96, 0.93, 0.88);
    vec3 col = mix(emeraldLight, gold, v_seed);
    col = mix(col, cream, smoothstep(0.85, 1.0, v_seed) * 0.7);
    gl_FragColor = vec4(col, core * v_alpha * 0.85);
  }
`;

function DustField() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { size, mouse } = useThree();

  const { geometry, uniforms } = useMemo(() => {
    const COUNT = 1400;
    const positions = new Float32Array(COUNT * 3);
    const seeds = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() * 2 - 1);
      positions[i * 3 + 1] = (Math.random() * 2 - 1);
      positions[i * 3 + 2] = 0;
      seeds[i] = Math.random();
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("a_seed", new THREE.BufferAttribute(seeds, 1));
    const uniforms = {
      u_time: { value: 0 },
      u_res: { value: new THREE.Vector2(size.width, size.height) },
      u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    };
    return { geometry, uniforms };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame((state) => {
    if (!matRef.current) return;
    const u = matRef.current.uniforms;
    u.u_time.value = state.clock.getElapsedTime();
    u.u_res.value.set(size.width, size.height);
    u.u_mouse.value.lerp(
      new THREE.Vector2(mouse.x * 0.5 + 0.5, mouse.y * 0.5 + 0.5),
      0.05
    );
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={matRef}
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

export function MarbleDustBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(212, 169, 88, 0.18), transparent 55%), radial-gradient(circle at 85% 80%, rgba(44, 144, 114, 0.16), transparent 60%), linear-gradient(180deg, #0c2018, #143028)",
      }}
    >
      <Canvas
        orthographic
        camera={{ position: [0, 0, 1], zoom: 1 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <DustField />
      </Canvas>
    </div>
  );
}

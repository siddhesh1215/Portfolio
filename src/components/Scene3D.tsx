import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const StaticSceneFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center">
    <div className="relative h-64 w-64 sm:h-80 sm:w-80">
      <div className="absolute inset-0 rounded-full border border-[#E50914]/45 bg-gradient-to-br from-[#E50914]/20 via-[#0C0C0C] to-[#B20710]/15 shadow-[0_0_90px_rgba(229,9,20,0.3)]" />
      <div className="absolute inset-6 animate-spin-slow rounded-full border border-dashed border-[#E50914]/40" />
      <div className="absolute inset-14 rounded-full border border-white/15 bg-[#121212]/90 shadow-inner" />
      <div className="absolute inset-[42%] rounded-full bg-gradient-to-tr from-[#B20710] to-[#FF3B44] blur-[2px]" />
    </div>
  </div>
);

interface NodeData {
  radius: number;
  angle: number;
  speed: number;
  size: number;
  tiltX: number;
  tiltZ: number;
  color: string;
}

const CrimsonOrbitalCore: React.FC<{
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ mouseRef }) => {
  const rootRef = useRef<THREE.Group>(null);
  const latticeRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 340;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const red = new THREE.Color('#E50914');
    const darkRed = new THREE.Color('#B20710');
    const silver = new THREE.Color('#EAEAEA');

    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 2.3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const mix = Math.random();
      const chosen = mix < 0.45 ? red : mix < 0.78 ? darkRed : silver;
      col[i * 3] = chosen.r;
      col[i * 3 + 1] = chosen.g;
      col[i * 3 + 2] = chosen.b;
    }

    return { positions: pos, colors: col };
  }, []);

  const nodes = useMemo<NodeData[]>(
    () => [
      { radius: 2.08, angle: 0.4, speed: 0.48, size: 0.068, tiltX: 0.92, tiltZ: 0.24, color: '#FF3B44' },
      { radius: 2.08, angle: 3.55, speed: 0.48, size: 0.052, tiltX: 0.92, tiltZ: 0.24, color: '#FFFFFF' },
      { radius: 2.42, angle: 1.75, speed: -0.34, size: 0.06, tiltX: -0.58, tiltZ: 0.72, color: '#E50914' },
      { radius: 2.42, angle: 4.85, speed: -0.34, size: 0.05, tiltX: -0.58, tiltZ: 0.72, color: '#B3B3B3' },
      { radius: 2.72, angle: 2.4, speed: 0.24, size: 0.058, tiltX: 1.32, tiltZ: -0.35, color: '#FF4D55' },
    ],
    []
  );

  useEffect(() => {
    return () => {
      particlesRef.current?.geometry?.dispose();
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        mouseRef.current.x * 0.42,
        0.045
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        mouseRef.current.y * 0.28,
        0.045
      );
    }

    if (latticeRef.current) {
      latticeRef.current.rotation.y += dt * 0.16;
      latticeRef.current.rotation.x += dt * 0.08;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= dt * 0.28;
      innerCoreRef.current.rotation.z += dt * 0.18;
      innerCoreRef.current.scale.setScalar(1 + Math.sin(t * 1.8) * 0.04);
    }

    if (ringARef.current) ringARef.current.rotation.z += dt * 0.3;
    if (ringBRef.current) ringBRef.current.rotation.z -= dt * 0.22;
    if (ringCRef.current) ringCRef.current.rotation.z += dt * 0.13;

    if (particlesRef.current) {
      particlesRef.current.rotation.y += dt * 0.05;
      particlesRef.current.rotation.x = Math.sin(t * 0.2) * 0.08;
    }

    if (nodesRef.current) {
      nodesRef.current.children.forEach((child, idx) => {
        const node = nodes[idx];
        if (!node) return;
        const a = node.angle + t * node.speed;
        const vec = new THREE.Vector3(
          Math.cos(a) * node.radius,
          Math.sin(a) * node.radius,
          0
        );
        vec.applyEuler(new THREE.Euler(node.tiltX, 0, node.tiltZ));
        child.position.copy(vec);
      });
    }

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      mouseRef.current.x * 0.45,
      0.032
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      -mouseRef.current.y * 0.3 + Math.sin(t * 0.55) * 0.12,
      0.032
    );
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 5, 5]} intensity={1.55} color="#F2F2F2" />
      <pointLight position={[-4, -2, 3]} intensity={2.6} color="#E50914" distance={15} />
      <pointLight position={[3, 2.5, -2]} intensity={1.9} color="#B20710" distance={13} />
      <pointLight position={[0, 0, 2]} intensity={0.9} color="#FF4D55" distance={8} />

      <group ref={rootRef}>
        <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.38}>
          {/* Outer obsidian/crimson wireframe lattice */}
          <mesh ref={latticeRef}>
            <icosahedronGeometry args={[1.56, 2]} />
            <meshBasicMaterial
              color="#E50914"
              wireframe
              transparent
              opacity={0.34}
            />
          </mesh>

          {/* Glossy dark metallic obsidian sphere */}
          <mesh>
            <sphereGeometry args={[1.32, 48, 48]} />
            <meshPhysicalMaterial
              color="#101010"
              metalness={0.88}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.12}
              transparent
              opacity={0.86}
            />
          </mesh>

          {/* Inner glowing geometric core */}
          <mesh ref={innerCoreRef}>
            <octahedronGeometry args={[0.88, 0]} />
            <meshStandardMaterial
              color="#1C080A"
              emissive="#E50914"
              emissiveIntensity={0.95}
              metalness={0.82}
              roughness={0.16}
              wireframe
            />
          </mesh>

          {/* Heartbeat crimson core */}
          <mesh>
            <sphereGeometry args={[0.34, 32, 32]} />
            <meshBasicMaterial color="#FF3B44" transparent opacity={0.95} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.56, 24, 24]} />
            <meshBasicMaterial color="#E50914" transparent opacity={0.22} />
          </mesh>

          {/* Netflix-red glowing orbital rings */}
          <mesh ref={ringARef} rotation={[0.92, 0, 0.24]}>
            <torusGeometry args={[2.08, 0.014, 16, 128]} />
            <meshBasicMaterial color="#E50914" transparent opacity={0.78} />
          </mesh>

          <mesh ref={ringBRef} rotation={[-0.58, 0, 0.72]}>
            <torusGeometry args={[2.42, 0.011, 16, 128]} />
            <meshBasicMaterial color="#FFFFFF" transparent opacity={0.32} />
          </mesh>

          <mesh ref={ringCRef} rotation={[1.32, 0, -0.35]}>
            <torusGeometry args={[2.72, 0.009, 12, 128]} />
            <meshBasicMaterial color="#B20710" transparent opacity={0.55} />
          </mesh>

          {/* Orbiting tech nodes */}
          <group ref={nodesRef}>
            {nodes.map((node, i) => (
              <mesh key={i}>
                <sphereGeometry args={[node.size, 16, 16]} />
                <meshBasicMaterial color={node.color} />
              </mesh>
            ))}
          </group>
        </Float>

        {/* Ambient digital particle cloud */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.032}
            vertexColors
            transparent
            opacity={0.82}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </>
  );
};

function canUseWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

const Scene3D: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [webglReady, setWebglReady] = useState(true);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setWebglReady(canUseWebGL());
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    const handleMove = (event: MouseEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      mouseRef.current = {
        x: (event.clientX / w) * 2 - 1,
        y: (event.clientY / h) * 2 - 1,
      };
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [prefersReduced]);

  if (prefersReduced || !webglReady) {
    return <StaticSceneFallback />;
  }

  return (
    <SceneErrorBoundary fallback={<StaticSceneFallback />}>
      <div
        className="relative h-full w-full select-none"
        aria-label="Interactive 3D red-and-black metallic orbital sculpture"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,9,20,0.28)_0%,rgba(178,7,16,0.1)_46%,transparent_72%)] blur-2xl"
        />
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 44 }}
          dpr={[1, 1.75]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <CrimsonOrbitalCore mouseRef={mouseRef} />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
};

export default Scene3D;

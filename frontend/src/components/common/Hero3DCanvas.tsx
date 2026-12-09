import React, { Component, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const GroceryOrbCluster: React.FC<{ hovered: boolean }> = ({ hovered }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const accentRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.35;
      const targetY = state.pointer.x * 0.45 + t * 0.35;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.08);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.08);
      groupRef.current.position.y = Math.sin(t * 1.6) * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (hovered ? 1.1 : 0.45);
    }
    if (accentRef.current) {
      accentRef.current.position.y = Math.cos(t * 2.1) * 0.22 + 0.65;
      accentRef.current.rotation.y += delta * 1.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core Emerald Freshness Sphere */}
      <mesh castShadow receiveShadow>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial
          color="#059669"
          roughness={0.22}
          metalness={0.35}
          emissive="#064E3B"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Orbital Freshness Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.45, 0.06, 16, 64]} />
        <meshStandardMaterial color="#34D399" roughness={0.2} metalness={0.65} />
      </mesh>

      {/* Golden Harvest Accent */}
      <mesh ref={accentRef} position={[1.05, 0.65, 0.4]}>
        <octahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial color="#D4A72C" roughness={0.18} metalness={0.75} />
      </mesh>

      {/* Mint Satellite */}
      <mesh position={[-1.15, -0.5, 0.35]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#A7F3D0" roughness={0.25} metalness={0.3} />
      </mesh>
    </group>
  );
};

interface Hero3DCanvasProps {
  className?: string;
}

/**
 * Interactive 3D Showcase powered by @react-three/fiber & Three.js.
 * Reacts smoothly to pointer movement with automatic WebGL fallback.
 */
export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ className = '' }) => {
  const [hovered, setHovered] = useState(false);

  const fallback = (
    <div className={`w-full h-full flex items-center justify-center rounded-2xl bg-emerald-950/10 dark:bg-emerald-950/30 border border-emerald-500/20 ${className}`}>
      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
        Interactive 3D Preview
      </span>
    </div>
  );

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`w-full h-full cursor-grab active:cursor-grabbing ${className}`}
      >
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 4.2], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 5, 4]} intensity={1.35} color="#ffffff" />
          <pointLight position={[-4, -3, 2]} intensity={0.8} color="#34D399" />
          <GroceryOrbCluster hovered={hovered} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};

export default Hero3DCanvas;

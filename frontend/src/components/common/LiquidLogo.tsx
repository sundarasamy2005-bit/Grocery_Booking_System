import React, { Component, useEffect, useState } from 'react';
import { LiquidMetal } from '@paper-design/shaders-react';
import { ShoppingBag } from 'lucide-react';

interface LiquidLogoProps {
  size?: number;
  className?: string;
}

class ShaderErrorBoundary extends Component<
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

/**
 * Interactive Liquid-Metal Brand Emblem inspired by paper-design/liquid-logo.
 * Falls back gracefully to crisp SVG when WebGL is unavailable or reduced motion is preferred.
 */
export const LiquidLogo: React.FC<LiquidLogoProps> = ({ size = 40, className = '' }) => {
  const [hovered, setHovered] = useState(false);
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (gl) setCanRenderWebGL(true);
    } catch {
      setCanRenderWebGL(false);
    }
  }, []);

  const fallbackBadge = (
    <div
      style={{ width: size, height: size }}
      className={`rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm ${className}`}
    >
      <ShoppingBag size={Math.round(size * 0.52)} />
    </div>
  );

  if (!canRenderWebGL) {
    return fallbackBadge;
  }

  return (
    <ShaderErrorBoundary fallback={fallbackBadge}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ width: size, height: size }}
        className={`relative rounded-xl overflow-hidden shadow-sm ring-1 ring-emerald-500/30 bg-[#064E3B] flex items-center justify-center select-none transition-transform duration-300 ${
          hovered ? 'scale-105' : 'scale-100'
        } ${className}`}
      >
        <LiquidMetal
          style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
          colorBack="#064E3B"
          colorTint="#34D399"
          shape="diamond"
          repetition={hovered ? 3.2 : 2.2}
          softness={0.18}
          shiftRed={0.08}
          shiftBlue={0.18}
          distortion={hovered ? 0.12 : 0.06}
          contour={0.45}
          angle={70}
          speed={hovered ? 1.1 : 0.45}
          scale={0.85}
        />
        <ShoppingBag
          size={Math.round(size * 0.5)}
          className="relative z-10 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] pointer-events-none"
        />
      </div>
    </ShaderErrorBoundary>
  );
};

export default LiquidLogo;

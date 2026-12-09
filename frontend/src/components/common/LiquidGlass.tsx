import React, { useRef } from 'react';

interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'pill' | 'card';
  interactive?: boolean;
}

let svgFilterMounted = false;

/**
 * Interactive Liquid Glass surface inspired by dashersw/liquid-glass-js.
 * Combines SVG refraction edge hints with live pointer specular highlights
 * while keeping scroll and click interactions lightweight.
 */
export const LiquidGlass: React.FC<LiquidGlassProps> = ({
  children,
  variant = 'pill',
  interactive = true,
  className = '',
  onPointerMove,
  onPointerLeave,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [mountFilter] = React.useState(() => {
    if (svgFilterMounted) return false;
    svgFilterMounted = true;
    return true;
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (interactive && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      ref.current.style.setProperty('--lg-x', `${x.toFixed(1)}%`);
      ref.current.style.setProperty('--lg-y', `${y.toFixed(1)}%`);
    }
    onPointerMove?.(e);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (interactive && ref.current) {
      ref.current.style.setProperty('--lg-x', '50%');
      ref.current.style.setProperty('--lg-y', '50%');
    }
    onPointerLeave?.(e);
  };

  const radiusClass = variant === 'pill' ? 'rounded-full' : 'rounded-2xl';

  return (
    <>
      {mountFilter && <LiquidGlassFilterDefs />}
      <div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          ['--lg-x' as string]: '50%',
          ['--lg-y' as string]: '50%',
        }}
        className={`relative overflow-hidden backdrop-blur-md bg-white/75 dark:bg-[#0F172A]/75 border border-white/60 dark:border-white/15 shadow-[0_6px_24px_-6px_rgba(6,78,59,0.18),inset_0_1px_0_0_rgba(255,255,255,0.75)] dark:shadow-[0_8px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-shadow duration-200 ${radiusClass} ${className}`}
        {...rest}
      >
        {/* Dynamic pointer-reactive specular sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-200"
          style={{
            background:
              'radial-gradient(120px circle at var(--lg-x) var(--lg-y), rgba(255,255,255,0.42), transparent 70%)',
          }}
        />
        <div className="relative z-10">{children}</div>
      </div>
    </>
  );
};

const LiquidGlassFilterDefs: React.FC = () => (
  <svg className="sr-only" aria-hidden="true" width="0" height="0">
    <defs>
      <filter id="liquid-glass-refraction">
        <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);

export default LiquidGlass;

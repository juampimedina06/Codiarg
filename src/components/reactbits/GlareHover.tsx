import React from 'react';

interface GlareHoverProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * React Bits — GlareHover
 * Diagonal glossy light sheen sweeping smoothly across a surface on hover.
 */
export const GlareHover: React.FC<GlareHoverProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`group/glare relative overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full z-30 w-[55%] rotate-[25deg] bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[180%] group-hover/glare:translate-x-[340%] transition-transform duration-1000 ease-out"
      />
      {children}
    </div>
  );
};

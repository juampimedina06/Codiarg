import React from 'react';

interface StarBorderProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  roundedClassName?: string;
  speed?: string;
}

/**
 * React Bits — StarBorder
 * Animated rotating light border framing key CTAs or prompt containers.
 */
export const StarBorder: React.FC<StarBorderProps> = ({
  children,
  className = '',
  innerClassName = '',
  roundedClassName = 'rounded-full',
  speed = '4s',
}) => {
  return (
    <div
      className={`relative p-[1.5px] overflow-hidden ${roundedClassName} ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-[-120%] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(6,27,51,0.1)_0%,#0096F6_25%,#FFFFFF_45%,#58CC02_65%,rgba(6,27,51,0.1)_100%)]"
        style={{ animation: `spin ${speed} linear infinite` }}
      />
      <div
        className={`relative z-10 ${roundedClassName} bg-[#061B33] ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
};

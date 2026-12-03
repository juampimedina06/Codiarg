import React from 'react';

interface ShinyTextProps {
  text: string;
  className?: string;
}

/**
 * React Bits — ShinyText
 * Smooth metallic light sweep across text in Codiarg ice-white and leaf-green tones.
 */
export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  className = '',
}) => (
  <span
    className={`inline-block bg-[linear-gradient(110deg,#BAE6FD,40%,#FFFFFF,50%,#58CC02,60%,#BAE6FD)] bg-clip-text text-transparent animate-shine ${className}`}
  >
    {text}
  </span>
);

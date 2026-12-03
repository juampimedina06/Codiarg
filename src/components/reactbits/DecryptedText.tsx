import React, { useState, useRef, useEffect } from 'react';
import { useInView } from 'framer-motion';

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
}

/**
 * React Bits — DecryptedText
 * Scrambles characters and resolves cleanly into the final label on view or hover.
 */
export const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  className = '',
  speed = 24,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef<number | null>(null);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/<>[]';

  const triggerDecrypt = () => {
    if (intervalRef.current) window.clearInterval(intervalRef.current);
    let iteration = 0;
    intervalRef.current = window.setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((letter, index) => {
            if (letter === ' ') return ' ';
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );
      iteration += 0.55;
      if (iteration >= text.length) {
        if (intervalRef.current) window.clearInterval(intervalRef.current);
        setDisplayText(text);
      }
    }, speed);
  };

  useEffect(() => {
    if (isInView) triggerDecrypt();
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, text]);

  return (
    <span
      ref={ref}
      onMouseEnter={triggerDecrypt}
      className={`inline-block font-mono ${className}`}
    >
      {displayText}
    </span>
  );
};

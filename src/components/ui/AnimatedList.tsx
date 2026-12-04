import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface AnimatedListProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  maxVisible?: number;
}

export const AnimatedList: React.FC<AnimatedListProps> = ({
  children,
  className = '',
  delay = 2200,
  maxVisible = 3,
}) => {
  const childrenArray = React.Children.toArray(children);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (childrenArray.length <= 1) return;
    const interval = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, delay);
    return () => window.clearInterval(interval);
  }, [childrenArray.length, delay]);

  const visibleItems = Array.from({
    length: Math.min(maxVisible, childrenArray.length),
  }).map((_, offset) => {
    const idx = (tick - offset + childrenArray.length * 1000) % childrenArray.length;
    return {
      key: `${idx}-${tick - offset}`,
      node: childrenArray[idx],
    };
  });

  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <AnimatePresence initial={false} mode="popLayout">
        {visibleItems.map((item) => (
          <motion.div
            key={item.key}
            layout
            initial={{ scale: 0.92, opacity: 0, y: -16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="w-full"
          >
            {item.node}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  MotionValue,
} from 'framer-motion';

export interface DockItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

const DockIconButton: React.FC<{
  item: DockItem;
  mouseX: MotionValue<number>;
}> = ({ item, mouseX }) => {
  const ref = useRef<HTMLAnchorElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-110, 0, 110], [42, 60, 42]);
  const width = useSpring(widthSync, {
    mass: 0.12,
    stiffness: 180,
    damping: 14,
  });

  return (
    <motion.a
      ref={ref}
      href={item.href}
      onClick={item.onClick}
      style={{ width, height: width }}
      aria-label={item.label}
      className="group relative flex items-center justify-center rounded-2xl bg-[#0A2542]/90 hover:bg-[#0096F6]/30 border border-white/20 hover:border-[#58CC02] text-[#BAE6FD] hover:text-white transition-colors shadow-lg"
    >
      <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-full bg-[#061B33] border border-white/25 px-2.5 py-1 text-[11px] font-mono font-bold text-white opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all shadow-xl">
        {item.label}
      </span>
      {item.icon}
    </motion.a>
  );
};

/**
 * React Bits — Dock
 * Floating macOS-style spring-magnified quick navigation dock.
 */
export const Dock: React.FC<{ items: DockItem[] }> = ({ items }) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="hidden md:flex fixed bottom-5 inset-x-0 z-40 justify-center pointer-events-none">
      <motion.nav
        aria-label="Navegación rápida"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto flex items-end gap-2.5 rounded-full bg-[#061B33]/85 backdrop-blur-2xl border border-white/25 px-3.5 py-2 shadow-[0_18px_50px_rgba(4,20,40,0.75)]"
      >
        {items.map((item) => (
          <DockIconButton key={item.id} item={item} mouseX={mouseX} />
        ))}
      </motion.nav>
    </div>
  );
};

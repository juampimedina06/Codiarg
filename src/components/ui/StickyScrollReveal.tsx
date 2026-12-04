import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';

export interface StickyScrollItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  description: string;
  highlights?: string[];
  content: React.ReactNode;
}

interface StickyScrollRevealProps {
  items: StickyScrollItem[];
}

export const StickyScrollReveal: React.FC<StickyScrollRevealProps> = ({
  items,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = items.length;
    if (count === 0) return;
    const nextIdx = Math.min(count - 1, Math.max(0, Math.floor(latest * count)));
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  return (
    <div
      ref={containerRef}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
    >
      {/* Left: Editorial Scroll Steps */}
      <div className="lg:col-span-6 space-y-8 lg:space-y-16 lg:py-8">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <motion.div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              animate={{ opacity: isActive ? 1 : 0.38 }}
              transition={{ duration: 0.35 }}
              className={`cursor-pointer rounded-3xl border p-6 sm:p-8 transition-colors duration-300 ${
                isActive
                  ? 'border-[#58CC02]/45 bg-[#061B33]/80 shadow-[0_20px_60px_rgba(2,10,24,0.65)]'
                  : 'border-white/10 bg-[#061B33]/30 hover:border-white/25'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`font-mono text-xs font-bold ${
                    isActive ? 'text-[#58CC02]' : 'text-white/45'
                  }`}
                >
                  /{item.index}
                </span>
                <span className="rounded-full bg-white/[0.07] border border-white/15 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#BAE6FD]">
                  {item.tag}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {item.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#E0F2FE]/80 leading-relaxed">
                {item.description}
              </p>

              {item.highlights && item.highlights.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full bg-[#041428]/90 border border-white/15 px-3 py-1 text-[11px] font-mono text-[#BAE6FD]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              )}

              {/* Mobile inline visual preview */}
              <div className="mt-6 lg:hidden">{item.content}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Right: Sticky Luxury Visual Stage (Desktop) */}
      <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
        <div className="relative h-[28rem] w-full overflow-hidden rounded-[2rem] border border-white/20 bg-[#061B33]/90 shadow-[0_30px_90px_rgba(2,10,24,0.8)] backdrop-blur-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={items[activeIndex]?.id}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              {items[activeIndex]?.content}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

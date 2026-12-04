import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

export interface AppleCardItem {
  id: string;
  category: string;
  title: string;
  subtitle?: string;
  src: string;
  badge?: string;
  content: React.ReactNode;
}

interface AppleCardsCarouselProps {
  items: AppleCardItem[];
}

export const AppleCardsCarousel: React.FC<AppleCardsCarouselProps> = ({
  items,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeCard, setActiveCard] = useState<AppleCardItem | null>(null);

  const checkScrollability = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);
  };

  useEffect(() => {
    checkScrollability();
    window.addEventListener('resize', checkScrollability);
    return () => window.removeEventListener('resize', checkScrollability);
  }, [items.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCard(null);
    };
    if (activeCard) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCard]);

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const distance = direction === 'left' ? -420 : 420;
    carouselRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <div className="relative w-full">
      {/* Carousel Track */}
      <div
        ref={carouselRef}
        onScroll={checkScrollability}
        className="flex w-full overflow-x-auto overscroll-x-auto scroll-smooth py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex flex-row gap-5 sm:gap-7 pr-8">
          {items.map((card, index) => (
            <motion.button
              key={card.id}
              type="button"
              layoutId={`apple-card-${card.id}`}
              onClick={() => setActiveCard(card)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex h-[28rem] w-[19rem] sm:h-[34rem] sm:w-[24rem] lg:w-[26rem] shrink-0 flex-col items-start justify-between overflow-hidden rounded-[2rem] border border-white/20 bg-[#061B33] text-left shadow-[0_24px_70px_rgba(2,10,24,0.75)] transition-transform duration-300 hover:-translate-y-1.5 hover:border-[#58CC02]/60"
            >
              {/* Background Cover Image */}
              <img
                src={card.src}
                alt={card.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Cinematic Gradients */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#041428]/90 via-[#041428]/35 to-[#041428]/95" />

              {/* Top Editorial Header */}
              <div className="relative z-10 w-full p-6 sm:p-8 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#58CC02]">
                    {card.category}
                  </span>
                  {card.badge && (
                    <span className="rounded-full bg-white/10 border border-white/20 backdrop-blur-md px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#BAE6FD]">
                      {card.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight leading-[1.08] max-w-xs">
                  {card.title}
                </h3>
              </div>

              {/* Bottom Prompt */}
              <div className="relative z-10 w-full p-6 sm:p-8 flex items-end justify-between gap-4">
                {card.subtitle && (
                  <p className="text-xs sm:text-sm text-[#E0F2FE]/85 line-clamp-2 max-w-[80%]">
                    {card.subtitle}
                  </p>
                )}
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 border border-white/25 text-white backdrop-blur-md transition-all group-hover:bg-[#58CC02] group-hover:border-[#58CC02] group-hover:text-[#061B33]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="mt-4 flex justify-end gap-2.5">
        <button
          type="button"
          onClick={() => scrollByAmount('left')}
          disabled={!canScrollLeft}
          aria-label="Proyecto anterior"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#061B33]/90 text-white transition-all hover:border-[#58CC02] hover:text-[#58CC02] disabled:opacity-35 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByAmount('right')}
          disabled={!canScrollRight}
          aria-label="Proyecto siguiente"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#061B33]/90 text-white transition-all hover:border-[#58CC02] hover:text-[#58CC02] disabled:opacity-35 disabled:cursor-not-allowed"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      {/* Expanded Apple-Style Modal */}
      <AnimatePresence>
        {activeCard && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCard(null)}
              className="fixed inset-0 bg-[#020A16]/85 backdrop-blur-xl"
            />
            <motion.div
              layoutId={`apple-card-${activeCard.id}`}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-white/20 bg-[#061B33] p-6 sm:p-10 shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setActiveCard(null)}
                aria-label="Cerrar detalle"
                className="sticky top-0 ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#58CC02] hover:text-[#061B33] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="-mt-6 space-y-6">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#58CC02]">
                    {activeCard.category}
                  </p>
                  <h3 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
                    {activeCard.title}
                  </h3>
                </div>

                {activeCard.content}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

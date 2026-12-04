import React, { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';

export interface ExpandableCardItem {
  id: string;
  index: string;
  badge: string;
  title: string;
  headline: string;
  description: string;
  deliverables: string[];
  ctaText: string;
  accentHex: string;
  icon: React.ComponentType<{ className?: string }>;
  onAction: () => void;
}

interface ExpandableCardsProps {
  items: ExpandableCardItem[];
}

export const ExpandableCards: React.FC<ExpandableCardsProps> = ({ items }) => {
  const [active, setActive] = useState<ExpandableCardItem | null>(null);
  const idPrefix = useId();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    if (active) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [active]);

  return (
    <>
      {/* Backdrop & Expanded Modal */}
      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 z-[100] grid place-items-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              className="fixed inset-0 bg-[#020A16]/80 backdrop-blur-md"
            />

            <motion.div
              layoutId={`expandable-card-${active.id}-${idPrefix}`}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/25 bg-[#061B33] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              {/* Top Accent Header */}
              <div
                className="relative p-6 sm:p-8 border-b border-white/15"
                style={{
                  background: `radial-gradient(circle at 85% 20%, ${active.accentHex}38, transparent 60%), linear-gradient(180deg, rgba(6,27,51,0.9), rgba(4,20,40,0.98))`,
                }}
              >
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Cerrar"
                  className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#58CC02] hover:text-[#061B33] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    layoutId={`expandable-icon-${active.id}-${idPrefix}`}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 border border-white/20"
                  >
                    <active.icon className="h-6 w-6 text-[#58CC02]" />
                  </motion.div>
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#58CC02]">
                      /{active.index} • {active.badge}
                    </span>
                    <motion.h3
                      layoutId={`expandable-title-${active.id}-${idPrefix}`}
                      className="font-display text-2xl sm:text-3xl font-bold text-white"
                    >
                      {active.title}
                    </motion.h3>
                  </div>
                </div>

                <motion.p
                  layoutId={`expandable-headline-${active.id}-${idPrefix}`}
                  className="text-sm sm:text-base font-medium text-[#BAE6FD]"
                >
                  {active.headline}
                </motion.p>
              </div>

              {/* Body */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-6 sm:p-8 space-y-6"
              >
                <p className="text-sm sm:text-base text-[#E0F2FE]/85 leading-relaxed">
                  {active.description}
                </p>

                <div className="space-y-2.5">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
                    Qué incluye
                  </div>
                  <ul className="space-y-2">
                    {active.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-white/90"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#58CC02] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    className="rounded-full border border-white/20 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white/80 hover:bg-white/10 transition-colors"
                  >
                    Cerrar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const action = active.onAction;
                      setActive(null);
                      action();
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#58CC02] hover:bg-[#6ae014] px-6 py-2.5 text-xs sm:text-sm font-bold text-[#061B33] transition-colors shadow-[0_0_25px_rgba(88,204,2,0.4)]"
                  >
                    <span>{active.ctaText}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Minimal Interactive Rows */}
      <div className="w-full space-y-3">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              layoutId={`expandable-card-${item.id}-${idPrefix}`}
              onClick={() => setActive(item)}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#061B33]/65 hover:bg-[#0A2545]/90 hover:border-[#58CC02]/50 px-5 sm:px-7 py-5 cursor-pointer backdrop-blur-xl transition-colors shadow-[0_12px_35px_rgba(2,10,24,0.45)]"
            >
              <div className="flex items-center gap-4 sm:gap-5">
                <motion.div
                  layoutId={`expandable-icon-${item.id}-${idPrefix}`}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.07] border border-white/15 group-hover:border-[#58CC02]/50 transition-colors"
                >
                  <Icon className="h-5 w-5 text-[#58CC02]" />
                </motion.div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#58CC02]">
                      /{item.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#BAE6FD]/70">
                      {item.badge}
                    </span>
                  </div>
                  <motion.h3
                    layoutId={`expandable-title-${item.id}-${idPrefix}`}
                    className="font-display text-lg sm:text-xl font-bold text-white"
                  >
                    {item.title}
                  </motion.h3>
                  <motion.p
                    layoutId={`expandable-headline-${item.id}-${idPrefix}`}
                    className="text-xs sm:text-sm text-[#E0F2FE]/75 line-clamp-1"
                  >
                    {item.headline}
                  </motion.p>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive(item);
                }}
                className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] group-hover:bg-[#58CC02] border border-white/20 group-hover:border-[#58CC02] px-4 py-2 text-xs font-bold text-white group-hover:text-[#061B33] transition-all shrink-0"
              >
                <span>Ver detalle</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </>
  );
};

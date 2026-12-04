import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BorderBeam } from './BorderBeam';

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

export const BentoGrid: React.FC<BentoGridProps> = ({
  children,
  className = '',
}) => {
  return (
    <div
      className={`grid w-full grid-cols-1 lg:grid-cols-12 auto-rows-[minmax(22rem,auto)] gap-5 ${className}`}
    >
      {children}
    </div>
  );
};

interface BentoCardProps {
  name: string;
  tag: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  background: React.ReactNode;
  ctaLabel: string;
  onCtaClick: () => void;
  className?: string;
  withBorderBeam?: boolean;
  beamColorFrom?: string;
  beamColorTo?: string;
  delay?: number;
}

export const BentoCard: React.FC<BentoCardProps> = ({
  name,
  tag,
  description,
  icon: Icon,
  background,
  ctaLabel,
  onCtaClick,
  className = '',
  withBorderBeam = false,
  beamColorFrom = '#58CC02',
  beamColorTo = '#0096F6',
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#061B33]/85 backdrop-blur-2xl border border-white/15 hover:border-white/35 transition-colors duration-300 shadow-[0_24px_70px_rgba(2,10,24,0.65)] ${className}`}
    >
      {withBorderBeam && (
        <BorderBeam
          size={240}
          duration={9}
          colorFrom={beamColorFrom}
          colorTo={beamColorTo}
        />
      )}

      {/* Visual Stage */}
      <div className="relative z-10 w-full flex-1 overflow-hidden">
        {background}
      </div>

      {/* Content Footer */}
      <div className="relative z-20 flex flex-col gap-3 p-6 sm:p-7 bg-gradient-to-t from-[#041428] via-[#061B33]/95 to-transparent">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] border border-white/15 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.16em] text-[#BAE6FD]">
            <Icon className="h-3.5 w-3.5 text-[#58CC02]" />
            <span>{tag}</span>
          </div>
        </div>

        <div className="space-y-1.5 transition-transform duration-300 group-hover:-translate-y-0.5">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
            {name}
          </h3>
          <p className="text-sm sm:text-[15px] text-[#E0F2FE]/80 leading-relaxed max-w-xl">
            {description}
          </p>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#58CC02] hover:text-white transition-colors"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

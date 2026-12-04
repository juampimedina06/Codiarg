import React from 'react';
import { Lock, RotateCw, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

interface SafariMockupProps {
  url?: string;
  imageSrc?: string;
  videoSrc?: string;
  alt?: string;
  className?: string;
  children?: React.ReactNode;
}

export const SafariMockup: React.FC<SafariMockupProps> = ({
  url = 'tu-negocio.com',
  imageSrc,
  videoSrc,
  alt = 'Vista previa de sistema web',
  className = '',
  children,
}) => {
  return (
    <div
      className={`w-full overflow-hidden rounded-2xl border border-white/20 bg-[#051529] shadow-[0_24px_60px_rgba(2,10,24,0.85)] ${className}`}
    >
      {/* Safari Chrome Top Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#081F3A]/95 px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
          <div className="ml-2 hidden sm:flex items-center gap-1 text-white/35">
            <ChevronLeft className="h-3.5 w-3.5" />
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Address Bar */}
        <div className="flex flex-1 max-w-[260px] items-center justify-between rounded-lg border border-white/10 bg-[#041224]/90 px-2.5 py-1 text-[11px] font-mono text-[#BAE6FD]/85">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Lock className="h-2.5 w-2.5 text-[#58CC02] shrink-0" />
            <span className="truncate">{url}</span>
          </span>
          <RotateCw className="h-2.5 w-2.5 text-white/40 shrink-0 ml-2" />
        </div>

        <div className="hidden sm:flex items-center text-white/35">
          <Plus className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#041224]">
        {videoSrc ? (
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover object-top"
          />
        ) : imageSrc ? (
          <img
            src={imageSrc}
            alt={alt}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          children
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061B33]/80 via-transparent to-transparent" />
      </div>
    </div>
  );
};

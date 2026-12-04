import React, { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Circle, MoveHorizontal } from 'lucide-react';

interface BeforeAfterSectionProps {
  onSelectPrompt: (prompt: string) => void;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({
  onSelectPrompt,
}) => {
  const [split, setSplit] = useState(48);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(12, Math.min(88, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <section id="antes-despues" className="relative z-10 py-24 sm:py-32">
      {/* Editorial Header */}
      <div className="mx-auto max-w-6xl px-4 sm:px-8 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-4 max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#BAE6FD]/60">
            03 — ANTES / DESPUÉS
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.02]">
            El mismo negocio.{' '}
            <span className="text-[#58CC02]">Otra operación.</span>
          </h2>
        </div>

        <p className="max-w-sm text-sm sm:text-base text-[#E0F2FE]/70 leading-relaxed">
          Deslizá el divisor y mirá, en las tres etapas de una venta, cómo pasa
          de un trabajo artesanal a un sistema que no se detiene.
        </p>
      </div>

      {/* Full-Bleed Edge-to-Edge Draggable Split Stage (NO outer card!) */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="slider"
        aria-label="Comparar operación manual contra operación con Codiarg"
        aria-valuemin={12}
        aria-valuemax={88}
        aria-valuenow={Math.round(split)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setSplit((s) => Math.max(12, s - 5));
          if (e.key === 'ArrowRight') setSplit((s) => Math.min(88, s + 5));
        }}
        className="relative w-full min-h-[540px] sm:min-h-[510px] border-y border-white/12 overflow-hidden select-none cursor-ew-resize touch-none"
      >
        {/* BASE LAYER: AFTER (CON CODIARG) — Translucent cool tint letting aurora breathe */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061B33]/75 via-[#07213D]/80 to-[#05182E]/85 backdrop-blur-sm">
          <div className="mx-auto max-w-6xl h-full px-4 sm:px-8 py-8 sm:py-12 flex flex-col justify-between">
            <div className="flex items-center justify-end">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#58CC02]">
                <span className="h-2 w-2 rounded-full bg-[#58CC02] animate-pulse" />
                DESPUÉS · CON CODIARG
              </span>
            </div>

            {/* 3 Clean Open Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-6">
              <div className="space-y-3 border-l border-[#38BDF8]/35 pl-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7DD3FC]/75">
                  01 · ENTRADA
                </span>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/90">WhatsApp · Martín R.</span>
                  <span className="text-[#58CC02]">00:04</span>
                </div>
                <p className="text-sm text-[#E0F2FE]/85 leading-relaxed">
                  &ldquo;Sí, tenemos stock y envío hoy. Ya te reservo 2 unidades.&rdquo;
                </p>
                <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-widest text-[#58CC02]">
                  ● Respondido por IA
                </span>
              </div>

              <div className="space-y-3 border-l border-[#38BDF8]/35 pl-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7DD3FC]/75">
                    02 · REGISTRO
                  </span>
                  <span className="font-mono text-[10px] font-bold text-[#58CC02]">
                    REGISTRADO
                  </span>
                </div>
                <div className="divide-y divide-white/10 text-xs">
                  {[
                    ['Cliente', 'Martín R.'],
                    ['Teléfono', 'Cargado'],
                    ['Stock', '2 u. reservadas'],
                    ['Factura', 'Validada'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between py-1.5">
                      <span className="text-white/45">{k}</span>
                      <span className="font-medium text-white">{v}</span>
                    </div>
                  ))}
                </div>
                <p className="font-mono text-[11px] text-[#58CC02]">
                  Sin copiar ni pegar
                </p>
              </div>

              <div className="space-y-3 border-l border-[#58CC02]/45 pl-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7DD3FC]/75">
                    03 · COBRO
                  </span>
                  <span className="font-mono text-xs text-[#58CC02]">00:08</span>
                </div>
                <div className="font-display text-base font-bold text-white">
                  Link de pago automático
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm">
                  <li className="flex items-center gap-2.5 text-white">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#58CC02] text-[#061B33]">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    Enviado por WhatsApp
                  </li>
                  <li className="flex items-center gap-2.5 text-white">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#58CC02] text-[#061B33]">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    Abierto por el cliente
                  </li>
                  <li className="flex items-center gap-2.5 text-[#BAE6FD]/80">
                    <Circle className="h-5 w-5 text-[#38BDF8]" />
                    Pago acreditado
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom After Metrics */}
            <div className="border-t border-white/10 pt-5 grid grid-cols-3 gap-4">
              <div>
                <div className="font-display text-2xl sm:text-4xl font-bold text-[#58CC02]">
                  4 s
                </div>
                <div className="text-xs text-white/55 mt-0.5">
                  primera respuesta
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-4xl font-bold text-white">
                  0 min
                </div>
                <div className="text-xs text-white/55 mt-0.5">carga manual</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-4xl font-bold text-white">
                  8 s
                </div>
                <div className="text-xs text-white/55 mt-0.5">
                  hasta enviar el cobro
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CLIPPED TOP LAYER: BEFORE (TRABAJO MANUAL) — Warm amber/charcoal tint */}
        <div
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          className="absolute inset-0 bg-gradient-to-r from-[#1D150A]/95 via-[#15110B]/95 to-[#0D0F14]/95"
        >
          <div className="mx-auto max-w-6xl h-full px-4 sm:px-8 py-8 sm:py-12 flex flex-col justify-between">
            <div className="flex items-center justify-start">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-400">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                ANTES · TRABAJO MANUAL
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-6">
              {/* 01 Entrada Before */}
              <div className="space-y-3 border-l border-amber-400/30 pl-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-200/50">
                  01 · ENTRADA
                </span>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/85">WhatsApp · Martín R.</span>
                  <span className="text-amber-400">hace 3 h 42 m</span>
                </div>
                <p className="text-sm text-white/75 leading-relaxed">
                  &ldquo;Hola, vi el anuncio. ¿Me pasás precio y si tienen envío hoy?&rdquo;
                </p>
                <div className="flex items-baseline gap-3 pt-1">
                  <span className="font-display text-3xl font-bold text-red-400">
                    47
                  </span>
                  <span className="text-xs text-white/60">
                    mensajes sin responder
                  </span>
                </div>
              </div>

              {/* 02 Registro Before */}
              <div className="space-y-3 border-l border-amber-400/30 pl-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-200/50">
                  02 · REGISTRO
                </span>
                <div className="font-mono text-xs space-y-1.5">
                  <div className="text-white/70 pb-1 border-b border-white/10">
                    Excel_Ventas_FINAL_v4.xlsx
                  </div>
                  <div className="flex justify-between text-white/80">
                    <span>Martín R.</span>
                    <span className="text-red-400">falta dato</span>
                  </div>
                  <div className="flex justify-between text-white/80">
                    <span>Laura G.</span>
                    <span className="text-white/50">351 6...</span>
                  </div>
                  <div className="flex justify-between text-white/80">
                    <span>Martín R.</span>
                    <span className="text-red-400">duplicado</span>
                  </div>
                </div>
                <div className="-rotate-2 inline-block rounded bg-[#F5B82E] px-3 py-2 text-[#1A1305] shadow-lg text-xs font-bold">
                  Pasar presupuesto a Laura — Quedó en el chat de ayer
                </div>
              </div>

              {/* 03 Cobro Before */}
              <div className="space-y-3 border-l border-red-400/30 pl-5 hidden md:block">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-200/50">
                  03 · COBRO
                </span>
                <div className="font-display text-base font-bold text-red-300">
                  Cobro manual pendiente
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  Pasar alias por chat, esperar captura del comprobante y
                  revisar el banco a la noche.
                </p>
                <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-widest text-red-400">
                  ● Venta enfriada
                </span>
              </div>
            </div>

            {/* Bottom Before Metrics */}
            <div className="border-t border-white/10 pt-5 grid grid-cols-3 gap-4">
              <div>
                <div className="font-display text-2xl sm:text-4xl font-bold text-[#F5B82E]">
                  3 h 42 m
                </div>
                <div className="text-xs text-white/55 mt-0.5">
                  hasta la primera respuesta
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-4xl font-bold text-[#F5B82E]">
                  6 min
                </div>
                <div className="text-xs text-white/55 mt-0.5">
                  de carga manual por lead
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-4xl font-bold text-red-400">
                  Se pierde
                </div>
                <div className="text-xs text-white/55 mt-0.5">
                  si nadie responde a tiempo
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VERTICAL GLOWING DIVIDER + DRAG HANDLE */}
        <div
          style={{ left: `${split}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-gradient-to-b from-white/70 via-white to-[#38BDF8] shadow-[0_0_25px_rgba(125,211,252,0.9)]"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#061B33] shadow-[0_0_30px_rgba(255,255,255,0.55)]">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>
      </motion.div>

      {/* Footer instruction + Contextual Link */}
      <div className="mx-auto max-w-6xl px-4 sm:px-8 mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm">
        <span className="font-mono text-white/45">
          Arrastrá el divisor para comparar.
        </span>
        <button
          type="button"
          onClick={() =>
            onSelectPrompt(
              'Vi la comparativa Antes vs. Después y quiero automatizar el proceso de entrada, registro y cobro en mi negocio.'
            )
          }
          className="inline-flex items-center gap-1.5 font-semibold text-[#38BDF8] hover:text-[#58CC02] transition-colors"
        >
          <span>Quiero este cambio en mi negocio</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ServicesShowcaseSectionProps {
  onSelectPrompt: (prompt: string) => void;
}

const SERVICES = [
  {
    id: 'automatizacion',
    num: '01',
    internal: 'AUTOMATIZACIÓN',
    title: 'Menos trabajo manual, más tiempo libre.',
    copy: 'Delegá tareas repetitivas a flujos automáticos para que tu equipo se enfoque en vender y crecer.',
    prompt:
      'Quiero automatizar tareas repetitivas en mi negocio para liberar horas del equipo.',
  },
  {
    id: 'ia',
    num: '02',
    internal: 'IA APLICADA',
    title: 'Asistentes que atienden las 24 horas.',
    copy: 'Implementamos IA que atiende clientes, filtra consultas o analiza datos por vos, sin magia ni humo.',
    prompt:
      'Quiero implementar un asistente con IA 24/7 que atienda clientes y filtre consultas.',
  },
  {
    id: 'saas',
    num: '03',
    internal: 'SAAS VERTICAL',
    title: 'Software pensado para tu rubro.',
    copy: 'Herramientas hechas a medida de cómo trabaja tu industria, sin funciones de sobra que nadie usa.',
    prompt:
      'Necesito software pensado para mi rubro, sin funciones de sobra.',
  },
  {
    id: 'integraciones',
    num: '04',
    internal: 'INTEGRACIONES',
    title: 'Tus herramientas hablando entre sí.',
    copy: 'Conectamos tu WhatsApp, CRM, pagos y planillas para que dejes de copiar y pegar datos a mano.',
    prompt:
      'Quiero conectar mi WhatsApp, CRM, pagos y planillas para dejar de copiar datos a mano.',
  },
  {
    id: 'infraestructura',
    num: '05',
    internal: 'INFRAESTRUCTURA Y SEGURIDAD',
    title: 'Sistemas rápidos, seguros y listos para crecer.',
    copy: 'Nos encargamos de que todo funcione siempre, tus datos estén protegidos y tu sistema aguante más clientes.',
    prompt:
      'Quiero sistemas rápidos, seguros y listos para aguantar más clientes sin caerse.',
  },
];

const FLOW_NODES = ['Consulta', 'IA califica', 'CRM', 'Cobro'];
const BAR_HEIGHTS = [30, 42, 36, 52, 48, 62, 56, 70, 64, 76, 95];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Diagnóstico',
    desc: 'Mapeamos tu operación y detectamos dónde se pierden las horas.',
  },
  {
    num: '02',
    title: 'Prototipo',
    desc: 'Armamos una primera versión funcionando con tus datos reales.',
  },
  {
    num: '03',
    title: 'Implementación',
    desc: 'Lo integramos con tus herramientas y capacitamos a tu equipo.',
  },
  {
    num: '04',
    title: 'Mejora continua',
    desc: 'Medimos resultados y ajustamos el sistema mes a mes.',
  },
];

/** Floating open-canvas visuals (no outer card frames!) */
const FloatingServiceVisual: React.FC<{ id: string }> = ({ id }) => {
  const [activeNode, setActiveNode] = useState(1);

  useEffect(() => {
    if (id !== 'automatizacion') return;
    const t = setInterval(
      () => setActiveNode((prev) => (prev + 1) % FLOW_NODES.length),
      1600
    );
    return () => clearInterval(t);
  }, [id]);

  if (id === 'automatizacion') {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-white/45 uppercase tracking-widest">
            FLUJO EN VIVO
          </span>
          <span className="inline-flex items-center gap-2 text-[#58CC02]">
            <span className="h-2 w-2 rounded-full bg-[#58CC02] animate-pulse" />
            142 tareas resueltas hoy
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {FLOW_NODES.map((node, i) => {
            const active = i === activeNode;
            const isLast = i === FLOW_NODES.length - 1;
            return (
              <React.Fragment key={node}>
                <span
                  className={`rounded-full px-4 py-2 font-mono text-xs font-bold transition-all duration-300 ${
                    active
                      ? isLast
                        ? 'bg-[#58CC02] text-[#061B33] shadow-[0_0_30px_rgba(88,204,2,0.5)]'
                        : 'bg-[#38BDF8] text-[#061B33] shadow-[0_0_30px_rgba(56,189,248,0.5)]'
                      : 'bg-white/[0.06] text-white/75'
                  }`}
                >
                  {node}
                </span>
                {!isLast && (
                  <span className="hidden sm:block h-[1px] flex-1 bg-gradient-to-r from-white/15 via-[#58CC02]/50 to-white/15" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="divide-y divide-white/10 text-sm">
          {[
            ['Recordatorio de cuota enviado', '09:00'],
            ['Presupuestos sin respuesta retomados', '11:30'],
            ['Resumen de caja enviado al dueño', '19:00'],
          ].map(([label, time]) => (
            <div key={label} className="flex items-center justify-between py-3.5">
              <span className="text-white/85">{label}</span>
              <span className="font-mono text-xs text-[#58CC02]">{time}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'ia') {
    return (
      <div className="space-y-4 max-w-md mx-auto">
        <div className="flex items-center justify-between font-mono text-xs pb-2 border-b border-white/10">
          <span className="text-white/50">ASISTENTE · WHATSAPP</span>
          <span className="text-[#58CC02]">● Activo 24/7</span>
        </div>
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-white/[0.08] px-4 py-3 text-sm text-white/90">
          Hola, ¿tienen stock en talle L para retirar hoy?
        </div>
        <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-[#0096F6]/20 border-l-2 border-[#38BDF8] px-4 py-3 text-sm text-[#E0F2FE] leading-relaxed">
          Sí, quedan 2 unidades en talle L. Ya te las puedo dejar reservadas y
          pasarte el link de pago. ¿Avanzamos?
        </div>
        <div className="inline-flex items-center gap-1.5 px-2 pt-1">
          {[0, 1, 2].map((d) => (
            <motion.span
              key={d}
              className="h-2 w-2 rounded-full bg-[#38BDF8]"
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, delay: d * 0.2 }}
            />
          ))}
          <span className="ml-2 font-mono text-[11px] text-white/45">
            Consultando stock real...
          </span>
        </div>
      </div>
    );
  }

  if (id === 'saas') {
    return (
      <div className="space-y-6">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-widest text-white/45">
              PANEL A MEDIDA · SIN COMISIONES
            </span>
            <span className="font-display text-3xl font-bold text-white">
              Operación de hoy
            </span>
          </div>
          <span className="font-mono text-sm font-bold text-[#58CC02]">
            +38% velocidad
          </span>
        </div>
        <div className="flex items-end gap-2 sm:gap-3 h-44 pt-4">
          {BAR_HEIGHTS.map((h, idx) => {
            const isToday = idx === BAR_HEIGHTS.length - 1;
            return (
              <motion.div
                key={idx}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.5, delay: idx * 0.035 }}
                className={`flex-1 rounded-t-lg ${
                  isToday
                    ? 'bg-[#58CC02] shadow-[0_0_28px_rgba(88,204,2,0.55)]'
                    : 'bg-gradient-to-t from-[#0D2C4B]/70 to-[#2B6EA8]'
                }`}
              />
            );
          })}
        </div>
      </div>
    );
  }

  if (id === 'integraciones') {
    return (
      <div className="relative mx-auto h-64 w-full max-w-[320px] flex items-center justify-center">
        <div className="absolute h-48 w-48 rounded-full border border-dashed border-white/15 animate-spin-slow" />
        <div className="absolute h-28 w-28 rounded-full border border-[#38BDF8]/25" />
        <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#38BDF8] text-[#061B33] font-display text-2xl font-bold shadow-[0_0_45px_rgba(56,189,248,0.65)]">
          C
        </div>
        {[
          { label: 'WhatsApp', cls: 'top-1 left-1/2 -translate-x-1/2' },
          { label: 'Pagos', cls: 'top-12 right-0' },
          { label: 'CRM', cls: 'bottom-12 right-2' },
          { label: 'ERP', cls: 'bottom-1 left-1/2 -translate-x-1/2' },
          { label: 'Email', cls: 'bottom-12 left-2' },
          { label: 'Stock', cls: 'top-12 left-0' },
        ].map((sat) => (
          <span
            key={sat.label}
            className={`absolute ${sat.cls} rounded-full bg-[#0A223A]/90 border border-white/15 px-3 py-1 font-mono text-xs text-[#E0F2FE]`}
          >
            {sat.label}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="text-white/45 uppercase tracking-widest">
          ESTABILIDAD Y ESCALA
        </span>
        <span className="text-[#58CC02] font-bold">99.98% uptime</span>
      </div>
      <svg viewBox="0 0 320 130" className="w-full h-40 overflow-visible">
        <defs>
          <linearGradient id="infraGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#58CC02" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#58CC02" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="40" x2="320" y2="40" stroke="rgba(255,255,255,0.06)" />
        <line x1="0" y1="80" x2="320" y2="80" stroke="rgba(255,255,255,0.06)" />
        <path
          d="M0 112 C 80 105, 140 76, 205 58 C 250 45, 285 28, 312 14 L 312 126 L 0 126 Z"
          fill="url(#infraGrad)"
        />
        <motion.path
          d="M0 112 C 80 105, 140 76, 205 58 C 250 45, 285 28, 312 14"
          fill="none"
          stroke="#58CC02"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        <circle
          cx="312"
          cy="14"
          r="5"
          fill="#58CC02"
          className="drop-shadow-[0_0_10px_rgba(88,204,2,0.9)]"
        />
      </svg>
      <div className="flex justify-between font-mono text-xs text-white/50">
        <span>Backups diarios · Datos cifrados</span>
        <span className="text-[#58CC02]">Listo para picos de tráfico</span>
      </div>
    </div>
  );
};

export const ServicesShowcaseSection: React.FC<
  ServicesShowcaseSectionProps
> = ({ onSelectPrompt }) => {
  const [selectedId, setSelectedId] = useState(SERVICES[0].id);
  const current = SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];

  return (
    <section
      id="servicios"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-24">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#BAE6FD]/60">
              04 — SOLUCIONES
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.02]">
              Cinco frentes donde la tecnología{' '}
              <span className="text-[#38BDF8]">trabaja por vos.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-[#E0F2FE]/70 leading-relaxed">
            Sin jerga. Cada solución se construye sobre tu operación real y se
            mide por el tiempo y las ventas que devuelve.
          </p>
        </div>

        {/* Open Architectural Split — Borderless typographic rows + Floating live visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Open interactive list separated ONLY by hairlines */}
          <div className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
            {SERVICES.map((service) => {
              const active = service.id === selectedId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedId(service.id)}
                  onMouseEnter={() => setSelectedId(service.id)}
                  className={`group w-full text-left py-6 transition-all flex items-start gap-5 ${
                    active ? 'pl-4 border-l-2 border-l-[#58CC02]' : 'pl-0 opacity-60 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`font-mono text-xs pt-1.5 shrink-0 ${
                      active ? 'text-[#58CC02]' : 'text-white/45'
                    }`}
                  >
                    {service.num}
                  </span>
                  <div className="space-y-1.5 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#38BDF8]">
                      {service.internal}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                      {service.title}
                    </h3>
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-sm text-[#E0F2FE]/75 leading-relaxed pt-1 overflow-hidden"
                        >
                          {service.copy}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Open Floating Visual directly on Aurora (ZERO box wrapper!) */}
          <div className="lg:col-span-6 space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <FloatingServiceVisual id={current.id} />

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectPrompt(current.prompt)}
                    className="inline-flex items-center gap-2 font-semibold text-sm text-[#38BDF8] hover:text-[#58CC02] transition-colors"
                  >
                    <span>Quiero aplicar {current.internal.toLowerCase()} en mi negocio</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* CÓMO TRABAJAMOS — Pure Editorial 4-Step Timeline */}
        <div className="space-y-8 pt-6">
          <div className="space-y-2 max-w-lg">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#BAE6FD]/55">
              CÓMO TRABAJAMOS
            </p>
            <h3 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
              Del problema a un sistema funcionando.
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.8)]" />
                  <span className="h-[1px] flex-1 bg-white/12" />
                </div>
                <span className="block font-mono text-xs text-[#38BDF8]">
                  {step.num}
                </span>
                <h4 className="font-display text-lg font-bold text-white">
                  {step.title}
                </h4>
                <p className="text-sm text-[#E0F2FE]/65 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface DemoStep {
  num: string;
  system: string;
  title: string;
  desc: string;
  logs: { time: string; tag: string; tagColor: string; text: string }[];
  chatBubble?: { from: 'client' | 'bot'; text: string };
}

interface MicroDemo {
  id: string;
  title: string;
  subtitle: string;
  terminalTitle: string;
  phoneHeader: string;
  initialMessage: string;
  steps: DemoStep[];
  ctaPrompt: string;
}

const DEMOS: MicroDemo[] = [
  {
    id: 'whatsapp-crm-pago',
    title: 'WhatsApp → CRM → Link de pago',
    subtitle: 'Un cliente escribe y cobra sin que nadie toque el teclado.',
    terminalTitle: 'whatsapp → crm → pago',
    phoneHeader: 'Tienda · WhatsApp',
    initialMessage: 'Hola. Quiero 2 camperas talle L para retirar hoy.',
    steps: [
      {
        num: '01',
        system: 'WHATSAPP BUSINESS',
        title: 'Mensaje entrante',
        desc: 'Se recibe y se interpreta el pedido.',
        logs: [
          {
            time: '00:02',
            tag: 'IN',
            tagColor: 'text-[#38BDF8]',
            text: 'mensaje_recibido canal=whatsapp',
          },
        ],
        chatBubble: {
          from: 'bot',
          text: 'Hola Martín. Hay 2 unidades en talle L. Ya te las reservé.',
        },
      },
      {
        num: '02',
        system: 'CRM + STOCK',
        title: 'Registro automático',
        desc: 'Cliente creado, stock reservado, pedido abierto.',
        logs: [
          {
            time: '00:06',
            tag: 'CRM',
            tagColor: 'text-[#58CC02]',
            text: 'cliente.upsert · pedido #1048 abierto',
          },
          {
            time: '00:06',
            tag: 'STOCK',
            tagColor: 'text-[#58CC02]',
            text: 'reserva 2 u. · talle L',
          },
        ],
      },
      {
        num: '03',
        system: 'MERCADOPAGO',
        title: 'Cobro enviado',
        desc: 'El link de pago llega al cliente.',
        logs: [
          {
            time: '00:09',
            tag: 'PAGO',
            tagColor: 'text-[#58CC02]',
            text: 'link_generado $148.000 · enviado por WhatsApp',
          },
        ],
        chatBubble: {
          from: 'bot',
          text: 'Acá tenés tu link de pago listo para retirar sin demoras → mpago.la/1048',
        },
      },
    ],
    ctaPrompt:
      'Vi la micro-demo de WhatsApp → CRM → Link de pago y quiero aplicarlo en mi negocio.',
  },
  {
    id: 'consulta-turno',
    title: 'Consulta → Turno confirmado',
    subtitle: 'El asistente coordina agenda real y manda recordatorios automáticos.',
    terminalTitle: 'whatsapp → agenda → aviso',
    phoneHeader: 'Clínica · WhatsApp',
    initialMessage: 'Buenas, ¿tienen turno para esta semana después de las 17 hs?',
    steps: [
      {
        num: '01',
        system: 'WHATSAPP / WEB',
        title: 'Consulta interpretada',
        desc: 'Detecta preferencia horaria y especialidad.',
        logs: [
          {
            time: '00:02',
            tag: 'IN',
            tagColor: 'text-[#38BDF8]',
            text: 'consulta_turno franja=">17:00"',
          },
        ],
        chatBubble: {
          from: 'bot',
          text: '¡Hola! Tenemos libre Jueves 17:30 hs o Viernes 18:00 hs. ¿Cuál preferís?',
        },
      },
      {
        num: '02',
        system: 'GOOGLE CALENDAR',
        title: 'Turno reservado',
        desc: 'Bloquea el horario sin superposiciones.',
        logs: [
          {
            time: '00:05',
            tag: 'CAL',
            tagColor: 'text-[#58CC02]',
            text: 'evento.creado jue_1730 · paciente confirmado',
          },
        ],
      },
      {
        num: '03',
        system: 'RECORDATORIO',
        title: 'Aviso programado',
        desc: 'Envía confirmación 24 hs antes para reducir ausentismo.',
        logs: [
          {
            time: '00:08',
            tag: 'CRON',
            tagColor: 'text-[#58CC02]',
            text: 'recordatorio_24h agendado · whatsapp',
          },
        ],
        chatBubble: {
          from: 'bot',
          text: 'Listo, quedás agendado para el Jueves 17:30 hs. Te recordamos un día antes.',
        },
      },
    ],
    ctaPrompt:
      'Vi la micro-demo de Consulta → Turno confirmado y quiero automatizar mi agenda.',
  },
  {
    id: 'pago-factura-reporte',
    title: 'Pago → Factura + Stock + Reporte',
    subtitle: 'Cada cobro actualiza inventario, factura y te envía el cierre diario.',
    terminalTitle: 'banco → erp → resumen',
    phoneHeader: 'Resumen · Dueño',
    initialMessage: 'Transferencia recibida · $184.500 (Ref #1048)',
    steps: [
      {
        num: '01',
        system: 'MERCADOPAGO / BANCO',
        title: 'Cobro detectado',
        desc: 'Conciliación automática sin abrir planillas.',
        logs: [
          {
            time: '00:02',
            tag: 'PAY',
            tagColor: 'text-[#38BDF8]',
            text: 'pago_acreditado $184.500 ref=#1048',
          },
        ],
      },
      {
        num: '02',
        system: 'FACTURACIÓN + STOCK',
        title: 'Factura y stock al día',
        desc: 'Emite comprobante electrónico y descuenta inventario.',
        logs: [
          {
            time: '00:06',
            tag: 'AFIP',
            tagColor: 'text-[#58CC02]',
            text: 'factura_B emitida y enviada por email',
          },
          {
            time: '00:06',
            tag: 'ERP',
            tagColor: 'text-[#58CC02]',
            text: 'stock.actualizado sin errores',
          },
        ],
      },
      {
        num: '03',
        system: 'TU WHATSAPP',
        title: 'Cierre diario a las 19 hs',
        desc: 'Caja, ventas y alertas en un solo mensaje.',
        logs: [
          {
            time: '19:00',
            tag: 'MSG',
            tagColor: 'text-[#58CC02]',
            text: 'reporte_diario enviado al fundador',
          },
        ],
        chatBubble: {
          from: 'bot',
          text: 'Cierre de hoy: 19 ventas · $2.34M cobrados · 0 facturas pendientes.',
        },
      },
    ],
    ctaPrompt:
      'Vi la micro-demo de Pago → Factura + Stock + Reporte y quiero automatizar mi administración.',
  },
];

interface MicroDemosSectionProps {
  onSelectPrompt: (prompt: string) => void;
}

export const MicroDemosSection: React.FC<MicroDemosSectionProps> = ({
  onSelectPrompt,
}) => {
  const [selectedId, setSelectedId] = useState(DEMOS[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  const demo = DEMOS.find((d) => d.id === selectedId) ?? DEMOS[0];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(true);
  }, [selectedId]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % demo.steps.length);
    }, 3200);
    return () => clearInterval(t);
  }, [playing, demo.steps.length]);

  const visibleLogs = demo.steps.slice(0, stepIdx + 1).flatMap((s) => s.logs);
  const visibleReplies = demo.steps
    .slice(0, stepIdx + 1)
    .map((s) => s.chatBubble)
    .filter(Boolean);

  return (
    <section
      id="demos"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl space-y-14">
        {/* Header + Open Tab Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#BAE6FD]/60">
              06 — MICRO-DEMOS
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.02]">
              Verlo funcionando{' '}
              <span className="text-[#38BDF8]">explica más</span> que tres
              párrafos.
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-white/10 border-y border-white/10 w-full lg:w-[340px]">
            {DEMOS.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left py-3 text-xs sm:text-sm font-semibold transition-all flex items-center justify-between ${
                    active
                      ? 'text-white pl-3 border-l-2 border-l-[#38BDF8]'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  <span>{item.title}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Stage directly on Aurora — NO outer container card! */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Floating Realistic iPhone Mockup */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-[290px] rounded-[36px] border-2 border-white/15 bg-[#040F1C]/95 p-3.5 flex flex-col justify-between min-h-[410px] shadow-[0_30px_70px_rgba(0,0,0,0.6)]">
              <div>
                <div className="flex items-center gap-3 border-b border-white/10 pb-3 px-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#38BDF8] font-display text-xs font-bold text-[#061B33]">
                    C
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      {demo.phoneHeader}
                    </div>
                    <div className="font-mono text-[10px] text-[#58CC02]">
                      en línea
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-4">
                  <div className="rounded-2xl rounded-tl-sm bg-white/[0.07] px-3 py-2.5 text-xs text-white/85 leading-relaxed">
                    {demo.initialMessage}
                  </div>

                  <AnimatePresence>
                    {visibleReplies.map((msg, i) => (
                      <motion.div
                        key={`${demo.id}-msg-${i}`}
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="rounded-2xl rounded-tr-sm border border-[#38BDF8]/35 bg-[#0A2C4B]/90 px-3 py-2.5 text-xs text-[#E0F2FE] leading-relaxed"
                      >
                        {msg?.text}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-4 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[11px] text-white/35">
                Mensaje
              </div>
            </div>
          </div>

          {/* RIGHT: Controls + Open 3-Column Step Track + Sleek Terminal */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs sm:text-sm text-white/65">
                {demo.subtitle}
              </p>
              <div className="flex items-center gap-4 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="text-white hover:text-[#58CC02] transition-colors"
                >
                  {playing ? '❚❚ Pausar' : '▶ Reproducir'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStepIdx(0);
                    setPlaying(true);
                  }}
                  className="text-white/55 hover:text-white transition-colors"
                >
                  ↺ Reiniciar
                </button>
              </div>
            </div>

            {/* Open 3-Step Horizontal Track (NO boxes — just crisp top progress bars!) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {demo.steps.map((step, idx) => {
                const isDone = idx < stepIdx;
                const isCurrent = idx === stepIdx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => {
                      setStepIdx(idx);
                      setPlaying(false);
                    }}
                    className={`text-left pt-4 border-t-2 transition-all space-y-2 ${
                      isCurrent
                        ? 'border-t-[#38BDF8]'
                        : isDone
                        ? 'border-t-[#58CC02]'
                        : 'border-t-white/12 opacity-50 hover:opacity-85'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                      <span
                        className={
                          isCurrent
                            ? 'text-[#38BDF8]'
                            : isDone
                            ? 'text-[#58CC02]'
                            : 'text-white/40'
                        }
                      >
                        {step.num} · {step.system}
                      </span>
                      <span
                        className={
                          isCurrent
                            ? 'text-[#38BDF8]'
                            : isDone
                            ? 'text-[#58CC02]'
                            : 'text-white/30'
                        }
                      >
                        {isCurrent ? 'EN CURSO' : isDone ? 'LISTO' : 'ESPERA'}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="text-xs text-white/65 leading-relaxed">
                      {step.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Authentic Terminal Output */}
            <div className="rounded-xl border border-white/10 bg-[#030B14]/85 overflow-hidden">
              <div className="flex items-center gap-2 border-b border-white/8 px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="ml-2 font-mono text-[11px] text-white/45">
                  {demo.terminalTitle}
                </span>
              </div>
              <div className="p-4 font-mono text-xs space-y-2 min-h-[110px]">
                {visibleLogs.map((log, i) => (
                  <motion.div
                    key={`${demo.id}-log-${i}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-start gap-3"
                  >
                    <span className="text-white/35 shrink-0">{log.time}</span>
                    <span className={`font-bold shrink-0 w-11 ${log.tagColor}`}>
                      {log.tag}
                    </span>
                    <span className="text-white/80">{log.text}</span>
                  </motion.div>
                ))}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                  className="inline-block h-3.5 w-1.5 bg-[#58CC02] align-middle"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
              <span className="text-white/45">
                Tocá un paso para inspeccionarlo. Todo queda registrado.
              </span>
              <button
                type="button"
                onClick={() => onSelectPrompt(demo.ctaPrompt)}
                className="inline-flex items-center gap-1.5 font-semibold text-[#38BDF8] hover:text-[#58CC02] transition-colors"
              >
                <span>Quiero ver esto aplicado a mi negocio</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

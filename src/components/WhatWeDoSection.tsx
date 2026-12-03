import React, { useRef } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import {
  Layers,
  Bot,
  Target,
  Video,
  Percent,
  ArrowUpRight,
  CheckCircle2,
  Play,
  Search,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  BlurText,
  DecryptedText,
  Magnet,
  ShinyText,
  StarBorder,
  TiltedCard,
} from './reactbits';

interface WhatWeDoSectionProps {
  onSelectPrompt: (prompt: string) => void;
}

const SpotlightPillarCard: React.FC<{
  children: React.ReactNode;
  glowColor: string;
  delay?: number;
}> = ({ children, glowColor, delay = 0 }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(-300);
        mouseY.set(-300);
      }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#061B33]/85 backdrop-blur-2xl border border-white/20 hover:border-white/40 transition-all duration-300 shadow-[0_20px_60px_rgba(4,20,40,0.65)]"
    >
      <motion.div
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      {children}
    </motion.div>
  );
};

const SystemVisualStage: React.FC = () => (
  <div className="relative h-52 sm:h-56 w-full overflow-hidden border-b border-white/10 bg-[#041224]">
    <img
      src="/IMAGENES-PROYECTO-HONGKONG/pagina-peque.png"
      alt="Sistema a medida Codiarg"
      className="h-full w-full object-cover object-top opacity-75 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#061B33] via-[#061B33]/45 to-[#041224]/30" />

    <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#061B33]/85 backdrop-blur-md border border-white/20 px-3 py-1">
        <span className="h-2 w-2 rounded-full bg-rose-400" />
        <span className="h-2 w-2 rounded-full bg-amber-300" />
        <span className="h-2 w-2 rounded-full bg-[#58CC02]" />
        <span className="ml-1.5 font-mono text-[10px] text-[#BAE6FD]">
          tu-negocio.com
        </span>
      </div>

      <span className="inline-flex items-center gap-1 rounded-full bg-[#58CC02]/20 border border-[#58CC02]/50 backdrop-blur-md px-2.5 py-1 font-mono text-[10px] font-bold text-[#58CC02]">
        <Zap className="h-3 w-3" />
        0.6s LOAD
      </span>
    </div>

    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between">
      <div className="rounded-2xl bg-[#061B33]/90 backdrop-blur-xl border border-white/20 px-3.5 py-2 shadow-xl">
        <div className="text-[10px] font-mono uppercase tracking-wider text-[#BAE6FD]/80">
          Ventas directas
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-display text-xl font-bold text-white">
            0% comisión
          </span>
          <span className="text-[11px] font-bold text-[#58CC02]">
            100% tuyo
          </span>
        </div>
      </div>

      <span className="font-display text-5xl font-bold text-white/15 leading-none select-none">
        01
      </span>
    </div>
  </div>
);

const BotVisualStage: React.FC = () => (
  <div className="relative h-52 sm:h-56 w-full overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_20%,rgba(88,204,2,0.22),transparent_55%),linear-gradient(180deg,#041529_0%,#061B33_100%)] p-4 sm:p-5 flex flex-col justify-between">
    <div className="flex items-center justify-between">
      <div className="inline-flex items-center gap-2 rounded-full bg-[#58CC02]/15 border border-[#58CC02]/40 px-3 py-1">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#58CC02] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#58CC02]" />
        </span>
        <span className="font-mono text-[10px] font-bold text-[#58CC02]">
          BOT ACTIVO 24/7 • 03:14 AM
        </span>
      </div>

      <span className="font-display text-5xl font-bold text-white/15 leading-none select-none">
        02
      </span>
    </div>

    <div className="space-y-2.5 my-auto">
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.15 }}
        className="max-w-[78%] rounded-2xl rounded-tl-sm bg-white/10 border border-white/15 px-3.5 py-2 text-xs text-white/90 backdrop-blur-md"
      >
        Hola! Tienen stock y envíos para hoy? Necesito 3 unidades.
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.35 }}
        className="ml-auto max-w-[84%] rounded-2xl rounded-tr-sm bg-[#58CC02]/20 border border-[#58CC02]/45 px-3.5 py-2 text-xs text-white backdrop-blur-md shadow-lg"
      >
        <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#58CC02] mb-0.5">
          <Sparkles className="h-3 w-3" />
          <span>Respondió en 1.2s</span>
        </div>
        ¡Sí! Tenemos stock inmediato. Ya te reservé las 3 unidades y te paso el
        link para confirmar el envío hoy mismo.
      </motion.div>
    </div>
  </div>
);

const AdsVisualStage: React.FC = () => {
  const bars = [32, 45, 42, 60, 74, 88, 100];
  return (
    <div className="relative h-52 sm:h-56 w-full overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_20%_15%,rgba(0,150,246,0.28),transparent_55%),linear-gradient(180deg,#041529_0%,#061B33_100%)] p-4 sm:p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 flex items-center gap-2 rounded-full bg-white/[0.08] border border-white/20 px-3.5 py-1.5 text-xs text-white/90">
          <Search className="h-3.5 w-3.5 text-[#0096F6] shrink-0" />
          <span className="truncate font-mono text-[11px]">
            mejor servicio cerca mío
          </span>
        </div>
        <span className="font-display text-5xl font-bold text-white/15 leading-none select-none">
          03
        </span>
      </div>

      <div className="grid grid-cols-12 gap-3 items-end pt-2">
        <div className="col-span-7 rounded-2xl bg-[#061B33]/90 border border-[#0096F6]/45 p-3 shadow-lg space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="rounded bg-[#0096F6] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
              PATROCINADO #1
            </span>
            <span className="text-[10px] font-mono text-[#58CC02] font-bold">
              +312% Leads
            </span>
          </div>
          <div className="font-display text-sm font-bold text-white leading-tight">
            Tu Negocio — Atención Hoy
          </div>
          <div className="text-[11px] text-[#BAE6FD]/80 line-clamp-1">
            Captamos clientes en el instante exacto en que buscan comprar.
          </div>
        </div>

        <div className="col-span-5 rounded-2xl bg-white/[0.05] border border-white/15 p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-[#BAE6FD]">ROAS</span>
            <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#58CC02]">
              <TrendingUp className="h-3 w-3" />
              4.8x
            </span>
          </div>
          <div className="flex items-end justify-between gap-1 h-12">
            {bars.map((heightPct, i) => (
              <motion.div
                key={i}
                initial={{ height: '15%' }}
                whileInView={{ height: `${heightPct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.08 * i }}
                className={`w-full rounded-t-sm ${
                  i >= 5
                    ? 'bg-gradient-to-t from-[#0096F6] to-[#58CC02]'
                    : 'bg-[#0096F6]/45'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const VideoVisualStage: React.FC = () => (
  <div className="relative h-52 sm:h-56 w-full overflow-hidden border-b border-white/10 bg-[#041224]">
    <img
      src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=80"
      alt="Producción de videos y creativos comerciales"
      className="h-full w-full object-cover opacity-55 group-hover:scale-105 group-hover:opacity-70 transition-all duration-700"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#061B33] via-[#061B33]/50 to-[#041224]/45" />

    <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
      <div className="inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur-md border border-white/20 px-3 py-1">
        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
        <span className="font-mono text-[10px] font-bold text-white">
          HOOK 0:03 • REELS &amp; ADS
        </span>
      </div>
      <span className="font-display text-5xl font-bold text-white/20 leading-none select-none">
        04
      </span>
    </div>

    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 backdrop-blur-xl border-2 border-white/50 text-white shadow-[0_0_40px_rgba(88,204,2,0.45)] group-hover:scale-110 group-hover:bg-[#58CC02] group-hover:text-[#061B33] group-hover:border-[#58CC02] transition-all duration-300">
        <Play className="h-6 w-6 fill-current ml-0.5" />
      </div>
    </div>

    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#BAE6FD]">
          <span>00:03 / 00:30</span>
          <span className="text-[#58CC02] font-bold">
            CTR 4.2% • +68% retención
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#0096F6] to-[#58CC02]" />
        </div>
      </div>
    </div>
  </div>
);

const GROWTH_PILLARS = [
  {
    index: '01',
    title: 'Sistema a Medida',
    subtitle: 'Infraestructura pensada para convertir',
    description:
      'Construimos tu web, tienda online o plataforma propia desde cero: rápida en celulares, sin comisiones de terceros y lista para recibir tráfico pago.',
    highlights: [
      'Carga instantánea',
      'Panel propio de gestión',
      'Diseño orientado a ventas',
    ],
    icon: Layers,
    glowColor: 'rgba(0, 150, 246, 0.22)',
    prompt:
      'Quiero que mi negocio tenga un sistema o web a medida dentro del plan de crecimiento.',
    visual: <SystemVisualStage />,
  },
  {
    index: '02',
    title: 'Bot & Automatización 24/7',
    subtitle: 'Ningún cliente se queda sin respuesta',
    description:
      'Implementamos bots inteligentes en WhatsApp y web que atienden al instante, califican interesados, responden dudas y cierran o agendan ventas todo el día.',
    highlights: [
      'Respuesta en segundos',
      'Calificación automática',
      'Integrado a tu operación',
    ],
    icon: Bot,
    glowColor: 'rgba(88, 204, 2, 0.20)',
    prompt:
      'Quiero implementar un bot 24/7 que atienda consultas y cierre ventas automáticamente.',
    visual: <BotVisualStage />,
  },
  {
    index: '03',
    title: 'Google Ads & Tráfico Pago',
    subtitle: 'Demanda real con intención de compra',
    description:
      'Gestionamos campañas de Google Ads y pauta de alto rendimiento para que tu negocio aparezca justo cuando el cliente te está buscando.',
    highlights: [
      'Segmentación precisa',
      'Optimización semanal',
      'Métricas claras de retorno',
    ],
    icon: Target,
    glowColor: 'rgba(0, 150, 246, 0.22)',
    prompt:
      'Quiero escalar clientes con campañas de Google Ads y tráfico pago optimizado.',
    visual: <AdsVisualStage />,
  },
  {
    index: '04',
    title: 'Producción de Videos',
    subtitle: 'Creativos que frenan el scroll y venden',
    description:
      'Creamos videos cortos, anuncios y piezas audiovisuales con guion comercial para multiplicar el rendimiento de tus campañas y tu presencia digital.',
    highlights: [
      'Guion orientado a conversión',
      'Formatos para anuncios y redes',
      'Edición ágil y profesional',
    ],
    icon: Video,
    glowColor: 'rgba(88, 204, 2, 0.20)',
    prompt:
      'Quiero crear videos y creativos comerciales para mis anuncios y redes.',
    visual: <VideoVisualStage />,
  },
];

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({
  onSelectPrompt,
}) => {
  return (
    <section
      id="que-hacemos"
      className="relative z-10 py-24 sm:py-32 px-6 sm:px-12 border-t border-white/15"
    >
      <div className="mx-auto max-w-[1440px] space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#58CC02]">
              <span className="h-2 w-2 rounded-full bg-[#58CC02]" />
              <DecryptedText text="QUÉ HACEMOS // CONSULTORA DE CRECIMIENTO" />
            </div>

            <h2 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.02]">
              <BlurText text="Escalamos tus ventas con un" />{' '}
              <span className="bg-gradient-to-r from-white via-[#BAE6FD] to-[#58CC02] bg-clip-text text-transparent">
                plan integral por comisión.
              </span>
            </h2>
          </div>

          <p className="text-[#E0F2FE]/85 max-w-lg text-base sm:text-lg leading-relaxed">
            No somos una agencia que te cobra por promesas. Integramos
            tecnología, automatización, anuncios y contenido bajo un mismo plan
            comercial:{' '}
            <strong className="text-white">
              si vos vendés, nosotros ganamos.
            </strong>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {GROWTH_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <TiltedCard key={pillar.index} maxTilt={4}>
                <SpotlightPillarCard
                  glowColor={pillar.glowColor}
                  delay={idx * 0.06}
                >
                <div className="relative z-10">{pillar.visual}</div>

                <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8 space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/20 text-[#58CC02] shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#BAE6FD]">
                          {pillar.subtitle}
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-[#E0F2FE]/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-white/10">
                    <div className="flex flex-wrap gap-2">
                      {pillar.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/15 px-3 py-1 text-xs font-medium text-[#E0F2FE]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#58CC02]" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectPrompt(pillar.prompt)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#BAE6FD] hover:text-[#58CC02] transition-colors shrink-0 self-start sm:self-auto"
                    >
                      <span>Consultar</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </SpotlightPillarCard>
              </TiltedCard>
            );
          })}
        </div>

        <StarBorder
          roundedClassName="rounded-[2.25rem]"
          speed="7s"
          className="shadow-[0_24px_70px_rgba(4,20,40,0.65)]"
          innerClassName="relative overflow-hidden bg-gradient-to-r from-[#061B33]/95 via-[#092B50]/90 to-[#061B33]/95 p-8 sm:p-11"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#58CC02]/20 blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#58CC02]/15 border border-[#58CC02]/45 px-4 py-1 text-xs font-mono font-bold text-[#58CC02]">
                <Percent className="h-3.5 w-3.5" />
                <ShinyText text="MODELO ALINEADO A RESULTADOS" />
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                Trabajamos por comisión porque confiamos en nuestro sistema.
              </h3>

              <p className="text-sm sm:text-base text-[#E0F2FE]/85 leading-relaxed">
                Evaluamos tu negocio, definimos objetivos claros y montamos el
                ecosistema completo de ventas. Vos te enfocás en entregar tu
                producto o servicio; nosotros nos encargamos de escalar tu
                facturación.
              </p>
            </div>

            <Magnet strength={0.22}>
              <button
                type="button"
                onClick={() =>
                  onSelectPrompt(
                    'Quiero saber si mi negocio califica para el plan integral de escalamiento por comisión.'
                  )
                }
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white hover:bg-[#58CC02] text-[#061B33] px-7 py-4 text-sm sm:text-base font-bold transition-all shadow-[0_12px_35px_rgba(255,255,255,0.2)] shrink-0"
              >
                <span>Evaluar mi negocio</span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnet>
          </div>
        </StarBorder>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Bot,
  Megaphone,
  Video,
  ArrowUpRight,
  Handshake,
  Cpu,
  Zap,
  Sparkles,
} from 'lucide-react';
import {
  BlurText,
  DecryptedText,
  GlareHover,
  Magnet,
  ShinyText,
  StarBorder,
} from './reactbits';

interface AboutUsSectionProps {
  onSelectService: (prompt: string) => void;
}

const ABOUT_PILLARS = [
  {
    index: '01',
    icon: Handshake,
    tag: 'RESULTADOS',
    title: 'Socios en facturación',
    marquee: 'COMISIÓN REAL • CRECIMIENTO MEDIBLE • CERO HUMO •',
    description:
      'Medimos nuestro trabajo por las ventas reales que generamos, no por métricas vacías ni entregas sin impacto.',
  },
  {
    index: '02',
    icon: Cpu,
    tag: 'ECOSISTEMA',
    title: 'Tecnología + Marketing juntos',
    marquee: 'SISTEMAS A MEDIDA • BOTS IA • GOOGLE ADS • VIDEOS •',
    description:
      'Unimos ingeniería de software, bots con IA y campañas de adquisición bajo un mismo equipo para que todo encaje.',
  },
  {
    index: '03',
    icon: Zap,
    tag: 'EJECUCIÓN',
    title: 'Trato directo y ejecución ágil',
    marquee: 'SIN INTERMEDIARIOS • EQUIPO DIRECTO • VELOCIDAD •',
    description:
      'Sin intermediarios ni burocracia de agencia tradicional. Hablás directo con quienes diseñan, programan y escalan tu proyecto.',
  },
];

const INDIVIDUAL_SERVICES = [
  {
    id: 'sistema-a-medida',
    index: '01',
    badge: 'TECNOLOGÍA',
    title: 'Sistema a Medida',
    shortTitle: 'Sistema',
    headline: 'Tu web, tienda o plataforma propia sin pagar comisiones mensuales.',
    description:
      'Diseñamos y programamos desde cero la infraestructura exacta que tu negocio necesita para vender rápido en celulares y ordenar tu operación.',
    deliverables: [
      'Carga instantánea en celulares',
      'Panel simple para gestionar todo',
      'Código 100% tuyo sin abonos por venta',
    ],
    prompt:
      'Me interesa contratar solamente el servicio de Sistema a Medida para mi negocio.',
    icon: Layers,
    gradient: 'from-[#0096F6]/35 via-[#061B33]/90 to-[#061B33]',
    accentHex: '#0096F6',
  },
  {
    id: 'bot',
    index: '02',
    badge: 'AUTOMATIZACIÓN',
    title: 'Bot 24/7',
    shortTitle: 'Bot 24/7',
    headline: 'Atención instantánea en WhatsApp y web que nunca deja enfriar un lead.',
    description:
      'Implementamos asistentes entrenados con tu negocio que responden dudas en segundos, califican compradores reales y agendan o cierran ventas.',
    deliverables: [
      'Respuestas en segundos todo el día',
      'Calificación automática de interesados',
      'Derivación ordenada a tu equipo',
    ],
    prompt:
      'Me interesa contratar solamente el servicio de Bot 24/7 para automatizar mis consultas y ventas.',
    icon: Bot,
    gradient: 'from-[#58CC02]/30 via-[#061B33]/90 to-[#061B33]',
    accentHex: '#58CC02',
  },
  {
    id: 'manejo-anuncios',
    index: '03',
    badge: 'PERFORMANCE',
    title: 'Manejo de Anuncios',
    shortTitle: 'Anuncios',
    headline: 'Aparecé primero en Google justo cuando tu cliente quiere comprar.',
    description:
      'Creamos, optimizamos y medimos campañas de Google Ads y tráfico pago enfocadas en atraer demanda calificada con retorno claro.',
    deliverables: [
      'Segmentación por intención real',
      'Optimización semanal de presupuesto',
      'Reportes claros de leads y ventas',
    ],
    prompt:
      'Me interesa contratar solamente el servicio de Manejo de Anuncios (Google Ads / tráfico pago).',
    icon: Megaphone,
    gradient: 'from-[#0096F6]/35 via-[#061B33]/90 to-[#061B33]',
    accentHex: '#0096F6',
  },
  {
    id: 'creacion-videos',
    index: '04',
    badge: 'CONTENIDO',
    title: 'Creación de Videos',
    shortTitle: 'Videos',
    headline: 'Piezas cortas pensadas para frenar el scroll y convertir en pauta.',
    description:
      'Armamos guiones comerciales y editamos videos dinámicos diseñados específicamente para multiplicar el rendimiento de tus anuncios y redes.',
    deliverables: [
      'Guiones con gancho en los primeros 3s',
      'Edición profesional para Reels y Ads',
      'Variantes listas para testear',
    ],
    prompt:
      'Me interesa contratar solamente el servicio de Creación de Videos para mi marca.',
    icon: Video,
    gradient: 'from-[#58CC02]/30 via-[#061B33]/90 to-[#061B33]',
    accentHex: '#58CC02',
  },
];

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({
  onSelectService,
}) => {
  const [hoveredPillar, setHoveredPillar] = useState<number | null>(0);
  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);

  return (
    <section
      id="quienes-somos"
      className="relative z-10 py-24 sm:py-32 px-6 sm:px-12 border-t border-white/15"
    >
      <div className="mx-auto max-w-[1440px] space-y-28">
        {/* ================================================================
            PART 1: QUIÉNES SOMOS — Interactive FlowingMenu Rows (No generic 3-card grid)
            ================================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#58CC02]">
              <span className="h-2 w-2 rounded-full bg-[#58CC02]" />
              <DecryptedText text="QUIÉNES SOMOS // EQUIPO CODIARG" />
            </div>

            <h2 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.02]">
              <BlurText text="Ingeniería y ventas," />{' '}
              <span className="bg-gradient-to-r from-white via-[#BAE6FD] to-[#58CC02] bg-clip-text text-transparent">
                bajo el mismo techo.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#E0F2FE]/85 leading-relaxed">
              Somos una consultora argentina nacida desde la ingeniería de
              software. Vimos demasiados negocios gastar fortunas en agencias y
              sistemas desconectados que no traían ventas. Por eso creamos
              Codiarg: un equipo que construye tu tecnología, automatiza tu
              atención y trae clientes reales con foco total en resultados.
            </p>

            <div className="inline-flex items-center gap-3 rounded-2xl bg-[#061B33]/85 border border-white/20 px-5 py-3.5 backdrop-blur-xl">
              <img
                src="/codiarg-logo.png"
                alt="Codiarg"
                className="h-9 w-9 object-contain"
              />
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#BAE6FD]">
                  FILOSOFÍA CODIARG
                </div>
                <ShinyText
                  text="Tecnología propia + adquisición real"
                  className="text-sm font-bold"
                />
              </div>
            </div>
          </div>

          {/* Right: React Bits FlowingMenu-inspired interactive rows */}
          <div className="lg:col-span-7 divide-y divide-white/20 border-y border-white/20">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isActive = hoveredPillar === idx;
              return (
                <div
                  key={pillar.index}
                  onMouseEnter={() => setHoveredPillar(idx)}
                  onClick={() => setHoveredPillar(idx)}
                  className="group relative overflow-hidden py-7 sm:py-8 px-4 sm:px-6 cursor-pointer transition-colors"
                >
                  {/* Animated Flowing Marquee Background on active row */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="pointer-events-none absolute inset-0 z-0 flex items-center bg-gradient-to-r from-[#061B33]/95 via-[#0074D9]/35 to-[#061B33]/95"
                      >
                        <motion.div
                          animate={{ x: ['0%', '-50%'] }}
                          transition={{
                            duration: 18,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                          className="flex w-max items-center gap-8 whitespace-nowrap opacity-15"
                        >
                          {[...Array(4)].map((_, i) => (
                            <span
                              key={i}
                              className="font-display text-4xl sm:text-5xl font-bold text-white"
                            >
                              {pillar.marquee}
                            </span>
                          ))}
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="relative z-10 flex items-start gap-5 sm:gap-7">
                    <span
                      className={`font-mono text-sm font-bold pt-1 transition-colors ${
                        isActive ? 'text-[#58CC02]' : 'text-white/40'
                      }`}
                    >
                      /{pillar.index}
                    </span>

                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <Icon
                            className={`h-5 w-5 transition-colors ${
                              isActive ? 'text-[#58CC02]' : 'text-[#BAE6FD]/70'
                            }`}
                          />
                          <h3
                            className={`font-display text-2xl sm:text-3xl font-bold transition-all ${
                              isActive
                                ? 'text-white translate-x-1'
                                : 'text-[#BAE6FD] group-hover:text-white'
                            }`}
                          >
                            {pillar.title}
                          </h3>
                        </div>

                        <span className="hidden sm:inline-block rounded-full border border-white/20 bg-[#061B33]/80 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-[#BAE6FD]">
                          {pillar.tag}
                        </span>
                      </div>

                      <p
                        className={`text-sm sm:text-base leading-relaxed transition-colors ${
                          isActive ? 'text-[#E0F2FE]' : 'text-[#E0F2FE]/65'
                        }`}
                      >
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================================================================
            PART 2: SERVICIOS INDIVIDUALES — Interactive Expanding Accordion Panels
            (Replaces the generic 4-equal-cards grid)
            ================================================================ */}
        <div
          id="servicios-individuales"
          className="pt-16 border-t border-white/15 space-y-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#BAE6FD]">
                <span className="h-2 w-2 rounded-full bg-[#0096F6]" />
                <DecryptedText text="MODULAR // SERVICIOS POR SEPARADO" />
              </div>

              <h3 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.05]">
                <BlurText text="¿Preferís contratar" />{' '}
                <span className="bg-gradient-to-r from-white via-[#BAE6FD] to-[#58CC02] bg-clip-text text-transparent">
                  solo un servicio?
                </span>{' '}
                También se puede.
              </h3>
            </div>

            <p className="text-sm sm:text-base text-[#E0F2FE]/80 max-w-md leading-relaxed">
              Elegí cualquiera de los 4 módulos para explorarlo y consultarlo de
              forma independiente, sin necesidad de contratar el plan completo.
            </p>
          </div>

          {/* Interactive Expanding Horizontal Panels (Desktop) / Tap-to-Expand (Mobile) */}
          <div className="flex flex-col lg:flex-row gap-4 lg:h-[430px]">
            {INDIVIDUAL_SERVICES.map((service, idx) => {
              const Icon = service.icon;
              const isActive = activeServiceIdx === idx;

              return (
                <motion.div
                  key={service.id}
                  layout
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  onClick={() => setActiveServiceIdx(idx)}
                  transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                  className={`relative cursor-pointer overflow-hidden rounded-[2rem] border transition-colors duration-300 ${
                    isActive
                      ? 'lg:flex-[2.6] border-white/40 shadow-[0_24px_70px_rgba(4,20,40,0.75)]'
                      : 'lg:flex-[0.85] border-white/15 hover:border-white/30'
                  }`}
                >
                  <GlareHover className="h-full w-full">
                    <div
                      className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${service.gradient} backdrop-blur-2xl p-6 sm:p-8`}
                    >
                      {/* Subtle ambient corner glow for active panel */}
                      {isActive && (
                        <div
                          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-30 blur-3xl"
                          style={{ background: service.accentHex }}
                        />
                      )}

                      {/* Top Bar: Index + Icon + Badge */}
                      <div className="relative z-10 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#061B33]/85 border border-white/20 shrink-0"
                            style={{ color: service.accentHex }}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          {!isActive && (
                            <span className="lg:hidden font-display text-xl font-bold text-white">
                              {service.title}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {isActive && (
                            <span className="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[10px] font-mono font-bold tracking-[0.18em] text-[#BAE6FD]">
                              {service.badge}
                            </span>
                          )}
                          <span className="font-mono text-sm font-bold text-white/45">
                            /{service.index}
                          </span>
                        </div>
                      </div>

                      {/* Collapsed Desktop Vertical Label vs Expanded Full Content */}
                      {isActive ? (
                        <motion.div
                          key={`content-${service.id}`}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="relative z-10 mt-6 flex flex-1 flex-col justify-between gap-6"
                        >
                          <div className="space-y-3">
                            <h4 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                              {service.title}
                            </h4>
                            <p className="text-sm sm:text-base font-semibold text-[#BAE6FD]">
                              {service.headline}
                            </p>
                            <p className="text-sm text-[#E0F2FE]/80 leading-relaxed max-w-xl">
                              {service.description}
                            </p>

                            <div className="flex flex-wrap gap-2 pt-2">
                              {service.deliverables.map((item) => (
                                <span
                                  key={item}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-[#061B33]/80 border border-white/20 px-3.5 py-1 text-xs font-medium text-white"
                                >
                                  <Sparkles
                                    className="h-3 w-3"
                                    style={{ color: service.accentHex }}
                                  />
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-2">
                            <Magnet strength={0.18}>
                              <StarBorder roundedClassName="rounded-full" speed="4s">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectService(service.prompt);
                                  }}
                                  className="inline-flex items-center gap-2.5 rounded-full bg-[#061B33] hover:bg-[#0A2542] px-6 py-3 text-sm font-bold text-white transition-colors"
                                >
                                  <span>Consultar {service.title}</span>
                                  <ArrowUpRight className="h-4 w-4 text-[#58CC02]" />
                                </button>
                              </StarBorder>
                            </Magnet>
                          </div>
                        </motion.div>
                      ) : (
                        <div className="relative z-10 mt-4 lg:mt-auto flex items-center lg:items-end justify-between">
                          <div className="hidden lg:block">
                            <div className="font-display text-2xl font-bold text-white/85 leading-tight">
                              {service.shortTitle}
                            </div>
                            <div className="mt-1 text-xs font-mono text-[#BAE6FD]/65">
                              Pasá el cursor →
                            </div>
                          </div>
                          <div className="lg:hidden text-xs font-mono text-[#BAE6FD]/75">
                            Tocar para ver detalle →
                          </div>
                        </div>
                      )}
                    </div>
                  </GlareHover>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

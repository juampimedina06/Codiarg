import React, { useRef } from 'react';
import {
  Layers,
  Bot,
  Target,
  Video,
  Percent,
  ArrowUpRight,
  CheckCircle2,
  Play,
  Sparkles,
  Zap,
  MessageCircle,
  ShoppingBag,
  CalendarCheck,
  TrendingUp,
  Globe,
} from 'lucide-react';
import {
  BlurText,
  DecryptedText,
  Magnet,
  ShinyText,
  StarBorder,
} from './reactbits';
import { BentoGrid, BentoCard } from './ui/BentoGrid';
import { BorderBeam } from './ui/BorderBeam';
import { SafariMockup } from './ui/SafariMockup';
import { AnimatedList } from './ui/AnimatedList';
import { AnimatedBeam } from './ui/AnimatedBeam';
import { NumberTicker } from './ui/NumberTicker';

interface WhatWeDoSectionProps {
  onSelectPrompt: (prompt: string) => void;
}

const BOT_NOTIFICATIONS = [
  {
    id: '1',
    title: 'Pedido cerrado por WhatsApp',
    subtitle: 'Cliente eligió talles y pagó sin intervención humana',
    time: 'ahora',
    badge: '+$84.500',
    icon: ShoppingBag,
    color: '#58CC02',
  },
  {
    id: '2',
    title: 'Turno agendado automáticamente',
    subtitle: 'Clínica Estética • Jueves 16:30 hs confirmado',
    time: 'hace 1m',
    badge: 'Confirmado',
    icon: CalendarCheck,
    color: '#0096F6',
  },
  {
    id: '3',
    title: 'Lead calificado en 2 segundos',
    subtitle: 'Presupuesto validado • Derivado al equipo comercial',
    time: 'hace 3m',
    badge: 'Alta intención',
    icon: MessageCircle,
    color: '#58CC02',
  },
  {
    id: '4',
    title: 'Carrito recuperado 24/7',
    subtitle: 'Seguimiento automático envió link de pago directo',
    time: 'hace 5m',
    badge: 'Recuperado',
    icon: Zap,
    color: '#0096F6',
  },
];

const SystemSafariStage: React.FC = () => (
  <div className="relative flex h-full min-h-[16rem] w-full flex-col justify-end p-5 sm:p-6 pb-0 bg-[radial-gradient(circle_at_25%_15%,rgba(0,150,246,0.22),transparent_60%)]">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#58CC02]/15 border border-[#58CC02]/40 px-3 py-1 font-mono text-[10px] font-bold text-[#58CC02]">
        <Zap className="h-3 w-3" />
        CARGA &lt; 0.6s EN CELULAR
      </span>
      <span className="rounded-full bg-white/[0.08] border border-white/15 px-3 py-1 font-mono text-[10px] text-[#BAE6FD]">
        0% COMISIÓN POR VENTA
      </span>
    </div>

    <div className="translate-y-2 transition-transform duration-500 ease-out group-hover:translate-y-0">
      <SafariMockup
        url="elpequenohongkong.com"
        imageSrc="/IMAGENES-PROYECTO-HONGKONG/pagina-peque.png"
        alt="Sistema web a medida Codiarg en Safari"
      />
    </div>
  </div>
);

const BotAnimatedListStage: React.FC = () => (
  <div className="relative flex h-full min-h-[16rem] w-full flex-col justify-between p-5 sm:p-6 bg-[radial-gradient(circle_at_80%_15%,rgba(88,204,2,0.18),transparent_58%)]">
    <div className="flex items-center justify-between mb-3">
      <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#58CC02]">
        <span className="h-2 w-2 rounded-full bg-[#58CC02] animate-pulse" />
        AGENTE ACTIVO • 24/7
      </span>
      <span className="font-mono text-[11px] text-[#BAE6FD]/80">
        Resp. &lt; 2s
      </span>
    </div>

    <div className="relative overflow-hidden">
      <AnimatedList delay={2400} maxVisible={3}>
        {BOT_NOTIFICATIONS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#041428]/90 px-3.5 py-3 backdrop-blur-xl shadow-lg"
            >
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15"
                style={{ backgroundColor: `${item.color}20` }}
              >
                <Icon className="h-4 w-4 text-[#58CC02]" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-xs font-bold text-white">
                    {item.title}
                  </p>
                  <span className="shrink-0 font-mono text-[10px] font-bold text-[#58CC02]">
                    {item.badge}
                  </span>
                </div>
                <p className="truncate text-[11px] text-[#BAE6FD]/75">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </AnimatedList>
    </div>
  </div>
);

const AdsEcosystemBeamStage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const adsRef = useRef<HTMLDivElement>(null);
  const webRef = useRef<HTMLDivElement>(null);
  const reelsRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const salesRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative flex h-full min-h-[16rem] w-full flex-col justify-between p-5 sm:p-6 bg-[radial-gradient(circle_at_50%_40%,rgba(0,150,246,0.2),transparent_65%)]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#BAE6FD]">
          EMBUDO CONECTADO
        </span>
        <div className="inline-flex items-baseline gap-1 font-mono text-xs font-bold text-[#58CC02]">
          <NumberTicker value={320} prefix="+" suffix="%" />
          <span className="text-[10px] text-white/60 font-normal">ROAS</span>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative flex h-44 w-full items-center justify-between px-2 sm:px-4"
      >
        {/* Left Inputs */}
        <div className="relative z-10 flex flex-col justify-between h-36">
          <div
            ref={adsRef}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#041428] shadow-lg"
            title="Google Ads"
          >
            <Target className="h-4 w-4 text-[#0096F6]" />
          </div>
          <div
            ref={webRef}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#041428] shadow-lg"
            title="Web a Medida"
          >
            <Globe className="h-4 w-4 text-[#BAE6FD]" />
          </div>
          <div
            ref={reelsRef}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#041428] shadow-lg"
            title="Reels & Ads"
          >
            <Video className="h-4 w-4 text-[#58CC02]" />
          </div>
        </div>

        {/* Center Codiarg Hub */}
        <div
          ref={hubRef}
          className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#58CC02]/70 bg-[#061B33] p-2.5 shadow-[0_0_35px_rgba(88,204,2,0.35)]"
        >
          <img
            src="/codiarg-logo.png"
            alt="Codiarg Hub"
            className="h-full w-full object-contain"
          />
        </div>

        {/* Right Output: Sales */}
        <div
          ref={salesRef}
          className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#58CC02]/60 bg-[#58CC02]/15 shadow-[0_0_25px_rgba(88,204,2,0.25)]"
          title="Ventas Escaladas"
        >
          <TrendingUp className="h-5 w-5 text-[#58CC02]" />
        </div>

        {/* Animated Beams */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={adsRef}
          toRef={hubRef}
          curvature={-28}
          duration={2.8}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={webRef}
          toRef={hubRef}
          curvature={0}
          duration={3.1}
          delay={0.4}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={reelsRef}
          toRef={hubRef}
          curvature={28}
          duration={2.9}
          delay={0.8}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={hubRef}
          toRef={salesRef}
          curvature={0}
          duration={2.4}
          gradientStartColor="#58CC02"
          gradientStopColor="#FFFFFF"
        />
      </div>
    </div>
  );
};

const VideoReelStage: React.FC = () => (
  <div className="relative flex h-full min-h-[16rem] w-full items-center justify-between gap-5 p-5 sm:p-6 bg-[radial-gradient(circle_at_75%_30%,rgba(88,204,2,0.2),transparent_60%)]">
    {/* Left Creative Metrics */}
    <div className="flex-1 space-y-3">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] border border-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#58CC02]">
        <Sparkles className="h-3 w-3" />
        REELS &amp; VIDEO ADS
      </span>

      <div className="grid grid-cols-2 gap-2.5 max-w-xs">
        <div className="rounded-2xl border border-white/15 bg-[#041428]/85 p-3">
          <div className="font-mono text-[10px] text-[#BAE6FD]/70">HOOK 3s</div>
          <div className="font-display text-xl font-bold text-white">
            <NumberTicker value={78} suffix="%" />
          </div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-[#041428]/85 p-3">
          <div className="font-mono text-[10px] text-[#BAE6FD]/70">CTR ADS</div>
          <div className="font-display text-xl font-bold text-[#58CC02]">
            <NumberTicker value={4.8} decimalPlaces={1} suffix="x" />
          </div>
        </div>
      </div>

      <p className="text-xs text-[#BAE6FD]/75 max-w-xs hidden sm:block">
        Guión comercial, edición dinámica y variantes listas para escalar pauta
        sin quemar presupuesto.
      </p>
    </div>

    {/* Right Mini Vertical Phone Reel Frame (ready for real .mp4 video) */}
    <div className="relative w-32 sm:w-36 shrink-0 rounded-[1.75rem] border-2 border-white/25 bg-[#041224] p-1.5 shadow-[0_20px_50px_rgba(2,10,24,0.85)] transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-[1.03]">
      <div className="mx-auto mb-1 h-1 w-10 rounded-full bg-white/20" />
      <div className="relative aspect-[9/15] w-full overflow-hidden rounded-[1.35rem] bg-[#061B33]">
        <img
          src="/IMAGENES-PROYECTO-TOMAS/tomas-1.png"
          alt="Preview de reel comercial"
          className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041428]/90 via-transparent to-[#041428]/30" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#58CC02] text-[#061B33] shadow-[0_0_25px_rgba(88,204,2,0.65)] transition-transform group-hover:scale-110">
            <Play className="h-4 w-4 fill-current ml-0.5" />
          </div>
        </div>

        <div className="absolute bottom-2.5 inset-x-2.5">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/25">
            <div className="h-full w-2/3 rounded-full bg-[#58CC02]" />
          </div>
          <div className="mt-1 flex items-center justify-between font-mono text-[9px] text-white/85">
            <span>00:14</span>
            <span>9:16 HD</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({
  onSelectPrompt,
}) => {
  return (
    <section
      id="que-hacemos"
      className="relative z-10 py-24 sm:py-32 px-6 sm:px-12 border-t border-white/15"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#58CC02] animate-ping" />
              <DecryptedText
                text="QUÉ HACEMOS // SISTEMA DE CRECIMIENTO"
                className="text-xs font-bold uppercase tracking-[0.25em] text-[#58CC02]"
              />
            </div>

            <h2 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.0]">
              <BlurText text="Todo lo que necesitás para" />{' '}
              <span className="bg-gradient-to-r from-white via-[#BAE6FD] to-[#58CC02] bg-clip-text text-transparent">
                vender en serio.
              </span>
            </h2>
          </div>

          <p className="text-[#E0F2FE]/85 max-w-lg text-base sm:text-lg leading-relaxed">
            No entregamos piezas sueltas. Conectamos tu tecnología, tu atención
            automática y tu pauta en una sola máquina de facturación.
          </p>
        </div>

        {/* Magic UI Asymmetric Bento Grid */}
        <BentoGrid>
          <BentoCard
            className="lg:col-span-7"
            name="Sistema o Web a Medida"
            tag="01 • INFRAESTRUCTURA"
            description="Tiendas, plataformas y paneles rápidos hechos desde cero para tu operación, sin abonos mensuales ni comisiones por venta."
            icon={Layers}
            background={<SystemSafariStage />}
            ctaLabel="Cotizar mi sistema"
            withBorderBeam
            beamColorFrom="#0096F6"
            beamColorTo="#58CC02"
            delay={0}
            onCtaClick={() =>
              onSelectPrompt(
                'Necesito un sistema o plataforma web a medida para escalar mi negocio.'
              )
            }
          />

          <BentoCard
            className="lg:col-span-5"
            name="Bot IA que Atiende 24/7"
            tag="02 • AUTOMATIZACIÓN"
            description="Responde consultas en segundos, califica leads reales y agenda o cierra pedidos por WhatsApp y web mientras dormís."
            icon={Bot}
            background={<BotAnimatedListStage />}
            ctaLabel="Quiero un bot 24/7"
            delay={0.08}
            onCtaClick={() =>
              onSelectPrompt(
                'Quiero implementar un bot inteligente 24/7 que atienda y cierre ventas automáticamente.'
              )
            }
          />

          <BentoCard
            className="lg:col-span-5"
            name="Google Ads & Tráfico Pago"
            tag="03 • ADQUISICIÓN"
            description="Campañas orientadas a compradores con intención real, conectadas directo a tu web y tu bot para maximizar retorno."
            icon={Target}
            background={<AdsEcosystemBeamStage />}
            ctaLabel="Escalar con anuncios"
            delay={0.14}
            onCtaClick={() =>
              onSelectPrompt(
                'Quiero atraer más clientes con campañas de Google Ads enfocadas en ventas.'
              )
            }
          />

          <BentoCard
            className="lg:col-span-7"
            name="Videos & Creativos que Convierten"
            tag="04 • CONTENIDO"
            description="Guiones con gancho en los primeros 3 segundos y edición de alto impacto pensada para frenar el scroll y vender en pauta."
            icon={Video}
            background={<VideoReelStage />}
            ctaLabel="Potenciar mis videos"
            withBorderBeam
            beamColorFrom="#58CC02"
            beamColorTo="#0096F6"
            delay={0.2}
            onCtaClick={() =>
              onSelectPrompt(
                'Quiero producir videos y creativos que conviertan en redes y anuncios.'
              )
            }
          />
        </BentoGrid>

        {/* Flagship Offer Banner: Plan Integral por Comisión */}
        <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-r from-[#061B33]/95 via-[#082647]/90 to-[#061B33]/95 p-7 sm:p-10 backdrop-blur-2xl shadow-[0_25px_80px_rgba(2,10,24,0.75)]">
          <BorderBeam size={280} duration={11} colorFrom="#58CC02" colorTo="#0096F6" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#58CC02]/15 border border-[#58CC02]/45 px-3.5 py-1 text-xs font-mono font-bold text-[#58CC02]">
                <Percent className="h-3.5 w-3.5" />
                <span>MODELO PARTNER • PLAN INTEGRAL POR COMISIÓN</span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                ¿Querés que seamos socios de tu crecimiento?{' '}
                <ShinyText text="Ganamos cuando vos vendés." />
              </h3>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm text-[#BAE6FD]">
                {[
                  'Sistema + Bot + Ads + Videos integrados',
                  'Alineados 100% a facturación real',
                  'Cupos limitados por rubro',
                ].map((point) => (
                  <span key={point} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#58CC02] shrink-0" />
                    <span>{point}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <Magnet strength={0.2}>
                <StarBorder roundedClassName="rounded-full" speed="3.5s">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPrompt(
                        'Quiero aplicar al Plan Integral por Comisión para escalar las ventas de mi negocio.'
                      )
                    }
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#061B33] hover:bg-[#0A2542] text-white px-7 py-4 text-sm sm:text-base font-bold transition-colors"
                  >
                    <span>Aplicar al Plan por Comisión</span>
                    <ArrowUpRight className="h-5 w-5 text-[#58CC02]" />
                  </button>
                </StarBorder>
              </Magnet>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

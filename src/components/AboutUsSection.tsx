import React from 'react';
import {
  Layers,
  Bot,
  Megaphone,
  Video,
  Handshake,
  Cpu,
  Zap,
  TrendingUp,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { BlurText, DecryptedText, ShinyText } from './reactbits';
import { StickyScrollReveal, StickyScrollItem } from './ui/StickyScrollReveal';
import { ExpandableCards, ExpandableCardItem } from './ui/ExpandableCards';
import { NumberTicker } from './ui/NumberTicker';
import { BorderBeam } from './ui/BorderBeam';

interface AboutUsSectionProps {
  onSelectService: (prompt: string) => void;
}

const STICKY_PILLARS: StickyScrollItem[] = [
  {
    id: 'socios-facturacion',
    index: '01',
    tag: 'RESULTADOS',
    title: 'Socios en facturación, no una agencia más.',
    description:
      'Medimos nuestro trabajo por las ventas reales que generamos, no por métricas vacías, likes ni entregas que quedan juntando polvo.',
    highlights: ['Comisión real', 'Crecimiento medible', 'Cero humo'],
    content: (
      <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-9 bg-[radial-gradient(circle_at_80%_20%,rgba(88,204,2,0.28),transparent_55%),linear-gradient(160deg,#051A32_0%,#030F1F_100%)]">
        <BorderBeam size={200} duration={10} colorFrom="#58CC02" colorTo="#0096F6" />

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#58CC02]/15 border border-[#58CC02]/45 px-3.5 py-1 font-mono text-[11px] font-bold text-[#58CC02]">
            <Handshake className="h-3.5 w-3.5" />
            ALINEACIÓN 100%
          </span>
          <span className="font-mono text-xs text-white/50">KPI PRINCIPAL</span>
        </div>

        <div className="space-y-2 my-6">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#BAE6FD]/75">
            Impacto en facturación
          </div>
          <div className="font-display text-5xl sm:text-6xl font-bold text-white tracking-tight">
            <NumberTicker value={3.4} decimalPlaces={1} suffix="x" />
          </div>
          <p className="text-sm text-[#E0F2FE]/75 max-w-sm">
            Retorno promedio al integrar web rápida, bot 24/7 y campañas con
            intención real de compra.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#58CC02]">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Foco comercial</span>
            </div>
            <p className="mt-1 text-[11px] text-[#BAE6FD]/75">
              Cada pantalla existe para convertir.
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0096F6]" />
              <span>Código 100% tuyo</span>
            </div>
            <p className="mt-1 text-[11px] text-[#BAE6FD]/75">
              Sin ataduras ni abonos ocultos.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'tecnologia-marketing',
    index: '02',
    tag: 'ECOSISTEMA',
    title: 'Tecnología + Marketing bajo el mismo techo.',
    description:
      'Vimos demasiados negocios gastar fortunas en programadores por un lado y agencias por otro que nunca se hablan. Acá unimos código, bots con IA y pauta en un solo equipo.',
    highlights: ['Sistemas a medida', 'Bots IA', 'Google Ads + Videos'],
    content: (
      <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-9 bg-[radial-gradient(circle_at_20%_25%,rgba(0,150,246,0.3),transparent_55%),linear-gradient(160deg,#051A32_0%,#030F1F_100%)]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0096F6]/15 border border-[#0096F6]/45 px-3.5 py-1 font-mono text-[11px] font-bold text-[#BAE6FD]">
            <Cpu className="h-3.5 w-3.5 text-[#0096F6]" />
            STACK INTEGRADO
          </span>
          <img
            src="/codiarg-logo.png"
            alt="Codiarg"
            className="h-9 w-9 object-contain"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 my-4">
          {[
            { icon: Layers, label: 'Web & Sistemas', sub: 'React • Next.js • Cloud' },
            { icon: Bot, label: 'Bots IA 24/7', sub: 'WhatsApp • Calificación' },
            { icon: Megaphone, label: 'Google Ads', sub: 'Tráfico de alta intención' },
            { icon: Video, label: 'Video Creativos', sub: 'Reels & Ads que venden' },
          ].map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.label}
                className="rounded-2xl border border-white/15 bg-[#041428]/85 p-4 backdrop-blur-md"
              >
                <Icon className="h-5 w-5 text-[#58CC02] mb-2" />
                <div className="font-display text-sm font-bold text-white">
                  {node.label}
                </div>
                <div className="text-[11px] text-[#BAE6FD]/70 mt-0.5">
                  {node.sub}
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-[#58CC02]/30 bg-[#58CC02]/10 px-4 py-3 text-xs text-[#E0F2FE]">
          <strong className="text-[#58CC02]">Un solo equipo:</strong> lo que
          trae la pauta entra directo a tu sistema y lo cierra tu bot.
        </div>
      </div>
    ),
  },
  {
    id: 'trato-directo',
    index: '03',
    tag: 'EJECUCIÓN',
    title: 'Trato directo y entregas reales todas las semanas.',
    description:
      'Sin intermediarios ni burocracia de agencia tradicional. Hablás directo con quienes diseñan, programan y escalan tu proyecto.',
    highlights: ['Sin intermediarios', 'Sprints semanales', 'Velocidad real'],
    content: (
      <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-9 bg-[radial-gradient(circle_at_75%_80%,rgba(88,204,2,0.25),transparent_55%),linear-gradient(160deg,#051A32_0%,#030F1F_100%)]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 font-mono text-[11px] font-bold text-white">
            <Zap className="h-3.5 w-3.5 text-[#58CC02]" />
            RITMO DE EJECUCIÓN
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-xs text-[#BAE6FD]">
            <Clock className="h-3.5 w-3.5 text-[#58CC02]" />
            Semana a semana
          </span>
        </div>

        <div className="space-y-3 my-4">
          {[
            {
              step: 'Semana 1',
              title: 'Diagnóstico + Prototipo interactivo',
              done: true,
            },
            {
              step: 'Semana 2-3',
              title: 'Sistema a medida + Bot IA conectado',
              done: true,
            },
            {
              step: 'Semana 4',
              title: 'Lanzamiento + Ads y videos en vivo',
              done: true,
            },
          ].map((row) => (
            <div
              key={row.step}
              className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#041428]/85 px-4 py-3.5"
            >
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#58CC02]">
                  {row.step}
                </div>
                <div className="text-sm font-bold text-white">{row.title}</div>
              </div>
              <CheckCircle2 className="h-5 w-5 text-[#58CC02] shrink-0" />
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs text-[#BAE6FD]/80">
          <span className="h-2 w-2 rounded-full bg-[#58CC02] animate-pulse" />
          <span>Comunicación directa por WhatsApp con el equipo técnico.</span>
        </div>
      </div>
    ),
  },
];

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({
  onSelectService,
}) => {
  const expandableServices: ExpandableCardItem[] = [
    {
      id: 'sistema-a-medida',
      index: '01',
      badge: 'TECNOLOGÍA',
      title: 'Sistema a Medida',
      headline:
        'Tu web, tienda o plataforma propia sin pagar comisiones mensuales.',
      description:
        'Diseñamos y programamos desde cero la infraestructura exacta que tu negocio necesita para vender rápido en celulares y ordenar tu operación.',
      deliverables: [
        'Carga instantánea en celulares (< 1 segundo)',
        'Panel simple para gestionar catálogo, pedidos o clientes',
        'Código 100% tuyo sin abonos por venta',
      ],
      ctaText: 'Consultar Sistema a Medida',
      accentHex: '#0096F6',
      icon: Layers,
      onAction: () =>
        onSelectService(
          'Me interesa contratar solamente el servicio de Sistema a Medida para mi negocio.'
        ),
    },
    {
      id: 'bot-24-7',
      index: '02',
      badge: 'AUTOMATIZACIÓN',
      title: 'Bot IA 24/7',
      headline:
        'Atención instantánea en WhatsApp y web que nunca deja enfriar un lead.',
      description:
        'Implementamos asistentes entrenados con tu negocio que responden dudas en segundos, califican compradores reales y agendan turnos o cierran ventas.',
      deliverables: [
        'Respuestas en segundos todo el día y fines de semana',
        'Calificación automática de interesados con IA',
        'Derivación ordenada a tu equipo o cierre directo',
      ],
      ctaText: 'Consultar Bot 24/7',
      accentHex: '#58CC02',
      icon: Bot,
      onAction: () =>
        onSelectService(
          'Me interesa contratar solamente el servicio de Bot 24/7 para automatizar mis consultas y ventas.'
        ),
    },
    {
      id: 'manejo-anuncios',
      index: '03',
      badge: 'PERFORMANCE',
      title: 'Manejo de Anuncios',
      headline:
        'Aparecé primero en Google justo cuando tu cliente quiere comprar.',
      description:
        'Creamos, optimizamos y medimos campañas de Google Ads y tráfico pago enfocadas en atraer demanda calificada con retorno claro.',
      deliverables: [
        'Segmentación por intención real de compra',
        'Optimización semanal de presupuesto y pujas',
        'Reportes claros de leads, costo y ventas',
      ],
      ctaText: 'Consultar Anuncios',
      accentHex: '#0096F6',
      icon: Megaphone,
      onAction: () =>
        onSelectService(
          'Me interesa contratar solamente el servicio de Manejo de Anuncios (Google Ads / tráfico pago).'
        ),
    },
    {
      id: 'creacion-videos',
      index: '04',
      badge: 'CONTENIDO',
      title: 'Creación de Videos',
      headline:
        'Piezas cortas pensadas para frenar el scroll y convertir en pauta.',
      description:
        'Armamos guiones comerciales y editamos videos dinámicos diseñados específicamente para multiplicar el rendimiento de tus anuncios y redes.',
      deliverables: [
        'Guiones con gancho comercial en los primeros 3 segundos',
        'Edición profesional optimizada para Reels y Ads',
        'Variantes listas para testear y escalar',
      ],
      ctaText: 'Consultar Videos',
      accentHex: '#58CC02',
      icon: Video,
      onAction: () =>
        onSelectService(
          'Me interesa contratar solamente el servicio de Creación de Videos para mi marca.'
        ),
    },
  ];

  return (
    <section
      id="quienes-somos"
      className="relative z-10 py-24 sm:py-32 px-6 sm:px-12 border-t border-white/15"
    >
      <div className="mx-auto max-w-[1440px] space-y-28">
        {/* ================================================================
            SECCIÓN 3: QUIÉNES SOMOS — Aceternity Sticky Scroll Reveal
            ================================================================ */}
        <div className="space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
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
            </div>

            <div className="inline-flex items-center gap-3 self-start lg:self-end rounded-2xl bg-[#061B33]/85 border border-white/20 px-5 py-3.5 backdrop-blur-xl">
              <img
                src="/codiarg-logo.png"
                alt="Codiarg"
                className="h-9 w-9 object-contain"
              />
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#BAE6FD]">
                  FILOSOFÍA CODIARG
                </div>
                <ShinyText
                  text="Tecnología propia + adquisición real"
                  className="text-sm font-bold"
                />
              </div>
            </div>
          </div>

          <StickyScrollReveal items={STICKY_PILLARS} />
        </div>

        {/* ================================================================
            SECCIÓN 4: SERVICIOS INDIVIDUALES — Aceternity Expandable Cards
            ================================================================ */}
        <div
          id="servicios-individuales"
          className="pt-16 border-t border-white/15 space-y-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#58CC02]">
                <span className="h-2 w-2 rounded-full bg-[#58CC02]" />
                <DecryptedText text="SERVICIOS INDIVIDUALES // A MEDIDA" />
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.05]">
                ¿Preferís contratar{' '}
                <span className="bg-gradient-to-r from-white via-[#BAE6FD] to-[#58CC02] bg-clip-text text-transparent">
                  un servicio puntual?
                </span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#E0F2FE]/80 max-w-md leading-relaxed">
              Tocá cualquier servicio para ver en detalle qué incluye y consultá
              directo con nuestro asistente IA.
            </p>
          </div>

          <ExpandableCards items={expandableServices} />
        </div>
      </div>
    </section>
  );
};

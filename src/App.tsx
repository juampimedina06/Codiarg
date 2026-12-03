import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  MessageSquare,
  TrendingUp,
  Briefcase,
  Users,
  Grid2x2,
} from 'lucide-react';
import { AuroraWavesBackground } from './components/AuroraWavesBackground';
import { HeroChatSection } from './components/HeroChatSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { AgencyProjectsShowcase } from './components/AgencyProjectsShowcase';
import { AboutUsSection } from './components/AboutUsSection';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import {
  BlurText,
  ClickSpark,
  DecryptedText,
  Dock,
  DockItem,
  Magnet,
  StarBorder,
} from './components/reactbits';
import { REAL_PROJECTS, Project } from './data/projectsData';

const DOCK_ITEMS: DockItem[] = [
  {
    id: 'inicio',
    label: 'Chat IA',
    href: '#inicio',
    icon: <MessageSquare className="h-5 w-5" />,
  },
  {
    id: 'que-hacemos',
    label: 'Qué Hacemos',
    href: '#que-hacemos',
    icon: <TrendingUp className="h-5 w-5" />,
  },
  {
    id: 'casos',
    label: 'Casos de Éxito',
    href: '#casos',
    icon: <Briefcase className="h-5 w-5" />,
  },
  {
    id: 'quienes-somos',
    label: 'Quiénes Somos',
    href: '#quienes-somos',
    icon: <Users className="h-5 w-5" />,
  },
  {
    id: 'servicios',
    label: 'Servicios',
    href: '#servicios-individuales',
    icon: <Grid2x2 className="h-5 w-5" />,
  },
];

export const App: React.FC = () => {
  const [selectedDetailProject, setSelectedDetailProject] =
    useState<Project | null>(null);
  const [externalPrompt, setExternalPrompt] = useState<{
    text: string;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#proyecto-')) {
        const id = hash.replace('#proyecto-', '');
        const found = REAL_PROJECTS.find((p) => p.id === id);
        if (found) {
          setSelectedDetailProject(found);
          return;
        }
      }
      if (
        hash === '' ||
        hash === '#inicio' ||
        hash === '#que-hacemos' ||
        hash === '#casos' ||
        hash === '#quienes-somos' ||
        hash === '#servicios-individuales'
      ) {
        setSelectedDetailProject(null);
      }
    };

    handleHash();
    window.addEventListener('popstate', handleHash);
    return () => window.removeEventListener('popstate', handleHash);
  }, []);

  const handleOpenDetail = (proj: Project) => {
    setSelectedDetailProject(proj);
    window.history.pushState(null, '', `#proyecto-${proj.id}`);
  };

  const handleBackToLanding = () => {
    setSelectedDetailProject(null);
    window.history.pushState(null, '', '#casos');
  };

  const handleSelectPrompt = (promptText: string) => {
    setSelectedDetailProject(null);
    setExternalPrompt({ text: promptText, nonce: Date.now() });
    window.history.pushState(null, '', '#inicio');
    setTimeout(() => {
      const heroEl = document.getElementById('inicio');
      if (heroEl) {
        heroEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const handleConsultFromProject = (type: string) => {
    handleSelectPrompt(
      `Vi sus casos de éxito y quiero consultar por una solución de tipo ${type} para mi negocio.`
    );
  };

  if (selectedDetailProject) {
    return (
      <ProjectDetailPage
        project={selectedDetailProject}
        onBack={handleBackToLanding}
        onSelectProject={(p) => handleOpenDetail(p)}
        onConsult={handleConsultFromProject}
      />
    );
  }

  return (
    <ClickSpark sparkColor="#58CC02" sparkCount={8} sparkRadius={22}>
      <div className="min-h-screen bg-[#041428] text-white selection:bg-[#58CC02] selection:text-[#061B33]">
        <AuroraWavesBackground />

      <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 110, damping: 20 }}
          className="flex items-center justify-between gap-4 w-full max-w-5xl rounded-full bg-[#061B33]/85 backdrop-blur-2xl border border-white/25 px-4 sm:px-5 py-2 shadow-[0_15px_45px_rgba(4,20,40,0.55)]"
        >
          <a href="#inicio" className="group flex items-center gap-2.5">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0096F6] border-2 border-white p-0.5 shadow-[0_0_18px_rgba(0,150,246,0.45)] group-hover:scale-105 transition-transform">
              <img
                src="/codiarg-logo.png"
                alt="Codiarg Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  CODIARG
                </span>
                <span className="h-2 w-2 rounded-full bg-[#58CC02]" />
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#BAE6FD] -mt-0.5 hidden sm:block">
                GROWTH &amp; TECH CONSULTING
              </span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#E0F2FE]">
            <a
              href="#que-hacemos"
              className="hover:text-[#58CC02] transition-colors"
            >
              Qué Hacemos
            </a>
            <a href="#casos" className="hover:text-[#58CC02] transition-colors">
              Casos de Éxito
            </a>
            <a
              href="#quienes-somos"
              className="hover:text-[#58CC02] transition-colors"
            >
              Quiénes Somos
            </a>
            <a
              href="#servicios-individuales"
              className="hover:text-[#58CC02] transition-colors"
            >
              Servicios
            </a>
          </div>

          <Magnet strength={0.22}>
            <StarBorder roundedClassName="rounded-full" speed="3.5s">
              <a
                href="#inicio"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#061B33] hover:bg-[#0A2542] text-white px-4 py-2 text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Hablar ahora</span>
                <ArrowUpRight className="h-4 w-4 text-[#58CC02]" />
              </a>
            </StarBorder>
          </Magnet>
        </motion.nav>
      </header>

      <HeroChatSection externalPrompt={externalPrompt} />

      <WhatWeDoSection onSelectPrompt={handleSelectPrompt} />

      <section
        id="casos"
        className="relative z-10 py-24 sm:py-32 px-6 sm:px-12 border-t border-white/15 overflow-hidden"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#58CC02] animate-ping" />
                <DecryptedText
                  text="CASOS DE ÉXITO // RESULTADOS REALES"
                  className="text-xs font-bold uppercase tracking-[0.25em] text-[#58CC02]"
                />
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.0]">
                <BlurText text="Proyectos que ya están" />{' '}
                <span className="bg-gradient-to-r from-white via-[#BAE6FD] to-[#58CC02] bg-clip-text text-transparent">
                  generando resultados.
                </span>
              </h2>
            </div>
            <p className="text-[#E0F2FE]/85 max-w-lg text-base sm:text-lg leading-relaxed">
              Sistemas, plataformas y soluciones construidas desde cero para
              negocios reales que buscaban velocidad, control y más ventas.
            </p>
          </div>

          <AgencyProjectsShowcase
            onOpenCaseStudy={handleOpenDetail}
            onConsult={handleConsultFromProject}
          />
        </div>
      </section>

      <AboutUsSection onSelectService={handleSelectPrompt} />

      <footer className="relative z-10 border-t border-white/15 bg-[#041428]/90 py-10 pb-24 md:pb-24 px-6 sm:px-12">
        <div className="mx-auto max-w-[1440px] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#BAE6FD]">
          <div className="flex items-center gap-3">
            <img
              src="/codiarg-logo.png"
              alt="Codiarg Logo"
              className="h-8 w-8 object-contain"
            />
            <span className="font-display font-bold text-white">CODIARG</span>
            <span>— Consultora de crecimiento, sistemas y automatización.</span>
          </div>
          <div>© {new Date().getFullYear()} Codiarg.</div>
        </div>
      </footer>

      <Dock items={DOCK_ITEMS} />
    </div>
    </ClickSpark>
  );
};

export default App;

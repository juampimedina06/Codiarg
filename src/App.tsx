import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { AuroraWavesBackground } from './components/AuroraWavesBackground';
import { HeroChatSection } from './components/HeroChatSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ServicesShowcaseSection } from './components/ServicesShowcaseSection';
import { TimeSavingsCalculatorSection } from './components/TimeSavingsCalculatorSection';
import { MicroDemosSection } from './components/MicroDemosSection';
import { FrictionlessCtaSection } from './components/FrictionlessCtaSection';
import { ClickSpark, Magnet, StarBorder } from './components/reactbits';

export const App: React.FC = () => {
  const [externalPrompt, setExternalPrompt] = useState<{
    text: string;
    nonce: number;
  } | null>(null);
  const [chatModeSignal, setChatModeSignal] = useState<{
    open: boolean;
    nonce: number;
  } | null>(null);

  const handleSelectPrompt = (promptText: string) => {
    setExternalPrompt({ text: promptText, nonce: Date.now() });
    setTimeout(() => {
      document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleOpenChat = () => {
    setChatModeSignal({ open: true, nonce: Date.now() });
    setTimeout(() => {
      document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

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
            <a
              href="#inicio"
              onClick={() =>
                setChatModeSignal({ open: false, nonce: Date.now() })
              }
              className="group flex items-center gap-2.5"
            >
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
                  AUTOMATIZACIÓN · IA · SOFTWARE
                </span>
              </div>
            </a>

            <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#E0F2FE]">
              <a
                href="#antes-despues"
                className="hover:text-[#58CC02] transition-colors"
              >
                Antes vs. Después
              </a>
              <a
                href="#servicios"
                className="hover:text-[#58CC02] transition-colors"
              >
                Soluciones
              </a>
              <a
                href="#calculadora"
                className="hover:text-[#58CC02] transition-colors"
              >
                Calculadora
              </a>
              <a
                href="#demos"
                className="hover:text-[#58CC02] transition-colors"
              >
                Demos
              </a>
            </div>

            <Magnet strength={0.22}>
              <StarBorder roundedClassName="rounded-full" speed="3.5s">
                <a
                  href="#inicio"
                  onClick={handleOpenChat}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#061B33] hover:bg-[#0A2542] text-white px-4 py-2 text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Chateá con IA</span>
                  <ArrowUpRight className="h-4 w-4 text-[#58CC02]" />
                </a>
              </StarBorder>
            </Magnet>
          </motion.nav>
        </header>

        <HeroChatSection
          externalPrompt={externalPrompt}
          chatModeSignal={chatModeSignal}
        />

        <BeforeAfterSection onSelectPrompt={handleSelectPrompt} />

        <ServicesShowcaseSection onSelectPrompt={handleSelectPrompt} />

        <TimeSavingsCalculatorSection onSelectPrompt={handleSelectPrompt} />

        <MicroDemosSection onSelectPrompt={handleSelectPrompt} />

        <FrictionlessCtaSection onOpenChat={handleOpenChat} />

        <footer className="relative z-10 py-8 px-6 sm:px-12">
          <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-white/45">
            <span>CODIARG · Automatización · IA · Software</span>
            <span>Córdoba, Argentina · © {new Date().getFullYear()}</span>
          </div>
        </footer>
      </div>
    </ClickSpark>
  );
};

export default App;

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  MicOff,
  ArrowUp,
  ArrowUpRight,
  ArrowLeft,
  Sparkles,
  ShoppingBag,
  Building2,
  Stethoscope,
  UtensilsCrossed,
  RotateCcw,
  Check,
  Loader2,
  ChevronDown,
  Send,
} from 'lucide-react';
import { CodiargLogo3D } from './CodiargLogo3D';
import {
  BlurText,
  DecryptedText,
  Magnet,
  StarBorder,
} from './reactbits';
import {
  ChatMessage,
  sendAssistantMessage,
  submitLeadFromChat,
} from '../services/chatAssistant';

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
    length: number;
  };
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const QUICK_PROMPTS = [
  {
    id: 'ecommerce',
    label: 'E-commerce / Tienda Online',
    prompt:
      'Mi negocio es del rubro E-commerce / Tienda Online y quiero escalar mis ventas.',
    icon: ShoppingBag,
  },
  {
    id: 'inmobiliaria',
    label: 'Inmobiliaria / Desarrolladora',
    prompt:
      'Mi negocio es del rubro Inmobiliaria / Desarrolladora y quiero captar más clientes y automatizar consultas.',
    icon: Building2,
  },
  {
    id: 'salud',
    label: 'Clínica / Estética / Salud',
    prompt:
      'Mi negocio es del rubro Clínica / Estética / Salud y quiero más turnos y pacientes.',
    icon: Stethoscope,
  },
  {
    id: 'gastronomia',
    label: 'Gastronomía / Delivery',
    prompt:
      'Mi negocio es del rubro Gastronomía / Delivery y quiero vender más pedidos directos y automatizar la atención.',
    icon: UtensilsCrossed,
  },
];

const heroWrapperVariants = {
  hidden: {},
  visible: {},
  exit: {},
};

const leftColumnVariants = {
  hidden: { opacity: 0, x: -90 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: {
    opacity: 0,
    x: '-110%',
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  },
};

const rightColumnVariants = {
  hidden: { opacity: 0, x: 90 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: {
    opacity: 0,
    x: '110%',
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  },
};

const chatViewVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 24 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    y: -16,
    transition: { duration: 0.32, ease: [0.4, 0, 1, 1] as const },
  },
};

interface HeroChatSectionProps {
  externalPrompt?: { text: string; nonce: number } | null;
  chatModeSignal?: { open: boolean; nonce: number } | null;
}

export const HeroChatSection: React.FC<HeroChatSectionProps> = ({
  externalPrompt,
  chatModeSignal,
}) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);

  const [isListening, setIsListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const [contactChannel, setContactChannel] = useState<'WhatsApp' | 'Email'>(
    'WhatsApp'
  );
  const [contactValue, setContactValue] = useState('');
  const [leadSending, setLeadSending] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [input]);

  useEffect(() => {
    if (externalPrompt?.text) {
      setIsChatOpen(true);
      setInput(externalPrompt.text);
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 650);
    }
  }, [externalPrompt]);

  useEffect(() => {
    if (chatModeSignal) {
      setIsChatOpen(chatModeSignal.open);
      if (chatModeSignal.open) {
        setTimeout(() => {
          textareaRef.current?.focus();
        }, 650);
      }
    }
  }, [chatModeSignal]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isThinking]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const handleSend = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || isThinking) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLeadSent(false);
    setLeadError(null);
    setIsThinking(true);

    try {
      const res = await sendAssistantMessage(text);
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        suggestedPlan: res.suggestedPlan,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-err-${Date.now()}`,
          role: 'assistant',
          content:
            'No pudimos procesar la respuesta ahora. Dejanos tu contacto abajo y te respondemos en menos de 24 horas.',
          suggestedPlan: 'Consulta General',
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleVoiceInput = () => {
    setVoiceNotice(null);

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionCtor =
      (
        window as unknown as {
          SpeechRecognition?: new () => SpeechRecognitionLike;
          webkitSpeechRecognition?: new () => SpeechRecognitionLike;
        }
      ).SpeechRecognition ||
      (
        window as unknown as {
          webkitSpeechRecognition?: new () => SpeechRecognitionLike;
        }
      ).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setVoiceNotice(
        'Tu navegador no soporta dictado por voz. Probá con Chrome o Edge, o escribí tu consulta.'
      );
      return;
    }

    try {
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = 'es-AR';
      recognition.interimResults = true;
      recognition.continuous = false;

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript);
      };

      recognition.onerror = () => {
        setIsListening(false);
        setVoiceNotice('No pudimos acceder al micrófono. Verificá los permisos.');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
      setVoiceNotice('No pudimos iniciar el micrófono en este dispositivo.');
    }
  };

  const handleResetChat = () => {
    setMessages([]);
    setInput('');
    setLeadSent(false);
    setContactValue('');
    setLeadError(null);
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactValue.trim()) return;
    setLeadSending(true);
    setLeadError(null);

    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === 'user')?.content || input;
    const lastPlan =
      [...messages].reverse().find((m) => m.role === 'assistant')
        ?.suggestedPlan || 'Plan Integral por Comisión';

    try {
      const ok = await submitLeadFromChat({
        prompt: lastUserMessage,
        suggestedPlan: lastPlan,
        contact: contactValue.trim(),
        channel: contactChannel,
      });
      if (ok) {
        setLeadSent(true);
      } else {
        throw new Error('Error al enviar');
      }
    } catch {
      setLeadError(
        'No se pudo enviar ahora. Intentá nuevamente en unos segundos.'
      );
    } finally {
      setLeadSending(false);
    }
  };

  const hasConversation = messages.length > 0;

  return (
    <section
      id="inicio"
      className="relative z-10 min-h-screen flex flex-col justify-between pt-24 pb-8 px-4 sm:px-6 overflow-x-clip"
    >
      <div className="my-auto w-full">
        <AnimatePresence mode="wait">
          {!isChatOpen ? (
            <motion.div
              key="classic-hero"
              variants={heroWrapperVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="mx-auto max-w-[1520px] px-2 sm:px-6 pt-4 lg:pt-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
                {/* LEFT COLUMN: EDITORIAL MANIFESTO & CTAS */}
                <motion.div
                  variants={leftColumnVariants}
                  className="lg:col-span-6 space-y-6 relative z-20"
                >
                  <div className="inline-flex items-center gap-3 rounded-full bg-white/10 border border-white/30 px-5 py-2 backdrop-blur-xl shadow-lg">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#58CC02] animate-ping" />
                    <DecryptedText
                      text="INGENIERÍA DE SOFTWARE A MEDIDA"
                      className="text-xs sm:text-sm font-bold tracking-wider text-white"
                    />
                  </div>

                  <div className="space-y-1 sm:space-y-2">
                    <div className="font-display text-[clamp(2.5rem,5.4vw,5.6rem)] font-bold leading-[0.95] tracking-tight text-white drop-shadow-[0_8px_24px_rgba(6,27,51,0.45)]">
                      TU IDEA, HECHA
                    </div>

                    <div className="font-display text-[clamp(2.5rem,5.4vw,5.6rem)] font-bold leading-[0.95] text-stroke-white cursor-default select-none">
                      TECNOLOGÍA
                    </div>

                    <div className="font-display text-[clamp(2.5rem,5.4vw,5.6rem)] font-bold leading-[0.95] bg-gradient-to-r from-white via-[#BAE6FD] to-[#58CC02] bg-clip-text text-transparent drop-shadow-[0_6px_20px_rgba(6,27,51,0.4)]">
                      QUE DOMINA.
                    </div>
                  </div>

                  <p className="max-w-xl text-base sm:text-xl text-[#E0F2FE] font-medium leading-relaxed">
                    Transformamos tu visión en software a medida de alto impacto:
                    creamos soluciones únicas basadas{' '}
                    <span className="text-[#58CC02] font-bold">
                      exactamente en tu idea
                    </span>
                    .
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Magnet strength={0.2}>
                      <StarBorder roundedClassName="rounded-full" speed="3.5s">
                        <button
                          type="button"
                          onClick={() => setIsChatOpen(true)}
                          className="inline-flex items-center gap-2.5 rounded-full bg-[#061B33] hover:bg-[#0A2542] text-white px-7 py-3.5 text-sm sm:text-base font-bold transition-colors"
                        >
                          <Sparkles className="h-4 w-4 text-[#58CC02]" />
                          <span>Chatear con nuestra IA</span>
                          <ArrowUpRight className="h-5 w-5 text-[#58CC02]" />
                        </button>
                      </StarBorder>
                    </Magnet>

                    <a
                      href="#casos"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-white/35 bg-white/10 hover:bg-white hover:text-[#061B33] px-7 py-3.5 text-sm sm:text-base font-bold text-white transition-all"
                    >
                      <span>Explorar proyectos</span>
                    </a>
                  </div>
                </motion.div>

                {/* RIGHT COLUMN: INTERACTIVE 3D CODIARG MASCOT */}
                <motion.div
                  variants={rightColumnVariants}
                  className="lg:col-span-6 relative flex items-center justify-center"
                >
                  <CodiargLogo3D />
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="ai-chat-screen"
              variants={chatViewVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="mx-auto w-full max-w-3xl flex flex-col items-center"
            >
              <div className="w-full flex justify-start mb-2">
                <button
                  type="button"
                  onClick={() => setIsChatOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] hover:bg-white/15 border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-[#BAE6FD] hover:text-white backdrop-blur-md transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#58CC02]" />
                  <span>Volver al inicio</span>
                </button>
              </div>

              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 100, damping: 18 }}
                className={`flex items-center justify-center transition-all duration-500 ${
                  hasConversation ? 'mb-2' : 'mb-3'
                }`}
              >
                <CodiargLogo3D
                  className={
                    hasConversation
                      ? 'w-[125px] h-[125px] sm:w-[145px] sm:h-[145px]'
                      : 'w-[190px] h-[190px] sm:w-[235px] sm:h-[235px]'
                  }
                />
              </motion.div>

        <AnimatePresence mode="wait">
          {!hasConversation ? (
            <motion.div
              key="greeting"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="text-center space-y-2.5 mb-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] border border-white/20 px-4 py-1 text-[11px] font-mono uppercase tracking-[0.2em] text-[#BAE6FD] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#58CC02] animate-pulse" />
                <DecryptedText
                  text="CONSULTORA DE CRECIMIENTO • CODIARG AI"
                  className="text-[11px] font-bold"
                />
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08] flex flex-wrap justify-center">
                <BlurText text="¿Cómo escalamos tus" className="justify-center" />
                <span className="bg-gradient-to-r from-white via-[#BAE6FD] to-[#58CC02] bg-clip-text text-transparent ml-2">
                  <BlurText text="ventas hoy?" delay={0.09} />
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#E0F2FE]/80 max-w-xl mx-auto">
                Contanos por texto o por voz qué necesita tu negocio. Armamos tu
                plan con sistema, bot, anuncios y videos.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="chat-header"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex items-center justify-between mb-3 px-1"
            >
              <span className="inline-flex items-center gap-2 text-xs font-mono text-[#BAE6FD]">
                <Sparkles className="h-3.5 w-3.5 text-[#58CC02]" />
                <span>Asistente Codiarg</span>
              </span>
              <button
                type="button"
                onClick={handleResetChat}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1 text-xs font-medium text-white/85 transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Nueva consulta</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {hasConversation && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="w-full max-h-[38vh] overflow-y-auto space-y-4 mb-5 pr-1"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-sm sm:text-base leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#0096F6]/25 border border-[#0096F6]/45 text-white rounded-br-sm'
                        : 'bg-[#061B33]/85 border border-white/20 text-[#E0F2FE] backdrop-blur-xl rounded-bl-sm space-y-3'
                    }`}
                  >
                    {msg.role === 'assistant' && msg.suggestedPlan && (
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#58CC02]/15 border border-[#58CC02]/40 px-2.5 py-0.5 text-[11px] font-mono font-bold text-[#58CC02]">
                        <Sparkles className="h-3 w-3" />
                        <span>{msg.suggestedPlan}</span>
                      </div>
                    )}
                    <p>{msg.content}</p>
                  </div>
                </div>
              ))}

              {isThinking && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl bg-[#061B33]/85 border border-white/15 px-4 py-3 text-xs font-mono text-[#BAE6FD]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#58CC02]" />
                    <span>Analizando tu consulta...</span>
                  </div>
                </div>
              )}

              {!isThinking && messages.some((m) => m.role === 'assistant') && (
                <div className="rounded-2xl bg-white/[0.06] border border-white/20 backdrop-blur-xl p-4">
                  {!leadSent ? (
                    <form
                      onSubmit={handleLeadSubmit}
                      className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
                    >
                      <div className="inline-flex rounded-xl bg-[#061B33]/90 p-1 border border-white/15 shrink-0 self-start sm:self-auto">
                        {(['WhatsApp', 'Email'] as const).map((ch) => (
                          <button
                            key={ch}
                            type="button"
                            onClick={() => setContactChannel(ch)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                              contactChannel === ch
                                ? 'bg-white text-[#061B33]'
                                : 'text-white/70 hover:text-white'
                            }`}
                          >
                            {ch}
                          </button>
                        ))}
                      </div>

                      <input
                        type="text"
                        required
                        value={contactValue}
                        onChange={(e) => setContactValue(e.target.value)}
                        placeholder={
                          contactChannel === 'WhatsApp'
                            ? 'Tu WhatsApp (ej: +54 9 11...)'
                            : 'Tu email (ej: nombre@empresa.com)'
                        }
                        className="flex-1 rounded-xl bg-[#061B33]/75 border border-white/20 px-3.5 py-2 text-sm text-white placeholder:text-white/45 focus:border-[#58CC02] focus:outline-none"
                      />

                      <button
                        type="submit"
                        disabled={leadSending}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#58CC02] hover:bg-[#6ee016] text-[#061B33] font-bold text-xs sm:text-sm px-4 py-2.5 transition-colors disabled:opacity-60 shrink-0"
                      >
                        {leadSending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="h-3.5 w-3.5" />
                        )}
                        <span>Que me contacten</span>
                      </button>
                    </form>
                  ) : (
                    <div className="flex items-center gap-2.5 text-sm text-[#58CC02] font-medium">
                      <Check className="h-4 w-4 shrink-0" />
                      <span>
                        Recibido. Te escribimos por {contactChannel} en menos de
                        24 horas con un plan a medida.
                      </span>
                    </div>
                  )}
                  {leadError && (
                    <p className="mt-2 text-xs text-red-300">{leadError}</p>
                  )}
                </div>
              )}

              <div ref={chatEndRef} />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          layout
          className="w-full flex flex-col items-center gap-2.5 mb-3.5"
        >
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#BAE6FD]/80">
            ¿De qué rubro es tu negocio?
          </span>
          <div className="w-full flex flex-wrap items-center justify-center gap-2">
            {QUICK_PROMPTS.map((item) => {
              const Icon = item.icon;
              return (
                <Magnet key={item.id} strength={0.18}>
                  <button
                    type="button"
                    onClick={() => handleSend(item.prompt)}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#061B33]/75 hover:bg-[#0A2B50] border border-white/20 hover:border-[#58CC02]/60 backdrop-blur-xl px-3.5 py-2 text-xs sm:text-[13px] font-medium text-[#E0F2FE] hover:text-white transition-all shadow-sm"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#58CC02] group-hover:scale-110 transition-transform" />
                    <span>{item.label}</span>
                  </button>
                </Magnet>
              );
            })}
          </div>
        </motion.div>

        <StarBorder
          roundedClassName="rounded-[1.75rem]"
          speed="6s"
          className="w-full shadow-[0_20px_70px_rgba(4,20,40,0.75)]"
          innerClassName="bg-[#061B33]/92 backdrop-blur-2xl p-2.5 sm:p-3"
        >
          <div className="flex items-end gap-2">
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                isListening
                  ? 'Escuchando... contanos qué necesita tu negocio'
                  : 'Contanos qué vendés y qué necesitás escalar...'
              }
              className="flex-1 bg-transparent px-3 py-2.5 text-sm sm:text-base text-white placeholder:text-white/45 focus:outline-none resize-none leading-relaxed max-h-40"
            />

            <Magnet strength={0.2}>
              <button
                type="button"
                onClick={toggleVoiceInput}
                aria-label={isListening ? 'Detener dictado' : 'Hablar por micrófono'}
                title={isListening ? 'Detener dictado' : 'Hablar por micrófono'}
                className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all ${
                  isListening
                    ? 'bg-[#58CC02] border-[#58CC02] text-[#061B33] shadow-[0_0_25px_rgba(88,204,2,0.65)]'
                    : 'bg-white/[0.07] border-white/20 text-[#BAE6FD] hover:bg-white/15 hover:text-white'
                }`}
              >
                {isListening && (
                  <span className="absolute inset-0 rounded-full bg-[#58CC02]/50 animate-ping" />
                )}
                {isListening ? (
                  <MicOff className="relative z-10 h-5 w-5" />
                ) : (
                  <Mic className="relative z-10 h-5 w-5" />
                )}
              </button>
            </Magnet>

            <Magnet strength={0.2} disabled={!input.trim() || isThinking}>
              <button
                type="button"
                onClick={() => handleSend()}
                disabled={!input.trim() || isThinking}
                aria-label="Enviar consulta"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all ${
                  input.trim() && !isThinking
                    ? 'bg-white text-[#061B33] hover:bg-[#58CC02] shadow-lg'
                    : 'bg-white/10 text-white/35 cursor-not-allowed'
                }`}
              >
                <ArrowUp className="h-5 w-5 stroke-[2.5]" />
              </button>
            </Magnet>
          </div>

          <div className="flex items-center justify-between px-3 pt-1.5 text-[11px] font-mono text-white/45">
            <span>
              {isListening
                ? 'Grabando voz en español...'
                : 'Enter para enviar • Micrófono para hablar'}
            </span>
            <span className="hidden sm:inline text-[#BAE6FD]/60">
              Codiarg Assistant • IA en preparación
            </span>
          </div>
        </StarBorder>

        {voiceNotice && (
          <p className="mt-2.5 text-xs text-amber-300/90 text-center">
            {voiceNotice}
          </p>
        )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pt-6 flex justify-center">
        <a
          href="#que-hacemos"
          className="group inline-flex flex-col items-center gap-1 text-xs font-mono text-[#BAE6FD]/70 hover:text-white transition-colors"
        >
          <span>Conocé cómo escalamos tus ventas</span>
          <ChevronDown className="h-4 w-4 text-[#58CC02] animate-bounce" />
        </a>
      </div>
    </section>
  );
};

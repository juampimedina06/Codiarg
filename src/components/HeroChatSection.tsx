import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  MicOff,
  ArrowUp,
  Sparkles,
  Bot,
  TrendingUp,
  Video,
  Layers,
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
    id: 'comision',
    label: 'Escalar mis ventas por comisión',
    prompt:
      'Quiero conocer cómo funciona el plan integral por comisión para escalar las ventas de mi negocio.',
    icon: TrendingUp,
  },
  {
    id: 'bot',
    label: 'Bot que atienda y venda 24/7',
    prompt:
      'Necesito un bot inteligente que responda consultas y cierre ventas automáticamente las 24 horas.',
    icon: Bot,
  },
  {
    id: 'ads-video',
    label: 'Google Ads + videos que vendan',
    prompt:
      'Quiero atraer más clientes con campañas de Google Ads y videos pensados para convertir.',
    icon: Video,
  },
  {
    id: 'sistema',
    label: 'Sistema o web a medida',
    prompt:
      'Necesito un sistema o plataforma web a medida para ordenar mi negocio y vender más.',
    icon: Layers,
  },
];

interface HeroChatSectionProps {
  externalPrompt?: { text: string; nonce: number } | null;
}

export const HeroChatSection: React.FC<HeroChatSectionProps> = ({
  externalPrompt,
}) => {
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
      setInput(externalPrompt.text);
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 250);
    }
  }, [externalPrompt]);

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
      className="relative z-10 min-h-screen flex flex-col justify-between pt-24 pb-8 px-4 sm:px-6"
    >
      <div className="my-auto mx-auto w-full max-w-3xl flex flex-col items-center">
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
          className="w-full flex flex-wrap items-center justify-center gap-2 mb-3.5"
        >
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

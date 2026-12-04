import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { submitLeadFromChat } from '../services/chatAssistant';

interface FrictionlessCtaSectionProps {
  onOpenChat: () => void;
}

const RUBROS = [
  'E-commerce',
  'Inmobiliaria',
  'Clínica o salud',
  'Gastronomía',
  'Servicios',
  'Otro',
];

const TOOLS_MARQUEE = [
  'Google Sheets',
  'Gmail',
  'Instagram',
  'CRM',
  'Facturación',
  'Tiendas online',
  'WhatsApp Business',
  'MercadoPago',
];

export const FrictionlessCtaSection: React.FC<FrictionlessCtaSectionProps> = () => {
  const [rubro, setRubro] = useState(RUBROS[0]);
  const [goal, setGoal] = useState('');
  const [contact, setContact] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim() || !contact.trim()) {
      setError('Completá qué querés automatizar y tu WhatsApp o email.');
      return;
    }
    setSending(true);
    setError(null);
    try {
      const ok = await submitLeadFromChat({
        prompt: `[${rubro}] ${goal.trim()}`,
        suggestedPlan: `Brief web · ${rubro}`,
        contact: contact.trim(),
        channel: contact.includes('@') ? 'Email' : 'WhatsApp',
      });
      if (!ok) throw new Error('failed');
      setSent(true);
    } catch {
      setError('No pudimos enviarlo ahora. Probá de nuevo en unos segundos.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contacto"
      className="relative z-10 pt-24 sm:pt-32 pb-12 border-t border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* LEFT: Giant Editorial Typography with Hollow Stroke */}
          <div className="lg:col-span-6 space-y-8">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#BAE6FD]/60">
              07 — CONTACTO
            </p>

            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.98]">
              Contanos qué querés dejar de hacer{' '}
              <span className="text-stroke-white">a mano.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#E0F2FE]/70 max-w-md leading-relaxed">
              En una primera conversación identificamos dónde se pierden más
              horas y qué conviene automatizar primero.
            </p>

            <ul className="space-y-3 text-sm text-[#E0F2FE]/80">
              {[
                'Respuesta en menos de 24 horas',
                'Sin compromiso: empezamos entendiendo tu operación',
                'Hablás directo con quien construye',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#58CC02] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: Open Minimal Brief directly on canvas (NO heavy card box!) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6 lg:border-l border-white/12 lg:pl-12 pt-2"
          >
            {sent ? (
              <div className="py-12 space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#58CC02]/20 text-[#58CC02]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display text-3xl font-bold text-white">
                  ¡Brief recibido!
                </h3>
                <p className="text-base text-[#E0F2FE]/80 max-w-md">
                  Ya lo estamos revisando. Te escribimos en menos de 24 horas
                  con el siguiente paso concreto para tu negocio.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setGoal('');
                    setContact('');
                  }}
                  className="text-xs font-mono text-[#38BDF8] hover:underline pt-2"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="flex items-baseline justify-between border-b border-white/12 pb-4">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Armemos tu brief
                  </h3>
                  <span className="font-mono text-xs text-white/45">
                    2 minutos
                  </span>
                </div>

                {/* Rubro chips */}
                <div className="space-y-3">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
                    ¿DE QUÉ RUBRO SOS?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {RUBROS.map((r) => {
                      const active = r === rubro;
                      return (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRubro(r)}
                          className={`rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                            active
                              ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                              : 'border-white/15 bg-transparent text-white/65 hover:text-white hover:border-white/30'
                          }`}
                        >
                          {r}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Underlined minimal textarea */}
                <div className="space-y-2">
                  <label
                    htmlFor="brief-goal"
                    className="block font-mono text-[11px] uppercase tracking-[0.2em] text-white/45"
                  >
                    ¿QUÉ QUERÉS AUTOMATIZAR?
                  </label>
                  <textarea
                    id="brief-goal"
                    rows={3}
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="Ej.: responder consultas de WhatsApp y cargar los pedidos en una planilla"
                    className="w-full border-b border-white/20 bg-transparent py-2.5 text-sm sm:text-base text-white placeholder:text-white/35 focus:border-[#38BDF8] focus:outline-none resize-none"
                  />
                </div>

                {/* Underlined minimal contact input */}
                <div className="space-y-2">
                  <label
                    htmlFor="brief-contact"
                    className="block font-mono text-[11px] uppercase tracking-[0.2em] text-white/45"
                  >
                    ¿CÓMO TE CONTACTAMOS?
                  </label>
                  <input
                    id="brief-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="WhatsApp o email"
                    className="w-full border-b border-white/20 bg-transparent py-2.5 text-sm sm:text-base text-white placeholder:text-white/35 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs text-amber-300 font-medium">{error}</p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#38BDF8] hover:bg-[#56CAFA] px-8 py-4 text-sm sm:text-base font-bold text-[#061B33] transition-colors disabled:opacity-60 shadow-[0_12px_35px_rgba(56,189,248,0.28)]"
                  >
                    {sending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <span>Enviar y hablemos</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                  <span className="text-xs text-white/40">
                    Usamos tus datos solo para responderte.
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Seamless Tools Marquee */}
      <div className="mt-24 space-y-5">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
            SE CONECTA CON LAS HERRAMIENTAS QUE YA USÁS
          </p>
        </div>
        <div className="relative border-y border-white/10 py-5 overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="flex w-max items-center gap-14 pr-14"
          >
            {[...TOOLS_MARQUEE, ...TOOLS_MARQUEE].map((tool, idx) => (
              <span
                key={`${tool}-${idx}`}
                className="font-display text-lg sm:text-xl font-semibold text-white/60 whitespace-nowrap"
              >
                {tool}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface TimeSavingsCalculatorSectionProps {
  onSelectPrompt: (prompt: string) => void;
}

const MONTHS = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

export const TimeSavingsCalculatorSection: React.FC<
  TimeSavingsCalculatorSectionProps
> = ({ onSelectPrompt }) => {
  const [hoursPerWeek, setHoursPerWeek] = useState(8);
  const [peopleCount, setPeopleCount] = useState(3);
  const [automationPct, setAutomationPct] = useState(75);

  const monthlyHoursLost = hoursPerWeek * peopleCount * 4;
  const monthlyHoursRecovered = Math.round(
    (monthlyHoursLost * automationPct) / 100
  );
  const workDaysPerMonth = (monthlyHoursRecovered / 8).toFixed(1);
  const yearlyHours = monthlyHoursRecovered * 12;
  const workWeeksPerYear = (yearlyHours / 40).toFixed(1);

  const handleSimulate = () => {
    onSelectPrompt(
      `En mi negocio somos ${peopleCount} ${
        peopleCount === 1 ? 'persona' : 'personas'
      } y perdemos ${hoursPerWeek} horas por semana en tareas repetitivas. Automatizando el ${automationPct}% recuperaríamos ~${monthlyHoursRecovered} horas por mes (${yearlyHours} h al año). ¿Por dónde nos conviene empezar?`
    );
  };

  return (
    <section
      id="calculadora"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl space-y-14">
        {/* Editorial Heading */}
        <div className="space-y-4 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#BAE6FD]/60">
            05 — CALCULADORA
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.02]">
            ¿Cuánto tiempo te cuesta{' '}
            <span className="text-[#58CC02]">hacerlo todo a mano?</span>
          </h2>
        </div>

        {/* Open Two-Column Instrument directly on Aurora (ZERO enclosing card!) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: 3 Sliders directly on canvas */}
          <div className="lg:col-span-5 space-y-9">
            <span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
              TU OPERACIÓN
            </span>

            {/* Slider 1 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="calc-hours"
                  className="text-sm sm:text-base font-medium text-white/90"
                >
                  Horas por semana en tareas repetitivas
                </label>
                <span className="font-mono text-base font-bold text-white shrink-0">
                  {hoursPerWeek} h
                </span>
              </div>
              <input
                id="calc-hours"
                type="range"
                min={2}
                max={30}
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="w-full h-1.5 rounded-full bg-white/15 accent-[#38BDF8] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[11px] text-white/40">
                <span>2 h</span>
                <span>15 h</span>
                <span>30 h</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="calc-people"
                  className="text-sm sm:text-base font-medium text-white/90"
                >
                  Personas que lo hacen
                </label>
                <span className="font-mono text-base font-bold text-white shrink-0">
                  {peopleCount} {peopleCount === 1 ? 'persona' : 'personas'}
                </span>
              </div>
              <input
                id="calc-people"
                type="range"
                min={1}
                max={20}
                value={peopleCount}
                onChange={(e) => setPeopleCount(Number(e.target.value))}
                className="w-full h-1.5 rounded-full bg-white/15 accent-[#38BDF8] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[11px] text-white/40">
                <span>1</span>
                <span>5</span>
                <span>20</span>
              </div>
            </div>

            {/* Slider 3 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="calc-pct"
                  className="text-sm sm:text-base font-medium text-white/90"
                >
                  Nivel de automatización
                </label>
                <span className="font-mono text-base font-bold text-white shrink-0">
                  {automationPct} %
                </span>
              </div>
              <input
                id="calc-pct"
                type="range"
                min={40}
                max={90}
                step={5}
                value={automationPct}
                onChange={(e) => setAutomationPct(Number(e.target.value))}
                className="w-full h-1.5 rounded-full bg-white/15 accent-[#58CC02] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[11px] text-white/40">
                <span>40 %</span>
                <span>Conservador 75 %</span>
                <span>90 %</span>
              </div>
            </div>

            <p className="text-xs text-white/45 leading-relaxed pt-2">
              Estimación sobre 4 semanas por mes. El valor por defecto asume que
              se automatiza el 75 % de la tarea.
            </p>
          </div>

          {/* RIGHT: Giant Floating Metric + 12-Month Chart separated by a crisp vertical hairline */}
          <div className="lg:col-span-7 lg:border-l border-white/12 lg:pl-14 space-y-10">
            {/* Hero Metric */}
            <div className="space-y-4">
              <span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-[#58CC02]">
                TIEMPO RECUPERABLE ESTIMADO
              </span>
              <div className="flex items-baseline gap-3">
                <motion.span
                  key={monthlyHoursRecovered}
                  initial={{ opacity: 0.5, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="font-display text-7xl sm:text-8xl font-bold text-white leading-none tracking-tight"
                >
                  {monthlyHoursRecovered}
                </motion.span>
                <span className="font-mono text-sm sm:text-base text-white/60">
                  horas por mes
                </span>
              </div>

              {/* Gradient Bar */}
              <div className="space-y-2">
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#58CC02]"
                    animate={{ width: `${automationPct}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  />
                </div>
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-[#58CC02]">
                    {monthlyHoursRecovered} h recuperables
                  </span>
                  <span className="text-white/45">
                    de {monthlyHoursLost} h dedicadas hoy
                  </span>
                </div>
              </div>
            </div>

            {/* 12-Month Cumulative Bar Chart */}
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="uppercase tracking-[0.2em] text-white/45">
                  HORAS ACUMULADAS EN 12 MESES
                </span>
                <span className="text-sm font-bold text-white">
                  {yearlyHours} h
                </span>
              </div>
              <div className="grid grid-cols-12 gap-1.5 sm:gap-2.5 items-end h-32 pt-2">
                {MONTHS.map((m, idx) => {
                  const pct = ((idx + 1) / 12) * 100;
                  const isDec = idx === 11;
                  return (
                    <div
                      key={`${m}-${idx}`}
                      className="flex flex-col items-center gap-2 h-full justify-end"
                    >
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${Math.max(12, pct)}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: idx * 0.03 }}
                        className={`w-full rounded-t-md ${
                          isDec
                            ? 'bg-[#58CC02] shadow-[0_0_24px_rgba(88,204,2,0.5)]'
                            : 'bg-gradient-to-t from-[#0D3256]/80 to-[#2468A2]'
                        }`}
                      />
                      <span className="font-mono text-[10px] text-white/40">
                        {m}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Equivalences + CTA */}
            <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-center gap-6 sm:gap-8">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-white/40">
                    EQUIVALE A
                  </span>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {workDaysPerMonth}
                    </span>
                    <span className="font-mono text-xs text-white/55">
                      jornadas / mes
                    </span>
                  </div>
                </div>
                <div className="h-9 w-[1px] bg-white/10" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-white/40">
                    EQUIVALE A
                  </span>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {workWeeksPerYear}
                    </span>
                    <span className="font-mono text-xs text-white/55">
                      semanas / año
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSimulate}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#38BDF8] hover:bg-[#56CAFA] px-6 py-3.5 text-sm font-bold text-[#061B33] transition-colors shrink-0 shadow-[0_10px_30px_rgba(56,189,248,0.3)]"
              >
                <span>Automatizar estas {monthlyHoursRecovered} h</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

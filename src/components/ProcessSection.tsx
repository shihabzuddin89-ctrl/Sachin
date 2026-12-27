import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeConfig } from '../types';

interface ProcessSectionProps {
  config?: ThemeConfig;
  onNavigate?: (page: string) => void;
}

interface ProcessStep {
  id: string;
  label: string;
  stepNumber: string;
  description: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'enquire',
    label: 'Enquire',
    stepNumber: '01',
    description:
      "Reach out with your wedding date, venue, and vision. We'll check our availability and schedule a relaxed call to hear your story.",
  },
  {
    id: 'book',
    label: 'Book',
    stepNumber: '02',
    description:
      'Once you choose your coverage collection, we secure your date with a simple digital agreement and deposit.',
  },
  {
    id: 'plan',
    label: 'Plan',
    stepNumber: '03',
    description:
      'Together we shape your timeline, lighting windows, and portrait list so your wedding day feels completely unhurried.',
  },
  {
    id: 'shoot',
    label: 'Shoot',
    stepNumber: '04',
    description:
      "We'll arrive early to document your day from start to finish — offering gentle guidance when you want it, and letting real moments unfold naturally.",
  },
  {
    id: 'deliver',
    label: 'Deliver',
    stepNumber: '05',
    description:
      'Within 48 hours you receive an editorial sneak peek, followed by your full hand-edited high-resolution gallery to share and treasure.',
  },
];

const SLIDE_DURATION_MS = 4500;

export default function ProcessSection(_props: ProcessSectionProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(interval);
  }, []);

  const current = PROCESS_STEPS[activeStep];
  const totalSteps = PROCESS_STEPS.length;

  return (
    <section
      id="our-process"
      className="w-full bg-[#0B0C10] text-white py-20 sm:py-24 md:py-28 px-6 sm:px-10 lg:px-16 border-y border-white/[0.08] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Quiet Section Heading */}
        <div className="text-center mb-12 sm:mb-14 space-y-2.5">
          <p className="text-[0.65rem] font-mono tracking-[0.3em] uppercase text-[#C5A880]">
            Work Process
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light tracking-tight text-[#F5F2EB] leading-tight">
            How we <span className="italic text-[#C5A880]">work</span>
          </h2>
        </div>

        {/* Minimal Auto-Sliding Step Display */}
        <div className="min-h-[155px] sm:min-h-[135px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-4"
            >
              <div className="flex items-baseline justify-center gap-3.5">
                <span className="text-4xl sm:text-5xl md:text-6xl font-serif font-light italic text-[#C5A880] leading-none tabular-nums">
                  {current.stepNumber}
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-[#F5F2EB] tracking-wide">
                  {current.label}
                </h3>
              </div>

              <p className="text-sm sm:text-base md:text-[1.05rem] text-zinc-300 font-sans font-light leading-[1.8]">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Subtle Non-Interactive Auto-Advancing Progress Track */}
        <div className="mt-12 sm:mt-14 max-w-md mx-auto">
          <div className="grid grid-cols-5 gap-2">
            {PROCESS_STEPS.map((step, index) => {
              const isPast = index < activeStep;
              const isActive = index === activeStep;
              return (
                <div
                  key={step.id}
                  className="flex flex-col items-center gap-2.5"
                >
                  <div className="relative w-full h-[1.5px] bg-white/15 overflow-hidden">
                    {isPast && <div className="absolute inset-0 bg-[#C5A880]/70" />}
                    {isActive && (
                      <motion.div
                        key={`bar-${activeStep}`}
                        className="absolute inset-0 bg-[#C5A880] origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                      />
                    )}
                  </div>
                  <span
                    className={`text-[0.6rem] font-mono tracking-[0.16em] uppercase transition-colors duration-300 ${
                      isActive ? 'text-[#C5A880]' : 'text-zinc-600'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="sr-only">
            Step {activeStep + 1} of {totalSteps}: {current.label}
          </p>
        </div>
      </div>
    </section>
  );
}

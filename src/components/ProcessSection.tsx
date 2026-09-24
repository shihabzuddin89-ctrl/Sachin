import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ThemeConfig } from '../types';

interface ProcessSectionProps {
  config?: ThemeConfig;
  onNavigate?: (page: string) => void;
}

interface ProcessStep {
  id: string;
  tabLabel: string;
  stepNumber: string;
  description: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'enquire',
    tabLabel: 'ENQUIRE',
    stepNumber: '01',
    description: "Reach out through our inquiry form with your wedding date, venue, and vision. We'll check our calendar availability and schedule a complimentary discovery call to get to know your story.",
  },
  {
    id: 'book',
    tabLabel: 'BOOK',
    stepNumber: '02',
    description: "Once you choose your custom coverage collection, we secure your date with a seamless digital contract and deposit. Your celebration is officially locked in exclusively for you.",
  },
  {
    id: 'plan',
    tabLabel: 'PLAN',
    stepNumber: '03',
    description: "Together we curate your timeline, shot list, and lighting schedule. We review venue logistics, family portraits, and editorial inspirations so your wedding day runs effortlessly.",
  },
  {
    id: 'shoot',
    tabLabel: 'SHOOT',
    stepNumber: '04',
    description: "We'll arrive with plenty of time to capture your day from start to finish, pulling out all the stops to document every moment, from laughter to tears, vows to dance moves.",
  },
  {
    id: 'deliver',
    tabLabel: 'DELIVER',
    stepNumber: '05',
    description: "Within 48 hours you receive an editorial sneak peek gallery. Your full hand-edited, high-resolution digital collection and cinema film trailer follow in an archival private showcase.",
  },
];

export default function ProcessSection({ config }: ProcessSectionProps) {
  const [activeStep, setActiveStep] = useState(3); // default to step 4 ("SHOOT") matching the reference image

  const handlePrev = () => {
    setActiveStep((prev) => (prev > 0 ? prev - 1 : PROCESS_STEPS.length - 1));
  };

  const handleNext = () => {
    setActiveStep((prev) => (prev < PROCESS_STEPS.length - 1 ? prev + 1 : 0));
  };

  const current = PROCESS_STEPS[activeStep];
  const totalSteps = PROCESS_STEPS.length;

  return (
    <section 
      id="our-process"
      className="w-full bg-black text-white py-16 sm:py-20 md:py-24 px-6 sm:px-10 lg:px-16 border-y border-white/10 relative overflow-hidden select-none transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Bold Typography Title */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-black tracking-tight uppercase leading-[0.92] text-white">
              OUR <br />
              <span className="text-white">PROCESS</span>
            </h2>
          </div>

          {/* Right Column: Interactive Process Step Experience */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-7 sm:space-y-9">
            
            {/* Step Tab Headers */}
            <div className="flex items-center justify-between sm:justify-start sm:gap-10 md:gap-14 border-b border-transparent pb-1 overflow-x-auto no-scrollbar">
              {PROCESS_STEPS.map((step, index) => {
                const isActive = index === activeStep;
                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(index)}
                    className={`relative pb-2 text-xs sm:text-sm md:text-base font-sans font-bold tracking-[0.16em] transition-colors cursor-pointer shrink-0 uppercase ${
                      isActive ? 'text-white' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {step.tabLabel}
                    {isActive && (
                      <motion.div
                        layoutId="activeProcessUnderline"
                        className="absolute -bottom-[2px] left-0 right-0 h-[2.5px] bg-[#C5A880]"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Step Content Description */}
            <div className="min-h-[85px] sm:min-h-[75px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="text-sm sm:text-base md:text-[1.05rem] text-white/90 font-sans font-normal leading-relaxed max-w-2xl"
                >
                  {current.description}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Bottom Controls: Prev Arrow, Progress Bar, Next Arrow */}
            <div className="pt-2 flex items-center gap-5 sm:gap-7">
              {/* Previous Button */}
              <button
                onClick={handlePrev}
                aria-label="Previous Step"
                className="text-white hover:text-[#C5A880] active:scale-95 transition-transform duration-200 cursor-pointer p-1"
              >
                <ChevronLeft className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.4]" />
              </button>

              {/* Progress Line with Active Highlight Segment */}
              <div className="relative flex-1 max-w-xl h-[3px] bg-white/25 rounded-full overflow-hidden">
                {/* Active Indicator Segment */}
                <motion.div
                  className="absolute top-0 bottom-0 bg-[#C5A880] rounded-full shadow-[0_0_8px_rgba(197,168,128,0.8)]"
                  initial={false}
                  animate={{
                    left: `${(activeStep / totalSteps) * 100}%`,
                    width: `${(1 / totalSteps) * 100}%`,
                  }}
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                aria-label="Next Step"
                className="text-white hover:text-[#C5A880] active:scale-95 transition-transform duration-200 cursor-pointer p-1"
              >
                <ChevronRight className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.4]" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

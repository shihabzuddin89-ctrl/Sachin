import { ThemeConfig } from '../types';
import { FadeUpReveal, StaggerContainer, StaggerItem } from './ScrollReveal';

interface AboutSectionProps {
  config: ThemeConfig;
  onNavigate?: (pageId: string) => void;
}

export default function AboutSection({ config, onNavigate }: AboutSectionProps) {
  const isDarkMode = config.themeMode === 'dark';

  return (
    <section
      id="about"
      className={`pt-12 pb-14 md:pt-16 md:pb-20 transition-colors duration-500 overflow-visible relative z-10 ${
        isDarkMode ? 'bg-[#060709] text-white' : 'bg-[#EAE9E4] text-zinc-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Dynamic Explore Navigation with 4 options */}
        <div id="home-explore-navigation" className="text-center">
          <div className="flex flex-col items-center">
            <FadeUpReveal>
              <h2 className={`text-3xl md:text-5xl font-light tracking-[0.4em] uppercase font-serif mb-8 ${
                isDarkMode ? 'text-white' : 'text-zinc-900'
              }`}>
                EXPLORE
              </h2>
            </FadeUpReveal>
            
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 w-full">
              {([
                { 
                  label: 'Wedding', 
                  id: 'portfolio', 
                  desc: 'Our Full Gallery',
                  image: '/images/candice-jordan/FNF-1.jpg'
                },
                { 
                  label: 'Contact', 
                  id: 'contact', 
                  desc: 'Inquire & Connect',
                  image: '/images/chandi-john/SDG00704.jpg'
                },
                { 
                  label: 'About', 
                  id: 'about', 
                  desc: 'Story & Ethos',
                  image: '/images/SS209775.jpg'
                },
                { 
                  label: 'Services', 
                  id: 'services', 
                  desc: 'Offering & Rates',
                  image: '/images/laura-andre/FNF_11.JPG'
                },
              ] as { label: string; id: string; desc: string; image: string; video?: string }[]).map((opt) => (
                <StaggerItem
                  key={opt.id}
                  className="w-full h-full"
                >
                  <button
                    id={`explore-btn-${opt.id}`}
                    onClick={() => onNavigate && onNavigate(opt.id)}
                    className="group relative py-10 px-8 text-left overflow-hidden transition-all duration-700 rounded-2xl md:rounded-3xl flex flex-col justify-end h-64 sm:h-80 md:h-[420px] w-full cursor-pointer border border-zinc-200/10 shadow-2xl"
                  >
                    {/* Media background overlay layer */}
                    {opt.video ? (
                      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
                        <video
                          src={opt.video}
                          autoPlay
                          loop
                          muted
                          playsInline
                          poster={opt.image}
                          className="absolute inset-0 w-full h-full object-cover scale-[1.05] group-hover:scale-110 transition-transform duration-[1200ms] ease-out opacity-85"
                        />
                      </div>
                    ) : (
                      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
                        <img
                          src={opt.image}
                          alt={opt.label}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const target = e.currentTarget;
                            if (!target.dataset.fallbackApplied) {
                              target.dataset.fallbackApplied = 'true';
                              target.src = opt.id === 'about' 
                                ? 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?q=80&w=800&sat=-100'
                                : 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800';
                            }
                          }}
                          className="absolute inset-0 w-full h-full object-cover scale-[1.05] group-hover:scale-110 transition-transform duration-[1200ms] ease-out opacity-85"
                        />
                      </div>
                    )}

                    {/* Dark premium vignette/tint overlay */}
                    <div className="absolute inset-0 bg-zinc-950/50 group-hover:bg-zinc-950/35 transition-colors duration-500 z-10" />

                    {/* Subtle lower gold accent slide up */}
                    <div className="absolute inset-x-0 bottom-0 h-[4px] bg-amber-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20" />

                    <div className="z-20">
                      <h3 className="text-xl md:text-2xl font-light tracking-widest font-serif text-white group-hover:text-amber-300 transition-colors duration-300 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                        {opt.label}
                      </h3>
                      <p className="text-[0.75rem] md:text-[0.82rem] text-zinc-100 mt-2 font-sans font-light tracking-wide drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.85)]">
                        {opt.desc}
                      </p>
                    </div>
                  </button>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

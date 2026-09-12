import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ThemeConfig } from '../types';
import { FadeUpReveal, StaggerContainer, StaggerItem } from './ScrollReveal';

interface AboutSectionProps {
  config: ThemeConfig;
  onNavigate?: (pageId: string) => void;
}

export default function AboutSection({ config, onNavigate }: AboutSectionProps) {
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const stickyContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stickyContainerRef,
    offset: ["start end", "end start"]
  });

  // Subtle parallax effect on scroll without fading to black
  const textY = useTransform(scrollYProgress, [0, 1], ["24px", "-24px"]);
  const smoothTextY = useSpring(textY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const bgVideo = bgVideoRef.current;
    if (bgVideo) {
      bgVideo.muted = true;
      bgVideo.playsInline = true;
      bgVideo.loop = true;
      const bgPlayPromise = bgVideo.play();
      if (bgPlayPromise !== undefined) {
        bgPlayPromise.catch((err) => {
          console.warn("Autoplay for background video block averted programmatically:", err);
        });
      }
    }
  }, []);

  const isDarkMode = config.themeMode === 'dark';
  const fontPreset = config.fontPreset;
  const serifFont = fontPreset === 'modern-mono' ? 'font-mono uppercase tracking-[0.2em]' : 'font-serif';

  return (
    <section
      id="about"
      className={`pt-12 pb-0 md:pt-16 transition-colors duration-500 overflow-visible relative z-10 ${
        isDarkMode ? 'bg-[#060709] text-white' : 'bg-[#EAE9E4] text-zinc-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Dynamic Explore Navigation with 4 options */}
        <div id="home-explore-navigation" className="mb-12 text-center">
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
                  image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800'
                },
                { 
                  label: 'Contact', 
                  id: 'contact', 
                  desc: 'Inquire & Connect',
                  image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800'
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
                  image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800'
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

      {/* Cinematic Video Section with Clean Responsive Bounds (No Dead Black Space) */}
      <div ref={stickyContainerRef} id="cinematic-video-track" className="relative w-full h-[460px] sm:h-[540px] md:h-[620px] mt-12 md:mt-16 overflow-hidden bg-zinc-950">
        {/* Background video container */}
        <div id="sticky-video-container" className="relative w-full h-full overflow-hidden flex items-center justify-center">
          <video
            id="about-sticky-video"
            ref={bgVideoRef}
            src="https://vjs.zencdn.net/v/oceans.mp4"
            poster="https://images.unsplash.com/photo-1519225495810-7512c696505a?q=80&w=1200&auto=format&fit=crop"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover select-none opacity-65 pointer-events-none"
          />
          {/* Subtle dark gradient overlay for letters contrast */}
          <div id="sticky-video-vignette" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/60 z-10 pointer-events-none" />

          {/* Text Layer that is styled and beautifully parallax animated based on scroll progress */}
          <motion.div 
            id="about-sticky-text"
            style={{ y: smoothTextY }}
            className="relative z-20 pointer-events-none flex items-center justify-center px-6 w-full text-center"
          >
            <div id="about-sticky-sentence" className="max-w-4xl text-center flex flex-col items-center">
              <span className="text-[0.62rem] md:text-[0.68rem] font-mono tracking-[0.45em] text-amber-400 font-bold uppercase block mb-4 drop-shadow-md">
                // CINEMATIC REEL
              </span>
              <h3 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.22em] text-white uppercase leading-relaxed max-w-3xl drop-shadow-lg ${serifFont}`}>
                We tell stories that resonate
              </h3>
              <p className="text-[0.75rem] sm:text-[0.82rem] tracking-[0.18em] font-sans text-zinc-200 uppercase mt-5 max-w-lg drop-shadow-md">
                A symphony of natural light, movement, and honest human connection.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

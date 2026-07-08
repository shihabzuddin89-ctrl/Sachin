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

  // Elegantly translate the text to create a floating parallax effect as we scroll
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], ["160px", "0px", "-160px"]);
  const smoothTextY = useSpring(textY, { stiffness: 35, damping: 24, mass: 1.0 });
  
  // Fade in as it scrolls into the viewport and fade out before it leaves
  const textOpacity = useTransform(scrollYProgress, [0, 0.25, 0.45, 0.75, 0.95], [0, 0, 1, 1, 0]);
  const smoothTextOpacity = useSpring(textOpacity, { stiffness: 50, damping: 25 });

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
      className={`pt-24 pb-0 md:pt-32 transition-colors duration-500 overflow-visible relative z-10 ${
        isDarkMode ? 'bg-[#060709] text-white' : 'bg-[#E4E3DE] text-zinc-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Dynamic Explore Navigation with 4 options */}
        <div id="home-explore-navigation" className="mb-24 text-center">
          <div className="flex flex-col items-center">
            <FadeUpReveal>
              <h2 className={`text-3xl md:text-5xl font-light tracking-[0.4em] uppercase font-serif mb-16 ${
                isDarkMode ? 'text-white' : 'text-zinc-900'
              }`}>
                EXPLORE
              </h2>
            </FadeUpReveal>
            
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 w-full">
              {[
                { 
                  label: 'Wedding', 
                  id: 'portfolio', 
                  desc: 'Our Full Gallery',
                  image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800'
                },
                { 
                  label: 'Films', 
                  id: 'films', 
                  desc: 'Cinematic Cinema',
                  video: 'https://vjs.zencdn.net/v/oceans.mp4',
                  image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800'
                },
                { 
                  label: 'About', 
                  id: 'about', 
                  desc: 'Story & Ethos',
                  image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800'
                },
                { 
                  label: 'Services', 
                  id: 'services', 
                  desc: 'Offering & Rates',
                  image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800'
                },
              ].map((opt) => (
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

      {/* Cinematic Video Section with Parallax Sticky Background */}
      <div ref={stickyContainerRef} id="cinematic-video-track" className="relative w-full h-[160vh] mt-16 md:mt-24 overflow-visible bg-black">
        {/* Sticky background video container */}
        <div id="sticky-video-container" className="sticky top-0 h-screen w-full overflow-hidden z-10 bg-black pointer-events-none">
          <video
            id="about-sticky-video"
            ref={bgVideoRef}
            src="https://vjs.zencdn.net/v/oceans.mp4"
            poster="https://images.unsplash.com/photo-1519225495810-7512c696505a?q=80&w=1200&auto=format&fit=crop"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover select-none opacity-45 pointer-events-none"
          />
          {/* Subtle dark gradient overlay for letters contrast */}
          <div id="sticky-video-vignette" className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/60 z-10 pointer-events-none" />

          {/* Text Layer that is styled and beautifully parallax animated based on scroll progress */}
          <motion.div 
            id="about-sticky-text"
            style={{ y: smoothTextY, opacity: smoothTextOpacity }}
            className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center px-6"
          >
            <div id="about-sticky-sentence" className="max-w-4xl text-center flex flex-col items-center">
              <span className="text-[0.62rem] md:text-[0.68rem] font-mono tracking-[0.45em] text-amber-400 font-bold uppercase block mb-5 drop-shadow-md">
                // CINEMATIC REEL
              </span>
              <h3 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.22em] text-white uppercase leading-relaxed max-w-3xl drop-shadow-lg ${serifFont}`}>
                We tell stories that resonate
              </h3>
              <p className="text-[0.75rem] sm:text-[0.82rem] tracking-[0.18em] font-sans text-zinc-300 uppercase mt-6 max-w-lg drop-shadow-md">
                A symphony of natural light, movement, and honest human connection.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

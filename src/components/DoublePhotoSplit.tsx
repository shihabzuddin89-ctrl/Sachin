import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ThemeConfig, PhotoItem } from '../types';

interface DoublePhotoSplitProps {
  config: ThemeConfig;
  photos: PhotoItem[];
}

export default function DoublePhotoSplit({ config, photos }: DoublePhotoSplitProps) {
  const isDarkMode = config.themeMode === 'dark';
  
  // Choose two high-impact, contrasting romantic images
  const photoLeft = photos.find(p => p.id === '3') || photos[0];
  const photoRight = photos.find(p => p.id === '5') || photos[1] || photos[0];

  const fontPreset = config.fontPreset;
  const signatureFont = fontPreset === 'modern-mono' ? 'font-mono uppercase tracking-widest' : 'font-serif';

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Elegant opposite parallax scrolling transforms tied to container progress
  const yLeft = useTransform(scrollYProgress, [0, 0.5], [0, -80]);
  const yRight = useTransform(scrollYProgress, [0, 0.5], [0, 80]);
  const smoothYLeft = useSpring(yLeft, { stiffness: 60, damping: 22, mass: 0.4 });
  const smoothYRight = useSpring(yRight, { stiffness: 60, damping: 22, mass: 0.4 });

  // Apple-style scaling down of the hero as it gets covered
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.94]);
  const smoothScale = useSpring(scale, { stiffness: 80, damping: 26, mass: 0.5 });

  // Text fading and translating upward
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -40]);
  const smoothTextY = useSpring(textY, { stiffness: 80, damping: 26 });

  // Fade out scroll indicator quickly
  const arrowOpacity = useTransform(scrollYProgress, [0, 0.1], [0.6, 0]);

  // Anchor transform: when scroll progress goes from 0.5 to 1.0 (scrolling the second 100vh),
  // we translate the hero down to counteract the parent scrolling up, keeping it anchored.
  const heroY = useTransform(scrollYProgress, [0, 0.5, 1], ['0%', '0%', '100%']);

  return (
    <div ref={containerRef} className="relative w-full h-[200vh]">
      <div className="sticky top-0 h-screen w-full z-10">
        <motion.section 
          id="photo-film-split-hero"
          style={{ scale: smoothScale, y: heroY }}
          className={`relative w-full h-full min-h-[480px] overflow-hidden mt-0 flex flex-col justify-stretch transition-colors duration-500 origin-center ${isDarkMode ? 'bg-[#060709]' : 'bg-[#E4E3DE]'}`}
        >
          {/* Grid containing two dynamic full-height pictures with zero gap, edge-to-edge */}
          <div className="grid grid-cols-2 gap-0 w-full h-full relative overflow-hidden shadow-sm">
            
            {/* Left Side: Photo Panel */}
            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full overflow-hidden group select-none bg-zinc-900"
            >
              {/* Transparent Vignette Overlay for text readability */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all duration-700 z-10" />
              
              <motion.img
                style={{ y: smoothYLeft }}
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
                src={photoLeft.url}
                alt={photoLeft.title}
                className="absolute -inset-y-16 left-0 right-0 w-full h-[calc(100%+8rem)] object-cover object-center scale-[1.01] group-hover:scale-[1.04] transition-all duration-[1800ms] ease-out"
                referrerPolicy="no-referrer"
              />
              
              {/* Subtle Label on left */}
              <div className="absolute bottom-6 left-6 md:left-12 z-20 pointer-events-none">
                <span className="text-[0.58rem] font-mono tracking-[0.4em] text-white/85 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                  // SIGNATURE PORTRAITS
                </span>
              </div>
            </motion.div>

            {/* Right Side: Film Panel */}
            <motion.div
              initial={{ clipPath: 'inset(0 0 0 100%)' }}
              animate={{ clipPath: 'inset(0 0 0 0%)' }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full overflow-hidden group select-none border-l border-zinc-900/15 bg-zinc-900"
            >
              {/* Transparent Vignette Overlay for text readability */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all duration-700 z-10" />

              <motion.img
                style={{ y: smoothYRight }}
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
                src={photoRight.url}
                alt={photoRight.title}
                className="absolute -inset-y-16 left-0 right-0 w-full h-[calc(100%+8rem)] object-cover object-center scale-[1.01] group-hover:scale-[1.04] transition-all duration-[1800ms] ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Subtle Label on right */}
              <div className="absolute bottom-6 right-6 md:right-12 z-20 pointer-events-none text-right">
                <span className="text-[0.58rem] font-mono tracking-[0.4em] text-white/85 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                  EST. CINEMATOGRAPHY //
                </span>
              </div>
            </motion.div>

            {/* The Overlaid Middle Typography: completely transparent, written directly on the images with zero gap */}
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              <motion.div
                style={{ opacity: textOpacity, y: smoothTextY }}
                className="w-full h-full flex items-center justify-center pointer-events-none"
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center text-center pointer-events-auto select-none max-w-sm px-6"
                >
                  <div className="w-12 h-[1.5px] bg-amber-400/90 mb-4 drop-shadow-[0_3px_6px_rgba(0,0,0,0.7)]" />
                  
                  {/* Elegant large serif signature printed cleanly on top of the screen split */}
                  <h1 className={`text-4xl md:text-5xl lg:text-6xl font-light uppercase text-white tracking-widest leading-none drop-shadow-[0_5px_15px_rgba(0,0,0,1)] ${signatureFont}`}>
                    sourav Sachin
                  </h1>
                  
                  <div className="text-[0.75rem] md:text-[0.82rem] tracking-[0.45em] font-mono text-amber-300 font-bold uppercase mt-3 drop-shadow-[0_3px_8px_rgba(0,0,0,1)]">
                    photo + film
                  </div>

                  <div className="w-12 h-[1.5px] bg-amber-400/90 mt-5 drop-shadow-[0_3px_6px_rgba(0,0,0,0.7)]" />
                </motion.div>
              </motion.div>
            </div>

          </div>

          {/* Downward elegant scroll arrow of the Hero screen */}
          <motion.div 
            style={{ opacity: arrowOpacity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 pointer-events-none flex flex-col items-center gap-1 animate-bounce"
          >
            <span className="text-[0.55rem] tracking-[0.3em] text-white/80 font-sans uppercase">SCROLL</span>
            <div className="w-[1px] h-4 bg-white/50" />
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
}

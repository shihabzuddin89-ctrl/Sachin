import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { ThemeConfig, PhotoItem } from '../types';
import LogoIcon from './LogoIcon';

interface DoublePhotoSplitProps {
  config: ThemeConfig;
  photos: PhotoItem[];
  onPhotoClick?: (photo: PhotoItem, index: number) => void;
}

export default function DoublePhotoSplit({ config, photos, onPhotoClick }: DoublePhotoSplitProps) {
  const isDarkMode = config.themeMode === 'dark';
  
  // Exact photo pairing from reference: Candice & Jordan's atmospheric night portraits
  const defaultLeftUrl = '/images/candice-jordan/SS203729.jpg';
  const defaultRightUrl = '/images/candice-jordan/SS203781.jpg';

  const suitableLeft = photos.find(p => p.url.includes('SS203729.jpg'))
    || photos.find(p => p.url.includes('SS203731.jpg'))
    || {
      id: 'cj-rain',
      url: defaultLeftUrl,
      title: 'Candice & Jordan // Midnight Light Vows',
      category: 'editorial' as const,
      location: 'Toronto, ON',
      year: '2025',
      cameraSpec: 'Leica SL2 // 50mm Summilux'
    };

  const suitableRight = photos.find(p => p.url.includes('SS203781.jpg'))
    || photos.find(p => p.url.includes('SS203872.jpg'))
    || {
      id: 'cj-dance',
      url: defaultRightUrl,
      title: 'Candice & Jordan // First Dance Ballroom Movement',
      category: 'film' as const,
      location: 'Toronto, ON',
      year: '2025',
      cameraSpec: 'Pentax 67 // 105mm f/2.4 // Kodak Tri-X 400'
    };

  const [leftImgSrc, setLeftImgSrc] = useState<string>(suitableLeft.url || defaultLeftUrl);

  useEffect(() => {
    // Check if uploaded asset exists in images directory or root
    const testImg = new Image();
    testImg.src = defaultLeftUrl;
    testImg.onload = () => setLeftImgSrc(defaultLeftUrl);
    testImg.onerror = () => {
      setLeftImgSrc(suitableLeft.url || defaultLeftUrl);
    };
  }, [suitableLeft.url]);

  const photoLeft = {
    ...suitableLeft,
    url: leftImgSrc,
    title: suitableLeft.title || 'Candice & Jordan // Midnight Light Vows',
  };
  const photoRight = suitableRight;

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Elegant opposite parallax scrolling transforms tied to container progress
  const yLeft = useTransform(scrollYProgress, [0, 0.5], [0, -40]);
  const yRight = useTransform(scrollYProgress, [0, 0.5], [0, 40]);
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

  // Anchor transform: when scroll progress goes from 0.5 to 1.0, counteract parent scrolling
  const heroY = useTransform(scrollYProgress, [0, 0.5, 1], ['0%', '0%', '100%']);

  return (
    <>
      {/* =========================================================================
          MOBILE VIEW (< md): Proportional split banner matching the reference screenshot
          ========================================================================= */}
      <div className="block md:hidden w-full pt-[52px] bg-[#FAF9F6] dark:bg-[#060709] transition-colors duration-500">
        {/* Compact Proportional Side-by-Side Split Banner */}
        <div className="relative w-full aspect-[4/3] max-h-[380px] min-h-[260px] overflow-hidden bg-black select-none">
          <div className="grid grid-cols-2 gap-0 w-full h-full relative">
            
            {/* Left Photo: Sparklers Night Close-up */}
            <div className="relative w-full h-full overflow-hidden bg-black select-none pointer-events-none">
              <div className="absolute inset-0 bg-black/20 z-10" />
              <img
                src={photoLeft.url}
                alt={photoLeft.title}
                onError={() => setLeftImgSrc(defaultLeftUrl)}
                className="w-full h-full object-cover object-[center_54%]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right Photo: Ballroom First Dance */}
            <div className="relative w-full h-full overflow-hidden bg-black border-l border-zinc-900/40 select-none pointer-events-none">
              <div className="absolute inset-0 bg-black/20 z-10" />
              <img
                src={photoRight.url}
                alt={photoRight.title}
                className="w-full h-full object-cover object-[center_46%]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Center Brand Lockup */}
            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none px-2">
              <div className="flex flex-col items-center text-center select-none max-w-[200px]">
                <div className="mb-1 flex items-center justify-center">
                  <LogoIcon 
                    className="w-10 h-12 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]" 
                    color="#FFFFFF" 
                    strokeWidth={14} 
                  />
                </div>
                <h1 className="text-sm sm:text-base font-light uppercase text-white tracking-[0.22em] leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] whitespace-nowrap">
                  Sourav Gupta
                </h1>
                <div className="mt-1 text-[0.44rem] tracking-[0.38em] font-medium text-white/90 uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] whitespace-nowrap leading-none">
                  photo + Film
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Editorial Text Statement directly underneath the images */}
        <div className="py-14 px-6 text-center border-t border-[#C5A880]/25 bg-[#090A0D] text-white transition-colors duration-500 relative overflow-hidden">
          {/* Subtle warm ambient highlight */}
          <div className="absolute inset-0 bg-radial from-[#C5A880]/10 via-transparent to-transparent pointer-events-none" />

          <div className="max-w-md mx-auto relative z-10 flex flex-col items-center">
            {/* Top kicker */}
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-3 h-3 text-[#C5A880]" />
              <span className="text-[0.62rem] font-sans font-semibold tracking-[0.32em] uppercase text-[#C5A880]">
                SIGNATURE PHILOSOPHY
              </span>
              <Sparkles className="w-3 h-3 text-[#C5A880]" />
            </div>

            {/* Main Editorial Quote Statement */}
            <h2 className="text-lg sm:text-xl font-light tracking-[0.2em] font-serif uppercase leading-relaxed text-[#F5F2EB] mb-3">
              WE CHRONICLE LOVE NOT AS IT APPEARS, BUT AS IT PROFOUNDLY FEELS
            </h2>

            {/* Subtext */}
            <p className="text-[0.58rem] sm:text-[0.62rem] tracking-[0.28em] font-medium uppercase text-zinc-400">
              POETIC STORYTELLING // INTENTIONALLY AUTHENTIC & TIMELESS
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          DESKTOP VIEW (>= md): Full cinematic sticky parallax split with header clearance
          ========================================================================= */}
      <div ref={containerRef} className="hidden md:block relative w-full h-[200vh]">
        <div className="sticky top-0 h-screen min-h-[100dvh] w-full z-10 pt-[68px]">
          <motion.section 
            id="photo-film-split-hero"
            style={{ scale: smoothScale, y: heroY }}
            className={`relative w-full h-[calc(100vh-68px)] overflow-hidden mt-0 flex flex-col justify-stretch transition-colors duration-500 origin-center ${isDarkMode ? 'bg-[#060709]' : 'bg-[#0a0a0c]'}`}
          >
            {/* Classic Side-by-Side 2-Column Split: Zero gap, edge-to-edge */}
            <div className="grid grid-cols-2 gap-0 w-full h-full relative overflow-hidden shadow-sm">
              
              {/* Left Side: Close-up Night Sparkler Portrait */}
              <motion.div
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full h-full overflow-hidden select-none bg-black pointer-events-none"
              >
                {/* Subtle Contrast Vignette Overlay */}
                <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none" />
                
                {/* Left Photo: High contrast Black & White, framed for desktop */}
                <motion.img
                  style={{ y: smoothYLeft }}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
                  src={photoLeft.url}
                  alt={photoLeft.title}
                  onError={() => setLeftImgSrc(defaultLeftUrl)}
                  className="absolute inset-0 w-full h-full object-cover object-[center_52%] scale-[1.02] md:-inset-y-16 md:h-[calc(100%+8rem)] md:scale-[1.01] transition-all duration-[1800ms] ease-out z-10"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Right Side: Dancing Reception Photo */}
              <motion.div
                initial={{ clipPath: 'inset(0 0 0 100%)' }}
                animate={{ clipPath: 'inset(0 0 0 0%)' }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full h-full overflow-hidden select-none border-l border-zinc-900/30 bg-black pointer-events-none"
              >
                {/* Subtle Contrast Vignette Overlay */}
                <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none" />

                {/* Right Photo: Full natural color, framed for desktop */}
                <motion.img
                  style={{ y: smoothYRight }}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
                  src={photoRight.url}
                  alt={photoRight.title}
                  className="absolute inset-0 w-full h-full object-cover object-[center_46%] scale-[1.02] md:-inset-y-16 md:h-[calc(100%+8rem)] md:scale-[1.01] transition-all duration-[1800ms] ease-out z-10"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* The Overlaid Middle Typography: Floating Logo lockup bridging the seam */}
              <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none px-4">
                <motion.div
                  style={{ opacity: textOpacity, y: smoothTextY }}
                  className="w-full h-full flex items-center justify-center pointer-events-none"
                >
                  <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center text-center pointer-events-auto select-none max-w-sm px-4"
                  >
                    {/* Previous Logo: Intertwined wedding rings with diamond in pure crisp white */}
                    <div className="mb-2 sm:mb-3 flex items-center justify-center">
                      <LogoIcon 
                        className="w-16 h-20 sm:w-20 sm:h-24 md:w-24 md:h-28 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]" 
                        color="#FFFFFF" 
                        strokeWidth={14} 
                      />
                    </div>
                    
                    {/* Sourav Gupta */}
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-light uppercase text-white tracking-[0.22em] sm:tracking-[0.26em] leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] whitespace-nowrap">
                      Sourav Gupta
                    </h1>
                    
                    {/* photo + Film */}
                    <div className="mt-1.5 sm:mt-2 text-[0.6rem] sm:text-[0.68rem] md:text-[0.74rem] tracking-[0.38em] sm:tracking-[0.44em] font-medium text-white/90 uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] whitespace-nowrap leading-none">
                      photo + Film
                    </div>
                  </motion.div>
                </motion.div>
              </div>

            </div>

            {/* Subtle downward scroll hint on large screens */}
            <motion.div 
              style={{ opacity: arrowOpacity }}
              className="flex absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 pointer-events-none flex-col items-center gap-1 animate-bounce"
            >
              <span className="text-[0.52rem] sm:text-[0.55rem] tracking-[0.3em] text-white/80 font-sans uppercase">SCROLL</span>
              <div className="w-[1px] h-3.5 sm:h-4 bg-white/50" />
            </motion.div>
          </motion.section>
        </div>
      </div>
    </>
  );
}

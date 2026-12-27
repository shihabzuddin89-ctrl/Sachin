import { useRef, useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { ThemeConfig, PhotoItem } from '../types';
import { INITIAL_PORTFOLIO_PHOTOS } from '../portfolioData';
import { getOptimizedImageUrl, getResponsiveSrcSet } from '../utils/cloudinary';
import LogoIcon from './LogoIcon';

const HERO_CATEGORIES = ['english-wedding', 'asian-wedding', 'civil-wedding', 'elopement'] as const;

// Ultra-panoramic frames excluded so full-bleed hero framing remains balanced on all screens
const EXCLUDED_HERO_IDS = new Set(['elopement-7']);

function fisherYatesShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Selects suitable landscape (3:2) photographs from the 4 Portfolio folders,
 * shuffles within each category, and interleaves them so every slide
 * rotates smoothly across English Wedding, Asian Wedding, Civil Wedding, and Elopement.
 */
function buildShuffledHeroSlides(sourcePhotos: PhotoItem[]): PhotoItem[] {
  const pool = sourcePhotos.length > 0 ? sourcePhotos : INITIAL_PORTFOLIO_PHOTOS;

  const isLandscape = (photo: PhotoItem) =>
    !EXCLUDED_HERO_IDS.has(photo.id) &&
    (photo.aspectRatio === '3/2' || photo.aspectRatio === 'landscape');

  const buckets = HERO_CATEGORIES.map((category) => {
    const matching = pool.filter((p) => p.category === category && isLandscape(p));
    return fisherYatesShuffle(matching);
  }).filter((bucket) => bucket.length > 0);

  // Fallback: if no landscape images matched the 4 categories, use any available portfolio photos
  if (buckets.length === 0) {
    const anyLandscape = pool.filter(isLandscape);
    return fisherYatesShuffle(anyLandscape.length > 0 ? anyLandscape : pool);
  }

  // Round-robin interleave across the 4 folders for balanced category variety
  const interleaved: PhotoItem[] = [];
  const maxLen = Math.max(...buckets.map((b) => b.length));
  for (let i = 0; i < maxLen; i++) {
    for (const bucket of buckets) {
      if (bucket[i]) {
        interleaved.push(bucket[i]);
      }
    }
  }

  return interleaved;
}

interface DoublePhotoSplitProps {
  config: ThemeConfig;
  photos: PhotoItem[];
  onPhotoClick?: (photo: PhotoItem, index: number) => void;
}

export default function DoublePhotoSplit({ config, photos }: DoublePhotoSplitProps) {
  const isDarkMode = config.themeMode === 'dark';
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const heroSlides = useMemo(() => buildShuffledHeroSlides(photos), [photos]);

  // Reset index safely if the portfolio pool shrinks
  useEffect(() => {
    if (currentIndex >= heroSlides.length) {
      setCurrentIndex(0);
    }
  }, [heroSlides.length, currentIndex]);

  // Preload only the next 2 upcoming slides so transitions are instant without hurting initial load speed
  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768;
    const targetWidth = isDesktop ? 1600 : 900;

    [1, 2].forEach((offset) => {
      const nextSlide = heroSlides[(currentIndex + offset) % heroSlides.length];
      if (nextSlide?.url) {
        const img = new Image();
        img.src = getOptimizedImageUrl(nextSlide.url, targetWidth);
      }
    });
  }, [currentIndex, heroSlides]);

  // Auto-shuffle to the next slide every 5 seconds
  useEffect(() => {
    if (isPaused || heroSlides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, heroSlides.length]);

  const activePhoto = heroSlides[currentIndex] || heroSlides[0];

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax motion on the single full-bleed hero image
  const yParallax = useTransform(scrollYProgress, [0, 0.5], [0, 48]);
  const smoothY = useSpring(yParallax, { stiffness: 60, damping: 22, mass: 0.4 });

  // Smooth scaling down of the hero as the About section covers it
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
          MOBILE VIEW (< md): Single full-bleed shuffling hero banner
          ========================================================================= */}
      <div 
        className="block md:hidden w-full pt-[52px] bg-[#FAF9F6] dark:bg-[#060709] transition-colors duration-500"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Single Full-Width Shuffling Hero Frame */}
        <div className="relative w-full aspect-[4/3] max-h-[400px] min-h-[260px] overflow-hidden bg-black select-none">
          <div className="relative w-full h-full overflow-hidden bg-black select-none pointer-events-none">
            <AnimatePresence initial={false}>
              {activePhoto && (
                <motion.img
                  key={activePhoto.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  src={getOptimizedImageUrl(activePhoto.url, 900)}
                  srcSet={getResponsiveSrcSet(activePhoto.url, [480, 768, 1080])}
                  sizes="100vw"
                  alt={activePhoto.title || 'Wedding Photography Portfolio'}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              )}
            </AnimatePresence>
            {/* Subtle vignette for brand legibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/15 to-black/65 z-10 pointer-events-none" />
          </div>

          {/* Floating Brand Lockup (positioned lower on the image) */}
          <div className="absolute inset-0 flex items-end justify-center pb-6 sm:pb-8 z-20 pointer-events-none px-2">
            <div className="flex flex-col items-center text-center select-none max-w-[200px]">
              <div className="mb-1 flex items-center justify-center">
                <LogoIcon 
                  className="w-10 h-12 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]" 
                  color="#FFFFFF" 
                  strokeWidth={14} 
                />
              </div>
              <h1 className="text-sm sm:text-base font-light uppercase text-white tracking-[0.22em] leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] whitespace-nowrap">
                {config.studioName}
              </h1>
              <div className="mt-1 text-[0.44rem] tracking-[0.38em] font-medium text-white/90 uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] whitespace-nowrap leading-none">
                photo + Film
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Text Statement directly underneath the image */}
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
          DESKTOP VIEW (>= md): Full-bleed single image sticky parallax slideshow
          ========================================================================= */}
      <div 
        ref={containerRef} 
        className="hidden md:block relative w-full h-[200vh]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="sticky top-0 h-screen min-h-[100dvh] w-full z-10 pt-[68px]">
          <motion.section 
            id="photo-film-split-hero"
            style={{ scale: smoothScale, y: heroY }}
            className={`relative w-full h-[calc(100vh-68px)] overflow-hidden mt-0 flex flex-col justify-stretch transition-colors duration-500 origin-center ${isDarkMode ? 'bg-[#060709]' : 'bg-[#0a0a0c]'}`}
          >
            {/* Single Full-Width Shuffling Hero Image Container */}
            <div className="relative w-full h-full overflow-hidden shadow-sm bg-black">
              <motion.div
                style={{ y: smoothY }}
                className="absolute inset-0 w-full h-full md:-inset-y-16 md:h-[calc(100%+8rem)] select-none pointer-events-none"
              >
                <AnimatePresence initial={false}>
                  {activePhoto && (
                    <motion.img
                      key={activePhoto.id}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                      src={getOptimizedImageUrl(activePhoto.url, 1600)}
                      srcSet={getResponsiveSrcSet(activePhoto.url, [1080, 1440, 1920])}
                      sizes="100vw"
                      alt={activePhoto.title || 'Editorial Wedding Photography'}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Subtle Contrast Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/60 z-10 pointer-events-none" />

              {/* Overlaid Brand Lockup (positioned lower on the image) */}
              <div className="absolute inset-0 flex items-end justify-center pb-20 sm:pb-24 lg:pb-28 z-30 pointer-events-none px-4">
                <motion.div
                  style={{ opacity: textOpacity, y: smoothTextY }}
                  className="w-full h-full flex items-end justify-center pointer-events-none"
                >
                  <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center text-center pointer-events-auto select-none max-w-sm px-4"
                  >
                    <div className="mb-2 sm:mb-3 flex items-center justify-center">
                      <LogoIcon 
                        className="w-16 h-20 sm:w-20 sm:h-24 md:w-24 md:h-28 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]" 
                        color="#FFFFFF" 
                        strokeWidth={14} 
                      />
                    </div>
                    
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-light uppercase text-white tracking-[0.22em] sm:tracking-[0.26em] leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] whitespace-nowrap">
                      {config.studioName}
                    </h1>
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

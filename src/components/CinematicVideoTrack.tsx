import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ThemeConfig } from '../types';

interface CinematicVideoTrackProps {
  config: ThemeConfig;
}

export default function CinematicVideoTrack({ config }: CinematicVideoTrackProps) {
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const stickyContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stickyContainerRef,
    offset: ['start end', 'end start'],
  });

  // Subtle parallax effect on scroll without fading to black
  const textY = useTransform(scrollYProgress, [0, 1], ['24px', '-24px']);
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
          console.warn('Autoplay for background video block averted programmatically:', err);
        });
      }
    }
  }, []);

  const fontPreset = config.fontPreset;
  const serifFont = fontPreset === 'modern-mono' ? 'font-mono uppercase tracking-[0.2em]' : 'font-serif';

  return (
    <div
      ref={stickyContainerRef}
      id="cinematic-video-track"
      className="relative w-full h-[460px] sm:h-[540px] md:h-[620px] overflow-hidden bg-zinc-950"
    >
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
        <div
          id="sticky-video-vignette"
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/60 z-10 pointer-events-none"
        />

        {/* Text Layer that is styled and parallax animated based on scroll progress */}
        <motion.div
          id="about-sticky-text"
          style={{ y: smoothTextY }}
          className="relative z-20 pointer-events-none flex items-center justify-center px-6 w-full text-center"
        >
          <div id="about-sticky-sentence" className="max-w-4xl text-center flex flex-col items-center">
            <span className="text-[0.62rem] md:text-[0.68rem] font-mono tracking-[0.45em] text-amber-400 font-bold uppercase block mb-4 drop-shadow-md">
              // CINEMATIC REEL
            </span>
            <h3
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.22em] text-white uppercase leading-relaxed max-w-3xl drop-shadow-lg ${serifFont}`}
            >
              We tell stories that resonate
            </h3>
            <p className="text-[0.75rem] sm:text-[0.82rem] tracking-[0.18em] font-sans text-zinc-200 uppercase mt-5 max-w-lg drop-shadow-md">
              A symphony of natural light, movement, and honest human connection.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

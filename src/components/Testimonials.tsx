import { Camera } from 'lucide-react';
import { ReviewItem, ThemeConfig } from '../types';
import { FadeUpReveal } from './ScrollReveal';
import PortraitCard from './PortraitCard';

interface TestimonialsProps {
  config: ThemeConfig;
  reviews?: ReviewItem[];
}

export default function Testimonials({ config }: TestimonialsProps) {
  const isDarkMode = config.themeMode === 'dark';

  return (
    <section
      id="reviews"
      className="pt-0 pb-20 md:pb-28 px-6 md:px-12 transition-colors duration-500 overflow-hidden relative bg-[#0E0F12] text-white"
    >
      {/* Editorial aesthetic watermark backdrop */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[12rem] sm:text-[16rem] font-serif tracking-tighter text-zinc-500/[0.02] select-none pointer-events-none font-light uppercase">
        SOURAV
      </div>

      <div className="max-w-7xl mx-auto relative z-10 pt-10 md:pt-16">
        
        {/* Dynamic Two Column Asymmetric Grid Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Stunning Artistic Portrait Framing (Placed first for Left orientation) */}
          <FadeUpReveal className="lg:col-span-5 relative w-full flex justify-center lg:justify-start">
            <div className="relative w-full flex justify-center lg:justify-start">
              {/* Background design accents */}
              <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-amber-500/[0.06] to-transparent blur-2xl pointer-events-none" />

              {/* Solid elegant thick visual box backdrop */}
              <div className="absolute -bottom-6 -left-6 w-36 h-36 border-b-2 border-l-2 border-amber-500/20 rounded-bl-[3rem] pointer-events-none hidden sm:block" />
              <div className="absolute -top-6 -right-6 w-36 h-36 border-t-2 border-r-2 border-amber-500/20 rounded-tr-[3rem] pointer-events-none hidden sm:block" />

              {/* Main Portrait Frame Card */}
              <PortraitCard
                studioName={config.studioName}
                isDarkMode={isDarkMode}
                aspectRatio="4/5"
              />
            </div>
          </FadeUpReveal>

          {/* Right Column: Wealth of Elegant Bio & Writing (The Story Behind the Lens) */}
          <FadeUpReveal delay={0.2} className="lg:col-span-7 space-y-7 text-left">
            <div className="space-y-7 text-left">
              <div className="space-y-4">
                <span className="text-amber-500 text-[0.7rem] tracking-[0.38em] uppercase font-sans font-semibold flex items-center gap-2">
                  <Camera className="w-4 h-4 text-amber-500" />
                  THE STORY BEHIND THE LENS
                </span>
                
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light tracking-tight text-white leading-tight flex items-center flex-wrap gap-2.5">
                  <span>Hi, I'm</span>
                  <span className="font-serif italic font-normal text-[#C5A880]">
                    {config.artistName || 'Sourav das Gupta'}
                  </span>
                </h2>
              </div>

              <div className="space-y-5 text-zinc-300 font-sans tracking-wide leading-relaxed text-sm sm:text-base">
                <p className="text-white font-serif text-lg sm:text-xl italic leading-relaxed text-[#F5F2EB]">
                  "{config.aboutText1 || "I’m a photographer drawn to honest emotions, quiet moments, and stories that deserve to be remembered."}"
                </p>

                <p>
                  My journey began with street photography — observing people, light, movement, and the beauty hidden within ordinary moments. It taught me something that still defines the way I photograph today: the most meaningful images are often the ones that happen naturally.
                </p>

                <p>
                  My greatest inspiration has always been my elder brother. As a photographer and my mentor, he introduced me to the craft and shaped the way I see the world through a camera. In 2017, I began photographing weddings alongside him as a second shooter, falling in love with documenting unscripted moments — the anticipation, the laughter, the nervous glances, the embraces, and all the little moments in between.
                </p>

                <p>
                  In 2019, I joined FnF Photography as an associate photographer. Established in Chattogram, Bangladesh, in 2009, FnF has spent years documenting stories of love, family, and celebration. In 2025, I moved to the United Kingdom and began a new chapter, bringing the spirit and storytelling of FnF Photography with me.
                </p>

                <p className="pt-1 text-zinc-100 font-medium">
                  {config.aboutQuote || "I don’t want your wedding photographs to simply show how your day looked. I want them to remind you of how it felt."}
                </p>
              </div>

              {/* Signature Tagline Pills */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                {['Natural', 'Emotional', 'Timeless', 'Editorial'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1 rounded-full text-xs font-mono tracking-widest uppercase bg-zinc-900/90 border border-amber-500/30 text-amber-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </FadeUpReveal>

        </div>

      </div>
    </section>
  );
}

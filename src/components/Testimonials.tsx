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
                
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light tracking-tight text-white leading-[1.15] flex items-baseline flex-wrap gap-x-3 gap-y-1">
                  <span>Hi, I'm</span>
                  <span className="font-signature font-normal text-white text-5xl sm:text-6xl md:text-7xl leading-[1.15] tracking-normal pr-1">
                    {config.artistName || 'Sourav das Gupta'}
                  </span>
                </h2>
              </div>

              <div className="space-y-5 text-zinc-300 font-sans tracking-wide leading-relaxed text-sm sm:text-base">
                <div className="space-y-3">
                  <p className="text-[#F5F2EB] font-serif text-xl sm:text-2xl italic leading-relaxed">
                    Fearlessly real. Quietly glamorous.
                  </p>
                  <p>
                    For couples who want to feel their wedding day again, not just look at it. I'm Sourav, founder and core photographer of The Knot Collective UK. I mix honest documentary photography with bold editorial style, and add glamour portraits that make you look like the cover story.
                  </p>
                </div>

                <div className="w-10 h-px bg-[#C5A880]/40" aria-hidden="true" />

                <div className="space-y-3">
                  <p className="text-[#F5F2EB] font-serif text-lg sm:text-xl italic leading-relaxed">
                    Unscripted is my favourite word.
                  </p>
                  <p>
                    I'm from Bangladesh, South Asia, where weddings are big, colourful and full of feeling. Now based in the UK, I bring that same heart to every celebration. When you want guidance, I'll give it. When the moment is happening by itself, I'll leave it alone and keep shooting. You just enjoy the day.
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <p className="text-[0.65rem] font-mono tracking-[0.28em] uppercase text-zinc-400">
                      Published on
                    </p>
                    <p className="text-zinc-100 text-sm sm:text-base tracking-wide font-light">
                      MyWed <span className="text-zinc-600 mx-2">|</span> 35AWARDS
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[0.65rem] font-mono tracking-[0.28em] uppercase text-zinc-400">
                      Find me on
                    </p>
                    <p className="text-zinc-100 text-sm sm:text-base tracking-wide font-light">
                      Hitched <span className="text-zinc-600 mx-2">|</span> Rock My Wedding <span className="text-zinc-600 mx-2">|</span> Unscripted
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeUpReveal>

        </div>

      </div>
    </section>
  );
}

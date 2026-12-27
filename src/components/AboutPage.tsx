import { motion } from 'motion/react';
import { Camera, Film, Award, Heart, ShieldAlert, Sparkles } from 'lucide-react';
import { ThemeConfig } from '../types';
import { FadeUpReveal, StaggerContainer, StaggerItem } from './ScrollReveal';
import PortraitCard from './PortraitCard';
import LogoIcon from './LogoIcon';
import ContactSection from './ContactSection';

interface AboutPageProps {
  config: ThemeConfig;
  onNavigate: (page: string) => void;
}

export default function AboutPage({ config, onNavigate }: AboutPageProps) {
  const isDarkMode = config.themeMode === 'dark';

  const years = [
    {
      year: '2009',
      tag: 'The Heritage',
      location: 'Chattogram, Bangladesh',
      title: 'FnF Photography Founded',
      desc: 'Established in Chattogram, Bangladesh, in 2009, FnF has spent years documenting stories of love, family, and celebration. Over time, it became an important part of my own story too.'
    },
    {
      year: '2017',
      tag: 'The Awakening',
      location: 'Wedding Second Shooter',
      title: 'Unscripted Moments',
      desc: 'In 2017, I began photographing weddings alongside my elder brother and mentor as a second shooter. What started as an opportunity to learn soon became something much more. I fell in love with documenting the unscripted moments of a wedding day — the anticipation, the laughter, the nervous glances, the embraces, and all the little moments in between.'
    },
    {
      year: '2019',
      tag: 'The Association',
      location: 'FnF Photography Associate',
      title: 'Associate Photographer',
      desc: 'In 2019, I joined FnF Photography as an associate photographer. Observing real life unfold through hundreds of unique cultural celebrations deepened my commitment to honest emotions, natural light, and quiet memories that deserve to be remembered.'
    },
    {
      year: '2025',
      tag: 'A New Chapter',
      location: 'United Kingdom & Worldwide',
      title: 'United Kingdom Chapter',
      desc: 'In 2025, I moved to the United Kingdom and began a new chapter, bringing the spirit and storytelling of FnF Photography with me to couples celebrating across the UK and international destination legacies.'
    }
  ];


  return (
    <div className="pt-28 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Big split column: Portrait Left, Philosophy Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start mb-28">
          
          {/* Portrait Sidebar (5 columns) */}
          <FadeUpReveal className="lg:col-span-5 relative">
            <PortraitCard
              studioName={config.studioName}
              isDarkMode={isDarkMode}
              aspectRatio="3/4"
              showMetadata={false}
            />
          </FadeUpReveal>

          {/* Philosophy Narrative (7 columns) — synced with Home page About */}
          <div className="lg:col-span-7 space-y-7 text-left lg:pt-6">
            <FadeUpReveal className="space-y-4">
              <span className="text-amber-500 text-[0.7rem] tracking-[0.38em] uppercase font-sans font-semibold flex items-center gap-2">
                <Camera className="w-4 h-4 text-amber-500" />
                THE STORY BEHIND THE LENS
              </span>

              <h1 className={`text-4xl sm:text-5xl md:text-6xl font-serif font-light tracking-tight leading-[1.15] flex items-baseline flex-wrap gap-x-3 gap-y-1 ${
                isDarkMode ? 'text-white' : 'text-zinc-900'
              }`}>
                <span>Hi, I'm</span>
                <span className={`font-signature font-normal text-5xl sm:text-6xl md:text-7xl leading-[1.15] tracking-normal pr-1 ${
                  isDarkMode ? 'text-white' : 'text-zinc-900'
                }`}>
                  {config.artistName || 'Sourav das Gupta'}
                </span>
              </h1>
            </FadeUpReveal>

            <FadeUpReveal delay={0.15}>
              <div className={`space-y-5 font-sans tracking-wide leading-relaxed text-sm sm:text-base ${
                isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
              }`}>
                <div className="space-y-3">
                  <p className={`font-serif text-xl sm:text-2xl italic leading-relaxed ${
                    isDarkMode ? 'text-[#F5F2EB]' : 'text-zinc-900'
                  }`}>
                    Fearlessly real. Quietly glamorous.
                  </p>
                  <p>
                    For couples who want to feel their wedding day again, not just look at it. I'm Sourav, founder and core photographer of The Knot Collective UK. I mix honest documentary photography with bold editorial style, and add glamour portraits that make you look like the cover story.
                  </p>
                </div>

                <div className="w-10 h-px bg-[#C5A880]/40" aria-hidden="true" />

                <div className="space-y-3">
                  <p className={`font-serif text-lg sm:text-xl italic leading-relaxed ${
                    isDarkMode ? 'text-[#F5F2EB]' : 'text-zinc-900'
                  }`}>
                    Unscripted is my favourite word.
                  </p>
                  <p>
                    I'm from Bangladesh, South Asia, where weddings are big, colourful and full of feeling. Now based in the UK, I bring that same heart to every celebration. When you want guidance, I'll give it. When the moment is happening by itself, I'll leave it alone and keep shooting. You just enjoy the day.
                  </p>
                </div>

                <div className={`pt-5 border-t grid grid-cols-1 sm:grid-cols-2 gap-5 ${
                  isDarkMode ? 'border-white/10' : 'border-zinc-900/10'
                }`}>
                  <div className="space-y-1">
                    <p className={`text-[0.65rem] font-mono tracking-[0.28em] uppercase ${
                      isDarkMode ? 'text-zinc-400' : 'text-zinc-500'
                    }`}>
                      Published on
                    </p>
                    <p className={`text-sm sm:text-base tracking-wide font-light ${
                      isDarkMode ? 'text-zinc-100' : 'text-zinc-900'
                    }`}>
                      MyWed <span className={`mx-2 ${isDarkMode ? 'text-zinc-600' : 'text-zinc-400'}`}>|</span> 35AWARDS
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className={`text-[0.65rem] font-mono tracking-[0.28em] uppercase ${
                      isDarkMode ? 'text-zinc-400' : 'text-zinc-500'
                    }`}>
                      Find me on
                    </p>
                    <p className={`text-sm sm:text-base tracking-wide font-light ${
                      isDarkMode ? 'text-zinc-100' : 'text-zinc-900'
                    }`}>
                      Hitched <span className={`mx-2 ${isDarkMode ? 'text-zinc-600' : 'text-zinc-400'}`}>|</span> Rock My Wedding <span className={`mx-2 ${isDarkMode ? 'text-zinc-600' : 'text-zinc-400'}`}>|</span> Unscripted
                    </p>
                  </div>
                </div>
              </div>
            </FadeUpReveal>
          </div>

        </div>

        {/* Detailed Timeline representation */}
        <div className={`mb-28 rounded-[2.5rem] p-8 md:p-14 border relative overflow-hidden transition-all duration-500 ${
          isDarkMode
            ? 'bg-gradient-to-b from-zinc-900/90 via-zinc-950/80 to-zinc-900/90 border-amber-500/20 shadow-[0_30px_90px_rgba(0,0,0,0.5)]'
            : 'bg-gradient-to-b from-white via-[#FAF9F5] to-[#F3F1E9] border-[#D2CFBE] shadow-xl'
        }`}>
          {/* Subtle Ambient Golden Glow in background */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C5A880]/10 rounded-full blur-3xl pointer-events-none" />

          <FadeUpReveal className="text-center max-w-2xl mx-auto space-y-4 mb-16 relative z-10">
            <span className="text-amber-500 text-[0.62rem] tracking-[0.45em] uppercase font-mono font-semibold inline-block px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/5">
               CHRONICLE &amp; MILESTONES
            </span>
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-light tracking-tight ${
              isDarkMode ? 'text-white' : 'text-zinc-900'
            } ${config.fontPreset === 'modern-mono' ? 'font-mono' : 'font-serif'}`}>
               The Story <span className="italic font-serif text-[#C5A880]">Behind the Lens</span>
            </h2>
            <p className={`text-xs sm:text-sm font-normal leading-relaxed ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
               How observing honest emotions, mentorship from my elder brother, and the heritage of FnF Photography shaped our journey from Chattogram to the United Kingdom.
            </p>
          </FadeUpReveal>
 
          {/* Milestone timeline grid */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {years.map((y, index) => (
              <StaggerItem key={index}>
                <div
                  className={`p-6 sm:p-7 h-full border rounded-2xl flex flex-col justify-between transition-all duration-500 group relative overflow-hidden ${
                    isDarkMode 
                      ? 'border-white/10 bg-zinc-950/60 hover:bg-zinc-900/90 hover:border-amber-500/40 hover:-translate-y-1.5 shadow-lg' 
                      : 'border-[#D2CFBE] bg-white/80 hover:bg-white hover:border-[#C5A880] hover:-translate-y-1.5 shadow-md'
                  }`}
                >
                  <div className="space-y-4">
                    {/* Header with year, tag, and subtle location */}
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-4xl sm:text-5xl font-light text-[#C5A880] font-serif tracking-tight block">
                          {y.year}
                        </span>
                        <span className="text-[0.62rem] font-mono tracking-wider uppercase text-amber-500/90 font-medium block mt-0.5">
                          {y.location}
                        </span>
                      </div>
                      <span className={`text-[0.55rem] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full font-semibold border ${
                        isDarkMode 
                          ? 'text-amber-200 bg-amber-500/10 border-amber-500/25' 
                          : 'text-zinc-700 bg-[#E8E6DC] border-zinc-300'
                      }`}>
                        {y.tag}
                      </span>
                    </div>

                    <div className="w-8 h-[1px] bg-amber-500/30 group-hover:w-16 transition-all duration-500" />

                    <div className="space-y-2">
                      <h4 className={`text-xs font-semibold uppercase font-mono tracking-wider ${
                        isDarkMode ? 'text-zinc-100' : 'text-zinc-900'
                      }`}>
                        {y.title}
                      </h4>
                      <p className={`text-[0.74rem] sm:text-[0.76rem] font-sans font-normal leading-relaxed ${
                        isDarkMode ? 'text-zinc-300' : 'text-zinc-600'
                      }`}>
                        {y.desc}
                      </p>
                    </div>
                  </div>

                  {/* Subtle lower accent mark */}
                  <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-[0.6rem] font-mono text-zinc-500">
                    <span>CHAPTER 0{index + 1}</span>
                    <span className="text-amber-500/80">&bull;</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Bottom editorial quote footer inside the milestone section */}
          <div className="mt-12 pt-8 border-t border-white/10 text-center relative z-10 max-w-xl mx-auto">
            <p className="text-xs sm:text-sm font-serif italic text-[#C5A880] leading-relaxed">
              "I don’t want your wedding photographs to simply show how your day looked. I want them to remind you of how it felt."
            </p>
            <div className="mt-3 flex items-center justify-center gap-2 text-[0.62rem] font-mono tracking-widest text-zinc-400 uppercase">
              <span>Natural</span> &bull; <span>Emotional</span> &bull; <span>Timeless</span> &bull; <span>Editorial</span>
            </div>
          </div>
        </div>

      </div>

      {/* Stackable Discounts, Perks & Contact Inquire Section */}
      <div className="mt-20">
        <ContactSection config={config} onNavigate={onNavigate} hideInstagram={true} />
      </div>
    </div>
  );
}

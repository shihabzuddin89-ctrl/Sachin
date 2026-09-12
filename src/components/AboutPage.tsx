import { motion } from 'motion/react';
import { Camera, Film, Award, Heart, ShieldAlert, Sparkles, Compass } from 'lucide-react';
import { ThemeConfig } from '../types';
import { FadeUpReveal, StaggerContainer, StaggerItem } from './ScrollReveal';
import PortraitCard from './PortraitCard';
import LogoIcon from './LogoIcon';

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

  const corePhilosophy = [
    { title: 'Natural Spontaneity', desc: 'Observing people, light, movement, and the beauty hidden within ordinary moments. The most meaningful images happen naturally.' },
    { title: 'Emotional & Unscripted', desc: 'The anticipation, the laughter, the nervous glances, the embraces, and all the little moments in between.' },
    { title: 'Timeless & Editorial', desc: 'Photographs that do not merely show how your day looked, but remind you forever of how it truly felt.' }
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

            <div className="mt-8 space-y-4">
              <span className="text-[0.62rem] font-mono tracking-[0.3em] text-[#C5A880] uppercase block">
                MAIN CREATIVE KIT
              </span>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className={`p-4 border rounded-xl ${isDarkMode ? 'border-white/10 bg-white/5' : 'border-[#D2CFBE] bg-[#F5F4F0]'}`}>
                  <span className={`font-bold block ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>Leica SL2 Duo</span>
                  <span className={`text-[0.65rem] font-mono font-medium ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>50mm f/1.4 &middot; 35mm f/2.0</span>
                </div>
                <div className={`p-4 border rounded-xl ${isDarkMode ? 'border-white/10 bg-white/5' : 'border-[#D2CFBE] bg-[#F5F4F0]'}`}>
                  <span className={`font-bold block ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>Pentax 67 Film</span>
                  <span className={`text-[0.65rem] font-mono font-medium ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>105mm f/2.4 &middot; Portra 400</span>
                </div>
              </div>
            </div>
          </FadeUpReveal>

          {/* Philosophy Narrative (7 columns) */}
          <div className="lg:col-span-7 space-y-8">
            <FadeUpReveal className="space-y-4">
              <span className="text-[#C5A880] text-[0.62rem] tracking-[0.45em] uppercase font-sans font-semibold block">
                 THE STORY BEHIND THE LENS
              </span>
              <h1 className={`text-4xl md:text-5xl font-light tracking-tight ${
                isDarkMode ? 'text-white' : 'text-zinc-900'
              } ${config.fontPreset === 'modern-mono' ? 'font-mono' : 'font-serif'}`}>
                The Story <span className="italic font-serif text-[#C5A880]">Behind the Lens</span>
              </h1>
              <div className="w-16 h-[1.5px] bg-[#C5A880]/80 my-4" />
            </FadeUpReveal>

            <FadeUpReveal delay={0.15}>
              <div className={`prose text-base leading-relaxed font-normal space-y-6 ${
                isDarkMode ? 'text-zinc-200' : 'text-zinc-700'
              }`}>
                <p className={`text-lg sm:text-xl font-serif italic leading-relaxed ${
                  isDarkMode ? 'text-[#F5F2EB]' : 'text-zinc-900'
                }`}>
                  "I’m <strong className="font-semibold text-[#C5A880]">Sourav Das Gupta</strong>, a photographer drawn to honest emotions, quiet moments, and stories that deserve to be remembered."
                </p>

                <p>
                  My journey began with street photography — observing people, light, movement, and the beauty hidden within ordinary moments. It taught me something that still defines the way I photograph today: the most meaningful images are often the ones that happen naturally.
                </p>

                <p>
                  My greatest inspiration has always been my elder brother. As a photographer and my mentor, he introduced me to the craft and shaped the way I see the world through a camera.
                </p>

                <p>
                  In 2017, I began photographing weddings alongside him as a second shooter. What started as an opportunity to learn soon became something much more. I fell in love with documenting the unscripted moments of a wedding day — the anticipation, the laughter, the nervous glances, the embraces, and all the little moments in between.
                </p>

                <p>
                  In 2019, I joined FnF Photography as an associate photographer. Established in Chattogram, Bangladesh, in 2009, FnF has spent years documenting stories of love, family, and celebration. Over time, it became an important part of my own story too.
                </p>

                <p>
                  In 2025, I moved to the United Kingdom and began a new chapter, bringing the spirit and storytelling of FnF Photography with me.
                </p>

                <p>
                  Today, my approach is still influenced by where it all began — on the streets, watching real life unfold.
                </p>

                <p className="font-medium text-base sm:text-lg">
                  I don’t want your wedding photographs to simply show how your day looked. I want them to remind you of how it felt.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-2 font-mono text-xs tracking-widest uppercase">
                  {['Natural', 'Emotional', 'Timeless', 'Editorial'].map((trait) => (
                    <span
                      key={trait}
                      className={`px-3.5 py-1.5 rounded-full border ${
                        isDarkMode
                          ? 'bg-white/5 border-amber-500/30 text-amber-300'
                          : 'bg-zinc-100 border-[#C5A880]/50 text-zinc-800'
                      }`}
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUpReveal>

            {/* Philosophy items cards list */}
            <FadeUpReveal delay={0.3} className={`space-y-4 pt-6 border-t ${isDarkMode ? 'border-white/10' : 'border-zinc-200'}`}>
              <span className="text-[0.65rem] font-mono tracking-widest text-[#C5A880] uppercase block mb-4">
                CORE PHILOSOPHY METRICS
              </span>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {corePhilosophy.map((phil, idx) => (
                  <div key={idx} className="space-y-2">
                    <span className="text-[#C5A880] text-xs font-bold font-sans block">
                      0{idx + 1} &middot; {phil.title}
                    </span>
                    <p className={`text-[0.68rem] leading-relaxed font-sans font-medium ${
                      isDarkMode ? 'text-zinc-300' : 'text-zinc-600'
                    }`}>
                      {phil.desc}
                    </p>
                  </div>
                ))}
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

        {/* Global Travel Map section or prompt */}
        <FadeUpReveal>
          <div className={`p-8 md:p-12 border rounded-3xl text-center relative overflow-hidden flex flex-col items-center justify-center space-y-6 ${
            isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-[#F5F4F0] border-[#D2CFBE]/60 text-zinc-900'
          }`}>
            {/* Subtle decoration map graphics layout */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(197,168,128,0.06),transparent_75%)] pointer-events-none" />
            <Compass className="w-8 h-8 text-[#C5A880] animate-spin-slow" />
            
            <div className="space-y-2 max-w-lg relative z-5">
              <span className="text-[0.62rem] font-mono text-[#C5A880] tracking-[0.3em] uppercase block">
                WORLDWIDE WEDDINGS COMMISSIONED
              </span>
              <h3 className={`text-2xl font-light font-serif tracking-tight ${
                isDarkMode ? 'text-white' : 'text-zinc-900'
              }`}>
                Currently Booking international dates for 2026 / 2027
              </h3>
              <p className={`text-xs leading-relaxed font-sans font-medium mt-2 ${
                isDarkMode ? 'text-zinc-200' : 'text-zinc-600'
              }`}>
                From historic French villas, raw coastlines of Big Sur California, to luxury Tuscan elopements, we travel for your kinematics. Let's coordinate your bespoke travel package.
              </p>
            </div>

            <button
              id="about-travel-cta"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 cursor-pointer bg-[#C5A880] hover:bg-[#D4B48F] text-[#060709] font-sans font-semibold text-xs tracking-widest uppercase rounded-xl transition-all hover:scale-101"
            >
               BOOK TOUR RATES
            </button>
          </div>
        </FadeUpReveal>

      </div>
    </div>
  );
}

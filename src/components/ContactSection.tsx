import { Instagram, ArrowRight, Check } from 'lucide-react';
import { ThemeConfig } from '../types';

interface ContactSectionProps {
  config: ThemeConfig;
  onNavigate?: (page: string) => void;
  hideInstagram?: boolean;
}

export default function ContactSection({ config, onNavigate, hideInstagram = false }: ContactSectionProps) {
  const isDarkMode = config.themeMode === 'dark';
  const studioName = config.studioName || 'The Knot Collective';

  const handleContactClick = () => {
    if (onNavigate) {
      onNavigate('contact');
    } else {
      window.location.hash = '#contact';
    }
  };

  const instagramLink = (config.instagramUrl?.trim() && !config.instagramUrl.includes('souravguptafilm'))
    ? config.instagramUrl.trim()
    : 'https://www.instagram.com/theknotcollective.uk/';

  const instagramPosts = [
    {
      id: 'ig-1',
      url: '/images/angelica-alexis/0002.jpg',
      alt: 'Wedding party at historic castle estate'
    },
    {
      id: 'ig-2',
      url: '/images/anisha-vidhush/SDG07085.jpg',
      alt: 'Candid golden hour bridal portrait'
    },
    {
      id: 'ig-3',
      url: '/images/candice-jordan/FNF-1.jpg',
      alt: 'High fashion editorial couple walk'
    },
    {
      id: 'ig-4',
      url: '/images/laura-andre/FNF_11.JPG',
      alt: 'Artistic architectural silhouette embrace'
    },
    {
      id: 'ig-5',
      url: '/images/ashton-roman/1-2.jpg',
      alt: 'Atmospheric twilight ceremony kiss'
    },
    {
      id: 'ig-6',
      url: '/images/hazel-morgan/FNF_4.jpg',
      alt: 'Black tie celebratory champagne spray'
    },
    {
      id: 'ig-7',
      url: '/images/jessica-jamahl/3-3.jpg',
      alt: 'Emotional vows exchange close up'
    },
    {
      id: 'ig-8',
      url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=900',
      alt: 'Editorial bride portrait beside draped arched window'
    }
  ];

  return (
    <section id={hideInstagram ? 'about-inquire' : 'inquire'} className="relative transition-colors duration-500">
      
      {/* 1. TOP PORTION: Instagram Feed Showcase Strip */}
      {!hideInstagram && (
        <div 
          id="instagram-feed-strip"
          className="w-full bg-black text-white pt-10 pb-8 sm:pt-14 sm:pb-12 border-t border-white/5 transition-colors duration-500 overflow-hidden"
        >
          <div className="flex flex-col items-center">
            {/* Centered Instagram Camera Icon */}
            <div className="mb-7 sm:mb-9 flex flex-col items-center">
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center p-2 rounded-2xl text-white hover:text-[#C5A880] transition-all duration-300 hover:scale-110 group cursor-pointer"
                aria-label="Visit Instagram Profile"
                title="Visit our Instagram"
              >
                <Instagram className="w-9 h-9 sm:w-11 sm:h-11 stroke-[1.6] transition-transform duration-300 group-hover:scale-105" />
              </a>
            </div>

            {/* 8-Photo Instagram Row */}
            <div className="w-full grid grid-cols-4 lg:grid-cols-8 gap-1 sm:gap-1.5 px-1 sm:px-2 md:px-3">
              {instagramPosts.map((post, idx) => (
                <a
                  key={post.id || idx}
                  href={instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square overflow-hidden bg-zinc-950 block cursor-pointer"
                  aria-label={`View Instagram post ${idx + 1}`}
                >
                  <img
                    src={post.url}
                    alt={post.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle dark tint and Instagram glyph on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-white transform translate-y-1.5 group-hover:translate-y-0 transition-transform duration-300">
                      <Instagram className="w-4 h-4" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. DIV UNDER THAT: Why Book, Package Inclusions, Offers, and Contact Page Button */}
      <div 
        id="home-contact-form-section" 
        className={`w-full py-16 sm:py-24 px-6 md:px-12 transition-colors duration-500 border-t ${
          isDarkMode ? 'bg-[#000000] text-white border-white/10' : 'bg-[#F7F6F2] text-zinc-900 border-zinc-900/10'
        }`}
      >
        <div className="max-w-6xl mx-auto">

          {/* Balanced 3-Column Scannable Layout */}
          <div className={`grid grid-cols-1 lg:grid-cols-3 border-b ${
            isDarkMode ? 'border-white/10' : 'border-zinc-900/10'
          }`}>

            {/* 1. WHY BOOK */}
            <div className="flex flex-col pb-12 lg:pb-14 lg:pr-10">
              <h2 className={`text-2xl sm:text-[1.7rem] font-serif font-light tracking-wide leading-tight uppercase ${
                isDarkMode ? 'text-white' : 'text-zinc-900'
              }`}>
                WHY BOOK {studioName.toUpperCase()}?
              </h2>
              <p className={`mt-3 text-base font-serif italic tracking-wide ${
                isDarkMode ? 'text-[#F5F2EB]/85' : 'text-zinc-600'
              }`}>
                You only do this once. Let's make it unforgettable.
              </p>

              <ul className={`mt-7 space-y-3.5 text-sm leading-relaxed font-sans tracking-wide ${
                isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
              }`}>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>One team for your photos and film</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>Personalised invitation website for your wedding</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>Experienced in multicultural weddings</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>2 photographers &amp; 2 videographers with Deluxe</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>12 hours coverage with Deluxe, so we stay till the last dance</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>Personalised video book with Deluxe</span>
                </li>
              </ul>
            </div>

            {/* 2. EVERY PACKAGE INCLUDES */}
            <div className={`flex flex-col py-12 lg:py-0 lg:pb-14 lg:px-10 border-t lg:border-t-0 lg:border-l ${
              isDarkMode ? 'border-white/10' : 'border-zinc-900/10'
            }`}>
              <h3 className={`text-2xl sm:text-[1.7rem] font-serif font-light tracking-wide leading-tight ${
                isDarkMode ? 'text-white' : 'text-zinc-900'
              }`}>
                Every package includes:
              </h3>
              <p className={`mt-3 text-base font-serif italic tracking-wide ${
                isDarkMode ? 'text-[#F5F2EB]/85' : 'text-zinc-600'
              }`}>
                Thoughtful keepsakes crafted for every couple.
              </p>

              <ul className={`mt-7 space-y-4 text-sm leading-relaxed font-sans tracking-wide ${
                isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
              }`}>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5 stroke-[1.75]" />
                  <span>Personalised invitation website</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5 stroke-[1.75]" />
                  <span>16GB USB drive engraved with your names</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5 stroke-[1.75]" />
                  <span>Netflix-style film</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5 stroke-[1.75]" />
                  <span>High-resolution digital photo gallery</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5 stroke-[1.75]" />
                  <span>Drone footage (weather permitting)</span>
                </li>
              </ul>
            </div>

            {/* 3. MORE LOVE, LESS SPEND */}
            <div className={`flex flex-col pt-12 pb-12 lg:py-0 lg:pb-14 lg:pl-10 border-t lg:border-t-0 lg:border-l ${
              isDarkMode ? 'border-white/10' : 'border-zinc-900/10'
            }`}>
              <h2 className={`text-2xl sm:text-[1.7rem] font-serif font-light tracking-wide leading-tight uppercase ${
                isDarkMode ? 'text-white' : 'text-zinc-900'
              }`}>
                MORE LOVE, LESS SPEND
              </h2>

              <ul className={`mt-7 divide-y text-sm leading-relaxed font-sans tracking-wide ${
                isDarkMode ? 'divide-white/10 text-zinc-300' : 'divide-zinc-900/10 text-zinc-700'
              }`}>
                <li className="pb-4 flex items-baseline gap-4">
                  <span className="w-11 shrink-0 font-serif text-xl sm:text-2xl font-light text-[#C5A880] tabular-nums">
                    10%
                  </span>
                  <span>off our first 10 Deluxe bookings of 2027</span>
                </li>
                <li className="py-4 flex items-baseline gap-4">
                  <span className="w-11 shrink-0 font-serif text-xl sm:text-2xl font-light text-[#C5A880] tabular-nums">
                    5%
                  </span>
                  <span>off when you pay in full</span>
                </li>
                <li className="py-4 flex items-baseline gap-4">
                  <span className="w-11 shrink-0 font-serif text-xl sm:text-2xl font-light text-[#C5A880] tabular-nums">
                    5%
                  </span>
                  <span>off for Blue Light workers</span>
                </li>
                <li className="pt-4 flex items-baseline gap-4">
                  <span className="w-11 shrink-0 font-serif text-xl text-[#C5A880] leading-none" aria-hidden="true">
                    &mdash;
                  </span>
                  <span>Special rates for winter and weekday weddings</span>
                </li>
              </ul>

              <p className={`mt-auto pt-7 text-xs sm:text-sm font-sans font-bold tracking-wide ${
                isDarkMode ? 'text-white' : 'text-zinc-900'
              }`}>
                *Only one discount can be used per booking.
              </p>
            </div>

          </div>

          {/* Centered Action Button linking to Contact page */}
          <div className="pt-12 sm:pt-14 flex flex-col items-center text-center gap-4">
            <button
              type="button"
              onClick={handleContactClick}
              className="cursor-pointer group inline-flex items-center gap-3 px-10 py-4 sm:px-12 sm:py-5 rounded-full bg-[#C5A880] hover:bg-[#D4B48F] text-[#060709] font-mono text-xs sm:text-sm uppercase tracking-[0.25em] font-semibold shadow-[0_15px_35px_rgba(197,168,128,0.25)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>CONTACT US &amp; INQUIRE</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <p className={`max-w-md text-xs sm:text-sm font-sans leading-relaxed tracking-wide ${
              isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
            }`}>
              Check your wedding date availability and receive our bespoke commission investment guide.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}

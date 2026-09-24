import { Instagram, ArrowRight } from 'lucide-react';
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

      {/* 2. DIV UNDER THAT: Discounts, Studio Highlights, and Contact Page Button */}
      <div 
        id="home-contact-form-section" 
        className={`w-full py-16 sm:py-24 px-6 md:px-12 transition-colors duration-500 border-t ${
          isDarkMode ? 'bg-[#000000] text-white border-white/10' : 'bg-[#F7F6F2] text-zinc-900 border-zinc-200'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start pb-14 sm:pb-16 border-b border-white/10">
            
            {/* 1. STACKABLE DISCOUNTS */}
            <div className="space-y-6">
              <h2 className={`text-2xl sm:text-3xl font-sans font-bold tracking-tight uppercase ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>
                STACKABLE<br />DISCOUNTS
              </h2>

              <ul className={`space-y-3.5 text-sm sm:text-base font-sans tracking-wide ${isDarkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    Save £1000 when you book a <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>photo & cinema bundle</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>Discount for payment in full</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Winter</strong> wedding discount
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Weekday</strong> wedding discount
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Blue light</strong> discount
                  </span>
                </li>
              </ul>
            </div>

            {/* 2. WHY BOOK STUDIO */}
            <div className="space-y-6">
              <h2 className={`text-2xl sm:text-3xl font-sans font-bold tracking-tight uppercase ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>
                WHY BOOK<br />{studioName.toUpperCase()}?
              </h2>

              <ul className={`space-y-3.5 text-sm sm:text-base font-sans tracking-wide ${isDarkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Full coverage</strong> – no time limit on your wedding
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    Hybrid co-working <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>photo & cinema team</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Drone</strong> included (weather permitted)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    Experience in <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>multi-cultural</strong> weddings
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Netflix style</strong> film delivery
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>HR digital photo gallery delivery</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    We offer cinematic <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>engagement sessions</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    Luxury A La Carte menu for <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>albums & prints</strong>
                  </span>
                </li>
              </ul>
            </div>

          </div>

          {/* Centered Action Button linking to Contact page */}
          <div className="pt-10 sm:pt-14 flex flex-col items-center text-center space-y-4">
            <button
              type="button"
              onClick={handleContactClick}
              className="cursor-pointer group inline-flex items-center gap-3 px-10 py-4 sm:px-12 sm:py-5 rounded-full bg-[#C5A880] hover:bg-[#D4B48F] text-[#060709] font-mono text-xs sm:text-sm uppercase tracking-[0.25em] font-semibold shadow-[0_15px_35px_rgba(197,168,128,0.25)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>CONTACT US & INQUIRE</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <p className={`text-xs sm:text-sm font-sans tracking-wide ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
              Check your wedding date availability and receive our bespoke commission investment guide.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}

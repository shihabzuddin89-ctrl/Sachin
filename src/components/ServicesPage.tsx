import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { ThemeConfig } from '../types';
import { FadeUpReveal, StaggerContainer, StaggerItem } from './ScrollReveal';

interface ServicesPageProps {
  config: ThemeConfig;
  onNavigate: (page: string) => void;
}

export default function ServicesPage({ config, onNavigate }: ServicesPageProps) {
  const packages = [
    {
      id: 'heritage-photo',
      title: 'The Editorial Archive',
      subtitle: 'FINE ART PHOTOGRAPHY',
      price: '$5,800',
      description: 'Stellar photography storytelling paired with custom editorial direction for couples seeking authentic, elegant documentation.',
      features: [
        '9 Hours of Continuous Coverage',
        'Lead Artist & Secondary Shooter',
        'Custom Curated High-Res Digital Archive (600+ Images)',
        'Full Art-Direction & Styling Consultation',
        'Online Private Gallery with 10-Year Cloud Storage',
        'Sneak Peek Highlights delivered within 72 hours',
        'Complimentary Engagement Session (2 Hours)',
      ],
      badge: 'Most Desired',
    },
    {
      id: 'cinematic-film',
      title: 'The Cinematic Heirloom',
      subtitle: 'MOTION ARTISTRY & FILM',
      price: '$6,500',
      description: 'Elegant cinematic filmmaking highlighting raw emotions, laughter, and premium soundscapes of your celebration.',
      features: [
        '9 Hours of Motion Capture',
        'Two Dedicated Cinematographers',
        '5-7 Minute Editorial Highlight Film',
        'Full Ceremony & Toasts Master Cuts',
        'High-Fidelity Audio Sound Design & Licenced Music track',
        '4K Cinematic Resolution Delivery',
        'Sneak Peek Video Reel within 2 weeks',
      ],
      badge: 'Pure Cinema',
    },
    {
      id: 'monument-duo',
      title: 'The Kinship Union',
      subtitle: 'COHESIVE PHOTO + FILM EXPERIENCE',
      price: '$10,800',
      description: 'The definitive service pairing photography and cinematography seamlessly, ensuring zero compromise on your wedding day.',
      features: [
        'Full Day Coverage (12 Hours)',
        'The Knot Collective Lead + 3 Associate shooters (2 Photo, 2 Film)',
        'Engagement Session OR Rehearsal Dinner coverage',
        'Complete High-Res Digital Archive (900+ Images)',
        '8-10 Minute Cinematic Film & Full Master Cuts',
        'Stunning Handcrafted 12x12 Signature Leather Album',
        'Ultra-fast Sneak Peeks & High-Priority Retouching',
      ],
      badge: 'Prestige Tier',
    },
  ];

  const alacarte = [
    { name: 'Extra Hour of Coverage', price: '$450/hr', desc: 'Add extra time for both photography or cinematography, scheduled anytime.' },
    { name: 'Heirloom Fine-Art Album', price: '$850', desc: 'Crafted in Italy with premium Italian leather and archival-quality museum paper.' },
    { name: 'Engagement Session Only', price: '$950', desc: '2 hours of curated portraiture in up to two Toronto or custom locations.' },
    { name: 'Rehearsal Dinner Coverage', price: '$1,200', desc: '3 hours of coverage of intimate toasts and family reunions before the big day.' },
    { name: 'Super 8mm Film Highlights', price: '$800', desc: 'Authentic retro aesthetic shot on genuine Kodak Super 8 film stock.' },
    { name: 'Drone/Aerial Film Upgrade', price: '$400', desc: 'Subject to local flight regulations, adds spectacular grand scale perspectives.' },
  ];

  return (
    <div className="pt-28 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header Divider Line */}
        <div className="flex items-center gap-4 mb-20">
          <span className="text-[0.62rem] font-mono tracking-[0.45em] text-amber-500 font-bold shrink-0">
            05 // SERVICES & COLLECTIONS
          </span>
          <div className="h-[1px] w-full bg-linear-to-r from-amber-500/30 to-transparent" />
        </div>

        {/* Title Content */}
        <div className="max-w-3xl mb-24">
          <FadeUpReveal>
            <h1
              className={`text-4xl md:text-6xl font-light tracking-tight pb-6 ${
                config.fontPreset === 'modern-mono' ? 'font-mono' : 'font-serif'
              }`}
            >
              Invest in <span className="italic font-serif text-amber-500/90">your legacy</span>.
            </h1>
          </FadeUpReveal>
          <FadeUpReveal delay={0.15}>
            <p className="text-sm md:text-base text-zinc-800 dark:text-zinc-200 font-medium leading-relaxed max-w-2xl">
              I believe that photography should be deeply felt. Our bespoke collections are tailored entirely to your requirements, crafted with premium standards, luxury leather albums, and master-retouched archives.
            </p>
          </FadeUpReveal>
        </div>

        {/* 3 Main Packages Card Grid */}
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-28">
          {packages.map((pkg) => (
            <StaggerItem key={pkg.id}>
              <div
                className={`relative h-full flex flex-col justify-between border p-8 md:p-10 transition-all duration-500 group rounded-2xl ${
                  config.themeMode === 'dark'
                    ? 'bg-zinc-900/55 border-zinc-800 hover:border-amber-500/35'
                    : 'bg-[#F5F4F0] border-[#D2CFBE]/60 hover:border-amber-500/35 shadow-xs text-zinc-900'
                }`}
              >
                <div>
                  {/* Badge decoration */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[0.62rem] font-mono tracking-[0.35em] text-amber-600 dark:text-amber-400 font-bold uppercase">
                      {pkg.subtitle}
                    </span>
                    <span className="text-[0.6rem] uppercase tracking-widest font-sans font-semibold px-2.5 py-1 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full">
                      {pkg.badge}
                    </span>
                  </div>

                  <h3 className={`text-2xl font-light mb-2 tracking-tight ${config.fontPreset === 'modern-mono' ? 'font-mono' : 'font-serif'}`}>
                    {pkg.title}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-6 text-amber-500">
                    <span className="text-3xl font-light font-sans">{pkg.price}</span>
                    <span className="text-xs text-zinc-950 dark:text-zinc-50 font-bold">/ local experience</span>
                  </div>

                  <p className="text-xs text-zinc-950 dark:text-zinc-50 leading-relaxed font-bold mb-8">
                    {pkg.description}
                  </p>

                  {/* Features Divider */}
                  <div className="w-full h-[1px] bg-zinc-300/60 dark:bg-zinc-800/60 mb-8" />

                  {/* Features List */}
                  <ul className="space-y-4 mb-10">
                    {pkg.features.map((fea, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span className="text-xs text-zinc-950 dark:text-zinc-50 tracking-wide font-sans font-bold">
                          {fea}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  id={`services-pkg-select-${pkg.id}`}
                  onClick={() => onNavigate('contact')}
                  className="w-full py-4 text-center cursor-pointer transition-all duration-300 text-xs font-sans font-medium tracking-[0.2em] uppercase border rounded-xl hover:-translate-y-0.5 hover:shadow-sm mt-auto bg-zinc-900 border-zinc-900 text-white dark:bg-zinc-800 dark:border-zinc-800 dark:hover:bg-zinc-700 hover:bg-black"
                >
                  INQUIRE ABOUT THIS COLLECTION
                </button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* A la Carte Complete List Details */}
        <div>
          <h3 className={`text-2xl font-light mb-10 tracking-tight ${config.fontPreset === 'modern-mono' ? 'font-mono' : 'font-serif'}`}>
            Bespoke Elements / À La Carte
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {alacarte.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <h4 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 font-sans">
                    {item.name}
                  </h4>
                  <span className="text-xs font-mono text-amber-500 font-bold shrink-0 pl-4">{item.price}</span>
                </div>
                <p className="text-xs text-zinc-950 dark:text-zinc-50 font-bold max-w-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

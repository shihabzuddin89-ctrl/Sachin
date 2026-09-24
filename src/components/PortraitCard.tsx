import LogoIcon from './LogoIcon';

interface PortraitCardProps {
  studioName?: string;
  isDarkMode?: boolean;
  aspectRatio?: '4/5' | '3/4';
  className?: string;
  showMetadata?: boolean;
}

export default function PortraitCard({
  studioName = 'The Knot Collective',
  isDarkMode = true,
  aspectRatio = '4/5',
  className = '',
}: PortraitCardProps) {
  return (
    <div
      id="portrait-card-container"
      className={`relative group overflow-hidden rounded-[2.5rem] shadow-[0_30px_70px_rgba(0,0,0,0.65)] border ${
        isDarkMode ? 'border-zinc-200/10' : 'border-zinc-200'
      } w-full max-w-[460px] ${aspectRatio === '4/5' ? 'aspect-[4/5]' : 'aspect-[3/4]'} bg-zinc-900 transition-all duration-300 ${className}`}
    >
      {/* Main Photographer Portrait SS209775.jpg */}
      <img
        id="lead-photographer-portrait-img"
        src="/images/SS209775.jpg"
        alt={`${studioName} - Creator & Lead Photographer`}
        className="w-full h-full object-cover object-center scale-100 group-hover:scale-[1.03] transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1)"
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={(e) => {
          const target = e.currentTarget;
          if (!target.dataset.fallbackApplied) {
            target.dataset.fallbackApplied = 'true';
            target.src = 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?q=80&w=1000&sat=-100';
          }
        }}
      />

      {/* Subtle Vignette Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 group-hover:from-black/50 transition-all duration-[1000ms] pointer-events-none" />
    </div>
  );
}

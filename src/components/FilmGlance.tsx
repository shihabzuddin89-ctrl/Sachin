import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ThemeConfig, AlbumFolder } from '../types';
import { DEFAULT_ALBUM_FOLDERS } from '../data';
import { StaggerContainer, StaggerItem } from './ScrollReveal';
import { getOptimizedImageUrl } from '../utils/cloudinary';

interface FilmGlanceProps {
  config: ThemeConfig;
  folders?: AlbumFolder[];
  onNavigate?: (page: string) => void;
  onSelectFolder?: (folderId: string) => void;
}

export default function FilmGlance({ config, folders, onNavigate, onSelectFolder }: FilmGlanceProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Show 6 featured album folders from the portfolio (more albums, styled smaller and balanced)
  const portfolioFolders = (folders && folders.length >= 3)
    ? folders.slice(0, 6)
    : DEFAULT_ALBUM_FOLDERS.slice(0, 6);

  const handleCardClick = (folderId: string) => {
    if (onSelectFolder) {
      onSelectFolder(folderId);
    } else if (onNavigate) {
      onNavigate('portfolio');
    }
  };

  return (
    <section 
      ref={containerRef}
      id="film-glance-section"
      className="pt-0 pb-16 md:pb-24 px-6 md:px-12 transition-colors duration-500 overflow-hidden relative bg-[#090A0D] text-white"
    >
      {/* Editorial Watermark background text */}
      <div className="absolute right-0 top-1/4 translate-x-20 rotate-90 origin-right text-[10rem] sm:text-[14rem] md:text-[18rem] font-serif tracking-tighter text-zinc-500/[0.03] select-none pointer-events-none font-light uppercase">
        STORIES
      </div>

      <div className="max-w-7xl mx-auto pt-8 md:pt-14">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 md:mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light tracking-wide text-zinc-100 uppercase">
              FEATURED WEDDING STORIES
            </h2>
            <p className="text-xs sm:text-[0.82rem] text-zinc-400 font-sans tracking-wide mt-1.5 font-light">
              Curated celebrations documented with timeless editorial direction
            </p>
          </div>
          
          <button
            type="button"
            onClick={() => onNavigate && onNavigate('portfolio')}
            className="cursor-pointer self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.62rem] font-mono uppercase tracking-[0.24em] border border-[#C5A880]/40 hover:border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880]/10 transition-all duration-300 group"
          >
            <span>View All Albums</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Portfolio Folders Grid: 6 Albums, Proportionately Sized */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-stretch">
          {portfolioFolders.map((folder) => {
            return (
              <StaggerItem
                key={folder.id}
                className="w-full"
              >
                <motion.div
                  onMouseEnter={() => setHoveredId(folder.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative flex flex-col justify-end overflow-hidden rounded-2xl bg-zinc-950 border border-white/10 hover:border-[#C5A880]/50 shadow-[0_12px_32px_rgba(0,0,0,0.5)] cursor-pointer h-[320px] sm:h-[340px] md:h-[360px] w-full transition-all duration-500"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleCardClick(folder.id)}
                >
                  {/* Underlay portfolio photograph */}
                  <div className="absolute inset-0 w-full h-full overflow-hidden">
                    <img
                      src={getOptimizedImageUrl(folder.coverImage, 800)}
                      alt={folder.name}
                      className="w-full h-full object-cover object-center scale-100 group-hover:scale-106 transition-transform duration-700 ease-out opacity-85 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                      decoding="async"
                      loading="lazy"
                    />
                    {/* Dark gradient overlay for text legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10 group-hover:from-black transition-colors duration-500" />
                  </div>

                  {/* Folder Details & Typography */}
                  <div className="relative z-10 p-6 sm:p-7 flex flex-col justify-end">
                    {/* Album Couple Name */}
                    <h3 className="font-serif font-light text-xl sm:text-2xl tracking-wide text-zinc-100 leading-snug group-hover:text-amber-200 transition-colors duration-300 select-none">
                      {folder.name}
                    </h3>
                  </div>

                  {/* Gold highlight accent bar at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#C5A880] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
}

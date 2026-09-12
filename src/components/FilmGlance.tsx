import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { MapPin, Calendar, Heart, ArrowUpRight, FolderHeart, Sparkles } from 'lucide-react';
import { ThemeConfig, AlbumFolder } from '../types';
import { DEFAULT_ALBUM_FOLDERS } from '../data';
import { StaggerContainer, StaggerItem } from './ScrollReveal';

interface FilmGlanceProps {
  config: ThemeConfig;
  folders?: AlbumFolder[];
  onNavigate?: (page: string) => void;
  onSelectFolder?: (folderId: string) => void;
}

export default function FilmGlance({ config, folders, onNavigate, onSelectFolder }: FilmGlanceProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Use the 3 folders from the portfolio
  const portfolioFolders = (folders && folders.length >= 3)
    ? folders.slice(0, 3)
    : DEFAULT_ALBUM_FOLDERS.slice(0, 3);

  // Soft, continuous scroll parallax for the cards grid
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const bgY1 = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const bgY2 = useTransform(scrollYProgress, [0, 1], [-45, 15]);
  const bgY3 = useTransform(scrollYProgress, [0, 1], [-15, 45]);

  const smoothBgY1 = useSpring(bgY1, { stiffness: 60, damping: 22, mass: 0.4 });
  const smoothBgY2 = useSpring(bgY2, { stiffness: 60, damping: 22, mass: 0.4 });
  const smoothBgY3 = useSpring(bgY3, { stiffness: 60, damping: 22, mass: 0.4 });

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
      className="pt-0 pb-20 md:pb-28 px-6 md:px-12 transition-colors duration-500 overflow-hidden relative bg-[#090A0D] text-white"
    >
      {/* Editorial Watermark background text */}
      <div className="absolute right-0 top-1/4 translate-x-20 rotate-90 origin-right text-[10rem] sm:text-[14rem] md:text-[18rem] font-serif tracking-tighter text-zinc-500/[0.03] select-none pointer-events-none font-light uppercase">
        STORIES
      </div>

      <div className="max-w-7xl mx-auto pt-10 md:pt-16">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-3 h-3 text-[#C5A880]" />
              <span className="text-[0.6rem] font-mono tracking-[0.32em] text-[#C5A880] uppercase font-semibold">
                CURATED PORTFOLIO ARCHIVES
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light tracking-wide text-zinc-100 uppercase">
              FEATURED WEDDING STORIES
            </h2>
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

        {/* The 3 Wedding Portfolio Folders: Asymmetric Editorial Bento */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {portfolioFolders.map((folder, idx) => {
            const isHovered = hoveredId === folder.id;
            const isBig = idx === 0;
            const smoothBgY = idx === 0 ? smoothBgY1 : idx === 1 ? smoothBgY2 : smoothBgY3;
            const tagLabel = folder.tags?.[0] || 'Editorial Wedding';

            return (
              <StaggerItem
                key={folder.id}
                className={isBig 
                  ? "md:col-span-7 lg:col-span-8 md:row-span-2"
                  : "md:col-span-5 lg:col-span-4"
                }
              >
                <motion.div
                  onMouseEnter={() => setHoveredId(folder.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-zinc-950 border border-white/5 hover:border-[#C5A880]/50 shadow-[0_20px_45px_rgba(0,0,0,0.6)] cursor-pointer h-full w-full transition-all duration-700 ${
                    isBig 
                      ? "min-h-[480px] md:min-h-[620px]"
                      : "min-h-[290px] md:min-h-[300px]"
                  }`}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleCardClick(folder.id)}
                >
                  {/* Underlay Single majestic portfolio photograph */}
                  <div className="absolute inset-0 w-full h-full overflow-hidden">
                    <motion.img
                      style={{ y: smoothBgY }}
                      src={folder.coverImage}
                      alt={folder.name}
                      className="absolute -inset-y-12 left-0 right-0 w-full h-[calc(100%+6rem)] object-cover object-center scale-100 group-hover:scale-[1.04] transition-all duration-[1200ms] ease-out opacity-85 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    {/* Rich Vignettes & Color Gradients to preserve elegant text legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent group-hover:from-black/95 transition-all duration-500" />
                  </div>

                  {/* Top Left Badge: Tag & Photo Count */}
                  <div className="absolute top-6 left-6 z-10 flex items-center gap-2">
                    <span className="text-[0.52rem] font-mono tracking-widest text-[#d4af37] bg-black/60 backdrop-blur-md border border-[#C5A880]/30 px-2.5 py-1 rounded-full uppercase font-medium">
                      {tagLabel}
                    </span>
                    <span className="text-[0.52rem] font-mono tracking-wider text-zinc-300 bg-white/10 backdrop-blur-md px-2 py-1 rounded-full uppercase">
                      {folder.photoIds.length} Photos
                    </span>
                  </div>

                  {/* Top Right Action Pill */}
                  <div className="absolute top-6 right-6 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white transform group-hover:border-[#C5A880]/60 transition-all duration-300">
                    <span className="text-[0.52rem] font-mono tracking-wider uppercase text-zinc-300 group-hover:text-amber-300 transition-colors">
                      Open Story
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>

                  {/* Folder Details & Typography */}
                  <div className={`relative z-10 ${isBig ? "p-8 sm:p-12 space-y-5" : "p-6 sm:p-8 space-y-3"}`}>
                    {/* Folder Icon Accent */}
                    <div className="flex items-center gap-2">
                      <div className={`h-[1px] bg-[#C5A880] ${isBig ? "w-10" : "w-6"}`} />
                      <FolderHeart className="w-3.5 h-3.5 text-[#C5A880]" />
                    </div>

                    {/* Album Couple Name */}
                    <div className="space-y-1">
                      <h3 className={`font-serif font-light tracking-wide text-zinc-100 leading-tight group-hover:text-amber-200 transition-colors duration-400 select-none ${
                        isBig ? "text-3xl sm:text-4xl md:text-5xl" : "text-xl sm:text-2xl md:text-3xl"
                      }`}>
                        {folder.name}
                      </h3>
                      {folder.subtitle && (
                        <p className={`font-serif italic text-zinc-400 font-light ${isBig ? "text-sm sm:text-base" : "text-xs"}`}>
                          {folder.subtitle}
                        </p>
                      )}
                    </div>

                    {/* Dynamic Slide Divider line */}
                    <div className="h-[1px] w-full bg-gradient-to-r from-[#C5A880]/40 to-transparent transform scale-x-75 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                    {/* Event metadata (location and date) */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-x-4 gap-y-1.5 opacity-90 text-[0.65rem] font-mono tracking-wider text-zinc-400">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C5A880] shrink-0" />
                        <span className="uppercase text-zinc-300 truncate max-w-[220px] sm:max-w-none">{folder.location}</span>
                      </div>
                      {isBig && <span className="text-zinc-600 hidden sm:inline">•</span>}
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#C5A880] shrink-0" />
                        <span className="text-zinc-300">{folder.date}</span>
                      </div>
                    </div>
                  </div>

                  {/* Amber/Gold highlight bar at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#C5A880] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
}

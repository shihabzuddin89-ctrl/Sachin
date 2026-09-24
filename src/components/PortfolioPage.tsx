import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PhotoItem, ThemeConfig, AlbumFolder } from '../types';
import { DEFAULT_ALBUM_FOLDERS } from '../data';
import { PHOTO_ORIENTATIONS } from '../imageOrientations';
import { 
  Folder, 
  FolderOpen, 
  Images, 
  ArrowLeft, 
  Heart, 
  MapPin, 
  Calendar, 
  Play, 
  ArrowRight, 
  Camera, 
  Sparkles
} from 'lucide-react';
import { FadeUpReveal } from './ScrollReveal';

interface PortfolioPageProps {
  config: ThemeConfig;
  photos: PhotoItem[];
  folders?: AlbumFolder[];
  onSelectPhoto: (index: number, subsetPhotos?: PhotoItem[]) => void;
  initialFolderId?: string | null;
  onFolderChange?: (folderId: string | null) => void;
  onNavigate?: (page: string) => void;
}

export default function PortfolioPage({ 
  config, 
  photos, 
  folders = DEFAULT_ALBUM_FOLDERS,
  onSelectPhoto, 
  initialFolderId, 
  onFolderChange,
  onNavigate
}: PortfolioPageProps) {
  const isDarkMode = config.themeMode === 'dark';
  const allFolders = folders !== undefined ? folders : DEFAULT_ALBUM_FOLDERS;
  const [viewMode, setViewMode] = useState<'folders' | 'all'>('folders');
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(initialFolderId || null);

  // Sync state when initialFolderId changes (e.g. from browser back/forward buttons)
  useEffect(() => {
    setSelectedFolderId(initialFolderId || null);
  }, [initialFolderId]);

  // If currently active folder was deleted in admin, cleanly reset to folder overview
  useEffect(() => {
    if (selectedFolderId && !allFolders.some(f => f.id === selectedFolderId)) {
      setSelectedFolderId(null);
      onFolderChange?.(null);
    }
  }, [allFolders, selectedFolderId, onFolderChange]);

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [hoveredPhotoId, setHoveredPhotoId] = useState<string | null>(null);

  // Likes tracking
  const [localLikes, setLocalLikes] = useState<Record<string, number>>({});
  const [isLiked, setIsLiked] = useState<Record<string, boolean>>({});

  const handleToggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(prev => {
      const liked = !!prev[id];
      setLocalLikes(likes => ({ ...likes, [id]: (likes[id] || 0) + (liked ? -1 : 1) }));
      return { ...prev, [id]: !liked };
    });
  };

  const categories = [
    { id: 'all', label: 'THE COMPLETE ARCHIVE' },
    { id: 'wedding', label: 'WEDDINGS' },
    { id: 'editorial', label: 'EDITORIAL KINSHIP' },
    { id: 'film', label: 'CINEMATIC FILM' },
    { id: 'lifestyle', label: 'LIFESTYLE' },
  ];

  const selectedFolder = allFolders.find(f => f.id === selectedFolderId);

  // Filtered list of folders based on category
  const filteredFolders = allFolders.filter(
    folder => activeCategory === 'all' || folder.category === activeCategory
  );

  // Filtered list of photos (strictly inside active folder when in a folder, or by category in all view)
  const currentPhotoList = selectedFolderId
    ? photos.filter(p => p.folderId === selectedFolderId)
    : photos.filter(photo => activeCategory === 'all' || photo.category === activeCategory);

  // Helper to determine whether photo is portrait or landscape
  const checkIsPortrait = (photo: PhotoItem) => {
    if (photo.aspectRatio) {
      return photo.aspectRatio === '2/3' || photo.aspectRatio === 'portrait';
    }
    return PHOTO_ORIENTATIONS[photo.url] === 'portrait';
  };

  // Distribute photos into 3 balanced columns for PC layout, showing full portrait & landscape frames
  const pcColumns = useMemo(() => {
    const cols: { photo: PhotoItem; originalIndex: number; isPortrait: boolean }[][] = [[], [], []];
    const colHeights = [0, 0, 0];

    currentPhotoList.forEach((photo, index) => {
      const isPortrait = checkIsPortrait(photo);
      const weight = isPortrait ? 1.5 : 0.667;

      // Find column with smallest accumulated height
      let minCol = 0;
      for (let c = 1; c < 3; c++) {
        if (colHeights[c] < colHeights[minCol] - 0.05) {
          minCol = c;
        }
      }

      cols[minCol].push({ photo, originalIndex: index, isPortrait });
      colHeights[minCol] += weight + 0.02;
    });

    return cols;
  }, [currentPhotoList]);

  // Distribute photos into 2 balanced columns for Mobile view (< md), showing smaller, full images
  const mobileColumns = useMemo(() => {
    const cols: { photo: PhotoItem; originalIndex: number; isPortrait: boolean }[][] = [[], []];
    const colHeights = [0, 0];

    currentPhotoList.forEach((photo, index) => {
      const isPortrait = checkIsPortrait(photo);
      const weight = isPortrait ? 1.5 : 0.667;

      let minCol = 0;
      if (colHeights[1] < colHeights[0] - 0.05) {
        minCol = 1;
      }

      cols[minCol].push({ photo, originalIndex: index, isPortrait });
      colHeights[minCol] += weight + 0.02;
    });

    return cols;
  }, [currentPhotoList]);

  // Camera mock specs for artistic feel
  const cameraSpecs: Record<string, string> = {
    'wedding': 'Leica SL2 // 50mm Summilux-SL f/1.4 // f/2.0, 1/320s, ISO 160',
    'editorial': 'Pentax 67 // 105mm f/2.4 // Kodak Portra 400 // Natural Flare',
    'film': 'Arri Alexa Mini // Zeiss Supreme Prime 35mm // Cine-Filter',
    'lifestyle': 'Hasselblad 503CX // 80mm Planar f/2.8 // Fujifilm Pro 400H',
  };

  // Open folder and push state into hash so browser back goes one step back to portfolio
  const handleOpenFolder = (folderId: string) => {
    setSelectedFolderId(folderId);
    onFolderChange?.(folderId);
    window.location.hash = `#portfolio/${folderId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Go back one step to all folders in portfolio, NOT to the home page
  const handleBackToFolders = () => {
    setSelectedFolderId(null);
    onFolderChange?.(null);
    if (window.location.hash.startsWith('#portfolio/')) {
      window.history.back();
    } else {
      window.location.hash = '#portfolio';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartSlideshow = () => {
    if (currentPhotoList.length > 0) {
      onSelectPhoto(0, currentPhotoList);
    }
  };

  return (
    <div className="pt-28 pb-20 px-2.5 sm:px-6 md:px-10 lg:px-12">
      <div className="mx-auto max-w-[1440px] transition-all duration-300">
        {/* Top Header details */}
        <div className="mb-12">
          <FadeUpReveal className="space-y-4 max-w-3xl">
            {selectedFolder ? (
              <div className="space-y-4">
                {/* Back button that steps back to folders within portfolio */}
                <button
                  id="btn-back-to-folders"
                  onClick={handleBackToFolders}
                  className={`inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase hover:text-[#C5A880] transition-colors cursor-pointer group ${
                    isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                  <span>All Folders & Stories</span>
                </button>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-[#C5A880]/15 text-[#C5A880] border border-[#C5A880]/30 px-3.5 py-1 rounded-full text-[0.6rem] font-mono tracking-[0.3em] uppercase">
                    FOLDER // {selectedFolder.category}
                  </span>
                  <span className={`text-[0.65rem] font-mono tracking-wider flex items-center gap-1.5 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                    {selectedFolder.location}
                  </span>
                  <span className={`text-[0.65rem] font-mono tracking-wider flex items-center gap-1.5 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    <Calendar className="w-3.5 h-3.5 text-[#C5A880]" />
                    {selectedFolder.date}
                  </span>
                </div>
                <h1 className={`text-4xl md:text-6xl font-light tracking-tight ${
                  isDarkMode ? 'text-white' : 'text-zinc-900'
                } ${
                  config.fontPreset === 'modern-mono' ? 'font-mono' : 'font-serif'
                }`}>
                  {selectedFolder.name}
                </h1>
                <p className={`text-sm md:text-base leading-relaxed font-sans max-w-2xl ${
                  isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}>
                  {selectedFolder.description}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    id="btn-folder-slideshow"
                    onClick={handleStartSlideshow}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#C5A880] hover:bg-[#D4B48F] text-[#060709] text-xs font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-md"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>View Slideshow ({currentPhotoList.length} {currentPhotoList.length === 1 ? 'Photo' : 'Photos'})</span>
                  </button>

                  <span className={`text-xs font-mono tracking-widest ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    {selectedFolder.tags.join(' • ')}
                  </span>
                </div>
              </div>
            ) : (
              <div>
                <h1 className={`text-4xl md:text-6xl font-light tracking-tight ${
                  isDarkMode ? 'text-white' : 'text-zinc-900'
                } ${
                  config.fontPreset === 'modern-mono' ? 'font-mono' : 'font-serif'
                }`}>
                  Our signature <span className="italic font-serif text-[#C5A880]">imagery</span>.
                </h1>
                <p className={`text-xs md:text-sm leading-relaxed font-sans mt-3 ${
                  isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}>
                  Explore curated couple folders, editorial stories, and timeless moments captured in natural light and authentic emotion.
                </p>
              </div>
            )}
          </FadeUpReveal>
        </div>

        {/* Categories Bar & View Mode Toggle (when not viewing a specific folder) */}
        {!selectedFolder && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 mb-10 border-b border-white/10">
            {/* Category tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-mono tracking-widest whitespace-nowrap transition-all duration-300 cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#C5A880] text-[#060709] font-bold shadow-sm'
                      : isDarkMode
                      ? 'text-zinc-400 hover:text-white hover:bg-white/5'
                      : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 shrink-0">
              {/* View Switcher: Folders vs All Grid */}
              <div className={`flex items-center p-1 rounded-xl border ${
                isDarkMode ? 'bg-zinc-900/80 border-white/10' : 'bg-zinc-100 border-zinc-200'
              }`}>
                <button
                  id="tab-folders-view"
                  onClick={() => setViewMode('folders')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-colors cursor-pointer ${
                    viewMode === 'folders'
                      ? 'bg-[#C5A880] text-[#060709] font-semibold'
                      : isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  <Folder className="w-3.5 h-3.5" />
                  <span>Stories & Folders ({filteredFolders.length})</span>
                </button>

                <button
                  id="tab-all-photos-view"
                  onClick={() => setViewMode('all')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-colors cursor-pointer ${
                    viewMode === 'all'
                      ? 'bg-[#C5A880] text-[#060709] font-semibold'
                      : isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  <Images className="w-3.5 h-3.5" />
                  <span>All Frames ({currentPhotoList.length})</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 1. Folders Grid View - Clean, minimalist photographic gallery matching editorial reference */}
        {!selectedFolder && viewMode === 'folders' && (
          <div className="w-full">
            {filteredFolders.length === 0 ? (
              <div className="py-20 text-center space-y-4 max-w-md mx-auto">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-zinc-500">
                  <Folder className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className={`text-lg font-serif font-light ${isDarkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>
                  No Albums Found
                </h3>
                <p className={`text-xs font-mono leading-relaxed ${isDarkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>
                  {allFolders.length === 0
                    ? 'No photo albums have been published yet. Open the Admin Panel to create a story or upload images.'
                    : 'No albums match the selected category filter.'}
                </p>
                {photos.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setViewMode('all')}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C5A880]/15 border border-[#C5A880]/30 text-[#C5A880] text-xs font-mono uppercase tracking-wider hover:bg-[#C5A880]/25 transition-colors cursor-pointer"
                  >
                    <Images className="w-3.5 h-3.5" />
                    <span>View All {photos.length} Photographs</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 sm:gap-x-10 lg:gap-x-14 gap-y-12 sm:gap-y-16 items-start">
                {filteredFolders.map((folder, idx) => {
                  const folderPhotos = photos.filter(p => p.folderId === folder.id);
                  const folderCover = folderPhotos[0]?.url || folder.coverImage;
                  const isPortrait = PHOTO_ORIENTATIONS[folderCover] === 'portrait';

                  return (
                    <motion.div
                      key={folder.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.04 }}
                      onClick={() => handleOpenFolder(folder.id)}
                      className="group cursor-pointer flex flex-col items-center w-full"
                    >
                      {/* Clean Full Image without any badges or text overlays */}
                      <div className={`w-full overflow-hidden bg-zinc-950 ${
                        isPortrait ? 'aspect-[2/3]' : 'aspect-[3/2]'
                      }`}>
                        <img
                          src={folderCover}
                          alt={folder.name}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                          referrerPolicy="no-referrer"
                          loading={idx < 6 ? 'eager' : 'lazy'}
                        />
                      </div>

                      {/* Husband and wife name & location */}
                      <div className="mt-4 sm:mt-5 text-center">
                        <h3 className={`text-xs sm:text-sm font-normal tracking-[0.24em] uppercase transition-colors group-hover:text-[#C5A880] ${
                          isDarkMode ? 'text-white' : 'text-zinc-900'
                        }`}>
                          {folder.name}
                        </h3>
                        {folder.location && (
                          <p className={`text-[0.65rem] sm:text-[0.7rem] font-light tracking-[0.2em] uppercase mt-1.5 ${
                            isDarkMode ? 'text-zinc-400' : 'text-zinc-500'
                          }`}>
                            {folder.location}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* 2. Photos Grid View (for every folder and all photos) */}
        {(selectedFolder || viewMode === 'all') && (
          <div className="w-full">
            {/* PC Desktop Version: 3-column contact sheet layout showing full vertical and horizontal images */}
            <div className="hidden md:grid md:grid-cols-3 md:gap-1.5 w-full items-start">
              {pcColumns.map((colPhotos, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-1.5 w-full">
                  {colPhotos.map(({ photo, originalIndex, isPortrait }) => (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: (originalIndex % 9) * 0.02 }}
                      onClick={() => onSelectPhoto(originalIndex, currentPhotoList)}
                      className={`group relative cursor-pointer overflow-hidden bg-zinc-900 w-full ${
                        isPortrait ? 'aspect-[2/3]' : 'aspect-[3/2]'
                      }`}
                    >
                      <img
                        src={photo.url}
                        alt={photo.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                        loading={originalIndex < 6 ? 'eager' : 'lazy'}
                        referrerPolicy="no-referrer"
                      />

                      {/* Subtle hover overlay with title */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end p-4">
                        <div className="translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                          <span className="text-[0.6rem] font-mono tracking-widest text-[#C5A880] uppercase block">
                            {photo.location}
                          </span>
                          <h4 className="text-white text-sm font-serif font-light">
                            {photo.title}
                          </h4>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>

            {/* Phone Version (< sm): 1 single image per scroll, full width with natural aspect ratio */}
            <div className="flex flex-col gap-5 sm:hidden w-full">
              {currentPhotoList.map((photo, index) => {
                const isPortrait = checkIsPortrait(photo);
                return (
                  <motion.div
                    key={photo.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: (index % 4) * 0.02 }}
                    onClick={() => onSelectPhoto(index, currentPhotoList)}
                    className={`group relative cursor-pointer overflow-hidden bg-zinc-900 w-full rounded-none shadow-sm ${
                      isPortrait ? 'aspect-[2/3]' : 'aspect-[3/2]'
                    }`}
                  >
                    <img
                      src={photo.url}
                      alt={photo.title}
                      className="w-full h-full object-cover active:scale-[0.99] transition-transform duration-200"
                      loading={index < 4 ? 'eager' : 'lazy'}
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Tablet Version (sm to md): 2-column contact sheet */}
            <div className="hidden sm:grid sm:grid-cols-2 gap-2 md:hidden w-full items-start">
              {mobileColumns.map((colPhotos, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-2 w-full">
                  {colPhotos.map(({ photo, originalIndex, isPortrait }) => (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: (originalIndex % 6) * 0.02 }}
                      onClick={() => onSelectPhoto(originalIndex, currentPhotoList)}
                      className={`group relative cursor-pointer overflow-hidden bg-zinc-900 w-full rounded-none ${
                        isPortrait ? 'aspect-[2/3]' : 'aspect-[3/2]'
                      }`}
                    >
                      <img
                        src={photo.url}
                        alt={photo.title}
                        className="w-full h-full object-cover active:scale-[0.98] transition-transform duration-200"
                        loading={originalIndex < 6 ? 'eager' : 'lazy'}
                        referrerPolicy="no-referrer"
                      />
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Return / Switch folders footer if inside a specific folder */}
        {selectedFolder && (
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              id="btn-back-bottom"
              onClick={handleBackToFolders}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-[#C5A880] text-xs font-mono tracking-widest uppercase text-zinc-300 hover:text-[#C5A880] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Folders</span>
            </button>

            <div className="flex items-center gap-3 flex-wrap">
              <span className={`text-xs font-mono tracking-wider ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                Other Stories:
              </span>
              {allFolders.filter(f => f.id !== selectedFolderId).map(f => (
                <button
                  key={f.id}
                  onClick={() => handleOpenFolder(f.id)}
                  className={`text-xs font-mono tracking-wider underline hover:text-[#C5A880] transition-colors cursor-pointer ${
                    isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Elegant CTA to contact form */}
        <div className={`text-center mt-28 border-t pt-20 ${isDarkMode ? 'border-white/10' : 'border-zinc-300'}`}>
          <p className="text-[0.62rem] font-mono tracking-[0.45em] text-[#C5A880] uppercase mb-4">
            FEEL AN EMBRACE IN THE LIGHT?
          </p>
          <h3 className={`text-2xl md:text-3xl font-light mb-8 max-w-lg mx-auto leading-tight ${
            isDarkMode ? 'text-white' : 'text-zinc-900'
          } ${config.fontPreset === 'modern-mono' ? 'font-mono' : 'font-serif'}`}>
            Let's capture your celebration in luxurious, cinematic fidelity.
          </h3>
          <button
            id="portfolio-cta-contact"
            onClick={() => {
              if (onNavigate) {
                onNavigate('contact');
              } else {
                window.location.hash = '#contact';
              }
            }}
            className="px-8 py-4 cursor-pointer bg-[#C5A880] hover:bg-[#D4B48F] text-[#060709] text-xs font-semibold tracking-widest uppercase rounded-xl transition-all hover:scale-101 hover:shadow-lg"
          >
            COMMISSION US TODAY
          </button>
        </div>
      </div>
    </div>
  );
}

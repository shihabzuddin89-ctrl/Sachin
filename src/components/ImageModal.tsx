import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, PanInfo } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PhotoItem } from '../types';
import { getOptimizedImageUrl } from '../utils/cloudinary';

interface ImageModalProps {
  photos: PhotoItem[];
  selectedIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ImageModal({ photos, selectedIndex, onClose, onPrev, onNext }: ImageModalProps) {
  // Track slide direction for cinematic fluid enter/exit transitions
  const [direction, setDirection] = useState<number>(0);
  const prevIndexRef = useRef<number | null>(selectedIndex);
  const isDraggingRef = useRef(false);

  // Native touch gesture tracking
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number>(0);

  useEffect(() => {
    if (prevIndexRef.current !== null && selectedIndex !== null) {
      if (selectedIndex > prevIndexRef.current || (prevIndexRef.current === photos.length - 1 && selectedIndex === 0)) {
        setDirection(1);
      } else if (selectedIndex < prevIndexRef.current || (prevIndexRef.current === 0 && selectedIndex === photos.length - 1)) {
        setDirection(-1);
      }
    }
    prevIndexRef.current = selectedIndex;
  }, [selectedIndex, photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setDirection(-1);
        onPrev();
      }
      if (e.key === 'ArrowRight') {
        setDirection(1);
        onNext();
      }
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Disable background page scrolling while modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, onPrev, onNext, onClose]);

  // Preload adjacent previous & next lightbox images so transitions feel instantaneous
  useEffect(() => {
    if (selectedIndex === null || photos.length <= 1) return;
    const nextPhoto = photos[(selectedIndex + 1) % photos.length];
    const prevPhoto = photos[(selectedIndex - 1 + photos.length) % photos.length];
    [nextPhoto, prevPhoto].forEach((p) => {
      if (p?.url) {
        const img = new Image();
        img.src = getOptimizedImageUrl(p.url, 1800);
      }
    });
  }, [selectedIndex, photos]);

  if (selectedIndex === null) return null;

  const currentPhoto = photos[selectedIndex];
  if (!currentPhoto) return null;

  // Handle Framer Motion drag end for slide
  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    isDraggingRef.current = false;
    const threshold = 40;
    const velocityThreshold = 250;

    if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      setDirection(1);
      onNext();
    } else if (info.offset.x > threshold || info.velocity.x > velocityThreshold) {
      setDirection(-1);
      onPrev();
    }
  };

  // Screen level touch gestures for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    const timeTaken = Date.now() - touchStartTime.current;

    touchStartX.current = null;
    touchStartY.current = null;

    // Must be a horizontal swipe (deltaX significantly larger than vertical movement)
    if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY) * 1.1) {
      if (deltaX < 0) {
        setDirection(1);
        onNext();
      } else {
        setDirection(-1);
        onPrev();
      }
    } else if (timeTaken < 250 && Math.abs(deltaX) < 15 && Math.abs(deltaY) < 15) {
      // Short tap without drag
      const clickX = e.changedTouches[0].clientX;
      const screenWidth = window.innerWidth;
      if (clickX < screenWidth * 0.35) {
        setDirection(-1);
        onPrev();
      } else if (clickX > screenWidth * 0.65) {
        setDirection(1);
        onNext();
      }
    }
  };

  // Handle tap on desktop / mobile image sides
  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;

    if (clickX < width * 0.35) {
      setDirection(-1);
      onPrev();
    } else if (clickX > width * 0.65) {
      setDirection(1);
      onNext();
    }
  };

  // Slide animation variants
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '60%' : dir < 0 ? '-60%' : 0,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 380, damping: 36 },
        opacity: { duration: 0.25 },
        scale: { duration: 0.25 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? '-60%' : dir < 0 ? '60%' : 0,
      opacity: 0,
      scale: 0.96,
      transition: {
        x: { type: 'spring', stiffness: 380, damping: 36 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.2 },
      },
    }),
  };

  return (
    <AnimatePresence>
      <div 
        id="lightbox-container"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md select-none touch-pan-y"
      >
        {/* Absolute Background Close Trigger */}
        <div id="lightbox-backdrop" className="absolute inset-0 cursor-zoom-out" onClick={onClose} />

        {/* Minimal Close Button */}
        <button
          id="lightbox-close-button"
          onClick={onClose}
          className="absolute top-5 right-5 sm:top-6 sm:right-6 z-50 p-3 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 hover:border-white/40 text-white/90 hover:text-white transition-all duration-300 cursor-pointer shadow-lg backdrop-blur-sm"
          aria-label="Close Lightbox"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Minimal Folder & Frame Counter */}
        <div className="absolute top-5 left-5 sm:top-6 sm:left-6 z-50 pointer-events-none flex items-center gap-2">
          <span className="text-[0.68rem] font-mono tracking-widest text-[#C5A880] uppercase bg-black/50 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/15 shadow-md">
            {selectedIndex + 1} / {photos.length}
          </span>
          {currentPhoto.folderName && (
            <span className="hidden sm:inline-block text-[0.62rem] font-mono tracking-wider text-zinc-300 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
              {currentPhoto.folderName}
            </span>
          )}
        </div>

        {/* Desktop Left Navigation Arrow */}
        <button
          id="lightbox-prev-button"
          onClick={(e) => {
            e.stopPropagation();
            setDirection(-1);
            onPrev();
          }}
          className="hidden md:flex absolute left-4 sm:left-8 z-50 p-3.5 sm:p-4 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 hover:border-white/40 text-white/80 hover:text-white transition-all duration-300 cursor-pointer backdrop-blur-sm shadow-xl items-center justify-center"
          aria-label="Previous photograph"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Core Interactive Draggable / Slidable Image Container */}
        <div 
          id="lightbox-slide-area"
          onClick={handleImageClick}
          className="relative w-full h-full max-w-[96vw] max-h-[90vh] flex items-center justify-center cursor-grab active:cursor-grabbing overflow-hidden"
        >
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            <motion.div
              key={currentPhoto.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragStart={() => {
                isDraggingRef.current = true;
              }}
              onDragEnd={handleDragEnd}
              className="relative max-w-full max-h-full flex items-center justify-center touch-pan-y"
            >
              <img
                src={getOptimizedImageUrl(currentPhoto.url, 1800)}
                alt={currentPhoto.title}
                decoding="async"
                className="max-w-[95vw] max-h-[82vh] sm:max-h-[88vh] object-contain rounded-xl shadow-2xl pointer-events-none"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop Right Navigation Arrow */}
        <button
          id="lightbox-next-button"
          onClick={(e) => {
            e.stopPropagation();
            setDirection(1);
            onNext();
          }}
          className="hidden md:flex absolute right-4 sm:right-8 z-50 p-3.5 sm:p-4 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 hover:border-white/40 text-white/80 hover:text-white transition-all duration-300 cursor-pointer backdrop-blur-sm shadow-xl items-center justify-center"
          aria-label="Next photograph"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Mobile Intuitive Slide Indicator Bar at Bottom */}
        <div className="absolute bottom-5 inset-x-0 z-50 flex flex-col items-center justify-center pointer-events-none px-4">
          <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-zinc-400 text-[0.65rem] font-mono tracking-widest uppercase">
            <span className="text-[#C5A880]">← Swipe to slide →</span>
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
}

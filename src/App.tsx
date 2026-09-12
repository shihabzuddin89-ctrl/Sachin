import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import { 
  DEFAULT_THEME_CONFIG, 
  DEFAULT_PHOTOS, 
  DEFAULT_FILMS, 
  DEFAULT_REVIEWS, 
  DEFAULT_TIPS 
} from './data';
import { ThemeConfig, PhotoItem, FilmItem, ReviewItem, TipItem } from './types';

// Importing Core Components
import Header from './components/Header';
import AboutSection from './components/AboutSection';
import MarqueeBanner from './components/MarqueeBanner';
import GallerySection from './components/GallerySection';
import ImageModal from './components/ImageModal';
import FilmsSection from './components/FilmsSection';
import TipsSection from './components/TipsSection';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import FilmGlance from './components/FilmGlance';
import DoublePhotoSplit from './components/DoublePhotoSplit';
import Footer from './components/Footer';
import SectionDivider from './components/SectionDivider';
// Importing Brand New Individual Page Components
import AboutPage from './components/AboutPage';
import PortfolioPage from './components/PortfolioPage';
import FilmsPage from './components/FilmsPage';
import ServicesPage from './components/ServicesPage';
import JournalPage from './components/JournalPage';
import FaqPage from './components/FaqPage';
import ContactPage from './components/ContactPage';

export default function App() {
  // Config states & assets linked to visual editor CMS
  const [config, setConfig] = useState<ThemeConfig>(DEFAULT_THEME_CONFIG);
  const [photos, setPhotos] = useState<PhotoItem[]>(DEFAULT_PHOTOS);
  const [films, setFilms] = useState<FilmItem[]>(DEFAULT_FILMS);
  const [reviews, setReviews] = useState<ReviewItem[]>(DEFAULT_REVIEWS);
  const [tips, setTips] = useState<TipItem[]>(DEFAULT_TIPS);

  // Active page routing state helper
  const getPageFromHash = () => {
    const raw = window.location.hash.replace('#', '');
    if (!raw) return { page: 'home', folderId: null as string | null };

    const clean = raw.startsWith('/') ? raw.slice(1) : raw;
    const parts = clean.split('/');
    const page = parts[0].split('?')[0];

    let folderId: string | null = null;
    if (parts.length > 1 && parts[1]) {
      folderId = decodeURIComponent(parts[1].split('?')[0]);
    } else if (clean.includes('folder=')) {
      const match = clean.match(/folder=([^&]+)/);
      if (match) folderId = decodeURIComponent(match[1]);
    }

    const validPages = ['home', 'about', 'portfolio', 'services', 'faq', 'contact'];
    return {
      page: validPages.includes(page) ? page : 'home',
      folderId: folderId,
    };
  };

  // Active page routing state
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    // Instantiate Lenis for smooth scroll inertia
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Expo ease-out
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    setLenisInstance(lenis);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Listen to hash change for browser back/forward buttons and deep linking
  useEffect(() => {
    const handleHashChange = () => {
      const { page, folderId } = getPageFromHash();
      setCurrentPage(page);
      setActiveFolderId(folderId);
      if (lenisInstance) {
        lenisInstance.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Sync initial state if loaded with a hash
    const initial = getPageFromHash();
    if (initial.page !== 'home' || initial.folderId) {
      setCurrentPage(initial.page);
      setActiveFolderId(initial.folderId);
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [lenisInstance]);

  // Lighthouse Lightbox indices and active photo list
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [modalPhotos, setModalPhotos] = useState<PhotoItem[]>(photos);

  // Scroll to top on page switches and sync with browser hash
  const handleNavigate = (pageId: string, folderId?: string | null) => {
    let targetHash = '';
    if (pageId !== 'home') {
      targetHash = folderId ? `#${pageId}/${folderId}` : `#${pageId}`;
    }
    
    if (window.location.hash === targetHash || (window.location.hash === '' && targetHash === '')) {
      setCurrentPage(pageId);
      setActiveFolderId(folderId || null);
      if (lenisInstance) {
        lenisInstance.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } else {
      window.location.hash = targetHash;
    }
  };

  const handleSelectFolder = (folderId: string) => {
    setActiveFolderId(folderId);
    handleNavigate('portfolio', folderId);
  };

  // Keyboard and modal helpers with subset photos support
  const handleOpenLightbox = (index: number, subsetPhotos?: PhotoItem[]) => {
    setModalPhotos(subsetPhotos && subsetPhotos.length > 0 ? subsetPhotos : photos);
    setSelectedPhotoIndex(index);
  };

  const handleCloseLightbox = () => {
    setSelectedPhotoIndex(null);
  };

  const handlePrevLightbox = () => {
    if (selectedPhotoIndex === null || modalPhotos.length === 0) return;
    setSelectedPhotoIndex((prev) => (prev === null ? 0 : (prev - 1 + modalPhotos.length) % modalPhotos.length));
  };

  const handleNextLightbox = () => {
    if (selectedPhotoIndex === null || modalPhotos.length === 0) return;
    setSelectedPhotoIndex((prev) => (prev === null ? 0 : (prev + 1) % modalPhotos.length));
  };

  // Handle resetting Visual Studio configs
  const handleResetToDefault = () => {
    if (window.confirm('Restore default Sourav Sachin photography firm preset details?')) {
      setConfig(DEFAULT_THEME_CONFIG);
      setPhotos(DEFAULT_PHOTOS);
      setFilms(DEFAULT_FILMS);
      setReviews(DEFAULT_REVIEWS);
      setTips(DEFAULT_TIPS);
      handleNavigate('home');
    }
  };

  const handleToggleTheme = () => {
    setConfig((prev) => ({
      ...prev,
      themeMode: prev.themeMode === 'dark' ? 'light' : 'dark'
    }));
  };

  // Typography Class compilation
  const isDarkMode = config.themeMode === 'dark';
  const mainBgClass = isDarkMode ? 'bg-[#060709] text-zinc-100' : 'bg-[#EAE9E4] text-zinc-900';
  const fontPresetClassName = `font-sans antialiased leading-relaxed font-normal ${mainBgClass}`;

  return (
    <div className={`min-h-screen transition-colors duration-500 selection:bg-[#C5A880] selection:text-[#060709] pb-12 ${fontPresetClassName}`}>
      {/* 1. Header Navigation block */}
      <Header 
        config={config} 
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onThemeToggle={handleToggleTheme}
      />

      {/* Main Pages Router with luxury slide-and-fade animations */}
      <AnimatePresence mode="wait">
        <motion.main
          key={currentPage}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          {currentPage === 'home' && (
            <div id="home-view" className="space-y-0">
              {/* 1. Full Screen Editorial Double Photo Split Hero */}
              <DoublePhotoSplit 
                config={config} 
                photos={photos} 
                onPhotoClick={(photo, index) => {
                  if (typeof index === 'number') {
                    setSelectedPhotoIndex(index);
                  } else {
                    const idx = photos.findIndex(p => p.id === photo.id || p.url === photo.url);
                    setSelectedPhotoIndex(idx !== -1 ? idx : 0);
                  }
                }}
              />

              {/* 2. About Section Profile block wrapped in high-z-index overlapping layout */}
              <div className="relative z-20 mt-0 md:-mt-[100vh]">
                <AboutSection 
                  config={config} 
                  onNavigate={handleNavigate}
                />
              </div>
              
              {/* Clean transition into Curated Portfolio Gallery */}
              <div className={`relative z-30 ${mainBgClass} space-y-0 mt-0`}>
                {/* Premium Space Separator Chapter 1 */}
                <SectionDivider 
                  category="CURATED PORTFOLIO"
                  title="RESONANCE OF LOVE"
                  subtitle="Honest stories told through cinematic frames"
                  config={config}
                />
                
                {/* 3. Filterable Signature Gallery block (Curated for Home) */}
                <GallerySection 
                  config={config} 
                  photos={photos} 
                  onSelectPhoto={handleOpenLightbox}
                  featuredOnly={true}
                  onNavigate={handleNavigate}
                />

                {/* Curated Portfolio Folders Glance */}
                {config.showFilms && (
                  <>
                    <SectionDivider 
                      category="CURATED PORTFOLIO"
                      title="FEATURED WEDDINGS"
                      subtitle="Three signature editorial celebrations captured with timeless romance"
                      config={config}
                    />
                    <FilmGlance 
                      config={config} 
                      onNavigate={handleNavigate} 
                      onSelectFolder={handleSelectFolder}
                    />
                  </>
                )}

                {/* 4. Optional Testimonial Carousel block */}
                {config.showReviews && (
                  <>
                    <SectionDivider 
                      category="THE CREATOR & WORDS"
                      title="BEHIND THE LENS"
                      subtitle="Sourav Sachin — crafting fine-art memories for rare souls"
                      config={config}
                    />
                    <Testimonials 
                      config={config} 
                      reviews={reviews} 
                    />
                  </>
                )}

                {/* 5. Minimalist Booking Form landing teaser block */}
                <ContactSection 
                  config={config} 
                />
              </div>
            </div>
          )}

          {/* Individual Page components */}
          {currentPage === 'about' && (
            <AboutPage 
              config={config} 
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'portfolio' && (
            <PortfolioPage 
              config={config} 
              photos={photos} 
              onSelectPhoto={handleOpenLightbox}
              initialFolderId={activeFolderId}
              onFolderChange={(folderId) => {
                setActiveFolderId(folderId);
              }}
            />
          )}

          {currentPage === 'services' && (
            <ServicesPage 
              config={config} 
              onNavigate={handleNavigate}
            />
          )}

          {/* Films and Journal temporarily hidden per request - preserved to add back later */}
          {/*
          {currentPage === 'films' && (
            <FilmsPage 
              config={config} 
              films={films} 
            />
          )}

          {currentPage === 'journal' && (
            <JournalPage 
              config={config} 
            />
          )}
          */}

          {currentPage === 'faq' && (
            <FaqPage 
              config={config} 
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'contact' && (
            <ContactPage 
              config={config} 
            />
          )}
        </motion.main>
      </AnimatePresence>

      <Footer 
        config={config} 
        onNavigate={handleNavigate} 
      />

      {/* 10. Lightbox Lighthouse Modal overlay */}
      <ImageModal
        photos={modalPhotos}
        selectedIndex={selectedPhotoIndex}
        onClose={handleCloseLightbox}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
      />
    </div>
  );
}

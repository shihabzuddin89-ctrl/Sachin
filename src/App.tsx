import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import { 
  DEFAULT_THEME_CONFIG, 
  DEFAULT_FILMS, 
  DEFAULT_REVIEWS, 
  DEFAULT_TIPS
} from './data';
import {
  INITIAL_PORTFOLIO_FOLDERS,
  INITIAL_PORTFOLIO_PHOTOS
} from './portfolioData';
import { ThemeConfig, PhotoItem, FilmItem, ReviewItem, TipItem, AlbumFolder } from './types';
import { 
  loadStoredConfig, 
  loadStoredFolders, 
  loadStoredPhotos
} from './utils/storage';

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
// import CinematicVideoTrack from './components/CinematicVideoTrack'; // Hidden temporarily for future use
import DoublePhotoSplit from './components/DoublePhotoSplit';
import Footer from './components/Footer';
import SectionDivider from './components/SectionDivider';
import ProcessSection from './components/ProcessSection';
// Importing Brand New Individual Page Components
import AboutPage from './components/AboutPage';
import PortfolioPage from './components/PortfolioPage';
import FilmsPage from './components/FilmsPage';
import ServicesPage from './components/ServicesPage';
import JournalPage from './components/JournalPage';
import FaqPage from './components/FaqPage';
import ContactPage from './components/ContactPage';
import AdminPanel from './components/AdminPanel';
import AdminSecurityGate from './components/AdminSecurityGate';
import { 
  initSecurity, 
  isSessionAuthenticated, 
  setSessionAuthenticated, 
  getStealthMode, 
  setStealthMode 
} from './utils/security';

export default function App() {
  // Config states & assets linked to visual editor CMS
  const [config, setConfig] = useState<ThemeConfig>(DEFAULT_THEME_CONFIG);
  const [folders, setFolders] = useState<AlbumFolder[]>(INITIAL_PORTFOLIO_FOLDERS);
  const [photos, setPhotos] = useState<PhotoItem[]>(INITIAL_PORTFOLIO_PHOTOS);
  const [films, setFilms] = useState<FilmItem[]>(DEFAULT_FILMS);
  const [reviews, setReviews] = useState<ReviewItem[]>(DEFAULT_REVIEWS);
  const [tips, setTips] = useState<TipItem[]>(DEFAULT_TIPS);
  
  // Admin & Security States
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isSecurityGateOpen, setIsSecurityGateOpen] = useState(false);
  const [stealthMode, setStealthModeState] = useState<boolean>(false);

  // Initialize security and stealth mode
  useEffect(() => {
    initSecurity();
    setStealthModeState(getStealthMode());
  }, []);

  const handleToggleStealthMode = (enabled: boolean) => {
    setStealthMode(enabled);
    setStealthModeState(enabled);
  };

  const handleOpenAdminTrigger = () => {
    if (isSessionAuthenticated()) {
      setIsAdminPanelOpen(true);
    } else {
      setIsSecurityGateOpen(true);
    }
  };

  const handleSecuritySuccess = () => {
    setSessionAuthenticated(true);
    setIsSecurityGateOpen(false);
    setIsAdminPanelOpen(true);
  };

  const handleSignOut = () => {
    setSessionAuthenticated(false);
    setIsAdminPanelOpen(false);
    setIsSecurityGateOpen(false);
  };

  // Keyboard shortcut listener (Cmd+Shift+A / Ctrl+Shift+A) & #admin hash
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        handleOpenAdminTrigger();
      }
    };

    const handleHash = () => {
      if (window.location.hash === '#admin' || window.location.hash === '#admin-portal') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        handleOpenAdminTrigger();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hashchange', handleHash);
    handleHash();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hashchange', handleHash);
    };
  }, []);

  // Load custom data saved in IndexedDB / localStorage on startup
  useEffect(() => {
    async function initStoredData() {
      try {
        const storedConfig = await loadStoredConfig();
        if (storedConfig) {
          if (!storedConfig.instagramUrl || storedConfig.instagramUrl.includes('souravguptafilm')) {
            storedConfig.instagramUrl = 'https://www.instagram.com/theknotcollective.uk/';
          }
          setConfig(storedConfig);
        }

        const storedFolders = await loadStoredFolders();
        if (storedFolders !== null) {
          setFolders(storedFolders);
        }

        const storedPhotos = await loadStoredPhotos();
        if (storedPhotos !== null) {
          setPhotos(storedPhotos);
        }
      } catch (err) {
        console.warn('Could not read from local database:', err);
      }
    }
    initStoredData();
  }, []);

  // Active page routing state helper
  const getPageFromHash = () => {
    const raw = window.location.hash.replace('#', '');
    if (!raw) return { page: 'home', folderId: null as string | null, category: null as string | null };

    const clean = raw.startsWith('/') ? raw.slice(1) : raw;
    const [pathPart, queryPart] = clean.split('?');
    const parts = pathPart.split('/');
    const page = parts[0] || 'home';
    const params = new URLSearchParams(queryPart || '');

    let folderId: string | null = null;
    if (parts.length > 1 && parts[1]) {
      folderId = decodeURIComponent(parts[1]);
    } else if (params.get('folder')) {
      folderId = params.get('folder');
    }

    const category = params.get('category');

    const validPages = ['home', 'about', 'portfolio', 'services', 'faq', 'contact'];
    return {
      page: validPages.includes(page) ? page : 'home',
      folderId,
      category,
    };
  };

  // Active page routing state
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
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
      const { page, folderId, category } = getPageFromHash();
      setCurrentPage(page);
      setActiveFolderId(folderId);
      setActiveCategory(category);
      if (lenisInstance) {
        lenisInstance.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);

    // Ensure site starts from home page on initial load/reload
    if (window.location.hash.includes('contact') || window.location.hash === '' || window.location.hash === '#') {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      setCurrentPage('home');
      setActiveFolderId(null);
      setActiveCategory(null);
    } else {
      const initial = getPageFromHash();
      if (initial.page !== 'home' || initial.folderId || initial.category) {
        setCurrentPage(initial.page);
        setActiveFolderId(initial.folderId);
        setActiveCategory(initial.category);
      }
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [lenisInstance]);

  // Lighthouse Lightbox indices and active photo list
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [modalPhotos, setModalPhotos] = useState<PhotoItem[]>(photos);

  // Close lightbox on browser Back button instead of leaving the current page/category
  useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      if (!e.state?.lightbox) {
        setSelectedPhotoIndex(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to top on page switches and sync with browser hash
  const handleNavigate = (pageId: string, folderId?: string | null, category?: string | null) => {
    let targetHash = '';
    if (pageId !== 'home') {
      if (folderId) {
        targetHash = `#${pageId}/${folderId}`;
      } else if (category) {
        targetHash = `#${pageId}?category=${encodeURIComponent(category)}`;
      } else {
        targetHash = `#${pageId}`;
      }
    }
    
    if (window.location.hash === targetHash || (window.location.hash === '' && targetHash === '')) {
      setCurrentPage(pageId);
      setActiveFolderId(folderId || null);
      setActiveCategory(category || null);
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

  const handlePortfolioCategoryChange = (category: string | null) => {
    const targetHash = category ? `#portfolio?category=${encodeURIComponent(category)}` : '#portfolio';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActiveCategory(category);
    }
  };

  // Keyboard and modal helpers with subset photos support
  const handleOpenLightbox = (index: number, subsetPhotos?: PhotoItem[]) => {
    setModalPhotos(subsetPhotos && subsetPhotos.length > 0 ? subsetPhotos : photos);
    setSelectedPhotoIndex(index);
    if (!window.history.state?.lightbox) {
      window.history.pushState({ ...window.history.state, lightbox: true }, '', window.location.href);
    }
  };

  const handleCloseLightbox = () => {
    if (window.history.state?.lightbox) {
      window.history.back();
    } else {
      setSelectedPhotoIndex(null);
    }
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
    setConfig(DEFAULT_THEME_CONFIG);
    setFolders(INITIAL_PORTFOLIO_FOLDERS);
    setPhotos(INITIAL_PORTFOLIO_PHOTOS);
    setFilms(DEFAULT_FILMS);
    setReviews(DEFAULT_REVIEWS);
    setTips(DEFAULT_TIPS);
    handleNavigate('home');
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
        onOpenAdmin={handleOpenAdminTrigger}
        adminVisible={!stealthMode}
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
                  if (photos.length === 0) {
                    handleOpenLightbox(0, [photo]);
                  } else if (typeof index === 'number' && index < photos.length) {
                    handleOpenLightbox(index, photos);
                  } else {
                    const idx = photos.findIndex(p => p.id === photo.id || p.url === photo.url);
                    if (idx !== -1) {
                      handleOpenLightbox(idx, photos);
                    } else {
                      handleOpenLightbox(0, [photo]);
                    }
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

              {/* Curated Portfolio Folders Glance (Swapped into former video track position) */}
              {config.showFilms && (
                <div className="relative z-20">
                  <FilmGlance 
                    config={config} 
                    folders={folders}
                    onNavigate={handleNavigate} 
                    onSelectFolder={handleSelectFolder}
                  />
                </div>
              )}
              
              {/* Clean transition into Curated Portfolio Gallery */}
              <div className={`relative z-30 ${mainBgClass} space-y-0 mt-0`}>
                {/* Interactive Working Process Section */}
                <ProcessSection 
                  config={config} 
                  onNavigate={handleNavigate}
                />

                {/* Cinematic Video Showcase Track (Hidden temporarily — re-enable when ready) */}
                {/* <CinematicVideoTrack config={config} /> */}
                
                {/* 4. Optional Testimonial Carousel block */}
                {config.showReviews && (
                  <Testimonials 
                    config={config} 
                    reviews={reviews} 
                  />
                )}

                {/* 3. Filterable Signature Gallery block (Curated for Home) */}
                <GallerySection 
                  config={config} 
                  photos={photos} 
                  onSelectPhoto={handleOpenLightbox}
                  featuredOnly={true}
                  onNavigate={handleNavigate}
                />

                {/* 5. Minimalist Booking Form landing teaser block */}
                <ContactSection 
                  config={config} 
                  onNavigate={handleNavigate}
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
              folders={folders}
              onSelectPhoto={handleOpenLightbox}
              initialFolderId={activeFolderId}
              initialCategory={activeCategory}
              onFolderChange={(folderId) => {
                setActiveFolderId(folderId);
              }}
              onCategoryChange={handlePortfolioCategoryChange}
              onNavigate={handleNavigate}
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
              onNavigate={handleNavigate}
              folders={folders}
              photos={photos}
            />
          )}
        </motion.main>
      </AnimatePresence>

      <Footer 
        config={config} 
        onNavigate={handleNavigate} 
        onOpenAdmin={handleOpenAdminTrigger}
      />

      {/* 10. Lightbox Lighthouse Modal overlay */}
      <ImageModal
        photos={modalPhotos}
        selectedIndex={selectedPhotoIndex}
        onClose={handleCloseLightbox}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
      />

      {/* 11. Security Authentication Gate Screen */}
      <AdminSecurityGate
        isOpen={isSecurityGateOpen}
        onSuccess={handleSecuritySuccess}
        onClose={() => setIsSecurityGateOpen(false)}
      />

      {/* 12. Studio Admin Management Panel */}
      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
        config={config}
        folders={folders}
        photos={photos}
        onUpdateConfig={setConfig}
        onUpdateFolders={setFolders}
        onUpdatePhotos={setPhotos}
        onSignOut={handleSignOut}
        stealthMode={stealthMode}
        onToggleStealthMode={handleToggleStealthMode}
      />
    </div>
  );
}

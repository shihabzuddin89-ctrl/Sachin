import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Upload, 
  Trash2, 
  Plus, 
  FolderPlus, 
  Image as ImageIcon, 
  MapPin, 
  FileText, 
  Check, 
  AlertCircle, 
  ArrowUpRight, 
  Sparkles,
  Layers,
  ChevronRight,
  Maximize2,
  HardDrive,
  Lock,
  LogOut,
  AlertTriangle,
  Instagram
} from 'lucide-react';
import { ThemeConfig, AlbumFolder, PhotoItem } from '../types';
import { compressImageFile, formatBytes, CompressedImageResult } from '../utils/imageCompressor';
import { saveStoredConfig, saveStoredFolders, saveStoredPhotos } from '../utils/storage';
import { isSessionAuthenticated } from '../utils/security';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  config: ThemeConfig;
  folders: AlbumFolder[];
  photos: PhotoItem[];
  onUpdateConfig: (newConfig: ThemeConfig) => void;
  onUpdateFolders: (newFolders: AlbumFolder[]) => void;
  onUpdatePhotos: (newPhotos: PhotoItem[]) => void;
  onSignOut?: () => void;
  stealthMode?: boolean;
  onToggleStealthMode?: (enabled: boolean) => void;
}

type TabType = 'profile' | 'albums' | 'photos';

export default function AdminPanel({
  isOpen,
  onClose,
  config,
  folders,
  photos,
  onUpdateConfig,
  onUpdateFolders,
  onUpdatePhotos,
  onSignOut,
  stealthMode = false,
  onToggleStealthMode,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Form State for Studio Profile (About & Location)
  const [profileForm, setProfileForm] = useState({
    studioName: config.studioName || 'The Knot Collective',
    artistName: config.artistName || 'Sourav das Gupta',
    location: config.location || 'Toronto, Canada & Worldwide',
    tagline1: config.tagline1 || 'where EDITORIAL meets EMOTION',
    tagline2: config.tagline2 || 'Natural • Emotional • Timeless • Editorial',
    aboutText1: config.aboutText1 || '',
    aboutText2: config.aboutText2 || '',
    aboutQuote: config.aboutQuote || '',
    instagramUrl: (config.instagramUrl && !config.instagramUrl.includes('souravguptafilm'))
      ? config.instagramUrl
      : 'https://www.instagram.com/theknotcollective.uk/',
  });

  // Album creation form state
  const [showCreateAlbum, setShowCreateAlbum] = useState(false);
  const [newAlbumForm, setNewAlbumForm] = useState({
    name: '',
    subtitle: '',
    category: 'english-wedding' as AlbumFolder['category'],
    location: '',
    date: '',
    year: new Date().getFullYear().toString(),
    coverImage: '',
    description: '',
  });

  // Photo Upload & Compression State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedUploadAlbumId, setSelectedUploadAlbumId] = useState<string>('');
  const [uploadCategory, setUploadCategory] = useState<PhotoItem['category']>('english-wedding');
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressionProgress, setCompressionProgress] = useState(0);
  const [compressedQueue, setCompressedQueue] = useState<CompressedImageResult[]>([]);

  // Photos view & deletion filters
  const [filterAlbumId, setFilterAlbumId] = useState<string>('all');
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Interactive In-App Deletion Confirmation State (Bypasses browser window.confirm blocks)
  interface DeleteTarget {
    type: 'album' | 'photo' | 'bulk-photos';
    id?: string;
    name?: string;
    count?: number;
    previewUrl?: string;
    photoIdsInAlbum?: string[];
  }
  const [deleteConfirm, setDeleteConfirm] = useState<DeleteTarget | null>(null);
  const [deletePhotosWithAlbum, setDeletePhotosWithAlbum] = useState<boolean>(true);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // Guard against unauthorized access: close immediately if session is unauthenticated
  React.useEffect(() => {
    if (isOpen && !isSessionAuthenticated()) {
      onClose();
    }
  }, [isOpen, onClose]);

  // Flash status notification helper
  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setStatusMessage({ text, type });
    setTimeout(() => {
      setStatusMessage(null);
    }, 4000);
  };

  // 1. SAVE STUDIO PROFILE (ABOUT & LOCATION)
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSessionAuthenticated()) {
      showToast('Unauthorized access: Please sign in with master passkey.', 'error');
      onClose();
      return;
    }
    const updated: ThemeConfig = {
      ...config,
      studioName: profileForm.studioName.trim() || 'The Knot Collective',
      artistName: profileForm.artistName.trim() || 'Sourav das Gupta',
      location: profileForm.location.trim() || 'Toronto, Canada & Worldwide',
      tagline1: profileForm.tagline1,
      tagline2: profileForm.tagline2,
      aboutText1: profileForm.aboutText1,
      aboutText2: profileForm.aboutText2,
      aboutQuote: profileForm.aboutQuote,
      instagramUrl: profileForm.instagramUrl.trim(),
    };

    onUpdateConfig(updated);
    await saveStoredConfig(updated);
    showToast('Studio profile & About information saved successfully!');
  };

  // 2. CREATE NEW ALBUM
  const handleCreateAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSessionAuthenticated()) {
      showToast('Unauthorized access: Please sign in with master passkey.', 'error');
      onClose();
      return;
    }
    if (!newAlbumForm.name.trim()) {
      showToast('Please enter an album name', 'error');
      return;
    }

    const albumId = 'album-' + Date.now();
    const slug = newAlbumForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const defaultCover = newAlbumForm.coverImage.trim() || (photos.length > 0 ? photos[0].url : '');

    const createdAlbum: AlbumFolder = {
      id: albumId,
      name: newAlbumForm.name.trim(),
      slug: slug,
      subtitle: newAlbumForm.subtitle.trim() || 'Editorial Nuptials',
      category: newAlbumForm.category,
      location: newAlbumForm.location.trim() || config.location,
      date: newAlbumForm.date.trim() || 'Summer 2026',
      year: newAlbumForm.year.trim() || new Date().getFullYear().toString(),
      coverImage: defaultCover,
      description: newAlbumForm.description.trim() || 'Curated emotional love story documentation.',
      photoIds: [],
      tags: [newAlbumForm.category, 'editorial', 'timeless'],
    };

    const updatedFolders = [createdAlbum, ...folders];
    onUpdateFolders(updatedFolders);
    await saveStoredFolders(updatedFolders);

    setNewAlbumForm({
      name: '',
      subtitle: '',
      category: 'english-wedding',
      location: '',
      date: '',
      year: new Date().getFullYear().toString(),
      coverImage: '',
      description: '',
    });
    setShowCreateAlbum(false);
    showToast(`Album "${createdAlbum.name}" created successfully!`);
  };

  // 3. PROMPT & DELETE ENTIRE ALBUM (In-App Confirm Modal)
  const promptDeleteAlbum = (folder: AlbumFolder) => {
    const albumPhotos = photos.filter((p) => p.folderId === folder.id);
    const cover = folder.coverImage || (albumPhotos[0]?.url ?? '');
    setDeleteConfirm({
      type: 'album',
      id: folder.id,
      name: folder.name,
      count: albumPhotos.length,
      previewUrl: cover,
      photoIdsInAlbum: albumPhotos.map((p) => p.id),
    });
    setDeletePhotosWithAlbum(true);
  };

  // 4. PROMPT DELETE INDIVIDUAL PHOTO
  const promptDeletePhoto = (photo: PhotoItem) => {
    setDeleteConfirm({
      type: 'photo',
      id: photo.id,
      name: photo.title || 'Photograph',
      previewUrl: photo.url,
    });
  };

  // 5. PROMPT BULK DELETE SELECTED PHOTOS
  const promptDeleteSelectedPhotos = () => {
    if (selectedPhotoIds.length === 0) return;
    setDeleteConfirm({
      type: 'bulk-photos',
      count: selectedPhotoIds.length,
      name: `${selectedPhotoIds.length} Selected Photographs`,
    });
  };

  // 6. EXECUTE CONFIRMED DELETE
  const handleExecuteDelete = async () => {
    if (!deleteConfirm) return;
    if (!isSessionAuthenticated()) {
      showToast('Unauthorized: Please authenticate as admin.', 'error');
      setIsDeleting(false);
      setDeleteConfirm(null);
      onClose();
      return;
    }
    setIsDeleting(true);

    try {
      if (deleteConfirm.type === 'album') {
        const albumId = deleteConfirm.id!;
        const albumName = deleteConfirm.name || 'Album';

        // 1. Remove album from folders
        const updatedFolders = folders.filter((f) => f.id !== albumId);
        onUpdateFolders(updatedFolders);
        await saveStoredFolders(updatedFolders);

        // 2. Either delete all photos inside or unlink them based on user selection
        let updatedPhotos: PhotoItem[];
        if (deletePhotosWithAlbum) {
          const toRemoveIds = new Set(deleteConfirm.photoIdsInAlbum || []);
          updatedPhotos = photos.filter((p) => !toRemoveIds.has(p.id) && p.folderId !== albumId);
        } else {
          updatedPhotos = photos.map((p) =>
            p.folderId === albumId ? { ...p, folderId: undefined, folderName: undefined } : p
          );
        }
        onUpdatePhotos(updatedPhotos);
        await saveStoredPhotos(updatedPhotos);

        // 3. Clear active selection/filters if they pointed to this album
        if (filterAlbumId === albumId) {
          setFilterAlbumId('all');
        }
        if (selectedUploadAlbumId === albumId) {
          setSelectedUploadAlbumId('');
        }

        const msg = deletePhotosWithAlbum && deleteConfirm.count && deleteConfirm.count > 0
          ? `Album "${albumName}" and its ${deleteConfirm.count} photo(s) deleted.`
          : `Album "${albumName}" removed.`;
        showToast(msg);
      } else if (deleteConfirm.type === 'photo') {
        const photoId = deleteConfirm.id!;

        // 1. Remove photo from list
        const updatedPhotos = photos.filter((p) => p.id !== photoId);
        onUpdatePhotos(updatedPhotos);
        await saveStoredPhotos(updatedPhotos);

        // 2. Remove photoId from all albums and update cover if it was the cover
        const updatedFolders = folders.map((f) => {
          const newPhotoIds = f.photoIds.filter((id) => id !== photoId);
          const wasCover = f.coverImage === deleteConfirm.previewUrl;
          let newCover = f.coverImage;
          if (wasCover) {
            const albumRemaining = updatedPhotos.filter((p) => p.folderId === f.id);
            newCover = albumRemaining[0]?.url || '';
          }
          return {
            ...f,
            photoIds: newPhotoIds,
            coverImage: newCover,
          };
        });
        onUpdateFolders(updatedFolders);
        await saveStoredFolders(updatedFolders);

        setSelectedPhotoIds((prev) => prev.filter((id) => id !== photoId));
        showToast('Photograph permanently deleted.');
      } else if (deleteConfirm.type === 'bulk-photos') {
        const toDeleteSet = new Set(selectedPhotoIds);
        const count = toDeleteSet.size;

        // 1. Remove photos
        const updatedPhotos = photos.filter((p) => !toDeleteSet.has(p.id));
        onUpdatePhotos(updatedPhotos);
        await saveStoredPhotos(updatedPhotos);

        // 2. Remove photoIds from all folders and update covers if needed
        const updatedFolders = folders.map((f) => {
          const newPhotoIds = f.photoIds.filter((id) => !toDeleteSet.has(id));
          const wasCoverDeleted = updatedPhotos.every((p) => p.url !== f.coverImage);
          let newCover = f.coverImage;
          if (wasCoverDeleted) {
            const albumRemaining = updatedPhotos.filter((p) => p.folderId === f.id);
            newCover = albumRemaining[0]?.url || '';
          }
          return {
            ...f,
            photoIds: newPhotoIds,
            coverImage: newCover,
          };
        });
        onUpdateFolders(updatedFolders);
        await saveStoredFolders(updatedFolders);

        setSelectedPhotoIds([]);
        showToast(`Successfully deleted ${count} selected photographs.`);
      }
    } catch (err) {
      console.error('Delete operation failed:', err);
      showToast('Error deleting item. Please try again.', 'error');
    } finally {
      setIsDeleting(false);
      setDeleteConfirm(null);
    }
  };

  // 4. HANDLE FILE SELECTION & CLIENT-SIDE COMPRESSION
  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsCompressing(true);
    setCompressionProgress(0);

    const fileList: File[] = Array.from(files);
    const compressedResults: CompressedImageResult[] = [];

    for (let i = 0; i < fileList.length; i++) {
      try {
        const file = fileList[i];
        // Compresses image to max 1920px width/height and webp/jpeg format
        const result = await compressImageFile(file, 1920, 0.82);
        compressedResults.push(result);
        setCompressionProgress(Math.round(((i + 1) / fileList.length) * 100));
      } catch (err) {
        console.error('Failed to compress image:', err);
      }
    }

    setCompressedQueue((prev) => [...prev, ...compressedResults]);
    setIsCompressing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // 5. CONFIRM AND ADD COMPRESSED PHOTOS TO PORTFOLIO / ALBUM
  const handleAddCompressedPhotos = async () => {
    if (compressedQueue.length === 0) return;
    if (!isSessionAuthenticated()) {
      showToast('Unauthorized: Please authenticate as admin.', 'error');
      onClose();
      return;
    }

    const targetAlbum = folders.find((f) => f.id === selectedUploadAlbumId);

    const newPhotoItems: PhotoItem[] = compressedQueue.map((item) => ({
      id: item.id,
      url: item.dataUrl,
      title: item.fileName.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
      category: uploadCategory,
      location: targetAlbum ? targetAlbum.location : config.location,
      year: new Date().getFullYear().toString(),
      folderId: targetAlbum ? targetAlbum.id : undefined,
      folderName: targetAlbum ? targetAlbum.name : undefined,
      aspectRatio: item.aspectRatio,
    }));

    const updatedPhotos = [...newPhotoItems, ...photos];
    onUpdatePhotos(updatedPhotos);
    await saveStoredPhotos(updatedPhotos);

    // If assigned to an album, update the album's photoIds and cover if needed
    if (targetAlbum) {
      const addedIds = newPhotoItems.map((p) => p.id);
      const updatedFolders = folders.map((f) => {
        if (f.id === targetAlbum.id) {
          return {
            ...f,
            photoIds: [...addedIds, ...f.photoIds],
            coverImage: f.coverImage || newPhotoItems[0].url,
          };
        }
        return f;
      });
      onUpdateFolders(updatedFolders);
      await saveStoredFolders(updatedFolders);
    }

    const totalSavedBytes = compressedQueue.reduce(
      (acc, curr) => acc + (curr.originalSizeBytes - curr.compressedSizeBytes),
      0
    );
    showToast(
      `Added ${compressedQueue.length} photos! Compressed & saved ${formatBytes(totalSavedBytes)} of space.`
    );
    setCompressedQueue([]);
  };

  // Remove single item from staged queue before committing
  const handleRemoveFromQueue = (index: number) => {
    setCompressedQueue((prev) => prev.filter((_, i) => i !== index));
  };

  // Filtered photos for the photo management grid
  const filteredPhotos = photos.filter((p) => {
    const matchesAlbum = filterAlbumId === 'all' || p.folderId === filterAlbumId;
    const matchesSearch =
      !searchTerm ||
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesAlbum && matchesSearch;
  });

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-[#0b0d11] text-zinc-100 rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
        >
          {/* Top Bar Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#12141a]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#C5A880]/15 border border-[#C5A880]/30 flex items-center justify-center text-[#C5A880]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-serif font-light tracking-wide text-zinc-100 flex items-center gap-2">
                  <span>Studio Management</span>
                  <span className="text-[0.62rem] font-mono tracking-widest text-[#C5A880] uppercase px-2 py-0.5 rounded-full bg-[#C5A880]/10 border border-[#C5A880]/20">
                    Admin
                  </span>
                </h2>
                <p className="text-[0.68rem] text-zinc-400 font-sans">
                  Configure studio profile, create albums & upload compressed images
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {onSignOut && (
                <button
                  type="button"
                  onClick={onSignOut}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/10 hover:border-rose-500/40 text-zinc-400 hover:text-rose-300 hover:bg-rose-500/10 text-xs font-mono transition-colors cursor-pointer"
                  title="Lock session & return to website"
                >
                  <Lock className="w-3.5 h-3.5 text-rose-400" />
                  <span className="hidden sm:inline">LOCK SESSION</span>
                </button>
              )}

              <button
                onClick={onClose}
                className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close Admin Panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 px-6 pt-3 pb-2 border-b border-white/5 bg-[#0f1116] overflow-x-auto text-xs font-mono">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-[#C5A880] text-[#060709] font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>ABOUT & LOCATION</span>
            </button>

            <button
              onClick={() => setActiveTab('albums')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all cursor-pointer ${
                activeTab === 'albums'
                  ? 'bg-[#C5A880] text-[#060709] font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>ALBUMS ({folders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('photos')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all cursor-pointer ${
                activeTab === 'photos'
                  ? 'bg-[#C5A880] text-[#060709] font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>UPLOAD & PHOTOS ({photos.length})</span>
            </button>
          </div>

          {/* Status Toast Alert */}
          {statusMessage && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`px-6 py-2.5 text-xs font-sans flex items-center gap-2 border-b ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-950/40 text-emerald-300 border-emerald-800/40'
                  : 'bg-rose-950/40 text-rose-300 border-rose-800/40'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <Check className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{statusMessage.text}</span>
            </motion.div>
          )}

          {/* Main Content Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {/* ============================================================== */}
            {/* TAB 1: STUDIO PROFILE (ABOUT & LOCATION) */}
            {/* ============================================================== */}
            {activeTab === 'profile' && (
              <form onSubmit={handleSaveProfile} className="space-y-6 max-w-3xl mx-auto">
                <div className="bg-[#13151b] p-5 sm:p-6 rounded-xl border border-white/5 space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#C5A880] flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Studio Identity & Location</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[0.7rem] font-mono tracking-wider text-zinc-400 uppercase">
                        Studio Name
                      </label>
                      <input
                        type="text"
                        value={profileForm.studioName}
                        onChange={(e) => setProfileForm({ ...profileForm, studioName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d11] border border-white/10 text-zinc-100 text-sm focus:border-[#C5A880] focus:outline-none"
                        placeholder="The Knot Collective"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[0.7rem] font-mono tracking-wider text-zinc-400 uppercase">
                        Lead Photographer / Artist Name
                      </label>
                      <input
                        type="text"
                        value={profileForm.artistName}
                        onChange={(e) => setProfileForm({ ...profileForm, artistName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d11] border border-white/10 text-zinc-100 text-sm focus:border-[#C5A880] focus:outline-none"
                        placeholder="Sourav das Gupta"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[0.7rem] font-mono tracking-wider text-zinc-400 uppercase">
                        Base / Coverage Location
                      </label>
                      <input
                        type="text"
                        value={profileForm.location}
                        onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d11] border border-white/10 text-zinc-100 text-sm focus:border-[#C5A880] focus:outline-none"
                        placeholder="Toronto, Canada & Worldwide"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1.5">
                      <label className="text-[0.7rem] font-mono tracking-wider text-zinc-400 uppercase">
                        Editorial Tagline 1
                      </label>
                      <input
                        type="text"
                        value={profileForm.tagline1}
                        onChange={(e) => setProfileForm({ ...profileForm, tagline1: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d11] border border-white/10 text-zinc-100 text-sm focus:border-[#C5A880] focus:outline-none"
                        placeholder="where EDITORIAL meets EMOTION"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[0.7rem] font-mono tracking-wider text-zinc-400 uppercase">
                        Editorial Tagline 2
                      </label>
                      <input
                        type="text"
                        value={profileForm.tagline2}
                        onChange={(e) => setProfileForm({ ...profileForm, tagline2: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d11] border border-white/10 text-zinc-100 text-sm focus:border-[#C5A880] focus:outline-none"
                        placeholder="Natural • Emotional • Timeless • Editorial"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <label className="text-[0.7rem] font-mono tracking-wider text-zinc-400 uppercase flex items-center gap-1.5">
                      <Instagram className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>Instagram Profile Link (URL)</span>
                    </label>
                    <input
                      type="url"
                      value={profileForm.instagramUrl}
                      onChange={(e) => setProfileForm({ ...profileForm, instagramUrl: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d11] border border-white/10 text-zinc-100 text-sm focus:border-[#C5A880] focus:outline-none font-mono text-xs"
                      placeholder="https://www.instagram.com/theknotcollective.uk/"
                    />
                    <p className="text-[0.68rem] text-zinc-500 font-sans">
                      This link connects to the Instagram logo icon and feed gallery strip across your website.
                    </p>
                  </div>
                </div>

                {/* About & Bio Text Section */}
                <div className="bg-[#13151b] p-5 sm:p-6 rounded-xl border border-white/5 space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#C5A880] flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5" />
                    <span>About Bio & Story Narrative</span>
                  </h3>

                  <div className="space-y-1.5">
                    <label className="text-[0.7rem] font-mono tracking-wider text-zinc-400 uppercase">
                      Lead Bio Statement / Intro Quote
                    </label>
                    <textarea
                      rows={3}
                      value={profileForm.aboutText1}
                      onChange={(e) => setProfileForm({ ...profileForm, aboutText1: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d11] border border-white/10 text-zinc-100 text-sm focus:border-[#C5A880] focus:outline-none leading-relaxed"
                      placeholder="I’m a photographer drawn to honest emotions, quiet moments, and stories that deserve to be remembered."
                    />
                    <p className="text-[0.65rem] text-zinc-500">
                      Appears as the hero quote in the About section and homepage story cards.
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <label className="text-[0.7rem] font-mono tracking-wider text-zinc-400 uppercase">
                      Full Story / Journey Narrative
                    </label>
                    <textarea
                      rows={5}
                      value={profileForm.aboutText2}
                      onChange={(e) => setProfileForm({ ...profileForm, aboutText2: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d11] border border-white/10 text-zinc-100 text-sm focus:border-[#C5A880] focus:outline-none leading-relaxed"
                      placeholder="Share your photography background, inspiration, mentor stories, and approach to unscripted celebrations..."
                    />
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <label className="text-[0.7rem] font-mono tracking-wider text-zinc-400 uppercase">
                      Client Philosophy Quote
                    </label>
                    <input
                      type="text"
                      value={profileForm.aboutQuote}
                      onChange={(e) => setProfileForm({ ...profileForm, aboutQuote: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d11] border border-white/10 text-zinc-100 text-sm focus:border-[#C5A880] focus:outline-none"
                      placeholder="I don’t want your wedding photographs to simply show how your day looked. I want them to remind you of how it felt."
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#C5A880] hover:bg-[#d6b991] text-[#060709] font-mono font-semibold text-xs tracking-widest uppercase transition-all shadow-lg hover:shadow-[#C5A880]/20 flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    <span>Save Studio Profile</span>
                  </button>
                </div>
              </form>
            )}

            {/* ============================================================== */}
            {/* TAB 2: ALBUMS & STORIES (CREATE & DELETE ALBUMS) */}
            {/* ============================================================== */}
            {activeTab === 'albums' && (
              <div className="space-y-6">
                {/* Header & Create Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/5">
                  <div>
                    <h3 className="text-sm font-serif font-light text-zinc-100">
                      Curated Wedding Stories & Albums
                    </h3>
                    <p className="text-xs text-zinc-400">
                      Create complete new albums or delete existing ones from the portfolio
                    </p>
                  </div>

                  <button
                    onClick={() => setShowCreateAlbum(!showCreateAlbum)}
                    className="px-4 py-2.5 rounded-xl bg-[#C5A880] text-[#060709] font-mono font-semibold text-xs tracking-wider uppercase flex items-center gap-2 hover:bg-[#d4b58e] transition-colors"
                  >
                    {showCreateAlbum ? <X className="w-3.5 h-3.5" /> : <FolderPlus className="w-3.5 h-3.5" />}
                    <span>{showCreateAlbum ? 'Cancel' : 'Create New Album'}</span>
                  </button>
                </div>

                {/* Inline Form to Create Album */}
                {showCreateAlbum && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleCreateAlbum}
                    className="bg-[#13151b] p-5 sm:p-6 rounded-xl border border-[#C5A880]/30 space-y-4"
                  >
                    <h4 className="text-xs font-mono uppercase tracking-widest text-[#C5A880] flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>New Album Details</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[0.68rem] font-mono text-zinc-400 uppercase">
                          Couple Names / Title *
                        </label>
                        <input
                          type="text"
                          required
                          value={newAlbumForm.name}
                          onChange={(e) => setNewAlbumForm({ ...newAlbumForm, name: e.target.value })}
                          placeholder="Elena & Marcus"
                          className="w-full px-3 py-2 rounded-lg bg-[#0b0d11] border border-white/10 text-xs focus:border-[#C5A880] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[0.68rem] font-mono text-zinc-400 uppercase">
                          Subtitle / Celebration Style
                        </label>
                        <input
                          type="text"
                          value={newAlbumForm.subtitle}
                          onChange={(e) => setNewAlbumForm({ ...newAlbumForm, subtitle: e.target.value })}
                          placeholder="Casa Loma Editorial Nuptials"
                          className="w-full px-3 py-2 rounded-lg bg-[#0b0d11] border border-white/10 text-xs focus:border-[#C5A880] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[0.68rem] font-mono text-zinc-400 uppercase">
                          Category
                        </label>
                        <select
                          value={newAlbumForm.category}
                          onChange={(e) =>
                            setNewAlbumForm({
                              ...newAlbumForm,
                              category: e.target.value as AlbumFolder['category'],
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg bg-[#0b0d11] border border-white/10 text-xs focus:border-[#C5A880] focus:outline-none text-zinc-200"
                        >
                          <option value="english-wedding">English Wedding</option>
                          <option value="asian-wedding">Asian Wedding</option>
                          <option value="civil-wedding">Civil Wedding</option>
                          <option value="elopement">Elopement</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[0.68rem] font-mono text-zinc-400 uppercase">
                          Location
                        </label>
                        <input
                          type="text"
                          value={newAlbumForm.location}
                          onChange={(e) => setNewAlbumForm({ ...newAlbumForm, location: e.target.value })}
                          placeholder="Toronto, Ontario"
                          className="w-full px-3 py-2 rounded-lg bg-[#0b0d11] border border-white/10 text-xs focus:border-[#C5A880] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[0.68rem] font-mono text-zinc-400 uppercase">
                          Date / Season
                        </label>
                        <input
                          type="text"
                          value={newAlbumForm.date}
                          onChange={(e) => setNewAlbumForm({ ...newAlbumForm, date: e.target.value })}
                          placeholder="September 2026"
                          className="w-full px-3 py-2 rounded-lg bg-[#0b0d11] border border-white/10 text-xs focus:border-[#C5A880] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[0.68rem] font-mono text-zinc-400 uppercase">
                        Cover Image URL (Optional - will use first uploaded photo if empty)
                      </label>
                      <input
                        type="url"
                        value={newAlbumForm.coverImage}
                        onChange={(e) => setNewAlbumForm({ ...newAlbumForm, coverImage: e.target.value })}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full px-3 py-2 rounded-lg bg-[#0b0d11] border border-white/10 text-xs focus:border-[#C5A880] focus:outline-none"
                      />
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-lg bg-[#C5A880] hover:bg-[#d6b991] text-[#060709] font-mono font-semibold text-xs tracking-wider uppercase flex items-center gap-2"
                      >
                        <Check className="w-4 h-4" />
                        <span>Publish Album</span>
                      </button>
                    </div>
                  </motion.form>
                )}

                {/* Existing Albums List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {folders.map((folder) => {
                    const albumPhotoCount = photos.filter((p) => p.folderId === folder.id).length;
                    return (
                      <div
                        key={folder.id}
                        className="bg-[#13151b] rounded-xl border border-white/5 overflow-hidden flex flex-col justify-between hover:border-white/15 transition-colors group"
                      >
                        <div className="flex gap-4 p-4">
                          {/* Album Thumbnail */}
                          <div className="w-24 h-28 rounded-lg overflow-hidden bg-zinc-900 shrink-0 relative">
                            <img
                              src={folder.coverImage}
                              alt={folder.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-[0.55rem] font-mono text-zinc-300 uppercase">
                              {albumPhotoCount} pics
                            </span>
                          </div>

                          {/* Album Details */}
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[0.6rem] font-mono uppercase tracking-widest text-[#C5A880]">
                                {folder.category}
                              </span>
                              <span className="text-zinc-600">•</span>
                              <span className="text-[0.6rem] font-mono text-zinc-400">
                                {folder.date || folder.year}
                              </span>
                            </div>

                            <h4 className="text-base font-serif font-light text-zinc-100 truncate">
                              {folder.name}
                            </h4>

                            <p className="text-xs text-zinc-400 font-serif italic truncate">
                              {folder.subtitle || folder.location}
                            </p>

                            <p className="text-[0.68rem] text-zinc-500 truncate pt-1">
                              📍 {folder.location}
                            </p>
                          </div>
                        </div>

                        {/* Card Actions */}
                        <div className="flex items-center justify-between px-4 py-2.5 bg-[#0e1015] border-t border-white/5 text-xs font-mono">
                          <button
                            onClick={() => {
                              setSelectedUploadAlbumId(folder.id);
                              setFilterAlbumId(folder.id);
                              setActiveTab('photos');
                            }}
                            className="text-[#C5A880] hover:text-[#e4caa5] flex items-center gap-1 text-[0.65rem] uppercase tracking-wider"
                          >
                            <span>Add / View Photos</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>

                          <button
                            type="button"
                            onClick={() => promptDeleteAlbum(folder)}
                            className="text-zinc-500 hover:text-rose-400 flex items-center gap-1.5 text-[0.65rem] uppercase tracking-wider transition-colors px-2.5 py-1.5 rounded hover:bg-rose-950/30 cursor-pointer"
                            title="Delete this entire album"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete Album</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 3: UPLOAD & MANAGE PHOTOS */}
            {/* ============================================================== */}
            {activeTab === 'photos' && (
              <div className="space-y-8">
                {/* Section A: Upload & Compression Zone */}
                <div className="bg-[#13151b] p-5 sm:p-6 rounded-xl border border-white/10 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-xs font-mono uppercase tracking-widest text-[#C5A880] flex items-center gap-2">
                        <HardDrive className="w-3.5 h-3.5" />
                        <span>Client-Side Compressed Image Uploader</span>
                      </h3>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        High-resolution files are automatically compressed on-device into web-optimized WebP
                      </p>
                    </div>

                    <div className="text-[0.65rem] font-mono px-2.5 py-1 rounded-full bg-emerald-950/40 border border-emerald-700/40 text-emerald-400 self-start sm:self-auto">
                      ⚡ Auto-Compress Enabled
                    </div>
                  </div>

                  {/* Destination & Category Selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1">
                      <label className="text-[0.68rem] font-mono text-zinc-400 uppercase">
                        Assign to Album / Collection
                      </label>
                      <select
                        value={selectedUploadAlbumId}
                        onChange={(e) => setSelectedUploadAlbumId(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-[#0b0d11] border border-white/10 text-xs focus:border-[#C5A880] focus:outline-none text-zinc-200"
                      >
                        <option value="">General Archive (No Specific Album)</option>
                        {folders.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name} ({f.location})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[0.68rem] font-mono text-zinc-400 uppercase">
                        Category Tag
                      </label>
                      <select
                        value={uploadCategory}
                        onChange={(e) => setUploadCategory(e.target.value as PhotoItem['category'])}
                        className="w-full px-3 py-2 rounded-lg bg-[#0b0d11] border border-white/10 text-xs focus:border-[#C5A880] focus:outline-none text-zinc-200"
                      >
                        <option value="english-wedding">English Wedding</option>
                        <option value="asian-wedding">Asian Wedding</option>
                        <option value="civil-wedding">Civil Wedding</option>
                        <option value="elopement">Elopement</option>
                      </select>
                    </div>
                  </div>

                  {/* Drag & Drop / File Input Clickable Zone */}
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-2 border-2 border-dashed border-white/15 hover:border-[#C5A880]/60 rounded-xl p-6 sm:p-8 text-center cursor-pointer transition-colors bg-[#0e1015]/60 hover:bg-[#151821]/60 flex flex-col items-center justify-center space-y-2 group"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFilesSelected}
                      className="hidden"
                    />

                    <div className="w-12 h-12 rounded-full bg-[#C5A880]/10 flex items-center justify-center text-[#C5A880] group-hover:scale-110 transition-transform">
                      <Upload className="w-5 h-5" />
                    </div>

                    <div>
                      <p className="text-sm font-sans font-medium text-zinc-200">
                        Click to select images or drag and drop here
                      </p>
                      <p className="text-[0.7rem] text-zinc-500 font-mono mt-1">
                        Supports JPEG, PNG, WebP • Auto-resizes to max 1920px & slashes storage space by up to 95%
                      </p>
                    </div>
                  </div>

                  {/* Compressing in-flight indicator */}
                  {isCompressing && (
                    <div className="space-y-2 p-4 rounded-lg bg-zinc-900/80 border border-white/5">
                      <div className="flex justify-between text-xs font-mono text-zinc-300">
                        <span>Compressing images...</span>
                        <span>{compressionProgress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#C5A880] transition-all duration-200"
                          style={{ width: `${compressionProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Staged Compressed Images Preview Queue */}
                  {compressedQueue.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                          <Check className="w-3.5 h-3.5" />
                          <span>
                            {compressedQueue.length} Ready to Add (Compressed)
                          </span>
                        </h4>

                        <button
                          onClick={handleAddCompressedPhotos}
                          className="px-4 py-2 rounded-lg bg-[#C5A880] hover:bg-[#d6b991] text-[#060709] font-mono font-semibold text-xs tracking-wider uppercase flex items-center gap-2 transition-all shadow-md"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Confirm & Add to Portfolio</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-64 overflow-y-auto p-2 bg-[#0a0c10] rounded-lg border border-white/5">
                        {compressedQueue.map((item, idx) => (
                          <div
                            key={item.id}
                            className="relative group rounded-lg overflow-hidden border border-white/10 bg-zinc-900"
                          >
                            <img
                              src={item.dataUrl}
                              alt={item.fileName}
                              className="w-full h-28 object-cover"
                            />
                            <div className="p-1.5 text-[0.62rem] font-mono bg-[#12141a] text-zinc-300 space-y-0.5">
                              <p className="truncate font-semibold">{item.fileName}</p>
                              <div className="flex justify-between text-[0.55rem] text-emerald-400">
                                <span>{formatBytes(item.compressedSizeBytes)}</span>
                                <span>-{item.reductionPercentage}%</span>
                              </div>
                            </div>

                            <button
                              onClick={() => handleRemoveFromQueue(idx)}
                              className="absolute top-1 right-1 p-1 rounded-full bg-black/70 text-rose-400 hover:bg-rose-900/80 transition-colors"
                              title="Discard"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Section B: Existing Photos Grid & Deletion */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-serif font-light text-zinc-100">
                        Manage & Delete Images ({filteredPhotos.length})
                      </h3>
                      <p className="text-xs text-zinc-400">
                        Browse, filter, and remove individual or bulk photographs
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {/* Filter by Album */}
                      <select
                        value={filterAlbumId}
                        onChange={(e) => setFilterAlbumId(e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-[#13151b] border border-white/10 text-xs font-mono text-zinc-300 focus:border-[#C5A880] focus:outline-none"
                      >
                        <option value="all">All Albums ({photos.length})</option>
                        {folders.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name}
                          </option>
                        ))}
                      </select>

                      {/* Bulk delete action */}
                      {selectedPhotoIds.length > 0 && (
                        <button
                          type="button"
                          onClick={promptDeleteSelectedPhotos}
                          className="px-3 py-1.5 rounded-lg bg-rose-950/60 border border-rose-800/60 text-rose-300 hover:bg-rose-900/80 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Delete Selected ({selectedPhotoIds.length})</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Photo Thumbnails Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {filteredPhotos.map((photo) => {
                      const isSelected = selectedPhotoIds.includes(photo.id);
                      return (
                        <div
                          key={photo.id}
                          className={`group relative rounded-lg overflow-hidden border transition-all ${
                            isSelected
                              ? 'border-[#C5A880] ring-2 ring-[#C5A880]/30'
                              : 'border-white/10 hover:border-white/20'
                          } bg-[#13151b]`}
                        >
                          <div className="aspect-[3/4] relative bg-zinc-900">
                            <img
                              src={photo.url}
                              alt={photo.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />

                            {/* Select checkbox */}
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedPhotoIds((prev) =>
                                  isSelected ? prev.filter((id) => id !== photo.id) : [...prev, photo.id]
                                );
                              }}
                              className={`absolute top-2 left-2 w-5 h-5 rounded flex items-center justify-center transition-colors ${
                                isSelected
                                  ? 'bg-[#C5A880] text-black'
                                  : 'bg-black/60 text-white/60 hover:bg-black/80'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                            </button>

                            {/* Delete single button on photo thumbnail */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                promptDeletePhoto(photo);
                              }}
                              className="absolute top-2 right-2 p-1.5 rounded bg-black/75 hover:bg-rose-900 text-zinc-300 hover:text-white transition-colors opacity-100 sm:opacity-0 sm:group-hover:opacity-100 z-10 cursor-pointer"
                              title="Delete photograph"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="p-2 space-y-0.5 text-[0.62rem] font-mono">
                            <p className="truncate text-zinc-200 font-sans">{photo.title}</p>
                            <div className="flex items-center justify-between">
                              <p className="text-[#C5A880] truncate text-[0.55rem] uppercase">
                                {photo.folderName || photo.category}
                              </p>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  promptDeletePhoto(photo);
                                }}
                                className="text-zinc-500 hover:text-rose-400 p-0.5 rounded hover:bg-rose-950/30 transition-colors cursor-pointer"
                                title="Delete photograph"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                    {filteredPhotos.length === 0 && (
                    <div className="py-12 text-center text-zinc-500 font-mono text-xs">
                      No photographs found matching current filters.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Footer Information */}
          <div className="px-6 py-3 border-t border-white/10 bg-[#0f1116] flex items-center justify-between text-[0.65rem] font-mono text-zinc-400">
            <div className="flex items-center gap-3">
              <span>{folders.length} Albums</span>
              <span>•</span>
              <span>{photos.length} Archived Photographs</span>
            </div>

            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg border border-white/10 hover:border-white/30 text-zinc-300 hover:text-white transition-colors"
            >
              Done & Close
            </button>
          </div>
        </motion.div>

        {/* ============================================================== */}
        {/* IN-APP CONFIRMATION MODAL (Prevents browser iframe alert blocks) */}
        {/* ============================================================== */}
        <AnimatePresence>
          {deleteConfirm && (
            <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 10 }}
                transition={{ duration: 0.2 }}
                className="w-full max-w-md bg-[#14161f] border border-rose-500/30 rounded-2xl shadow-2xl p-6 text-zinc-100 space-y-5 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-serif font-medium text-white">
                      {deleteConfirm.type === 'album' && 'Delete Album & Collection'}
                      {deleteConfirm.type === 'photo' && 'Delete Photograph'}
                      {deleteConfirm.type === 'bulk-photos' && 'Delete Multiple Photographs'}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {deleteConfirm.type === 'album' &&
                        `Are you sure you want to permanently delete "${deleteConfirm.name}"?`}
                      {deleteConfirm.type === 'photo' &&
                        `Are you sure you want to permanently delete this photo from your portfolio?`}
                      {deleteConfirm.type === 'bulk-photos' &&
                        `Are you sure you want to permanently delete ${deleteConfirm.count} selected photographs?`}
                    </p>
                  </div>
                </div>

                {/* Thumbnail Preview Card if available */}
                {deleteConfirm.previewUrl && (
                  <div className="flex items-center gap-3 p-2.5 rounded-xl bg-black/40 border border-white/5">
                    <img
                      src={deleteConfirm.previewUrl}
                      alt=""
                      className="w-12 h-14 object-cover rounded-lg bg-zinc-900 shrink-0"
                    />
                    <div className="min-w-0 flex-1 text-xs">
                      <p className="text-zinc-200 font-medium truncate">{deleteConfirm.name}</p>
                      {deleteConfirm.type === 'album' && (
                        <p className="text-zinc-400 text-[0.7rem] font-mono mt-0.5">
                          Contains {deleteConfirm.count} photo(s)
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Option for Album: Cascade delete photos or unlink */}
                {deleteConfirm.type === 'album' && (deleteConfirm.count ?? 0) > 0 && (
                  <label className="flex items-start gap-3 p-3 rounded-xl bg-rose-950/20 border border-rose-900/40 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={deletePhotosWithAlbum}
                      onChange={(e) => setDeletePhotosWithAlbum(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-rose-600/50 text-rose-600 focus:ring-rose-500 bg-black/60"
                    />
                    <div className="text-xs">
                      <span className="font-medium text-rose-200">
                        Also delete the {deleteConfirm.count} photograph(s) inside this album
                      </span>
                      <p className="text-[0.68rem] text-zinc-400 mt-0.5">
                        If unchecked, photographs will be preserved in your unassigned portfolio archive.
                      </p>
                    </div>
                  </label>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => setDeleteConfirm(null)}
                    className="px-4 py-2 rounded-xl text-xs font-mono tracking-wider uppercase border border-white/10 text-zinc-300 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={handleExecuteDelete}
                    className="px-5 py-2 rounded-xl text-xs font-mono font-semibold tracking-wider uppercase bg-rose-600 hover:bg-rose-500 text-white transition-colors shadow-lg shadow-rose-900/30 flex items-center gap-2 cursor-pointer"
                  >
                    {isDeleting ? (
                      <span>Deleting...</span>
                    ) : (
                      <>
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Confirm Delete</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </AnimatePresence>
  );
}

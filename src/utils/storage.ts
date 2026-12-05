import { ThemeConfig, AlbumFolder, PhotoItem } from '../types';

const DB_NAME = 'KnotCollectiveStudioDB';
const DB_VERSION = 1;
const STORE_NAME = 'studio_store';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is not supported in this environment'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      reject(request.error || new Error('Failed to open IndexedDB'));
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
  });
}

async function getFromStore<T>(key: string): Promise<T | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve) => {
      const transaction = db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(key);

      request.onsuccess = () => {
        resolve((request.result as T) || null);
      };

      request.onerror = () => {
        resolve(null);
      };
    });
  } catch {
    // Fallback to localStorage for simple strings if IndexedDB fails
    try {
      const fallback = localStorage.getItem(`knot_${key}`);
      return fallback ? (JSON.parse(fallback) as T) : null;
    } catch {
      return null;
    }
  }
}

async function setToStore<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put(value, key);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch {
    // Fallback to localStorage if possible (small payloads)
    try {
      localStorage.setItem(`knot_${key}`, JSON.stringify(value));
    } catch {
      // ignore storage quota errors
    }
  }
}

// Config Storage
export async function loadStoredConfig(): Promise<ThemeConfig | null> {
  return getFromStore<ThemeConfig>('config');
}

export async function saveStoredConfig(config: ThemeConfig): Promise<void> {
  return setToStore('config', config);
}

// Albums / Folders Storage
export async function loadStoredFolders(): Promise<AlbumFolder[] | null> {
  return getFromStore<AlbumFolder[]>('portfolio_folders_v6');
}

export async function saveStoredFolders(folders: AlbumFolder[]): Promise<void> {
  return setToStore('portfolio_folders_v6', folders);
}

// Photos Storage
export async function loadStoredPhotos(): Promise<PhotoItem[] | null> {
  return getFromStore<PhotoItem[]>('portfolio_photos_v6');
}

export async function saveStoredPhotos(photos: PhotoItem[]): Promise<void> {
  return setToStore('portfolio_photos_v6', photos);
}

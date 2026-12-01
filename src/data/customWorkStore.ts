import { useState, useEffect, useCallback } from 'react';
import type { PortfolioMediaItem, WorkCategory } from '../types';
import {
  discoveredPhotoEntries,
  discoveredVideoEntries,
  discoveredGraphicEntries,
} from './assetLoader';

export const AUTHORIZED_STUDIO_EMAIL = 'hello@kidus.com';

const AUTH_STORAGE_KEY = 'kidus_studio_auth_email';
const PORTFOLIO_EVENT = 'kidus-portfolio-updated';

const DB_NAME = 'kidus_portfolio_db';
const DB_VERSION = 1;
const STORE_NAME = 'media_items';

interface StoredMediaRecord {
  id: string;
  category: WorkCategory;
  title: string;
  filename: string;
  blob: Blob;
  createdAt: number;
}

export function isAuthorizedEmail(email: string): boolean {
  return email.trim().toLowerCase() === AUTHORIZED_STUDIO_EMAIL.toLowerCase();
}

export function getAuthenticatedStudioEmail(): string | null {
  if (typeof window === 'undefined') return null;
  const saved = window.sessionStorage.getItem(AUTH_STORAGE_KEY);
  return saved && isAuthorizedEmail(saved) ? saved : null;
}

export function authenticateStudioEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  if (!isAuthorizedEmail(normalized)) return false;
  if (typeof window !== 'undefined') {
    window.sessionStorage.setItem(AUTH_STORAGE_KEY, normalized);
  }
  return true;
}

export function signOutStudio(): void {
  if (typeof window !== 'undefined') {
    window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
  }
}

function openMediaDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open database'));
  });
}

async function getAllStoredRecords(): Promise<StoredMediaRecord[]> {
  try {
    const db = await openMediaDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = (req.result as StoredMediaRecord[]) || [];
        rows.sort((a, b) => b.createdAt - a.createdAt);
        resolve(rows);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function putStoredRecord(record: StoredMediaRecord): Promise<void> {
  const db = await openMediaDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(record);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function deleteCustomMediaItem(id: string): Promise<void> {
  const db = await openMediaDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
  window.dispatchEvent(new Event(PORTFOLIO_EVENT));
}

function cleanTitleFromFilename(filename: string): string {
  return filename
    .replace(/\.[^/.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function addPortfolioMediaItem(params: {
  category: WorkCategory;
  file: File;
  title?: string;
}): Promise<{ storage: 'disk' | 'indexeddb'; id: string }> {
  const { category, file, title } = params;
  const resolvedTitle = title?.trim() || cleanTitleFromFilename(file.name) || 'Untitled';
  const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  // In local Vite dev mode, save straight into src/assets/{photo|video|graphics}
  try {
    const response = await fetch('/api/save-asset', {
      method: 'POST',
      headers: {
        'x-category': category,
        'x-filename': encodeURIComponent(file.name),
      },
      body: file,
    });

    const contentType = response.headers.get('content-type') || '';
    if (response.ok && contentType.includes('application/json')) {
      const payload = (await response.json()) as { ok?: boolean };
      if (payload.ok) {
        return { storage: 'disk', id };
      }
    }
  } catch {
    // Fall back to IndexedDB in static / preview environments
  }

  const record: StoredMediaRecord = {
    id,
    category,
    title: resolvedTitle,
    filename: file.name,
    blob: file,
    createdAt: Date.now(),
  };

  await putStoredRecord(record);
  window.dispatchEvent(new Event(PORTFOLIO_EVENT));
  return { storage: 'indexeddb', id };
}

// Keep object URLs cached across renders for IndexedDB blobs
const blobUrlCache = new Map<string, string>();

function getCachedBlobUrl(id: string, blob: Blob): string {
  const existing = blobUrlCache.get(id);
  if (existing) return existing;
  const created = URL.createObjectURL(blob);
  blobUrlCache.set(id, created);
  return created;
}

export function usePortfolioMedia() {
  const [customItems, setCustomItems] = useState<PortfolioMediaItem[]>([]);

  const loadCustomItems = useCallback(async () => {
    const records = await getAllStoredRecords();
    const mapped: PortfolioMediaItem[] = records.map((rec) => ({
      id: rec.id,
      category: rec.category,
      title: rec.title,
      src: getCachedBlobUrl(rec.id, rec.blob),
      isCustom: true,
      createdAt: rec.createdAt,
    }));
    setCustomItems(mapped);
  }, []);

  useEffect(() => {
    let active = true;
    const sync = async () => {
      const records = await getAllStoredRecords();
      if (!active) return;
      const mapped: PortfolioMediaItem[] = records.map((rec) => ({
        id: rec.id,
        category: rec.category,
        title: rec.title,
        src: getCachedBlobUrl(rec.id, rec.blob),
        isCustom: true,
        createdAt: rec.createdAt,
      }));
      setCustomItems(mapped);
    };

    void sync();

    const handleUpdate = () => {
      void sync();
    };
    window.addEventListener(PORTFOLIO_EVENT, handleUpdate);
    return () => {
      active = false;
      window.removeEventListener(PORTFOLIO_EVENT, handleUpdate);
    };
  }, []);

  const basePhotos: PortfolioMediaItem[] = discoveredPhotoEntries.map((entry, idx) => ({
    id: `photo-${idx}-${entry.filename}`,
    category: 'photo',
    src: entry.url,
    title: cleanTitleFromFilename(entry.filename),
  }));

  const baseVideos: PortfolioMediaItem[] = discoveredVideoEntries.map((entry, idx) => ({
    id: `video-${idx}-${entry.filename}`,
    category: 'video',
    src: entry.url,
    title: cleanTitleFromFilename(entry.filename),
  }));

  const baseGraphics: PortfolioMediaItem[] = discoveredGraphicEntries.map((entry, idx) => ({
    id: `graphic-${idx}-${entry.filename}`,
    category: 'graphic-design',
    src: entry.url,
    title: cleanTitleFromFilename(entry.filename),
  }));

  const photos = [
    ...customItems.filter((item) => item.category === 'photo'),
    ...basePhotos,
  ];
  const videos = [
    ...customItems.filter((item) => item.category === 'video'),
    ...baseVideos,
  ];
  const graphics = [
    ...customItems.filter((item) => item.category === 'graphic-design'),
    ...baseGraphics,
  ];

  return {
    photos,
    videos,
    graphics,
    customItems,
    refresh: loadCustomItems,
  };
}

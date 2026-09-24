/**
 * High-performance client-side image compressor for wedding photography portfolio
 * Resizes large high-res camera files down to web-optimized dimensions (max 1920px)
 * and compresses using modern WebP (or high-efficiency JPEG fallback).
 */

export interface CompressedImageResult {
  id: string;
  dataUrl: string;
  fileName: string;
  originalSizeBytes: number;
  compressedSizeBytes: number;
  width: number;
  height: number;
  orientation: 'portrait' | 'landscape';
  aspectRatio: string;
  reductionPercentage: number;
}

export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export async function compressImageFile(
  file: File,
  maxDimension = 1920,
  quality = 0.82
): Promise<CompressedImageResult> {
  return new Promise((resolve, reject) => {
    const originalSizeBytes = file.size;
    const reader = new FileReader();

    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = (e) => {
      const src = e.target?.result as string;
      const img = new Image();

      img.onerror = () => reject(new Error('Failed to load image for compression'));
      img.onload = () => {
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;

        // Calculate proportional scale factor
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          reject(new Error('Canvas context could not be created'));
          return;
        }

        // High quality smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Try WebP first for optimal byte-size reduction
        let compressedDataUrl = '';
        try {
          compressedDataUrl = canvas.toDataURL('image/webp', quality);
        } catch {
          // Fallback to JPEG if WebP isn't supported
          compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        // If for some reason toDataURL didn't yield webp, fallback
        if (!compressedDataUrl.startsWith('data:image/webp') && !compressedDataUrl.startsWith('data:image/jpeg')) {
          compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        // Calculate approximate byte size from base64 string
        const base64Length = compressedDataUrl.length - (compressedDataUrl.indexOf(',') + 1);
        const compressedSizeBytes = Math.round((base64Length * 3) / 4);

        const reduction = originalSizeBytes > 0
          ? Math.max(0, Math.round(((originalSizeBytes - compressedSizeBytes) / originalSizeBytes) * 100))
          : 0;

        const orientation: 'portrait' | 'landscape' = height > width ? 'portrait' : 'landscape';
        const aspectRatio = orientation === 'portrait' ? '2/3' : '3/2';

        const id = 'custom-photo-' + Date.now() + '-' + Math.random().toString(36).substring(2, 8);

        resolve({
          id,
          dataUrl: compressedDataUrl,
          fileName: file.name,
          originalSizeBytes,
          compressedSizeBytes,
          width,
          height,
          orientation,
          aspectRatio,
          reductionPercentage: reduction,
        });
      };

      img.src = src;
    };

    reader.readAsDataURL(file);
  });
}

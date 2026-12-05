/**
 * Cloudinary Fast-Loading Image Optimization Helpers
 * Injects automatic modern format (AVIF/WebP via f_auto), smart compression (q_auto),
 * responsive width capping (w_*, c_limit), and ultra-lightweight blur placeholders.
 */

const CLOUDINARY_UPLOAD_MARKER = '/image/upload/';

export function isCloudinaryUrl(url: string): boolean {
  return typeof url === 'string' && url.includes('res.cloudinary.com') && url.includes(CLOUDINARY_UPLOAD_MARKER);
}

/**
 * Strips any existing transformation segment between /image/upload/ and the version/public_id
 * and replaces it with the requested Cloudinary transformation string.
 */
function applyCloudinaryTransform(url: string, transform: string): string {
  if (!isCloudinaryUrl(url)) return url;

  const markerIdx = url.indexOf(CLOUDINARY_UPLOAD_MARKER);
  const prefix = url.slice(0, markerIdx + CLOUDINARY_UPLOAD_MARKER.length);
  let rest = url.slice(markerIdx + CLOUDINARY_UPLOAD_MARKER.length);

  // If the first path segment is an existing transformation (contains '_' or ',' and is not a version like v12345), strip it
  const firstSlash = rest.indexOf('/');
  if (firstSlash !== -1) {
    const firstSegment = rest.slice(0, firstSlash);
    const isVersion = /^v\d+$/.test(firstSegment);
    if (!isVersion && (firstSegment.includes(',') || /^[a-z]{1,2}_/.test(firstSegment))) {
      rest = rest.slice(firstSlash + 1);
    }
  }

  return `${prefix}${transform}/${rest}`;
}

/**
 * Returns an optimized Cloudinary image URL capped at the specified width
 * using AVIF/WebP auto-format and adaptive quality.
 */
export function getOptimizedImageUrl(url: string, width = 900, quality: 'eco' | 'good' = 'good'): string {
  if (!isCloudinaryUrl(url)) return url;
  return applyCloudinaryTransform(url, `f_auto,q_auto:${quality},w_${width},c_limit`);
}

/**
 * Returns a responsive srcSet string for Cloudinary images so mobile, tablet,
 * and desktop devices download the smallest crisp asset needed.
 */
export function getResponsiveSrcSet(url: string, widths: number[] = [480, 768, 1080, 1440]): string | undefined {
  if (!isCloudinaryUrl(url)) return undefined;
  return widths
    .map((w) => `${applyCloudinaryTransform(url, `f_auto,q_auto:good,w_${w},c_limit`)} ${w}w`)
    .join(', ');
}

/**
 * Returns a tiny (<1KB) blurred preview URL for instant visual feedback while loading.
 */
export function getBlurPlaceholderUrl(url: string): string | undefined {
  if (!isCloudinaryUrl(url)) return undefined;
  return applyCloudinaryTransform(url, 'f_auto,q_20,w_32,e_blur:300,c_limit');
}

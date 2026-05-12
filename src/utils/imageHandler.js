// Fallback image for failed loads
const FALLBACK_IMAGE = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect width="200" height="200" fill="%23e9ecef"/%3E%3Ctext x="50%25" y="50%25" font-size="16" fill="%236c757d" text-anchor="middle" dy=".3em"%3EImage Failed to Load%3C/text%3E%3C/svg%3E';

export const handleImageError = (e) => {
  e.target.src = FALLBACK_IMAGE;
  e.target.style.opacity = '0.7';
};

export const getImageSrcWithFallback = (src) => src || FALLBACK_IMAGE;

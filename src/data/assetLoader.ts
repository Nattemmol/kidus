/**
 * Asset Loader & Auto-Discovery
 *
 * Automatically discovers all photos, videos, graphics, logo, portrait, and
 * about-me introductory video dropped into `src/assets/...`.
 */

// Dynamically discover all images in src/assets/photo
const photoGlob = import.meta.glob<{ default: string }>(
  '/src/assets/photo/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
  { eager: true }
);

// Dynamically discover all videos in src/assets/video
const videoGlob = import.meta.glob<{ default: string }>(
  '/src/assets/video/*.{mp4,webm,mov,MP4,WEBM,MOV}',
  { eager: true }
);

// Dynamically discover all graphics in src/assets/graphics
const graphicsGlob = import.meta.glob<{ default: string }>(
  '/src/assets/graphics/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG}',
  { eager: true }
);

// Dynamically discover logo and portraits in src/assets/me
const meGlob = import.meta.glob<{ default: string }>(
  '/src/assets/me/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG}',
  { eager: true }
);

// Dynamically discover introductory video in src/assets/about me
const aboutMeVideoGlob = import.meta.glob<{ default: string }>(
  '/src/assets/about me/*.{mp4,webm,mov,MP4,WEBM,MOV}',
  { eager: true }
);

export interface DiscoveredAssetEntry {
  path: string;
  filename: string;
  url: string;
}

const toEntries = (globMap: Record<string, { default: string }>): DiscoveredAssetEntry[] =>
  Object.entries(globMap).map(([path, mod]) => {
    const filename = path.split('/').pop() || path;
    return {
      path,
      filename,
      url: mod.default,
    };
  });

const allPhotoEntries = toEntries(photoGlob);
const isPosterFile = (entry: DiscoveredAssetEntry) =>
  entry.filename.toLowerCase().includes('poster');

export const discoveredPhotoEntries: DiscoveredAssetEntry[] = allPhotoEntries.filter(
  (e) => !isPosterFile(e)
);
export const discoveredPosterPhotoEntries: DiscoveredAssetEntry[] =
  allPhotoEntries.filter(isPosterFile);

export const discoveredVideoEntries: DiscoveredAssetEntry[] = toEntries(videoGlob);

export const discoveredGraphicEntries: DiscoveredAssetEntry[] = [
  ...toEntries(graphicsGlob),
  ...discoveredPosterPhotoEntries,
];

const meEntries = toEntries(meGlob);
const isLogoFile = (entry: DiscoveredAssetEntry) => {
  const lower = entry.filename.toLowerCase();
  return lower.includes('logo') || lower.includes('mark-creatives');
};

export const discoveredLogos: string[] = meEntries
  .filter(isLogoFile)
  .map((e) => e.url);

export const discoveredPortraits: string[] = meEntries
  .filter((e) => !isLogoFile(e))
  .map((e) => e.url);

const aboutMeVideoEntries = toEntries(aboutMeVideoGlob);
export const aboutMeIntroVideo: string =
  aboutMeVideoEntries.length > 0 ? aboutMeVideoEntries[0].url : '';

// Helper URL lists
export const discoveredPhotos: string[] = discoveredPhotoEntries.map((e) => e.url);
export const discoveredVideos: string[] = discoveredVideoEntries.map((e) => e.url);
export const discoveredGraphics: string[] = discoveredGraphicEntries.map((e) => e.url);

// Primary creator logo & portrait
export const primaryLogo: string =
  discoveredLogos.length > 0 ? discoveredLogos[0] : '/favicon.svg';

export const primaryPortrait: string =
  discoveredPortraits.length > 0 ? discoveredPortraits[0] : '/assets/me/portrait.png';

/**
 * Robust asset lookup helpers by filename / keyword
 */
export const findVideo = (keyword: string): string => {
  const normalized = keyword.toLowerCase();
  const match = discoveredVideoEntries.find(
    (v) =>
      v.filename.toLowerCase().includes(normalized) ||
      v.url.toLowerCase().includes(normalized)
  );
  return match?.url || discoveredVideos[0] || '/assets/video/reel-vertical.mp4';
};

export const findPhoto = (keyword: string): string => {
  const normalized = keyword.toLowerCase();
  const match = allPhotoEntries.find(
    (p) =>
      p.filename.toLowerCase().includes(normalized) ||
      p.url.toLowerCase().includes(normalized)
  );
  return match?.url || discoveredPhotos[0] || '/assets/photo/BS9A0414 copy.jpg';
};

export const findGraphic = (keyword: string): string => {
  const normalized = keyword.toLowerCase();
  const match = discoveredGraphicEntries.find(
    (g) =>
      g.filename.toLowerCase().includes(normalized) ||
      g.url.toLowerCase().includes(normalized)
  );
  if (match) return match.url;
  return normalized.includes('zemen')
    ? '/assets/graphics/zemen-poster.jpg'
    : '/assets/graphics/hagere-poster.jpg';
};

// Fallback direct URLs resolved via Vite asset discovery
export const publicAssets = {
  me: {
    logo: primaryLogo,
    portrait: primaryPortrait,
    original: primaryPortrait,
  },
  aboutMe: {
    introVideo: aboutMeIntroVideo,
  },
  graphics: {
    zemen: findGraphic('zemen'),
    hagere: findGraphic('hagere'),
  },
  video: {
    reelVertical: findVideo('2365'),
    film1: findVideo('143158'),
    film2: findVideo('150144'),
  },
  photos: discoveredPhotos,
};

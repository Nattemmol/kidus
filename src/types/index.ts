export type ProjectCategory = 'cinematography' | 'video-editing' | 'graphic-design';

export type WorkCategory = 'photo' | 'video' | 'graphic-design';

export interface PortfolioMediaItem {
  id: string;
  category: WorkCategory;
  src: string;
  title: string;
  isCustom?: boolean;
  createdAt?: number;
}

export interface ProjectMedia {
  type: 'image' | 'video';
  src: string;
  alt: string;
  caption?: string;
  aspectRatio?: 'landscape' | 'portrait' | 'square';
}

export interface DesignMockup {
  id: string;
  label: string;
  type: 'standalone' | 'print' | 'billboard' | 'digital';
  image: string;
  description: string;
}

export interface DesignDetails {
  colorPalette?: string[];
  typography?: string[];
  concept?: string;
  process?: string;
  mockups?: DesignMockup[];
}

export interface CameraSpecs {
  body?: string;
  lens?: string;
  aperture?: string;
  focalLength?: string;
  iso?: string;
  shutter?: string;
  colorScience?: string;
  lightingSetup?: string;
  sensor?: string;
}

export interface VideoSpecs {
  format?: '9:16 Vertical Reel' | '16:9 Cinema 4K' | '2.39:1 Anamorphic' | 'Commercial Cut' | string;
  duration?: string;
  fps?: string;
  software?: string[];
  colorGraded?: boolean;
  soundDesign?: boolean;
}

export interface SplitScreenComparison {
  rawImageOrVideo: string;
  gradedImageOrVideo: string;
  rawLabel?: string;
  gradedLabel?: string;
  description?: string;
}

export interface TimelineBreakdown {
  cutsCount?: number;
  bpm?: number;
  audioStems?: string[];
  colorLut?: string;
  workflowNotes?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  year?: string;
  client?: string;
  coverImage: string;
  thumbnail?: string;
  hoverPreviewUrl?: string; // Short video snippet or secondary preview
  roleTag: string; // e.g., "Director of Photography", "Lead Video Editor", "Brand & Key Art"
  description: string;
  creativeBrief?: string;
  role?: string;
  media?: ProjectMedia[];
  gallery?: ProjectMedia[];
  videoUrl?: string;
  videoPoster?: string;
  credits?: Record<string, string>;
  designDetails?: DesignDetails;
  cameraSpecs?: CameraSpecs;
  videoSpecs?: VideoSpecs;
  splitScreen?: SplitScreenComparison;
  timelineBreakdown?: TimelineBreakdown;
  featured?: boolean;
  displayOrder?: number;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
  icon: string;
  handle?: string;
}

export interface CreatorInfo {
  name: string;
  monogram: string;
  location: string;
  role: string;
  availability: string;
  email: string;
  phone: string;
  portrait: string;
  logo?: string;
  introVideo?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

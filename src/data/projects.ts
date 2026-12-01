import type { Project, SocialLink, CreatorInfo, NavItem, ProjectCategory } from '../types';
import {
  primaryPortrait,
  primaryLogo,
  aboutMeIntroVideo,
  findVideo,
  findPhoto,
  findGraphic,
} from './assetLoader';

// ─── CREATOR INFORMATION ──────────────────────────────────
export const creator: CreatorInfo = {
  name: 'KIDUS',
  monogram: 'K',
  location: 'Addis Ababa, Ethiopia',
  role: 'Cinematographer / Video Editor / Graphic Designer',
  availability: 'Available for Select Projects',
  email: 'hello@kidus.com',
  phone: '0904990197',
  portrait: primaryPortrait,
  logo: primaryLogo,
  introVideo: aboutMeIntroVideo,
};

// ─── NAVIGATION ───────────────────────────────────────────
export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/#disciplines' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

// ─── SOCIAL LINKS ─────────────────────────────────────────
export const socialLinks: SocialLink[] = [
  {
    platform: 'tiktok',
    label: 'TikTok',
    url: 'https://tiktok.com/@mark_creatives?_r=1&_t=ZS-9AgEBYBEPrR',
    icon: 'tiktok',
    handle: '@mark_creatives',
  },
  {
    platform: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/mark_creatives8?exln=Ym02ZHFheTR2N2gy',
    icon: 'instagram',
    handle: '@mark_creatives8',
  },
  {
    platform: 'telegram-channel',
    label: 'Follow My Telegram Channel',
    url: 'https://t.me/markcratives',
    icon: 'send',
    handle: 't.me/markcratives',
  },
  {
    platform: 'telegram-personal',
    label: 'Message Me on Telegram',
    url: 'https://t.me/Mark8873',
    icon: 'message-circle',
    handle: '@Mark8873',
  },
];

// ─── ENRICHED MULTIDISCIPLINARY PROJECTS ──────────────────
export const projects: Project[] = [
  // ═════════════════════════════════════════════════════════
  // ── 1. CINEMATOGRAPHY & CAMERA WORK (CAMERAMAN)
  // ═════════════════════════════════════════════════════════
  {
    id: 'cin-1',
    slug: 'cultural-chronicles-portraits',
    title: 'Cultural Chronicles & Traditional Regalia',
    category: 'cinematography',
    roleTag: 'Director of Photography',
    year: '2024',
    client: 'Editorial & Cultural Heritage',
    coverImage: findPhoto('BS9A0414'),
    hoverPreviewUrl: findVideo('Mark cinimaticmp4'),
    videoUrl: findVideo('Mark cinimaticmp4'),
    description:
      'An intimate photographic study in Addis Ababa exploring natural golden light, authentic human expression, and intricate Ethiopian cultural dress.',
    creativeBrief:
      'Capture dignified, high-texture portraits that celebrate generational pride with intentional cinematic composition, shallow depth of field, and filmic warmth.',
    role: 'Director of Photography & Camera Operator',
    featured: true,
    displayOrder: 1,
    cameraSpecs: {
      body: 'Sony FX3 Cinema Line',
      sensor: 'Full-Frame 35mm Exmor R CMOS (Dual Base ISO 800 / 12800)',
      lens: 'FE 35mm f/1.4 GM Prime',
      aperture: 'f/1.6',
      focalLength: '35mm',
      iso: 'ISO 400',
      shutter: '1/250s (180° Shutter Angle)',
      colorScience: 'S-Log3 • S-Gamut3.Cine • Custom 2383 Print Emulation',
      lightingSetup:
        'Key: Aputure 600d Pro through 8×8 Matthews diffusion frame • Fill: Natural ambient window bounce • Accent: Astera Titan tube edge light (3200K)',
    },
    gallery: [
      { type: 'image', src: findPhoto('BS9A0414'), alt: 'Cultural Portrait in Golden Light', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A0465'), alt: 'Traditional Dress Texture and Detail', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A0502'), alt: 'Environmental Portrait Study', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A0577'), alt: 'Dignified Human Expression', aspectRatio: 'landscape' },
      { type: 'image', src: findPhoto('BS9A0636'), alt: 'Close-Up Gaze and Textures', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A0656'), alt: 'Natural Backlight and Silhouettes', aspectRatio: 'portrait' },
    ],
  },
  {
    id: 'cin-2',
    slug: 'high-fashion-studio-editorial',
    title: 'High-Fashion & Studio Editorial',
    category: 'cinematography',
    roleTag: 'Lighting Director & DP',
    year: '2024',
    client: 'Studio Lookbook',
    coverImage: findPhoto('BS9A4185'),
    hoverPreviewUrl: findVideo('BS9A1541_1'),
    videoUrl: findVideo('BS9A1541_1'),
    description:
      'Dramatic studio portraits utilizing sharp rim lighting, sculptural shadows, and precise optical clarity to accentuate modern silhouettes.',
    creativeBrief:
      'Sculpt light around facial contours and fabrics to deliver high-contrast, magazine-ready editorial imagery.',
    role: 'Lighting Director & Still Photographer',
    featured: true,
    displayOrder: 2,
    cameraSpecs: {
      body: 'Full-Frame Studio Cinema Rig',
      sensor: '35mm Full-Frame High Sensitivity Sensor (15+ stops latitude)',
      lens: '85mm f/1.4 Art Prime Lens',
      aperture: 'f/2.0',
      focalLength: '85mm',
      iso: 'ISO 100',
      shutter: '1/160s',
      colorScience: 'High Key Studio Contrast • Kodak Tri-X Monochrome & Rec.709',
      lightingSetup:
        'Key: Broncolor Para 133 parabolic reflector with grid • Rim: 2× Nanlite Forza 500w stripboxes with eggcrates • Negative Fill: Solid black velvet flags camera left',
    },
    gallery: [
      { type: 'image', src: findPhoto('BS9A4185'), alt: 'Fashion Lookbook Stare', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A4139'), alt: 'Contour Lighting Study', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A4202'), alt: 'Editorial Profile Framing', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A4220'), alt: 'Dramatic Silhouette Angle', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A3877'), alt: 'Character & Lighting Moment', aspectRatio: 'portrait' },
    ],
  },
  {
    id: 'cin-3',
    slug: 'behind-the-lens-production',
    title: 'Behind the Lens: Filmmaking in Action',
    category: 'cinematography',
    roleTag: 'BTS Cinematographer',
    year: '2024',
    client: 'Set Documentation',
    coverImage: findPhoto('BS9A8236'),
    hoverPreviewUrl: findVideo('Hiba1'),
    videoUrl: findVideo('Hiba1'),
    description:
      'Raw, authentic on-set documentary photography capturing heavy cinema camera rigs, follow-focus operators, matte boxes, and the camaraderie of production.',
    creativeBrief:
      'Document the tactile physical craft of cinema gear on set under working production conditions.',
    role: 'BTS Cinematographer',
    featured: false,
    displayOrder: 3,
    cameraSpecs: {
      body: 'Cinema Rig Shoulder Mount System',
      sensor: 'Super 35 Dual-Gain Cinema Sensor',
      lens: 'FE 24-70mm f/2.8 GM Zoom',
      aperture: 'f/2.8',
      focalLength: '50mm',
      iso: 'ISO 1600',
      shutter: '1/50s (180° shutter)',
      colorScience: 'ACEScc Neutral Film Profile • Rec.709 Master Output',
      lightingSetup:
        'Available practical tungsten lighting + battery-powered handheld Quasar tubes for fast run-and-gun documentary coverage',
    },
    gallery: [
      { type: 'image', src: findPhoto('BS9A8236'), alt: 'Cinema Camera Rig Ready on Set', aspectRatio: 'landscape' },
      { type: 'image', src: findPhoto('BS9A8238'), alt: 'Director and Monitor Check', aspectRatio: 'landscape' },
      { type: 'image', src: findPhoto('BS9A8231'), alt: 'Focus Pulling & Rig Detail', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A8223'), alt: 'Set Atmosphere and Lights', aspectRatio: 'landscape' },
    ],
  },
  {
    id: 'cin-4',
    slug: 'cinematic-horizons-solitude',
    title: 'Cinematic Horizons & Solitude',
    category: 'cinematography',
    roleTag: 'Director of Photography',
    year: '2024',
    client: 'Narrative Series',
    coverImage: findPhoto('BS9A0677'),
    hoverPreviewUrl: findVideo('CINIMATIC Vlog'),
    videoUrl: findVideo('CINIMATIC Vlog'),
    description:
      'Environmental landscapes and contemplative horizons capturing atmospheric depth, sky gradients, and negative space.',
    creativeBrief:
      'Evoke deep visual solitude and emotional stillness across wide cinematic aspect ratios.',
    role: 'Cinematographer & Colorist',
    featured: false,
    displayOrder: 4,
    cameraSpecs: {
      body: 'ARRI Alexa Mini LF / Full-Frame Rig',
      sensor: 'Large Format A2X Sensor (14+ stops)',
      lens: 'Anamorphic 40mm T2.0 2× Squeeze',
      aperture: 'T2.8',
      focalLength: '40mm (2.39:1 Anamorphic)',
      iso: 'ISO 800',
      shutter: '180° Shutter Angle',
      colorScience: 'ARRI LogC3 • Custom Cine 2383 Negative Film Stock Emulation',
      lightingSetup:
        'Pure Natural Magic Hour: Sunset backlight with mirror reflector for subtle eye catchlight',
    },
    gallery: [
      { type: 'image', src: findPhoto('BS9A0677'), alt: 'Atmospheric Horizon Landscape', aspectRatio: 'landscape' },
      { type: 'image', src: findPhoto('BS9A0686'), alt: 'Sky Gradients and Shadow Silhouette', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A1393'), alt: 'Dramatic Natural Light Falloff', aspectRatio: 'landscape' },
      { type: 'image', src: findPhoto('BS9A1395'), alt: 'Textural Earth Composition', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A1454'), alt: 'Wide Open Vista', aspectRatio: 'landscape' },
      { type: 'image', src: findPhoto('BS9A1690'), alt: 'Dusk Shadows', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A1728'), alt: 'Quiet Contemplation', aspectRatio: 'landscape' },
      { type: 'image', src: findPhoto('BS9A1732'), alt: 'Solitary Figure in Scale', aspectRatio: 'portrait' },
    ],
  },

  // ═════════════════════════════════════════════════════════
  // ── 2. VIDEO EDITING & POST-PRODUCTION
  // ═════════════════════════════════════════════════════════
  {
    id: 'vid-1',
    slug: 'mark-cinematic-master-reel',
    title: 'Mark Cinematic Showcase Reel',
    category: 'video-editing',
    roleTag: 'Lead Video Editor & Colorist',
    year: '2024',
    client: 'Master Director Cut',
    coverImage: findPhoto('BS9A1454'),
    thumbnail: findPhoto('BS9A1454'),
    videoPoster: findPhoto('BS9A1454'),
    hoverPreviewUrl: findVideo('Mark cinimaticmp4'),
    videoUrl: findVideo('Mark cinimaticmp4'),
    description:
      'A tour-de-force cinematic master cut demonstrating dynamic pacing, audio-visual synergy, color balance, and sensory rhythm.',
    creativeBrief:
      'Synthesize disparate cinematic moments into a cohesive emotional crescendo that communicates technical finesse and directorial vision.',
    role: 'Lead Editor, Sound Designer & Colorist',
    featured: true,
    displayOrder: 5,
    videoSpecs: {
      format: '16:9 Cinema 4K',
      duration: 'Master Cut',
      fps: '24 FPS',
      software: ['DaVinci Resolve Studio', 'Premiere Pro', 'After Effects'],
      colorGraded: true,
      soundDesign: true,
    },
    splitScreen: {
      rawImageOrVideo: findPhoto('BS9A1393'),
      gradedImageOrVideo: findPhoto('BS9A1454'),
      rawLabel: 'RAW S-LOG3 FLAT FOOTAGE',
      gradedLabel: 'FINAL COLOR GRADE & MASTER',
      description:
        'Inspect the transformation from flat, uncorrected S-Log3 sensor data into rich, filmic black levels, preserved highlight rolloff, and balanced skin tones.',
    },
    timelineBreakdown: {
      cutsCount: 48,
      bpm: 124,
      audioStems: ['Dialogue / Voiceover', 'Orchestral Score', 'Foley & Ambience', 'Sub-Bass Hits'],
      colorLut: 'ACEScc S-Log3 to Kodak 2383 DCI-P3 Print Emulation',
      workflowNotes:
        'Rough cut assembled in Premiere Pro -> Conformed in DaVinci Resolve Studio -> Mastered in ProRes 4444 XQ with custom film grain overlay',
    },
    credits: {
      Director: 'Kidus (Mark)',
      Editor: 'Kidus',
      Colorist: 'Kidus',
      'Sound Mix': 'Kidus',
    },
    gallery: [
      { type: 'video', src: findVideo('Mark cinimaticmp4'), alt: 'Master Reel Playback', aspectRatio: 'landscape' },
      { type: 'image', src: findPhoto('BS9A1454'), alt: 'Keyframe Still', aspectRatio: 'landscape' },
      { type: 'image', src: findPhoto('BS9A0414'), alt: 'Graded Portrait Still', aspectRatio: 'portrait' },
    ],
  },
  {
    id: 'vid-2',
    slug: 'vertical-aesthetic-motion-reel',
    title: 'Aesthetic Motion Reel (9:16)',
    category: 'video-editing',
    roleTag: 'Short-Form Velocity Editor',
    year: '2024',
    client: 'Social & Brand Velocity',
    coverImage: findPhoto('BS9A8231'),
    thumbnail: findPhoto('BS9A8231'),
    videoPoster: findPhoto('BS9A8231'),
    hoverPreviewUrl: findVideo('2365'),
    videoUrl: findVideo('2365'),
    description:
      'A rhythmic, scroll-stopping 9:16 vertical motion reel engineered for instant engagement with micro-edits, velocity ramps, and punchy audio synchronization.',
    creativeBrief:
      'Hold viewer attention within the first 1.5 seconds through sharp audio cuts, motion blur whip transitions, and vivid color styling.',
    role: 'Short-Form Editor & Motion Colorist',
    featured: true,
    displayOrder: 6,
    videoSpecs: {
      format: '9:16 Vertical Reel',
      duration: '0:35',
      fps: '60 FPS',
      software: ['Premiere Pro', 'After Effects'],
      colorGraded: true,
      soundDesign: true,
    },
    splitScreen: {
      rawImageOrVideo: findPhoto('BS9A8223'),
      gradedImageOrVideo: findPhoto('BS9A8231'),
      rawLabel: 'UNEDITED 60FPS CAMERA CLIP',
      gradedLabel: 'VELOCITY-RAMPED MASTER',
      description:
        'Contrast un-stabilized camera footage with the punchy, saturated, velocity-interpolated final cut tuned for mobile OLED displays.',
    },
    timelineBreakdown: {
      cutsCount: 32,
      bpm: 140,
      audioStems: ['Beat Track', 'SFX Whooshes', 'Riser Builds', 'Bass Drops'],
      colorLut: 'High-Chroma OLED Commercial LUT',
      workflowNotes: 'Micro-frame optical flow speed ramping in After Effects with beat-matched impact cuts',
    },
    credits: {
      Editor: 'Kidus',
      'Sound Design': 'Kidus',
      Grading: 'Kidus',
    },
    gallery: [
      { type: 'video', src: findVideo('2365'), alt: 'Vertical Reel Playback', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A8231'), alt: 'Color Still', aspectRatio: 'portrait' },
    ],
  },
  {
    id: 'vid-3',
    slug: 'mesob-cultural-narrative-film',
    title: 'MESOB — Cultural Narrative Film Cut',
    category: 'video-editing',
    roleTag: 'Narrative Film Editor',
    year: '2024',
    client: 'Documentary Short',
    coverImage: findPhoto('BS9A0577'),
    thumbnail: findPhoto('BS9A0577'),
    videoPoster: findPhoto('BS9A0577'),
    hoverPreviewUrl: findVideo('MESOB'),
    videoUrl: findVideo('MESOB'),
    description:
      'An emotionally resonant narrative sequence exploring Ethiopian cultural culinary craft and heritage with atmospheric pacing and organic audio layers.',
    creativeBrief:
      'Let the breathing room of the film guide the viewer through texture, tradition, and human celebration.',
    role: 'Narrative Editor & Sound Post Lead',
    featured: true,
    displayOrder: 7,
    videoSpecs: {
      format: '16:9 Cinema 4K',
      duration: 'Narrative Cut',
      fps: '24 FPS',
      software: ['DaVinci Resolve', 'Logic Pro'],
      colorGraded: true,
      soundDesign: true,
    },
    splitScreen: {
      rawImageOrVideo: findPhoto('BS9A0465'),
      gradedImageOrVideo: findPhoto('BS9A0577'),
      rawLabel: 'RAW LOG FOOTAGE',
      gradedLabel: 'WARM CULTURAL FILM GRADE',
      description:
        'Interactive before/after: showing how warm amber highlights, rich dark skin rendering, and textured linen tones were shaped in Resolve.',
    },
    timelineBreakdown: {
      cutsCount: 26,
      bpm: 88,
      audioStems: ['Traditional Masinqo & Kirar', 'Ambient Kitchen Foley', 'Atmospheric Room Tone'],
      colorLut: 'Kodak 5207 Warm Daylight Print',
      workflowNotes: 'Paced deliberately to match breathing and natural pauses of cultural rituals',
    },
    credits: {
      Editor: 'Kidus',
      Cinematography: 'Kidus',
      Color: 'Kidus',
    },
    gallery: [
      { type: 'video', src: findVideo('MESOB'), alt: 'MESOB Film Cut Video', aspectRatio: 'landscape' },
      { type: 'image', src: findPhoto('BS9A0577'), alt: 'Still from Film', aspectRatio: 'landscape' },
    ],
  },
  {
    id: 'vid-4',
    slug: 'commercial-brand-motion-edit',
    title: 'Commercial Brand Film & Velocity Cut',
    category: 'video-editing',
    roleTag: 'Commercial Post-Production Lead',
    year: '2024',
    client: 'Brand Commercial',
    coverImage: findPhoto('BS9A4220'),
    thumbnail: findPhoto('BS9A4220'),
    videoPoster: findPhoto('BS9A4220'),
    hoverPreviewUrl: findVideo('BS9A1541_1'),
    videoUrl: findVideo('BS9A1541_1'),
    description:
      'A sharp, modern commercial edit combining dynamic product framing, rhythmic pacing, and clean typographic motion graphics.',
    creativeBrief:
      'Deliver high production value and sleek visual storytelling tailored for modern commercial audiences.',
    role: 'Commercial Editor & Motion Artist',
    featured: false,
    displayOrder: 8,
    videoSpecs: {
      format: 'Commercial Cut',
      duration: '1:15',
      fps: '24 FPS',
      software: ['DaVinci Resolve', 'Premiere Pro'],
      colorGraded: true,
      soundDesign: true,
    },
    splitScreen: {
      rawImageOrVideo: findPhoto('BS9A4202'),
      gradedImageOrVideo: findPhoto('BS9A4220'),
      rawLabel: 'FLAT CAM RUSHES',
      gradedLabel: 'FINAL COMMERCIAL GRADE',
      description: 'Side-by-side color analysis demonstrating contrast punch, clean neutral whites, and modern metallic sheen.',
    },
    timelineBreakdown: {
      cutsCount: 42,
      bpm: 118,
      audioStems: ['Upbeat Electronic Rhythms', 'Foley Sound Effects', 'Sub Drops'],
      colorLut: 'Commercial Clean Rec.709 Master',
      workflowNotes: 'Sync cuts executed on downbeats with typographic kinetic title card transitions',
    },
    credits: {
      Editor: 'Kidus',
      Grade: 'Kidus',
    },
    gallery: [
      { type: 'video', src: findVideo('BS9A1541_1'), alt: 'Commercial Film Playback', aspectRatio: 'landscape' },
      { type: 'image', src: findPhoto('BS9A4220'), alt: 'Campaign Frame', aspectRatio: 'portrait' },
    ],
  },
  {
    id: 'vid-5',
    slug: 'cinematic-vlog-story-cut',
    title: 'Cinematic Visual Diary & Atmosphere',
    category: 'video-editing',
    roleTag: 'Director & Editor',
    year: '2024',
    client: 'Visual Diary',
    coverImage: findPhoto('BS9A0656'),
    thumbnail: findPhoto('BS9A0656'),
    videoPoster: findPhoto('BS9A0656'),
    hoverPreviewUrl: findVideo('CINIMATIC Vlog'),
    videoUrl: findVideo('CINIMATIC Vlog'),
    description:
      'An immersive visual diary cut combining ambient field recordings, smooth camera motion, and deep 35mm film color tones.',
    creativeBrief:
      'Create a poetic cinematic mood piece capturing everyday moments with cinematic reverence.',
    role: 'Director, Editor & Colorist',
    featured: false,
    displayOrder: 9,
    videoSpecs: {
      format: '16:9 Cinema 4K',
      duration: 'Vlog Cut',
      fps: '24 FPS',
      software: ['DaVinci Resolve', 'Premiere Pro'],
      colorGraded: true,
      soundDesign: true,
    },
    splitScreen: {
      rawImageOrVideo: findPhoto('BS9A0636'),
      gradedImageOrVideo: findPhoto('BS9A0656'),
      rawLabel: 'RAW CAMERA REEL',
      gradedLabel: 'FILMIC GRADED CUT',
      description: 'Demonstrating soft cinematic highlight rolloff, film grain addition, and deep warm shadow color tones.',
    },
    timelineBreakdown: {
      cutsCount: 35,
      bpm: 92,
      audioStems: ['Binaural Field Recordings', 'Lofi Ambient Synth', 'Natural City Ambience'],
      colorLut: 'Fuji Eterna Film Stock Simulation',
      workflowNotes: 'Non-linear atmospheric storytelling with extended dissolves and natural sound beds',
    },
    credits: {
      Editor: 'Kidus',
      Director: 'Kidus',
    },
    gallery: [
      { type: 'video', src: findVideo('CINIMATIC Vlog'), alt: 'Visual Diary Playback', aspectRatio: 'landscape' },
    ],
  },
  {
    id: 'vid-6',
    slug: 'atmospheric-story-sequence',
    title: 'Atmospheric Story Sequence & Rhythms',
    category: 'video-editing',
    roleTag: 'Post-Production Editor',
    year: '2024',
    client: 'Narrative Arc',
    coverImage: findPhoto('BS9A0636'),
    thumbnail: findPhoto('BS9A0636'),
    videoPoster: findPhoto('BS9A0636'),
    hoverPreviewUrl: findVideo('BS9A4578'),
    videoUrl: findVideo('BS9A4578'),
    description:
      'A sequence of tension and sensory rhythm built from quiet establishing shots to dynamic character motion.',
    creativeBrief:
      'Demonstrate control of storytelling tension through deliberate pacing and sound design.',
    role: 'Editor & Sound Designer',
    featured: false,
    displayOrder: 10,
    videoSpecs: {
      format: '16:9 Cinema 4K',
      duration: '0:50',
      fps: '24 FPS',
      software: ['Premiere Pro', 'DaVinci Resolve'],
      colorGraded: true,
      soundDesign: true,
    },
    splitScreen: {
      rawImageOrVideo: findPhoto('BS9A0502'),
      gradedImageOrVideo: findPhoto('BS9A0636'),
      rawLabel: 'FLAT REC.709 CUT',
      gradedLabel: 'ATMOSPHERIC SUSPENSE GRADE',
      description: 'Highlighting subtle vignette shading, selective face desaturation, and localized lighting contrast boosts.',
    },
    timelineBreakdown: {
      cutsCount: 22,
      bpm: 76,
      audioStems: ['Heartbeat Rhythms', 'Sub Bass Drone', 'Atmospheric Wind Sound'],
      colorLut: 'Bleach Bypass Desaturated Film Print',
      workflowNotes: 'Built around rhythmic audio silence and abrupt match-on-action cuts',
    },
    credits: {
      Editor: 'Kidus',
    },
    gallery: [
      { type: 'video', src: findVideo('BS9A4578'), alt: 'Sequence Playback', aspectRatio: 'landscape' },
    ],
  },

  // ═════════════════════════════════════════════════════════
  // ── 3. GRAPHIC DESIGN & VISUAL IDENTITY
  // ═════════════════════════════════════════════════════════
  {
    id: 'gfx-1',
    slug: 'zemen-theatrical-poster',
    title: 'Zemen — Theatrical & Cultural Poster',
    category: 'graphic-design',
    roleTag: 'Art Director & Graphic Designer',
    year: '2024',
    client: 'Film & Culture Commission',
    coverImage: findGraphic('zemen'),
    thumbnail: findGraphic('zemen'),
    description:
      'A powerful theatrical poster design exploring themes of time, heritage, and human destiny. Features custom Amharic and Latin typography, dramatic high-contrast photography, and rich textural composition.',
    creativeBrief:
      'Synthesize historical Ethiopian artistic gravitas with contemporary editorial poster design principles to announce the cinematic project.',
    role: 'Art Director & Graphic Designer',
    featured: true,
    displayOrder: 11,
    designDetails: {
      colorPalette: ['#0A0A0A', '#D5FF40', '#D68832', '#F5F3EF', '#1E1E1E'],
      typography: ['Space Grotesk (700)', 'Playfair Display (Italic)', 'Custom Ge\'ez / Ethiopic Display'],
      concept:
        '“Zemen” (Time / Era) embodies generational continuity. The design juxtaposes textured cultural artifacts with bold modern minimalist typography.',
      process:
        'Historical Research → Photography Selection → Ethiopic Typographic Sketching → Digital Layout → Fine Texture Grading',
      mockups: [
        {
          id: 'm1',
          label: 'Standalone Original Key Art',
          type: 'standalone',
          image: findGraphic('zemen'),
          description: 'Original master 300 DPI vector and high-resolution typography key art composition.',
        },
        {
          id: 'm2',
          label: 'Exhibition Gallery Wall Frame',
          type: 'print',
          image: findPhoto('BS9A0414'),
          description: 'Matte archival gallery print framed inside museum exhibition hall with direct gallery lighting.',
        },
        {
          id: 'm3',
          label: 'Outdoor City Street Billboard',
          type: 'billboard',
          image: findPhoto('BS9A1454'),
          description: 'Theatrical urban street billboard campaign scaled for high-visibility pedestrian impact.',
        },
        {
          id: 'm4',
          label: 'Companion Artwork Study',
          type: 'digital',
          image: findGraphic('hagere'),
          description: 'Cross-series stylistic cohesion study displaying companion piece and font hierarchy.',
        },
      ],
    },
    gallery: [
      { type: 'image', src: findGraphic('zemen'), alt: 'Zemen Poster Full Artwork', aspectRatio: 'portrait' },
      { type: 'image', src: findGraphic('hagere'), alt: 'Companion Poster Study', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('BS9A0414'), alt: 'Key Art Photography Still', aspectRatio: 'landscape' },
    ],
  },
  {
    id: 'gfx-2',
    slug: 'hagere-visual-identity-poster',
    title: 'Hagere — Cultural Identity & Poster Art',
    category: 'graphic-design',
    roleTag: 'Brand & Visual Identity Designer',
    year: '2024',
    client: 'National Culture Initiative',
    coverImage: findGraphic('hagere'),
    thumbnail: findGraphic('hagere'),
    description:
      'A striking visual identity poster celebrating national pride, geographic majesty, and cultural iconography through layered mixed-media and modern editorial framing.',
    creativeBrief:
      'Design a memorable cultural poster that speaks to both diaspora and local audiences with emotion, dignity, and visual sophistication.',
    role: 'Graphic Designer & Visual Artist',
    featured: true,
    displayOrder: 12,
    designDetails: {
      colorPalette: ['#080808', '#2563EB', '#D5FF40', '#F5F3EF', '#1E1E1E'],
      typography: ['Space Grotesk (Bold)', 'Inter (Medium)', 'Ge\'ez Heritage Serif'],
      concept:
        '“Hagere” (My Homeland) captures the longing and pride of home through expressive portraiture, geographic contours, and bold typographic balance.',
      process:
        'Concept Ideation → Photo Compositing → Amharic Letterform Exploration → Print Simulation & Color Calibration',
      mockups: [
        {
          id: 'm1',
          label: 'Standalone Original Key Art',
          type: 'standalone',
          image: findGraphic('hagere'),
          description: 'High-resolution cultural identity key art with bespoke hand-drawn glyph accents.',
        },
        {
          id: 'm2',
          label: 'Cultural Center Print Display',
          type: 'print',
          image: findPhoto('BS9A0465'),
          description: 'Framed silk-screen print exhibited at Addis Ababa cultural convention center.',
        },
        {
          id: 'm3',
          label: 'Metropolitan Lightbox Display',
          type: 'billboard',
          image: findPhoto('BS9A1395'),
          description: 'Backlit bus shelter & transit station poster in urban landscape setting.',
        },
        {
          id: 'm4',
          label: 'Companion Artwork Study',
          type: 'digital',
          image: findGraphic('zemen'),
          description: 'Diptych pair comparing geometric balance and contrasting color palettes.',
        },
      ],
    },
    gallery: [
      { type: 'image', src: findGraphic('hagere'), alt: 'Hagere Poster Full Artwork', aspectRatio: 'portrait' },
      { type: 'image', src: findGraphic('zemen'), alt: 'Comparative Series Poster', aspectRatio: 'portrait' },
    ],
  },
  {
    id: 'gfx-3',
    slug: 'cinematic-film-poster-series',
    title: 'Cinematic Film Posters — Series I & II',
    category: 'graphic-design',
    roleTag: 'Theatrical Key Art Typographer',
    year: '2024',
    client: 'Theatrical Key Art',
    coverImage: findPhoto('cinematic poster 1'),
    thumbnail: findPhoto('cinematic poster 1'),
    description:
      'A double-feature theatrical poster series exploring suspense, atmospheric typography, billing blocks, and high-impact key art compositions.',
    creativeBrief:
      'Create high-drama cinematic promotional art inspired by classic international festival and art-house cinema.',
    role: 'Key Art Designer & Typographer',
    featured: true,
    displayOrder: 13,
    designDetails: {
      colorPalette: ['#050505', '#E50914', '#D5FF40', '#E5E5E5', '#1F1F1F'],
      typography: ['Oswald (700)', 'Bebas Neue (Regular)', 'Helvetica Neue Condensed'],
      concept:
        'Raw cinematic suspense communicated through stark negative space, bold title typography, and mood-drenched film stills.',
      process: 'Still Grading → Title Treatment Development → Billing Block Alignment → Texture Finish',
      mockups: [
        {
          id: 'm1',
          label: 'Theatrical Poster 01 Standalone',
          type: 'standalone',
          image: findPhoto('cinematic poster 1'),
          description: 'Series I original theatrical one-sheet poster with official film festival billing block.',
        },
        {
          id: 'm2',
          label: 'Theatrical Poster 02 Standalone',
          type: 'standalone',
          image: findPhoto('cinimatic poster 2'),
          description: 'Series II companion one-sheet poster with dramatic typographic contrast.',
        },
        {
          id: 'm3',
          label: 'Cinema Marquee Backlit Case',
          type: 'print',
          image: findPhoto('BS9A4185'),
          description: 'Illuminated glass movie theater entrance lightbox showcase.',
        },
        {
          id: 'm4',
          label: 'Outdoor Festival Billboard',
          type: 'billboard',
          image: findPhoto('BS9A0677'),
          description: 'Film festival outdoor banner installation against dramatic natural backdrop.',
        },
      ],
    },
    gallery: [
      { type: 'image', src: findPhoto('cinematic poster 1'), alt: 'Cinematic Poster 1', aspectRatio: 'portrait' },
      { type: 'image', src: findPhoto('cinimatic poster 2'), alt: 'Cinematic Poster 2', aspectRatio: 'portrait' },
    ],
  },
  {
    id: 'gfx-4',
    slug: 'editorial-brand-systems',
    title: 'Cinema & Studio Visual Systems',
    category: 'graphic-design',
    roleTag: 'Studio Brand System Architect',
    year: '2024',
    client: 'Studio Identity System',
    coverImage: findGraphic('zemen'),
    thumbnail: findGraphic('zemen'),
    description:
      'A holistic visual identity and design system created for high-end film production studios, title sequences, lookbooks, and promotional campaign assets.',
    role: 'Identity & Brand Designer',
    featured: false,
    displayOrder: 14,
    designDetails: {
      colorPalette: ['#080808', '#111111', '#191919', '#D5FF40', '#F5F3EF'],
      typography: ['Space Grotesk', 'Inter (300/400/700)'],
      concept:
        'Minimalist, authoritative branding engineered for film credits, director slates, and premium merchandise.',
      process: 'Brand Audit → Monogram Systems → Grid Development → Motion Guidelines',
      mockups: [
        {
          id: 'm1',
          label: 'Brand Identity Master Sheet',
          type: 'standalone',
          image: findGraphic('zemen'),
          description: 'Master brand identity style guide and vector lockup guidelines.',
        },
        {
          id: 'm2',
          label: 'Studio Collateral & Stationery',
          type: 'print',
          image: findGraphic('hagere'),
          description: 'Embossed black stationery, foil-stamped business cards, and project dossiers.',
        },
        {
          id: 'm3',
          label: 'Director Clapperboard Branding',
          type: 'digital',
          image: findPhoto('BS9A8236'),
          description: 'Applied custom studio typography on real cinema slates and monitors on set.',
        },
      ],
    },
    gallery: [
      { type: 'image', src: findGraphic('zemen'), alt: 'Studio Collateral 1', aspectRatio: 'portrait' },
      { type: 'image', src: findGraphic('hagere'), alt: 'Studio Collateral 2', aspectRatio: 'portrait' },
    ],
  },
];

// ─── HELPER FUNCTIONS ─────────────────────────────────────
export const getProjectsByCategory = (category: ProjectCategory | 'all'): Project[] => {
  if (category === 'all') {
    return [...projects].sort((a, b) => (a.displayOrder || 99) - (b.displayOrder || 99));
  }
  return projects
    .filter((project) => project.category === category)
    .sort((a, b) => (a.displayOrder || 99) - (b.displayOrder || 99));
};

export const getFeaturedProjects = (): Project[] => {
  return projects.filter((project) => project.featured);
};

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};

export const getAdjacentProjects = (
  currentSlug: string
): { prev: Project | null; next: Project | null } => {
  const currentIndex = projects.findIndex((p) => p.slug === currentSlug);
  if (currentIndex === -1) {
    return { prev: null, next: null };
  }
  const prev = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const next = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;
  return { prev, next };
};

export const getCategoryLabel = (category: ProjectCategory | string): string => {
  switch (category) {
    case 'cinematography':
    case 'photo':
      return 'Photo';
    case 'video-editing':
    case 'video':
      return 'Video';
    case 'graphic-design':
    case 'graphics':
      return 'Graphic Design';
    default:
      return category;
  }
};

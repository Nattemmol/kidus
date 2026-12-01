# Cinematic Creative Professional Portfolio — KIDUS

A premium, cinematic, modern, and fully responsive portfolio website for a multidisciplinary creative professional specializing in:
1. **Cinematography and Camera Work**
2. **Video Editing and Post-Production**
3. **Graphic Design and Visual Identity**

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

---

## 🎨 Design System

| Element | Value | Description |
|---|---|---|
| **Primary Background** | `#080808` | Deep cinematic black |
| **Secondary Background** | `#111111` | Card & surface dark charcoal |
| **Elevated Surface** | `#191919` | Elevated borders & badges |
| **Primary Text** | `#F5F3EF` | Editorial warm white |
| **Secondary Text** | `#A4A4A4` | Muted slate gray |
| **Accent Color** | `#D5FF40` | Electric lime |
| **Headings Font** | Space Grotesk / Inter | Bold, oversized, tracking-tight |
| **Body Font** | Inter | Clean, readable neo-grotesk |

---

## 📁 Content Customization Guide

All portfolio content is centralized in easy-to-edit TypeScript data files:

### 1. Creator Information & Social Links
Edit [`src/data/projects.ts`](src/data/projects.ts):
- `creator.name`: Your display name
- `creator.location`: Your city / country
- `creator.phone`: Your direct phone number (formats automatically into `tel:` link)
- `creator.email`: Your inquiry email
- `socialLinks`: URLs for TikTok, Instagram, Telegram Channel, and Personal Telegram

### 2. About Me Portrait
- Place your portrait image in `public/images/portrait.jpg`
- The About section will automatically display it behind the editorial camera HUD overlay

### 3. Adding or Updating Projects
In [`src/data/projects.ts`](src/data/projects.ts), edit the `projects` array. Each project record supports:
- `slug`: URL slug (e.g. `golden-hour-portraits` → `/work/cinematography/golden-hour-portraits`)
- `category`: `'cinematography'` | `'video-editing'` | `'graphic-design'`
- `coverImage`: Hero & grid thumbnail image URL
- `gallery`: Array of images with `src`, `alt`, and `aspectRatio`
- `videoUrl` / `videoPoster`: For video editing projects
- `designDetails`: Color palette hex codes, typography fonts, and design concept
- `credits`: Production crew breakdown (Director, Editor, Colorist, Sound Design)

---

## 🌟 Key Features

- **Cinematic Hero**: Kinetic staggered text reveal, pointer-responsive 3D Three.js camera aperture ring, live status beacon, and film grain overlay.
- **Editorial Vision**: Three principles split-layout with multi-track audio waveform and camera HUD.
- **Discipline Showcase**: Three oversized interactive category cards linking to individual discipline showcases.
- **Selected Work**: Asymmetric responsive grid with smooth Framer Motion filter transitions.
- **Full-Screen Lightbox**: High-resolution gallery viewer with keyboard arrow navigation and image counter.
- **Video Showcases**: Custom cinematic players with playback state and production credit sheets.
- **Graphic Design Case Studies**: Interactive color palette hex copying, typography inspection, and process steps.
- **Accessible & Touch-Friendly**: Full keyboard support, ARIA landmarks, `prefers-reduced-motion` compliance, and smooth mobile navigation.

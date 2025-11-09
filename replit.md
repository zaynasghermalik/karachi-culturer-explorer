# Karachi Culture Explorer

A mobile-first Progressive Web App (PWA) showcasing Karachi's vibrant food, art, and cultural events with interactive maps, location-aware recommendations, bilingual UI (English/Urdu), and offline-first capabilities.

## Project Overview

**Type**: Full-stack Progressive Web App  
**Stack**: React + Express + TypeScript + Tailwind CSS  
**Key Features**: Interactive Leaflet maps, geolocation, i18n (English/Urdu with RTL), local storage bookmarking, PWA with service worker

## Architecture

### Frontend (`client/`)
- **Framework**: React with Wouter routing
- **Styling**: Tailwind CSS with Shadcn UI components
- **Maps**: Leaflet with React-Leaflet and marker clustering
- **State Management**: TanStack Query for server state
- **i18n**: Custom lightweight implementation with RTL support for Urdu
- **PWA**: Service worker with Workbox for offline caching

### Backend (`server/`)
- **Framework**: Express.js
- **Storage**: In-memory storage (MemStorage) for place data
- **Data**: Curated JSON dataset of Karachi cultural locations

### Shared (`shared/`)
- **Schema**: TypeScript types and Zod schemas for type safety across frontend/backend

## Core Features

### 1. Discover Feed
- Category-based browsing (Food, Art, Events)
- Featured places section
- Sort by distance using geolocation
- Beautiful place cards with images, descriptions, and metadata

### 2. Interactive Map
- Full-screen Leaflet map with OpenStreetMap tiles
- Marker clustering for performance
- Custom markers for different categories
- Popup cards with quick actions

### 3. Place Details
- Image galleries with swipe indicators
- Bilingual content (English/Urdu)
- Hours, contact info, address
- Get directions to Google Maps
- Share functionality
- Bookmark toggle

### 4. Bookmarks
- Local storage persistence (no account required)
- Privacy-first approach
- Empty state with CTA to explore

### 5. Search & Filters
- Real-time search across names, descriptions, neighborhoods
- Category filters
- Neighborhood filters
- Clear filters option

### 6. Bilingual Support (English/Urdu)
- Language toggle in top bar
- RTL layout for Urdu
- Noto Nastaliq Urdu font for authentic typography
- All UI strings translated
- Bilingual place content

### 7. Settings
- Language preference (persisted to localStorage)
- Clear local data option
- About information
- PWA install status

### 8. PWA Features
- Web App Manifest for installability
- Service Worker for offline support
- App shell caching
- Offline fallback page
- Theme color and icons

## Technology Details

### Maps
- **Library**: Leaflet (open-source alternative to Google Maps)
- **Tiles**: OpenStreetMap (free, community-driven)
- **Clustering**: Leaflet.markercluster for performance with many markers
- **Geolocation**: Browser Geolocation API for "near me" features

### Localization
- **Storage**: JSON files for translations
- **Context**: React Context API for i18n state
- **RTL**: CSS direction switching for Urdu
- **Fonts**: Inter (Latin), Noto Nastaliq Urdu (Urdu script)

### Data Model
```typescript
Place {
  id: string
  nameEn: string
  nameUr: string
  descriptionEn: string
  descriptionUr: string
  category: 'food' | 'art' | 'events'
  latitude: number
  longitude: number
  neighborhood: string
  images: string[]
  hours?: string
  contact?: string
  address?: string
  priceRange?: string
  featured: 'true' | 'false'
}
```

### Local Storage
- `kce_bookmarks`: Array of bookmarked place IDs with timestamps
- `lang`: Selected language ('en' or 'ur')

## Design System

### Colors
- **Primary**: Green (#16a34a) - representing growth and culture
- **Categories**:
  - Food: Orange
  - Art: Purple
  - Events: Blue

### Typography
- **Primary Font**: Inter (modern, highly legible)
- **Urdu Font**: Noto Nastaliq Urdu (authentic Urdu script)
- **Hierarchy**: Clear heading levels, proper line-height for readability

### Components
- Mobile-first bottom navigation (5 items)
- Top bar with logo and language toggle
- Place cards with 4:3 aspect ratio images
- Floating action buttons with backdrop blur
- Shadcn UI components for consistency

## Mobile-First Approach

- Bottom navigation optimized for thumb reach
- Large tap targets (min 44x44px)
- Responsive grid layouts (1 col mobile → 2 col tablet → 3 col desktop)
- Touch-friendly interactions
- Safe area insets for notched devices

## Accessibility

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast text (WCAG AA compliant)
- Alt text for all images
- Focus visible states

## Performance

- Lazy loading images
- Code splitting with React
- Marker clustering for map performance
- Service worker caching
- Optimized bundle size

## Development

### Setup
```bash
npm install
npm run dev
```

### Structure
```
client/
  src/
    components/     # Reusable UI components
    pages/          # Route pages
    lib/            # Utilities (i18n, geolocation, bookmarks)
    i18n/           # Translation files
server/
  routes.ts         # API endpoints
  storage.ts        # Data storage interface
shared/
  schema.ts         # TypeScript types and Zod schemas
```

## Deployment

This PWA is designed for deployment on:
- **Replit** (current environment)
- **Netlify** / **Vercel** (recommended for production)
- **GitHub Pages** (with HTTPS)

### Requirements
- HTTPS (required for service worker and geolocation)
- Proper manifest.json configuration
- Service worker registration

## Future Enhancements

- IndexedDB for richer offline caching
- User reviews and ratings
- Event calendar with RSVPs
- Photo uploads
- Admin panel for place management
- Push notifications for new events
- Social sharing optimization
- Analytics and usage tracking (privacy-conscious)

## Credits

Built as a portfolio project demonstrating:
- PWA development skills
- Mobile-first responsive design
- Internationalization (i18n) and localization (l10n)
- Interactive mapping
- Offline-first architecture
- Modern React patterns
- TypeScript type safety

# Karachi Culture Explorer — Design Guidelines

## Design Approach

**Reference-Based Approach** drawing from:
- **Airbnb**: Card layouts, place discovery patterns, and visual hierarchy
- **Google Maps**: Functional map UI, location-based interactions
- **Instagram**: Image-first content presentation and visual storytelling

**Core Principles:**
1. Mobile-first with touch-optimized interactions
2. Visual storytelling celebrating Karachi's vibrant culture
3. Instant clarity for bilingual (English/Urdu) users
4. Offline-resilient, lightweight experience

---

## Typography

**Font Families:**
- **Primary (Latin)**: Inter or Poppins via Google Fonts — clean, modern, highly legible on small screens
- **Urdu Support**: Noto Nastaliq Urdu via Google Fonts — authentic, readable Urdu script
- **Fallback**: System fonts (sans-serif)

**Type Scale:**
- **Hero/Page Titles**: text-3xl (mobile), text-4xl (desktop), font-bold
- **Section Headers**: text-xl, font-semibold
- **Card Titles**: text-lg, font-medium
- **Body Text**: text-base, font-normal
- **Captions/Meta**: text-sm, font-normal
- **Micro Labels**: text-xs

**RTL Behavior:** When Urdu is active, apply `dir="rtl"` to main containers and flip padding/margins accordingly.

---

## Layout System

**Spacing Primitives (Tailwind):**
- **Core units**: 2, 4, 8, 12, 16 (e.g., p-4, gap-8, mb-12)
- **Vertical rhythm**: py-12 (mobile sections), py-20 (desktop sections)
- **Card spacing**: p-4 internal, gap-4 between cards
- **Bottom nav clearance**: pb-20 on main content area

**Grid Patterns:**
- **Discover Feed**: Single column on mobile, 2 columns on md:, 3 columns on lg:
- **Map markers/clusters**: Natural clustering, no forced grid
- **Place galleries**: Horizontal scroll on mobile, 2x2 grid on desktop

**Container Widths:**
- Full-width for map and hero sections
- max-w-6xl for content sections with px-4 padding
- max-w-prose for long-form descriptions

---

## Component Library

### Navigation
**Bottom Navigation Bar (Mobile Primary):**
- Fixed at bottom with 4-5 icons (Discover, Map, Bookmarks, Search, Settings)
- Large tap targets (h-16 total bar height, icons w-6 h-6)
- Active state: icon filled + label in accent color
- Inactive: icon outline + muted label
- Safe area padding for modern mobile devices

**Top Header (Secondary):**
- Logo/app name on left
- Language toggle (EN/اردو) on right
- Minimal height (h-14), backdrop blur when content scrolls behind

### Place Cards
**Design Pattern (Airbnb-inspired):**
- Aspect ratio 4:3 image at top
- Rounded corners (rounded-xl)
- Shadow (shadow-md on hover/tap)
- Content section: p-4 with category badge, title (2 lines max), meta info (hours, distance)
- Bookmark heart icon (top-right absolute on image)
- Entire card is tappable area

### Map Interface
**Full-Screen Map View:**
- Leaflet map fills viewport minus bottom nav
- Floating search bar at top (with backdrop blur background)
- Cluster markers: Circle with count, expand on zoom
- Individual markers: Custom icons for Food/Art/Events categories
- Marker popup: Compact card with image thumbnail, title, "View Details" button

### Place Detail Page
**Hero Section:**
- Full-width image gallery (horizontal swipe on mobile, 3-image grid on desktop)
- Back button (top-left, blurred background circle)
- Share button (top-right, blurred background circle)
- Bookmark heart (top-right, next to share)

**Content Sections:**
- Title + category badge + distance
- Hours with "Open Now" indicator (green dot + text)
- Description (expandable if >3 lines)
- Contact info with tap-to-call/email
- Directions button (opens map navigation)
- Address with small embedded map preview

### Search & Filters
**Search Bar:**
- Prominent at top of Search page
- Icon prefix, clear button suffix
- Placeholder: "Search places, events..." (bilingual)

**Filter Chips:**
- Horizontal scroll row below search
- Pill shape (rounded-full), toggle selection
- Categories: All, Food, Art, Events + "Open Now" + Neighborhoods

### Bookmarks Page
**Layout:**
- Empty state: Illustration + "No bookmarks yet" message + CTA to explore
- Populated: Same card grid as Discover feed
- Quick remove action (swipe or X button)

### Settings Page
**Simple List Layout:**
- Language selector with radio buttons (English/Urdu)
- Clear local data button (with confirmation)
- About section (app version, credits)

### Offline Fallback
**Friendly Messaging:**
- Center-aligned icon (offline cloud symbol)
- Headline: "You're offline"
- Subtext: "Some content may not be available"
- List of cached pages available offline

---

## Imagery

### Hero/Featured Images
**Discover Page Hero:**
- Full-width banner (aspect-16/9) showcasing vibrant Karachi scene (food market, cultural event, or iconic landmark)
- Overlaid text: "Explore Karachi's Culture" with subtle gradient overlay for contrast
- CTA buttons with blurred glass-morphism background

**Place Detail Images:**
- High-quality photos of venues, food dishes, art installations
- Gallery format allowing users to swipe through 3-8 images
- Image descriptions (alt text) in both languages

**Category Tiles (Discover Feed):**
- Each category (Food, Art, Events) has representative image background
- Vibrant, culturally authentic photography
- Text overlay with category name in both English and Urdu

**Map Markers:**
- Custom icon illustrations for each category (plate/fork for food, palette for art, calendar for events)

### Image Strategy
**Where to use images:**
- Every place card (primary attraction)
- Category navigation tiles
- Place detail galleries
- Empty states (friendly illustrations)
- Offline fallback icon

**Image Treatment:**
- Rounded corners consistently (rounded-lg for cards, rounded-xl for heroes)
- Lazy loading for performance
- Placeholder gradients while loading
- Responsive srcsets for different screen sizes

---

## Interactive Elements

**Buttons:**
- Primary CTA: Large tap target (h-12), rounded-full, font-semibold
- Secondary: Outlined variant with same dimensions
- Icon buttons: w-10 h-10 minimum, rounded-full
- Buttons on images: Blurred background (backdrop-blur-md), no hover states needed

**Touch Targets:**
- Minimum 44x44px for all interactive elements
- Generous spacing between adjacent tappable items (gap-4)

**Micro-interactions:**
- Bookmark heart: Scale animation on toggle
- Card press: Subtle scale-down (scale-95) feedback
- Pull-to-refresh on Discover feed (native mobile pattern)
- Map zoom: Smooth transitions between cluster levels

---

## Accessibility

**Semantic Structure:**
- Proper heading hierarchy (h1 → h2 → h3)
- Landmark regions (nav, main, footer)
- ARIA labels for icon-only buttons ("Bookmark this place", "Open map", etc.)

**Keyboard Navigation:**
- Focus visible states with outline ring (ring-2 ring-offset-2)
- Tab order follows visual hierarchy
- Map controls accessible via keyboard

**Contrast:**
- Text on images: Always with gradient overlay or semi-transparent background
- Minimum 4.5:1 contrast for body text
- 3:1 for large text and UI components

**Language Support:**
- Language toggle prominent and labeled in both languages
- Font sizes remain consistent across languages
- RTL layout mirror for Urdu (navigation, cards, text alignment)

---

## PWA-Specific Design

**Install Prompt:**
- Native browser prompt enhanced with custom banner (dismissible)
- Banner shows app icon + "Install Karachi Culture Explorer"

**Offline Indicators:**
- Subtle toast notification when going offline/online
- Cached content badge on bookmarks page

**Loading States:**
- Skeleton screens for place cards while loading
- Spinner for map tiles loading
- Progressive image loading with blur-up effect

---

This design creates a visually rich, culturally authentic experience that celebrates Karachi while maintaining the performance and offline-first principles critical for a PWA. The mobile-first approach ensures excellent usability on the primary device while scaling gracefully to larger screens.
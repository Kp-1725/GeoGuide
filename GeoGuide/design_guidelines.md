# Design Guidelines: Earth-to-Bangalore Location Discovery Experience

## Design Approach: Cinematic Scrollytelling with Interactive Mapping

**Concept**: Create an immersive scroll-driven journey from space to street-level Bangalore, combining the epic scale of Apple product launches with the exploration of Airbnb's neighborhood discovery.

**Core Principle**: Each scroll milestone should feel like a cinematic reveal, building anticipation from cosmic overview to hyperlocal discovery.

---

## Visual Journey Architecture

### Scroll Stages (5 Key Moments)
1. **Deep Space (0-20%)**: Earth floating in darkness, stars twinkling
2. **Orbital Approach (20-40%)**: Zoom toward Earth, atmosphere glowing
3. **Continental Focus (40-60%)**: India visible, geographical features clear
4. **City Descent (60-80%)**: Bangalore emerging, urban grid appearing
5. **Street Level (80-100%)**: Interactive map with animated pins

---

## Color Palette

### Space Phase (Sections 1-3)
- **Background**: Deep space black (0 0% 8%)
- **Earth Blues**: Vibrant ocean (210 85% 45%)
- **Atmospheric Glow**: Cyan-white gradient (190 70% 85%)
- **Star Field**: Pure white (0 0% 100%) at varying opacities
- **Text Overlay**: Ultra-light (0 0% 95%)

### City Phase (Sections 4-5)
- **Background**: Clean white (0 0% 98%)
- **Primary Brand**: Bangalore green (145 65% 45%) - representing Garden City
- **Map Base**: Soft gray (220 15% 92%)
- **Active Pins**: Energetic orange (25 95% 55%)
- **Category Tags**: Deep teal (185 70% 35%), coral (15 85% 60%), amber (35 90% 50%)

---

## Typography System

### Display Hierarchy
- **Cosmic Headlines**: Outfit font, 900 weight, 80px → 120px responsive
- **Section Titles**: Outfit, 700 weight, 48px → 72px
- **Body Text**: Inter, 400 weight, 18px → 20px
- **Pin Labels**: Inter, 600 weight, 14px → 16px
- **Meta Info**: Inter, 400 weight, 12px → 14px

**Contrast Strategy**: White text over dark space, dark text over light city sections

---

## Layout & Spacing System

### Scroll Sections
- Full viewport height (100vh) for each scroll stage
- Sticky positioning for 3D Earth/map elements
- Content padding: py-8 (mobile), py-16 (desktop)
- Consistent spacing units: 4, 8, 12, 16, 24, 32

### Map Interface Layout
- Left sidebar (25% width): Category filters and search
- Main map area (75% width): Interactive Bangalore map
- Floating info cards: max-w-sm, elevated with shadow-2xl

---

## Component Library

### 3D Earth Globe
- Realistic Earth texture with clouds and atmosphere
- Smooth rotation on scroll (Three.js powered)
- Glowing atmospheric rim effect
- Night lights visible on dark side

### Map Pins
- Pulsing animation on appearance (scale + opacity)
- Color-coded by category: Food (coral), Attractions (teal), Experiences (amber)
- Clustered view at zoom-out, individual at zoom-in
- Hover state: bounce animation + elevation

### Attraction Cards
- Rounded corners: rounded-2xl
- Image aspect ratio: 16:9
- Backdrop blur on overlay content
- Smooth slide-in from bottom animation
- Structure: Hero image → Category badge → Title → Description → CTA

### Category Filters
- Pill-shaped badges with icon + label
- Active state: filled background with white text
- Inactive state: outline border with transparent background
- Icons from Heroicons (map-pin, utensils, ticket)

### Search Bar
- Fixed at top during city phase
- Glass morphism effect: backdrop-blur-lg with semi-transparent bg
- Rounded-full design
- Icon: magnifying-glass from Heroicons

---

## Interactive Elements

### Scroll Progress Indicator
- Vertical line on right edge
- Fills from top to bottom
- Milestone markers at each section transition
- Current section highlighted

### Pin Interactions
- **Hover**: Scale 1.1, shadow expansion
- **Click**: Opens detailed card with slide-in animation
- **Card Close**: Slide-out to bottom
- **Category Filter**: Fade out non-matching pins

### Micro-animations
- Stars: subtle twinkle (opacity 0.3 → 1)
- Earth: gentle rotation (0.5deg/second)
- Clouds: slow drift across surface
- Pins: staggered entrance (delay based on position)

---

## Scroll Animation Specifications

### Parallax Layers
- Background stars: 0.2x scroll speed
- Earth: 1x scroll speed (anchor element)
- Atmosphere glow: 1.3x scroll speed
- Text overlays: 0.8x scroll speed

### Zoom Progression
- Use exponential easing for natural feel
- Scale factor: 1x → 50x → 500x → 5000x across sections
- Camera angle: shift from 45° to top-down view

### Transition Timing
- Each section: 800-1200ms for major transitions
- Smooth acceleration/deceleration (cubic-bezier)
- Pin appearances: 80ms stagger between each

---

## Accessibility Considerations

### Dark Mode Consistency
- Maintain space theme darkness throughout initial scroll
- Smooth transition to light mode at city reveal
- Form inputs: dark bg (0 0% 15%) with light text in space phase

### Scroll Control
- Optional: "Skip to Map" button for accessibility
- Scroll snap points at section boundaries
- Keyboard navigation for pin selection

---

## Images

### Hero Image Strategy
**NO traditional hero image** - Instead, use rendered 3D Earth as the visual hero

### Required Visual Assets
1. **Earth Texture**: High-res NASA Blue Marble (8K recommended)
2. **Cloud Layer**: Semi-transparent global cloud coverage
3. **Night Lights**: City lights texture for dark hemisphere
4. **Bangalore Satellite**: High-detail satellite imagery of Bangalore
5. **Attraction Photos**: 16:9 ratio, high quality, min 1200x675px
   - Cultural sites: vibrant, well-lit architectural shots
   - Dining: appetizing food photography with ambient lighting
   - Experiences: action shots showing activity/emotion

### Placeholder Strategy
- During development: Use solid color blocks with category icons
- Production: Source from Unsplash/Pexels for attraction images

---

## Unique Design Distinctions

**NOT using**: Generic gradient heroes, standard grid layouts, conventional navigation bars

**Instead**: Cinematic scroll narrative, spatial UI that follows the zoom journey, category-driven exploration over traditional menus, physics-based pin interactions that feel alive

**Competition Edge**: The Earth-to-city zoom creates an unforgettable first impression, combining technical sophistication with emotional storytelling - users feel they're discovering Bangalore rather than browsing a directory.
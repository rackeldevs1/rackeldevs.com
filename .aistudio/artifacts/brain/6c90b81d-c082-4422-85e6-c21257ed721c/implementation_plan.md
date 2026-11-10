# Fluid Scroll-Triggered Element Choreography, Mobile Gestures & Synchronized Touch Scroll

This update transforms the portfolio's scroll experience so every section element—headlines, numbered expertise rows, Lucide icon badges, skill pills, identity tiers, and contact actions—animates fluidly into view as you scroll, paired with synchronized mobile touch inertia and non-blocking single-finger 3D avatar spin/tilt gestures.

## User Review & Critical Decisions

> [!IMPORTANT]
> The following decisions were confirmed from your answers:
> - **Confirmed Decision 1 (Scroll-Triggered Element Animations, Not Particle Gimmicks)**: Focus motion on fluid, choreographed scroll-reveal and scroll-scrub animations for all UI elements (titles, rows, tags, badges, and buttons) as they enter and move through the viewport, keeping particles calm and lightweight.
> - **Confirmed Decision 2 (Non-Blocking Mobile Avatar Gestures)**: The 3D `CrucibleXD` avatar supports single-finger horizontal spin and subtle pitch tilt while preserving `touch-action: pan-y` so vertical swipes over the avatar never block normal mobile page scrolling.
> - **Confirmed Decision 3 (Synchronized Desktop & Mobile Smooth Scroll)**: Lenis is configured with `syncTouch: true` and responsive lerp physics so desktop mouse wheels, trackpads, and mobile touch swipes share the same fluid momentum and drive all scroll-linked animations in lockstep.

---

## 1. Overview & Core Concept

- **What It Does**:
  1. **Choreographed Scroll-Reveal & Scrub System**: Every section header, numbered row (`01`–`04`), Lucide icon container, tag pill cluster, and contact button smoothly animates in (`translate3d`, `scale`, `opacity`, and subtle horizontal parallax) as you scroll down or up the page.
  2. **Non-Blocking Mobile 3D Avatar Gestures**: Horizontal touch-drag spins the 3D `CrucibleXD` character with momentum, while vertical touch-swipes pass straight through to scroll the page (`touch-action: pan-y`).
  3. **Synchronized Touch & Wheel Smooth Scroll**: Unifies desktop wheel and mobile touch inertia so scrolling feels responsive, dynamic, and 60–120 FPS smooth across all devices.

---

## 2. User Experience & Visual Design

- **Scroll-Triggered Element Choreography (Emil Kowalski `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`)**:
  - **Section Headers (`What I Build`, `Identity & Tiers`, `Get in Touch`)**: Category badge, display heading, and tagline reveal in a 60ms staggered sequence (`translateY(24px) scale(0.97) -> translateY(0) scale(1)`).
  - **Expertise & Identity Rows**: Each numbered row (`01`, `02`, `03`, `04`) slides and fades into place with staggered timing as it crosses the viewport threshold, while its inner Lucide icon badge and skill pills cascade in smoothly.
  - **Continuous Scroll-Linked Micro-Parallax**: As you scroll past visible rows and headings, lightweight hardware-accelerated `translate3d` offsets give each layer depth without causing layout thrashing or lag.
- **Mobile Touch Ergonomics**:
  - The docked bottom-right 3D avatar scales cleanly for mobile screens (`bottom-20 right-3`) so it never blocks row text or the bottom navigation dock.
  - All interactive buttons and dock pills support tactile press feedback (`active:scale-[0.97]`) on touch screens.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: IntersectionObserver + Direct CSS Custom Properties for Element Animations**
  - *Chosen Approach*: Combine `IntersectionObserver` (triggering staggered `.is-in-view` entrance classes on every section header, row, and button group) with direct `requestAnimationFrame` DOM transforms for continuous parallax elements.
  - *Why*: Guarantees buttery 60–120 FPS performance on mobile and desktop with zero React re-renders per scroll frame.
- **Decision 2: Directional Touch Gesture Disambiguation on 3D Canvas**
  - *Chosen Approach*: Apply `touch-action: pan-y` on the Three.js canvas element and measure `|deltaX| vs |deltaY|` on pointer move so horizontal finger drags spin the 3D character while vertical finger swipes scroll the document naturally.
  - *Why*: Eliminates the frustrating "scroll trap" where touching a 3D canvas on a phone prevents scrolling the page.

---

## 4. Technical Architecture & Data Strategy

```
┌──────────────────────────────────────────────────────────────────────────┐
│                         /src/VARIABLES.ts                                │
│  • All texts, titles, tags, Lucide icons, and scroll bubble messages     │
│  • scrollSettings (syncTouch, lerp, wheelMultiplier)                     │
└────────────────────────────────────┬─────────────────────────────────────┘
                                     │
                                     ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                   Lenis Smooth Scroll Engine (App.tsx)                   │
│  • Desktop wheel + Mobile touch inertia (syncTouch: true, lerp: 0.1)     │
│  • Zero-re-render rAF loop updates avatar dock & parallax refs           │
└───────────────┬──────────────────────────────────────────┬───────────────┘
                │                                          │
                ▼                                          ▼
┌───────────────────────────────────────────┐  ┌───────────────────────────┐
│  Scroll-Reveal Choreography               │  │  MinecraftViewer3D        │
│  (IntersectionObserver + CSS --ease-out)  │  │  • touch-action: pan-y    │
│  • Staggered headers, badges & tag pills  │  │  • 1-finger spin & tilt   │
│  • Staggered Expertise & Identity rows    │  │  • Transparent bottom dock│
│  • Animated Contact action buttons        │  │  • Minecraft font bubble  │
└───────────────────────────────────────────┘  └───────────────────────────┘
```

### Interactive State & Gesture Mapping
1. **Viewport Entry (`data-reveal`)**: `IntersectionObserver` watches all section blocks, rows, and button groups; entering the viewport toggles `.is-in-view` (with configurable stagger delays `--stagger-index`) so elements animate smoothly during scroll.
2. **Avatar Touch Spin & Tilt**: Pointer events on the 3D canvas apply horizontal angular velocity (`dragVelocityY`) and subtle vertical pitch tilt (`dragPitchX`) while allowing native vertical touch scrolling.
3. **Active Scroll Speech Bubble**: Remains anchored above the transparent docked avatar in crisp Minecraft font while scrolling, cycling through the preset messages in `/src/VARIABLES.ts`.

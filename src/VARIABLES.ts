/**
 * ============================================================================
 * VARIABLES.ts — MASTER PORTFOLIO CONFIGURATION
 * ============================================================================
 * Edit ANY text, title, quote, background watermark, handle, email, button
 * label, or scroll/gesture setting on the website directly in this file!
 * ============================================================================
 */

export interface ExpertiseItem {
  num: string;
  title: string;
  focus: string;
  iconName: 'Binary' | 'Cpu' | 'Cloud' | 'Server' | 'Monitor' | 'Terminal' | 'Layers';
  tags: string[];
}

export interface IdentityItem {
  num: string;
  handle: string;
  role: string;
  iconName: 'Swords' | 'Brain' | 'Code2' | 'Flame' | 'Trophy';
  tags: string[];
}

export interface NavigationItem {
  id: string;
  label: string;
  dot: string;
}

export type ThemeId = 'blue' | 'yellow' | 'purple';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  swatchColor: string;
  glowColor: string;
}

export const VARIABLES = {
  // META / HEAD
  meta: {
    siteTitle: 'rackeldevs — Systems & Minecraft LT2 Portfolio',
    siteDescription:
      'Portfolio of rackeldevs — reverse engineering, multi-SaaS development, Java, Dear ImGui, and Minecraft LT2 combat.',
  },

  // THEME SWITCHER (TOP RIGHT — BLUE, YELLOW, PURPLE)
  themes: {
    defaultTheme: 'purple' as ThemeId,
    options: [
      {
        id: 'blue',
        label: 'Blue',
        swatchColor: '#38bdf8',
        glowColor: 'rgba(56, 189, 248, 0.55)',
      },
      {
        id: 'yellow',
        label: 'Yellow',
        swatchColor: '#facc15',
        glowColor: 'rgba(250, 204, 21, 0.55)',
      },
      {
        id: 'purple',
        label: 'Purple',
        swatchColor: '#a855f7',
        glowColor: 'rgba(168, 85, 247, 0.55)',
      },
    ] as ThemeOption[],
  },

  // BACKGROUND GRID & WATERMARK TEXT ("IQ" in white-gray background)
  background: {
    showGrid: true,
    watermarkPrimary: 'IQ',
    watermarkSecondary: '9000IQPlay',
  },

  // SECTION 1: HERO & AVATAR
  hero: {
    brandName: 'rackeldevs',
    topContactButtonText: 'Contact',
    skills: [
      'Reverse Engineering',
      'Multi-SaaS',
      'Java',
      'ImGui',
      'LT2 Mace',
    ],
    floatingBadges: {
      leftTop: 'CrucibleXD',
      leftBottom: '9000IQPlay',
      rightTop: 'LT2 Mace',
      rightBottom: 'Java · ImGui · SaaS',
    },
    exploreButtonText: 'Explore Work',
  },

  // 3D AVATAR COMPANION & ACTIVE SCROLL BUBBLE (MINECRAFT FONT, TRANSPARENT BG)
  avatarCompanion: {
    enabled: true,
    dockScrollThreshold: 220, // Pixels scrolled before avatar glides to bottom-right corner
    bubbleDebounceMs: 1100,   // Milliseconds speech bubble stays visible after scroll stops
    messages: [
      'bro i need to stop making ts',
      'yea effects are made with ai and so what',
      'unemployment god',
      'opsec level: accept all cookies',
      'nah, id lose',
      '9000iqplay is a cool alias',
    ],
  },

  // SECTION 2: WHAT I BUILD (EXPERTISE & LUCIDE ICONS)
  expertise: {
    badge: 'Engineering & Architecture',
    title: 'What I Build',
    tagline: 'Reverse Engineering · Multi-SaaS · Java · ImGui',
    items: [
      {
        num: '01',
        title: 'Reverse Engineering',
        focus: 'Native Systems',
        iconName: 'Binary',
        tags: [
          'Binary Analysis',
          'Memory Research',
          'C++ & Assembly',
          'Protocol Analysis',
        ],
      },
      {
        num: '02',
        title: 'Multi-SaaS Development',
        focus: 'Cloud Platforms',
        iconName: 'Cloud',
        tags: [
          'Scalable Web Apps',
          'Multi-Tenant Systems',
          'Realtime APIs',
          'Modern UI',
        ],
      },
      {
        num: '03',
        title: 'Java Engineering',
        focus: 'JVM & Performance',
        iconName: 'Server',
        tags: [
          'High-Concurrency JVM',
          'Custom Clients',
          'Bytecode Systems',
          'Backend Services',
        ],
      },
      {
        num: '04',
        title: 'ImGui & Graphics',
        focus: 'Native Overlays',
        iconName: 'Monitor',
        tags: [
          'Dear ImGui',
          'DirectX & OpenGL',
          'Custom Shaders',
          'High-FPS UI',
        ],
      },
    ] as ExpertiseItem[],
  },

  // SECTION 3: IDENTITY & GAMING TIERS
  identity: {
    badge: 'Minecraft & Handles',
    title: 'Identity & Tiers',
    tagline: 'CrucibleXD · 9000IQPlay · LT2 Mace',
    items: [
      {
        num: '01',
        handle: 'CrucibleXD',
        role: 'Primary Minecraft IGN',
        iconName: 'Swords',
        tags: ['LT2 Mace', 'Competitive Combat', 'Custom Shaders'],
      },
      {
        num: '02',
        handle: '9000IQPlay',
        role: 'Alternate IGN',
        iconName: 'Brain',
        tags: ['High-Tempo PvP', 'Movement & Pearls', 'Strategy'],
      },
      {
        num: '03',
        handle: 'rackeldevs',
        role: 'Engineering & SaaS',
        iconName: 'Code2',
        tags: ['Reverse Engineering', 'Multi-SaaS', 'Java & ImGui'],
      },
    ] as IdentityItem[],
  },

  // SECTION 4: DIRECT CONTACT & SOCIALS
  contact: {
    badge: 'Direct Contact',
    title: 'Get in Touch',
    discordHandle: 'godlovesrachel',
    email: 'rackeldevs@rackeldevs.com',
    sendEmailButtonText: 'Send Email',
    backToTopText: 'Back to Top',
    copiedToastPrefix: 'Copied',
  },

  // BOTTOM NAVIGATION DOCK
  navigation: [
    { id: 'intro', label: 'Intro', dot: 'bg-sky-400' },
    { id: 'expertise', label: 'Expertise', dot: 'bg-[#d94e1f]' },
    { id: 'identity', label: 'Gaming', dot: 'bg-emerald-400' },
    { id: 'contact', label: 'Contact', dot: 'bg-amber-500' },
  ] as NavigationItem[],

  // SMOOTH SCROLL & MOBILE TOUCH INERTIA SETTINGS
  scrollSettings: {
    smoothScrollDuration: 1.05,
    smoothScrollLerp: 0.1,
    smoothWheelMultiplier: 1.0,
    syncTouch: true,
    syncTouchLerp: 0.085,
    touchMultiplier: 1.25,
    enableSmoothScroll: true,
  },

  // VISUAL EFFECTS (CUSTOM CURSOR & AMBIENT PARTICLES)
  visualEffects: {
    enableCustomCursor: true,
    enableScrollParticles: true,
    particleCount: 28,
  },
};

export type PortfolioVariables = typeof VARIABLES;

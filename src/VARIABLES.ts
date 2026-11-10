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
    siteTitle: 'rackeldevs.com',
    siteDescription:
      'its a website dawg what do ya expect',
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
    showGrid: false,
    watermarkPrimary: 'IQ',
    watermarkSecondary: '9000IQPlay',
  },

  // SECTION 1: HERO & AVATAR
  hero: {
    brandName: 'rackeldevs',
    topContactButtonText: 'contact',
    skills: [
      'ida demon',
      'minecraft',
      'java',
      'reverse engineering',
      'websites',
    ],
    floatingBadges: {
      leftTop: 'noskid.today',
      leftBottom: '9000IQPlay',
      rightTop: 'minecraft',
      rightBottom: 'ida · c++ · .net',
    },
    exploreButtonText: 'explore',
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
      'six seven:sob:',
      'wemmbu pls upload',
      'woah WOAH',
      'self embodiement of dumb',
      'hihihi',
      'is a bad speaker :son:',
      'sry im high ignore ts',
    ],
  },

  // SECTION 2: WHAT I BUILD (EXPERTISE & LUCIDE ICONS)
  expertise: {
    badge: 'portfolio',
    title: 'how i waste time',
    tagline: 'reverse engineering · native jni · drm · imgui.cpp',
    items: [
      {
        num: '01',
        title: 'reverse engineering',
        focus: 'native code',
        iconName: 'Binary',
        tags: [
          'static analysis',
          'memory dumping',
          'assembly > pseudocode',
          'mewing',
        ],
      },
      {
        num: '02',
        title: 'cloud computing',
        focus: 'SaaS',
        iconName: 'Cloud',
        tags: [
          'performance management in web',
          'multi tenant systems',
          'custom apis',
          'using ai (effiency bro)',
        ],
      },
      {
        num: '03',
        title: 'java dev',
        focus: 'yeah',
        iconName: 'Server',
        tags: [
          'for obfuscation',
          'custom guis',
          'aurafarming',
          'auth in java and obf',
        ],
      },
      {
        num: '04',
        title: 'imgui graphics',
        focus: 'native rendering',
        iconName: 'Monitor',
        tags: [
          'dear imgui',
          'opengl directx vulkan',
          'shaders',
          'guwuass morphism',
        ],
      },
    ] as ExpertiseItem[],
  },

  // SECTION 3: IDENTITY & GAMING TIERS
  identity: {
    badge: 'alts',
    title: 'focus tag',
    tagline: 'CrucibleXD · 9000IQPlay · rackeldevs',
    items: [
      {
        num: '01',
        handle: 'CrucibleXD',
        role: 'minecraft username',
        iconName: 'Swords',
        tags: ['mace', 'sword', 'SCAMMING!1'],
      },
      {
        num: '02',
        handle: '9000IQPlay',
        role: 'alias',
        iconName: 'Brain',
        tags: ['obfuscation', 'deobf', 'ghidra'],
      },
      {
        num: '03',
        handle: 'rackeldevs',
        role: 'dev alias',
        iconName: 'Code2',
        tags: ['web development'],
      },
    ] as IdentityItem[],
  },

  // SECTION 4: DIRECT CONTACT & SOCIALS
  contact: {
    badge: 'contact me',
    title: 'lets connect',
    discordHandle: 'godlovesrachel',
    email: 'rackeldevs@rackeldevs.com',
    sendEmailButtonText: 'send mail',
    backToTopText: 'back',
    copiedToastPrefix: 'copied',
  },

  // BOTTOM NAVIGATION DOCK
  navigation: [
    { id: 'intro', label: 'header', dot: 'bg-sky-400' },
    { id: 'expertise', label: 'exp', dot: 'bg-[#d94e1f]' },
    { id: 'identity', label: 'section 3', dot: 'bg-emerald-400' },
    { id: 'contact', label: 'contact', dot: 'bg-amber-500' },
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

import React, { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowUp,
  Binary,
  Brain,
  Check,
  Cloud,
  Code2,
  Copy,
  Mail,
  MessageSquare,
  Monitor,
  Server,
  Sparkles,
  Swords,
} from 'lucide-react';
import { MinecraftViewer3D } from './components/MinecraftViewer3D';
import { CustomCursor } from './components/CustomCursor';
import { ScrollParticles } from './components/ScrollParticles';
import { clamp } from './utils/combatCalculations';
import { ThemeId, VARIABLES } from './VARIABLES';

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(VARIABLES.themes.defaultTheme);
  const [copiedField, setCopiedField] = useState<'discord' | 'email' | null>(null);
  const [showBubble, setShowBubble] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Refs for zero-re-render 60fps scroll animations
  const scrollYRef = useRef(0);
  const isScrollingRef = useRef(false);
  const lastQuoteScrollRef = useRef(0);
  const copyTimeoutRef = useRef<number | null>(null);
  const scrollTimeoutRef = useRef<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Direct DOM refs for hardware-accelerated transforms without React re-renders
  const avatarContainerRef = useRef<HTMLDivElement>(null);
  const bubbleContainerRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const leftBadgesRef = useRef<HTMLDivElement>(null);
  const rightBadgesRef = useRef<HTMLDivElement>(null);
  const watermarkPrimaryRef = useRef<HTMLDivElement>(null);
  const watermarkSecondaryRef = useRef<HTMLDivElement>(null);
  const expertiseWatermarkRef = useRef<HTMLDivElement>(null);
  const identityWatermarkRef = useRef<HTMLDivElement>(null);
  const contactWatermarkRef = useRef<HTMLDivElement>(null);

  // Sync theme attribute to document root for smooth CSS @property color interpolation
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    let lenis: Lenis | null = null;
    let rafId: number;

    const avatarWidth = 320;
    const avatarHeight = 340;
    const dockThreshold = VARIABLES.avatarCompanion.dockScrollThreshold;

    // 1. IntersectionObserver for fluid scroll-triggered element choreography
    const revealElements = document.querySelectorAll<HTMLElement>('[data-scroll-reveal]');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in-view');
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.92) {
            entry.target.classList.remove('is-in-view');
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -6% 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    const updateDOMTransforms = (y: number) => {
      scrollYRef.current = y;
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      const isMobile = vw < 640;

      // 2. Update gliding 3D avatar position (center hero -> bottom-right corner)
      const progress = clamp(y / dockThreshold, 0, 1);
      const heroCenterX = vw / 2;
      const heroCenterY = vh * 0.48;
      const targetDockX = vw - (isMobile ? 64 : 96);
      const targetDockY = vh - (isMobile ? 105 : 125);
      const targetScale = isMobile ? 0.42 : 0.52;

      const curX = heroCenterX + (targetDockX - heroCenterX) * progress;
      const curY = heroCenterY + (targetDockY - heroCenterY) * progress;
      const curScale = 1 - (1 - targetScale) * progress;

      if (avatarContainerRef.current) {
        avatarContainerRef.current.style.transform = `translate3d(${(
          curX -
          avatarWidth / 2
        ).toFixed(1)}px, ${(curY - avatarHeight / 2).toFixed(
          1
        )}px, 0) scale(${curScale.toFixed(3)})`;
      }

      // Position unscaled minimal Minecraft-font bubble directly above the avatar's head
      if (bubbleContainerRef.current) {
        const bubbleX = curX - (isMobile ? 16 : 28);
        const bubbleY = curY - (avatarHeight * curScale) / 2 - 12;
        bubbleContainerRef.current.style.transform = `translate3d(${bubbleX.toFixed(
          1
        )}px, ${bubbleY.toFixed(1)}px, 0)`;
      }

      // 3. Hero parallax elements (only when visible near top)
      if (y < vh * 1.2) {
        if (heroTitleRef.current) {
          heroTitleRef.current.style.transform = `translate3d(0, ${(
            y * -0.18
          ).toFixed(1)}px, 0)`;
        }
        if (leftBadgesRef.current) {
          leftBadgesRef.current.style.transform = `translate3d(0, ${(
            y * -0.26
          ).toFixed(1)}px, 0) rotate(-3deg)`;
        }
        if (rightBadgesRef.current) {
          rightBadgesRef.current.style.transform = `translate3d(0, ${(
            y * 0.22
          ).toFixed(1)}px, 0) rotate(3deg)`;
        }
      }

      // 4. Background white-gray "IQ" watermark parallax across sections
      if (watermarkPrimaryRef.current) {
        watermarkPrimaryRef.current.style.transform = `translate3d(${(
          y * 0.08
        ).toFixed(1)}px, ${(y * -0.12).toFixed(1)}px, 0)`;
      }
      if (watermarkSecondaryRef.current) {
        watermarkSecondaryRef.current.style.transform = `translate3d(${(
          y * -0.1
        ).toFixed(1)}px, ${(y * 0.06).toFixed(1)}px, 0)`;
      }
      if (expertiseWatermarkRef.current) {
        const delta2 = y - vh;
        expertiseWatermarkRef.current.style.transform = `translate3d(${(
          delta2 * -0.12
        ).toFixed(1)}px, ${(delta2 * 0.08).toFixed(1)}px, 0)`;
      }
      if (identityWatermarkRef.current) {
        const delta3 = y - vh * 2;
        identityWatermarkRef.current.style.transform = `translate3d(${(
          delta3 * 0.12
        ).toFixed(1)}px, ${(delta3 * -0.08).toFixed(1)}px, 0)`;
      }
      if (contactWatermarkRef.current) {
        const delta4 = y - vh * 3;
        contactWatermarkRef.current.style.transform = `translate3d(${(
          delta4 * -0.1
        ).toFixed(1)}px, ${(delta4 * 0.07).toFixed(1)}px, 0)`;
      }
    };

    const onScrollTick = (y: number) => {
      updateDOMTransforms(y);

      const nowDocked = y > dockThreshold * 0.35;

      if (!isScrollingRef.current) {
        isScrollingRef.current = true;
      }
      setShowBubble(nowDocked);

      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = window.setTimeout(() => {
        isScrollingRef.current = false;
        setShowBubble(false);
      }, VARIABLES.avatarCompanion.bubbleDebounceMs);

      // Cycle preset message every 320px of scroll
      if (Math.abs(y - lastQuoteScrollRef.current) > 320) {
        lastQuoteScrollRef.current = y;
        setQuoteIndex(
          (prev) => (prev + 1) % VARIABLES.avatarCompanion.messages.length
        );
      }
    };

    // Initial position sync
    updateDOMTransforms(window.scrollY || 0);

    const handleResize = () => {
      updateDOMTransforms(scrollYRef.current);
    };
    const handleNativeScroll = () => {
      onScrollTick(window.scrollY);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', handleNativeScroll, { passive: true });

    if (VARIABLES.scrollSettings.enableSmoothScroll) {
      lenis = new Lenis({
        duration: VARIABLES.scrollSettings.smoothScrollDuration,
        lerp: VARIABLES.scrollSettings.smoothScrollLerp,
        wheelMultiplier: VARIABLES.scrollSettings.smoothWheelMultiplier,
        syncTouch: VARIABLES.scrollSettings.syncTouch,
        syncTouchLerp: VARIABLES.scrollSettings.syncTouchLerp,
        touchMultiplier: VARIABLES.scrollSettings.touchMultiplier,
        infinite: false,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', (e: { scroll: number }) => {
        onScrollTick(e.scroll);
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    return () => {
      revealObserver.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      if (lenis) lenis.destroy();
      lenisRef.current = null;
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleNativeScroll);
    };
  }, []);

  const handleCopy = async (value: string, field: 'discord' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    if (copyTimeoutRef.current) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    setCopiedField(field);
    copyTimeoutRef.current = window.setTimeout(() => {
      setCopiedField(null);
    }, 2200);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {
        duration: VARIABLES.scrollSettings.smoothScrollDuration,
        offset: 0,
      });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAvatarClick = () => {
    setQuoteIndex(
      (prev) => (prev + 1) % VARIABLES.avatarCompanion.messages.length
    );
    setShowBubble(true);
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = window.setTimeout(() => {
      setShowBubble(false);
    }, 2200);
  };

  const renderTechIcon = (name: string, className = 'w-5 h-5') => {
    switch (name) {
      case 'Binary':
        return <Binary className={className} />;
      case 'Cloud':
        return <Cloud className={className} />;
      case 'Server':
        return <Server className={className} />;
      case 'Monitor':
        return <Monitor className={className} />;
      case 'Swords':
        return <Swords className={className} />;
      case 'Brain':
        return <Brain className={className} />;
      case 'Code2':
        return <Code2 className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  const activeQuote =
    VARIABLES.avatarCompanion.messages[
      quoteIndex % VARIABLES.avatarCompanion.messages.length
    ];

  const {
    themes,
    background,
    hero,
    expertise,
    identity,
    contact,
    navigation,
    visualEffects,
  } = VARIABLES;

  const activeThemeIndex = Math.max(
    0,
    themes.options.findIndex((t) => t.id === theme)
  );
  const activeThemeOption = themes.options[activeThemeIndex] || themes.options[0];

  return (
    <div
      data-theme={theme}
      className="min-h-screen font-body overflow-x-hidden select-none relative"
    >
      {/* Custom Interactive Pointer */}
      <CustomCursor enabled={visualEffects.enableCustomCursor} />

      {/* Calm Ambient Background Particles (Tinted by Active Theme) */}
      <ScrollParticles
        scrollYRef={scrollYRef}
        enabled={visualEffects.enableScrollParticles}
        particleCount={visualEffects.particleCount}
        theme={theme}
      />

      {/* =====================================================================
          SMALL HORIZONTAL THEME TOGGLE SWITCH (TOP RIGHT — BLUE, YELLOW, PURPLE)
          ===================================================================== */}
      <div
        role="radiogroup"
        aria-label="Theme color switcher"
        data-testid="theme-switcher"
        className="fixed top-7 right-6 sm:right-12 z-50 theme-switch-track rounded-full p-1 flex items-center gap-1"
      >
        {/* Sliding Active Circle Ring Indicator */}
        <span
          aria-hidden="true"
          className="theme-switch-indicator pointer-events-none absolute top-1 left-1 w-6 h-6 rounded-full border border-white/40 bg-white/10"
          style={{
            transform: `translate3d(${activeThemeIndex * 28}px, 0, 0)`,
            boxShadow: `0 0 12px ${activeThemeOption.glowColor}`,
          }}
        />

        {themes.options.map((opt) => {
          const isSelected = theme === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`${opt.label} theme`}
              data-testid={`theme-btn-${opt.id}`}
              onClick={() => setTheme(opt.id)}
              className="relative z-10 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
            >
              <span
                className={`theme-swatch-circle w-3.5 h-3.5 rounded-full ${
                  isSelected ? 'scale-110 opacity-100' : 'scale-90 opacity-65'
                }`}
                style={{
                  backgroundColor: opt.swatchColor,
                  boxShadow: isSelected
                    ? `0 0 10px ${opt.glowColor}`
                    : 'none',
                }}
              />
            </button>
          );
        })}
      </div>

      {/* =====================================================================
          FIXED WHITE-GRAY BACKGROUND "IQ" WATERMARK GRAPHICS
          ===================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden flex flex-col justify-between p-8 sm:p-16"
      >
        <div
          ref={watermarkPrimaryRef}
          className="font-minecraft font-bold text-[26vw] sm:text-[22vw] leading-none tracking-tighter text-slate-300/[0.065] select-none self-start will-change-transform"
        >
          {background.watermarkPrimary}
        </div>
        <div
          ref={watermarkSecondaryRef}
          className="font-minecraft font-bold text-[11vw] sm:text-[9vw] leading-none tracking-tight text-slate-400/[0.055] select-none self-end will-change-transform"
        >
          {background.watermarkSecondary}
        </div>
      </div>

      {/* =====================================================================
          UNSCALED MINIMAL MINECRAFT-FONT SPEECH BUBBLE (FOLLOWS AVATAR)
          ===================================================================== */}
      <div
        ref={bubbleContainerRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 46,
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      >
        <div
          data-testid="avatar-speech-bubble"
          className={`-translate-x-full -translate-y-full bubble-spring ${
            showBubble ? 'is-visible' : 'is-hidden'
          }`}
        >
          <div
            className="font-minecraft text-xs sm:text-sm leading-snug text-white bg-black/80 border px-3.5 py-2 rounded-lg shadow-md max-w-[260px] sm:max-w-[320px] text-left transition-colors duration-500"
            style={{ borderColor: 'var(--theme-border-tint)' }}
          >
            {activeQuote}
          </div>
        </div>
      </div>

      {/* =====================================================================
          TRANSPARENT GLIDING 3D AVATAR (NO BACKGROUND BOX, TOUCH-PAN-Y)
          ===================================================================== */}
      <div
        ref={avatarContainerRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '320px',
          height: '340px',
          zIndex: 45,
          pointerEvents: 'none',
          transformOrigin: 'center center',
          willChange: 'transform',
        }}
      >
        <div
          onClick={handleAvatarClick}
          className="w-full h-full bg-transparent pointer-events-auto cursor-pointer touch-pan-y"
        >
          <MinecraftViewer3D scrollYRef={scrollYRef} />
        </div>
      </div>

      {/* =====================================================================
          SECTION 1 // OBSIDIAN NIGHT PALETTE — HERO & 3D CRUCIBLEXD
          ===================================================================== */}
      <section
        id="intro"
        className="relative min-h-screen w-full paper-obsidian flex flex-col justify-between px-6 sm:px-12 py-8 overflow-hidden"
      >
        {/* Minimal Top Header (Aligned beside the fixed top-right theme toggle) */}
        <div className="relative z-10 w-full flex items-center justify-between pr-28 sm:pr-32">
          <span className="font-display font-bold text-lg tracking-tight text-white">
            {hero.brandName}
          </span>
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="btn-glass rounded-full px-5 py-2 text-xs sm:text-sm font-semibold text-white cursor-pointer"
          >
            {hero.topContactButtonText}
          </button>
        </div>

        {/* Centered Hero Stage */}
        <div className="relative z-10 max-w-5xl w-full mx-auto my-auto py-8 flex flex-col items-center text-center">
          {/* Smooth Parallax Title with Animated Theme Gradient */}
          <div
            ref={heroTitleRef}
            data-scroll-reveal
            className="scroll-reveal-block is-in-view will-change-transform"
          >
            <h1 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl tracking-[-0.04em] theme-hero-title">
              {hero.brandName}
            </h1>
          </div>

          {/* 3D Avatar Center Stage (Reserved Slot for Gliding Companion) */}
          <div className="relative w-full max-w-3xl flex items-center justify-center my-2">
            {/* Left Floating Badges */}
            <div
              ref={leftBadgesRef}
              className="hidden md:flex flex-col items-start gap-2.5 absolute left-0 top-1/3 z-20 will-change-transform"
              style={{ transform: 'rotate(-3deg)' }}
            >
              <span className="glass-pill-dark rounded-full px-5 py-2 text-xs font-semibold theme-text-primary-light">
                {hero.floatingBadges.leftTop}
              </span>
              <span className="glass-pill-dark rounded-full px-5 py-2 text-xs font-semibold theme-text-secondary-light">
                {hero.floatingBadges.leftBottom}
              </span>
            </div>

            {/* Reserved Placeholder Slot */}
            <div className="w-full max-w-sm h-[320px] sm:h-[340px] pointer-events-none" />

            {/* Right Floating Badges */}
            <div
              ref={rightBadgesRef}
              className="hidden md:flex flex-col items-end gap-2.5 absolute right-0 bottom-1/3 z-20 will-change-transform"
              style={{ transform: 'rotate(3deg)' }}
            >
              <span className="glass-pill-dark rounded-full px-5 py-2 text-xs font-semibold theme-text-primary-light">
                {hero.floatingBadges.rightTop}
              </span>
              <span className="glass-pill-dark rounded-full px-5 py-2 text-xs font-semibold theme-text-secondary-light">
                {hero.floatingBadges.rightBottom}
              </span>
            </div>
          </div>

          {/* Core Expertise Pills */}
          <div
            data-scroll-reveal
            style={{ '--stagger-delay': '80ms' } as React.CSSProperties}
            className="scroll-reveal-block is-in-view flex flex-wrap items-center justify-center gap-2.5 mt-2"
          >
            {hero.skills.map((skill) => (
              <span
                key={skill}
                className="glass-pill-dark rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Smooth Scroll Action */}
          <div
            data-scroll-reveal
            style={{ '--stagger-delay': '140ms' } as React.CSSProperties}
            className="scroll-reveal-block is-in-view mt-8"
          >
            <button
              type="button"
              onClick={() => scrollToSection('expertise')}
              className="btn-glass rounded-full px-7 py-3.5 inline-flex items-center gap-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              <span>{hero.exploreButtonText}</span>
              <ArrowDown className="w-4 h-4 theme-text-primary-light" />
            </button>
          </div>
        </div>

        <div className="h-4" />
      </section>

      {/* =====================================================================
          SECTION 2 // WARM ALABASTER PAPER — EXPERTISE & WHAT I BUILD
          ===================================================================== */}
      <section
        id="expertise"
        className="relative min-h-screen w-full paper-alabaster flex flex-col justify-center px-6 sm:px-12 py-20 overflow-hidden"
      >
        <div
          ref={expertiseWatermarkRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-10 font-minecraft font-bold text-[16vw] leading-none text-stone-500/[0.07] select-none will-change-transform"
        >
          {background.watermarkPrimary}
        </div>

        <div className="relative z-10 max-w-6xl w-full mx-auto">
          {/* Section Header with Scroll-Triggered Reveal */}
          <div
            data-scroll-reveal
            className="scroll-reveal-block flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
          >
            <div>
              <span className="inline-block glass-pill-light rounded-full px-4 py-1.5 mb-3 text-xs font-semibold theme-text-contrast">
                {expertise.badge}
              </span>
              <h2 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-[-0.04em] text-[#141311]">
                {expertise.title}
              </h2>
            </div>
            <span className="text-sm font-semibold text-[#141311]/60">
              {expertise.tagline}
            </span>
          </div>

          {/* Open Zero-Card Ruled Rows with Staggered Scroll Reveal & Lucide Tech Icons */}
          <div className="border-t border-[#141311]/20">
            {expertise.items.map((row, index) => (
              <div
                key={row.num}
                data-scroll-reveal
                style={
                  {
                    '--stagger-delay': `${index * 70}ms`,
                  } as React.CSSProperties
                }
                className="scroll-reveal-row border-b border-[#141311]/15 py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="font-display font-bold text-sm theme-text-contrast tabular-nums">
                    {row.num}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="p-2 rounded-xl theme-icon-box-light shrink-0">
                      {renderTechIcon(row.iconName, 'w-5 h-5')}
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.03em] text-[#141311]">
                      {row.title}
                    </h3>
                  </div>
                </div>

                <div className="row-pill-cluster flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#141311] text-[#f6f3ec] px-4 py-1.5 text-xs font-semibold">
                    {row.focus}
                  </span>
                  {row.tags.map((tag) => (
                    <span
                      key={tag}
                      className="glass-pill-light rounded-full px-3.5 py-1.5 text-xs font-medium text-[#141311]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 // DEEP GAMING PAPER — GAMING & COMPETITIVE IDENTITY
          ===================================================================== */}
      <section
        id="identity"
        className="relative min-h-screen w-full paper-forest flex flex-col justify-center px-6 sm:px-12 py-20 overflow-hidden"
      >
        <div
          ref={identityWatermarkRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-8 bottom-10 font-minecraft font-bold text-[15vw] leading-none text-slate-300/[0.055] select-none will-change-transform"
        >
          {background.watermarkSecondary}
        </div>

        <div className="relative z-10 max-w-6xl w-full mx-auto">
          <div
            data-scroll-reveal
            className="scroll-reveal-block flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
          >
            <div>
              <span className="inline-block glass-pill-dark rounded-full px-4 py-1.5 mb-3 text-xs font-semibold theme-text-primary-light">
                {identity.badge}
              </span>
              <h2 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-[-0.04em] text-white">
                {identity.title}
              </h2>
            </div>
            <span className="text-sm font-semibold theme-text-primary-light opacity-75">
              {identity.tagline}
            </span>
          </div>

          {/* Open Zero-Card Identity Rows with Staggered Scroll Reveal & Lucide Tech Icons */}
          <div className="theme-border-top">
            {identity.items.map((item, index) => (
              <div
                key={item.num}
                data-scroll-reveal
                style={
                  {
                    '--stagger-delay': `${index * 80}ms`,
                  } as React.CSSProperties
                }
                className="scroll-reveal-row theme-border-row py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="font-display font-bold text-sm theme-text-primary tabular-nums">
                    {item.num}
                  </span>
                  <div className="flex items-center gap-3.5">
                    <span className="p-2 rounded-xl theme-icon-box-dark shrink-0">
                      {renderTechIcon(item.iconName, 'w-5 h-5')}
                    </span>
                    <h3 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-white">
                      {item.handle}
                    </h3>
                  </div>
                </div>

                <div className="row-pill-cluster flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full theme-bg-primary px-4 py-1.5 text-xs font-bold">
                    {item.role}
                  </span>
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="glass-pill-dark rounded-full px-4 py-1.5 text-xs font-medium text-slate-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 // WARM SAND PAPER — GET IN TOUCH (CONTACT)
          ===================================================================== */}
      <section
        id="contact"
        className="relative min-h-screen w-full paper-sand flex flex-col justify-center px-6 sm:px-12 py-20 pb-28 overflow-hidden"
      >
        <div
          ref={contactWatermarkRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-10 bottom-16 font-minecraft font-bold text-[18vw] leading-none text-stone-500/[0.07] select-none will-change-transform"
        >
          {background.watermarkPrimary}
        </div>

        <div className="relative z-10 max-w-4xl w-full mx-auto flex flex-col items-center text-center">
          <div data-scroll-reveal className="scroll-reveal-block">
            <span className="inline-block glass-pill-light rounded-full px-4 py-1.5 mb-4 text-xs font-semibold theme-text-contrast">
              {contact.badge}
            </span>

            <h2 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl tracking-[-0.04em] text-[#18130f] mb-8">
              {contact.title}
            </h2>
          </div>

          {/* Rounded Contact Action Buttons with Staggered Reveal */}
          <div
            data-scroll-reveal
            style={{ '--stagger-delay': '90ms' } as React.CSSProperties}
            className="scroll-reveal-block flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 w-full"
          >
            <button
              type="button"
              data-testid="copy-discord-btn"
              onClick={() => handleCopy(contact.discordHandle, 'discord')}
              className="btn-glass-ink rounded-full px-7 py-4 inline-flex items-center justify-center gap-3 text-sm sm:text-base font-semibold cursor-pointer w-full sm:w-auto"
            >
              <MessageSquare className="w-4 h-4 theme-text-primary shrink-0" />
              <span>{contact.discordHandle}</span>
              {copiedField === 'discord' ? (
                <Check className="w-4 h-4 theme-text-primary shrink-0" />
              ) : (
                <Copy className="w-4 h-4 text-stone-400 shrink-0" />
              )}
            </button>

            <button
              type="button"
              data-testid="copy-email-btn"
              onClick={() => handleCopy(contact.email, 'email')}
              className="btn-glass-ink rounded-full px-7 py-4 inline-flex items-center justify-center gap-3 text-sm sm:text-base font-semibold cursor-pointer w-full sm:w-auto"
            >
              <Mail className="w-4 h-4 theme-text-primary shrink-0" />
              <span>{contact.email}</span>
              {copiedField === 'email' ? (
                <Check className="w-4 h-4 theme-text-primary shrink-0" />
              ) : (
                <Copy className="w-4 h-4 text-stone-400 shrink-0" />
              )}
            </button>

            <a
              href={`mailto:${contact.email}`}
              className="btn-glass-copper rounded-full px-8 py-4 inline-flex items-center justify-center gap-2.5 text-sm sm:text-base font-semibold cursor-pointer w-full sm:w-auto"
            >
              <Mail className="w-4 h-4 text-white shrink-0" />
              <span>{contact.sendEmailButtonText}</span>
            </a>
          </div>

          {/* Back to Top Button */}
          <div
            data-scroll-reveal
            style={{ '--stagger-delay': '160ms' } as React.CSSProperties}
            className="scroll-reveal-block mt-12"
          >
            <button
              type="button"
              onClick={() => scrollToSection('intro')}
              aria-label="Back to top"
              className="glass-pill-light rounded-full px-5 py-3 inline-flex items-center gap-2 text-xs font-semibold text-[#18130f] cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 theme-text-contrast" />
              <span>{contact.backToTopText}</span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FLOATING SECTION NAVIGATION DOCK
          ===================================================================== */}
      <nav
        aria-label="Section navigation"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 glass-nav-dock rounded-full p-1.5 flex items-center gap-1"
      >
        {navigation.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className="btn-glass rounded-full px-4 py-2 flex items-center gap-2 text-xs font-semibold text-white cursor-pointer"
          >
            <span
              className="w-2 h-2 rounded-full transition-colors duration-500"
              style={{
                backgroundColor:
                  idx % 2 === 0
                    ? 'var(--theme-primary)'
                    : 'var(--theme-secondary)',
              }}
            />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* =====================================================================
          INTERRUPTIBLE CSS-TRANSITIONED TOAST
          ===================================================================== */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none toast-transition ${
          copiedField
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-2 scale-[0.96]'
        }`}
      >
        <div className="glass-nav-dock rounded-full px-5 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white">
          <Check className="w-4 h-4 theme-text-primary" />
          <span>
            {contact.copiedToastPrefix}{' '}
            {copiedField === 'discord' ? contact.discordHandle : contact.email}
          </span>
        </div>
      </div>
    </div>
  );
}

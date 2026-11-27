import React, { useEffect, useRef, useState } from 'react';
import { Camera, Flame, MessageSquare, Moon, Trophy } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { TIER_SCALE, TierLetter } from '../data/fittierData';
import { GlowCard } from './GlowCard';

interface ScreenSlide {
  id: string;
  label: string;
  title: string;
  src: string;
  alt: string;
  glow: string;
}

const SCREENS: ScreenSlide[] = [
  {
    id: 'tier',
    label: 'Tier',
    title: 'Peak days, unlocked.',
    src: '/assets/aistudio/FitTier_Web_03_STier_Celebration_c73e871b.webp',
    alt: 'FitTier S Tier Achieved celebration screen showing 95 out of 100, protein, training, and sleep stats',
    glow: 'rgba(247, 213, 74, 0.30)',
  },
  {
    id: 'home',
    label: 'Home',
    title: 'Your day at a glance.',
    src: '/assets/aistudio/FitTier_Web_01_Home_6135fb30.webp',
    alt: 'FitTier home screen showing calorie ring, protein progress, water intake, and today tier',
    glow: 'rgba(124, 108, 240, 0.28)',
  },
  {
    id: 'food',
    label: 'Food',
    title: 'Snap your meal for instant macros.',
    src: '/assets/aistudio/FitTier_Web_07_Food_5a90b089.webp',
    alt: 'FitTier food logger with AI photo scan banner, calorie ring, macros, and meal log',
    glow: 'rgba(124, 108, 240, 0.30)',
  },
  {
    id: 'coach',
    label: 'Coach',
    title: 'Context-aware AI coaching.',
    src: '/assets/aistudio/FitTier_Web_04_Coach_940b48f9.webp',
    alt: 'FitTier AI Coach screen with glowing orb and quick coaching prompts',
    glow: 'rgba(154, 120, 255, 0.30)',
  },
  {
    id: 'checkin',
    label: 'Sleep',
    title: 'Recovery shapes tomorrow.',
    src: '/assets/aistudio/FitTier_Web_08_CheckIn_962ce985.webp',
    alt: 'FitTier check-in screen tracking recovery grade, sleep hours, mood, energy, and stress',
    glow: 'rgba(93, 182, 92, 0.26)',
  },
];

const HIGHLIGHTS = [
  { icon: Camera, label: 'Meal photo AI', featured: true, targetIndex: 2 },
  { icon: Trophy, label: 'S-Tier score', featured: false, targetIndex: 0 },
  { icon: MessageSquare, label: 'Tier Coach chat', featured: false, targetIndex: 3 },
  { icon: Moon, label: 'Sleep & mood', featured: false, targetIndex: 4 },
];

const AUTOPLAY_MS = 2300;

export const AppShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeTier, setActiveTier] = useState<TierLetter>('S');

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const phoneScrollY = useTransform(scrollYProgress, [0, 0.5, 1], [34, 0, -28]);
  const phoneScrollScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.94, 1.02, 0.96]);
  const phoneScrollRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [6, 0, -4]);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCREENS.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const currentScreen = SCREENS[activeIndex];
  const currentTier = TIER_SCALE.find((t) => t.tier === activeTier) ?? TIER_SCALE[0];

  const handleSelectScreen = (idx: number) => {
    setAutoPlay(false);
    setActiveIndex(idx);
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="py-10 md:py-20 border-b border-[#24242D]"
    >
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left: Interactive Single-Row Tabbed Screen Deck */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <GlowCard
              glowColor={currentScreen.glow}
              className="rounded-3xl bg-[#18181E] border border-[#262630] pt-5 px-4 pb-7 sm:pt-6 sm:px-6 sm:pb-8 overflow-hidden"
            >
              {/* Single-Line Interactive Tabs */}
              <div className="flex flex-nowrap items-center justify-center gap-0.5 sm:gap-1.5 p-1 rounded-2xl bg-[#0D0D11] border border-[#262630] max-w-full overflow-x-auto mx-auto w-fit">
                {SCREENS.map((screen, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => handleSelectScreen(idx)}
                      className={`relative px-2.5 sm:px-3.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive ? 'text-white' : 'text-[#9A9AA8] hover:text-[#F5F5F8]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeScreenTabPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#7C6CF0] overflow-hidden"
                        >
                          {autoPlay && (
                            <motion.span
                              key={`bar-${activeIndex}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                              className="absolute bottom-0 inset-x-1.5 h-[2px] origin-left bg-[#F7D54A]/85 rounded-full"
                            />
                          )}
                        </motion.span>
                      )}
                      <span className="relative z-10">{screen.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Title */}
              <div className="mt-4 text-center min-h-[26px]">
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={currentScreen.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-lg sm:text-xl font-bold text-[#F5F5F8]"
                  >
                    {currentScreen.title}
                  </motion.h2>
                </AnimatePresence>
              </div>

              {/* Uncut Full-Phone Showcase with Scroll Parallax & Fast Cross-Slide */}
              <div
                className="mt-4 pt-2 pb-1 relative flex justify-center"
                style={{ perspective: '1000px' }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-10 top-6 bottom-4 rounded-full blur-3xl opacity-70 pointer-events-none transition-colors duration-500"
                  style={{
                    background: `radial-gradient(circle at 50% 45%, ${currentScreen.glow}, transparent 70%)`,
                  }}
                />
                <motion.div
                  style={{
                    y: phoneScrollY,
                    scale: phoneScrollScale,
                    rotateX: phoneScrollRotateX,
                    transformStyle: 'preserve-3d',
                  }}
                  className="relative"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentScreen.id}
                      initial={{ opacity: 0, x: 18, scale: 0.96 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -18, scale: 0.97 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="relative w-[205px] sm:w-[232px]"
                    >
                      {!failedImages[currentScreen.id] ? (
                        <div className="relative rounded-[34px] sm:rounded-[38px] p-[6px] bg-gradient-to-b from-[#444452] via-[#1D1D26] to-[#111116] shadow-[0_24px_50px_rgba(0,0,0,0.88)] ring-1 ring-white/15">
                          <div className="relative rounded-[29px] sm:rounded-[33px] overflow-hidden bg-[#08080D]">
                            <img
                              src={currentScreen.src}
                              alt={currentScreen.alt}
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [currentScreen.id]: true }))
                              }
                              className="w-full h-auto block select-none"
                            />

                            {/* Animated Food Photo Scan Sweep */}
                            {currentScreen.id === 'food' && (
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-3 top-24 h-24 overflow-hidden rounded-xl"
                              >
                                <motion.div
                                  animate={{ y: [-12, 96, -12] }}
                                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                                  className="h-8 w-full bg-gradient-to-b from-transparent via-[#7C6CF0]/35 to-transparent border-b border-[#7C6CF0]/80"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="aspect-[9/16] rounded-2xl bg-[#0D0D11] border border-[#262630] flex items-center justify-center p-6 text-sm text-[#9A9AA8]">
                          {currentScreen.title}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>
            </GlowCard>
          </motion.div>

          {/* Right: Interactive S -> F Grade Selector + Crisp Highlights */}
          <motion.div
            id="tiers"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <h2
                className="font-display font-bold tracking-tight text-[#F5F5F8] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.55rem)', textWrap: 'balance' }}
              >
                Log in minutes. Know where you stand.
              </h2>
            </div>

            {/* Interactive S -> F Circular Medallion Dial */}
            <div className="rounded-3xl bg-[#18181E] border border-[#262630] p-5 sm:p-6">
              <div className="grid grid-cols-6 gap-1 sm:gap-2 place-items-center">
                {TIER_SCALE.map((item) => {
                  const isSelected = item.tier === activeTier;
                  return (
                    <motion.button
                      key={item.tier}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setActiveTier(item.tier)}
                      className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full font-display text-base sm:text-lg font-bold transition-all cursor-pointer flex items-center justify-center ${
                        isSelected
                          ? 'ring-1 ring-white/15'
                          : 'bg-[#0D0D11]/70 ring-1 ring-white/[0.06] hover:ring-white/15'
                      }`}
                      style={{
                        color: item.hex,
                        backgroundColor: isSelected ? item.bgTint : undefined,
                      }}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="activeTierOutline"
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                          className="absolute inset-0 rounded-full pointer-events-none"
                          style={{
                            boxShadow: `0 0 0 1.5px ${item.borderTint}, 0 0 22px ${item.bgTint}`,
                          }}
                        />
                      )}
                      <span className="relative z-10">{item.tier}</span>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTier.tier}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 pt-5 border-t border-[#262630] flex items-center gap-4"
                >
                  <motion.div
                    initial={{ scale: 0.85, rotate: -4 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="w-14 h-14 rounded-full flex items-center justify-center font-display text-3xl font-bold shrink-0"
                    style={{
                      color: currentTier.hex,
                      background: `radial-gradient(circle at 35% 30%, ${currentTier.bgTint}, rgba(13, 13, 17, 0.9) 85%)`,
                      boxShadow: `0 0 0 1px ${currentTier.borderTint}, 0 0 28px ${currentTier.bgTint}`,
                    }}
                  >
                    {currentTier.tier}
                  </motion.div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-display text-lg font-bold text-[#F5F5F8]">
                      <span>{currentTier.title}</span>
                      {(currentTier.tier === 'S' || currentTier.tier === 'A') && (
                        <Flame className="w-4 h-4 text-[#F0883E]" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-[#9A9AA8] leading-snug">
                      {currentTier.oneLiner}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clean 2x2 Visual Highlights */}
            <div className="grid grid-cols-2 gap-3">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.label}
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectScreen(item.targetIndex)}
                    className="rounded-2xl bg-[#18181E] border border-[#262630] hover:border-[#7C6CF0]/50 px-3 sm:px-4 py-3.5 flex items-center gap-2.5 sm:gap-3 text-left transition-colors cursor-pointer"
                  >
                    <motion.div
                      animate={item.featured ? { scale: [1, 1.08, 1] } : undefined}
                      transition={
                        item.featured
                          ? { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                          : undefined
                      }
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#7C6CF0]/14 border border-[#7C6CF0]/35 flex items-center justify-center text-[#7C6CF0] shrink-0"
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </motion.div>
                    <span className="font-display text-[12px] sm:text-sm font-semibold text-[#F5F5F8] whitespace-nowrap">
                      {item.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

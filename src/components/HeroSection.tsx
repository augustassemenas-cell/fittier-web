import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { AppStoreBadge, FitTierAppIcon } from './AppStoreBadge';

export { AppStoreBadge, AppleLogo, FitTierAppIcon } from './AppStoreBadge';

const HERO_CENTER_SRC = '/assets/aistudio/FitTier_Web_03b_Tier_S_Dial_d9f19b3b.webp';
const HERO_LEFT_SRC = '/assets/aistudio/FitTier_Web_01_Home_6135fb30.webp';
const HERO_RIGHT_SRC = '/assets/aistudio/FitTier_Web_07_Food_5a90b089.webp';

export const HeroSection: React.FC = () => {
  const [heroImgError, setHeroImgError] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const shiftX = useMotionValue(0);
  const shiftY = useMotionValue(0);

  const rotateX = useSpring(tiltX, { stiffness: 140, damping: 20 });
  const rotateY = useSpring(tiltY, { stiffness: 140, damping: 20 });
  const parallaxX = useSpring(shiftX, { stiffness: 120, damping: 22 });
  const parallaxY = useSpring(shiftY, { stiffness: 120, damping: 22 });

  const leftWingX = useTransform(parallaxX, (v) => -v * 0.9);
  const leftWingY = useTransform(parallaxY, (v) => -v * 0.6);
  const rightWingX = useTransform(parallaxX, (v) => v * 0.9);
  const rightWingY = useTransform(parallaxY, (v) => v * 0.6);

  // Scroll-linked motion for touch & desktop scrolling
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const scrollPhoneY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const scrollPhoneScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const scrollWingsY = useTransform(scrollYProgress, [0, 1], [0, -54]);
  const scrollTextY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const scrollTextOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    tiltY.set((nx - 0.5) * 10);
    tiltX.set((0.5 - ny) * 8);
    shiftX.set((nx - 0.5) * 20);
    shiftY.set((ny - 0.5) * 14);
  };

  const handleHeroMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    shiftX.set(0);
    shiftY.set(0);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative pt-10 pb-0 md:pt-16 md:pb-0 border-b border-[#24242D] overflow-hidden"
    >
      <div className="bg-hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Staggered Blur-to-Sharp Hook with Scroll Drift */}
          <motion.div
            style={{ y: scrollTextY, opacity: scrollTextOpacity }}
            className="lg:col-span-5 pb-4 lg:pb-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3.5 mb-6"
            >
              <FitTierAppIcon size="md" />
              <span className="font-display text-base font-bold text-[#F5F5F8] tracking-tight">
                FitTier
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-tight text-[#F5F5F8] leading-[1.02]"
              style={{ fontSize: 'clamp(2.65rem, 5vw, 4.2rem)', textWrap: 'balance' }}
            >
              You can&apos;t{' '}
              <span className="bg-gradient-to-r from-[#F7D54A] via-[#FFE98A] to-[#7C6CF0] bg-clip-text text-transparent">
                larp
              </span>{' '}
              a tier.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-base md:text-lg text-[#9A9AA8] font-medium"
            >
              Your day, graded S to F.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <AppStoreBadge size="lg" />

              <motion.a
                href="#pricing"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center px-5 py-3.5 rounded-xl bg-[#18181E] border border-[#282832] hover:border-[#7C6CF0]/60 text-[#F5F5F8] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                View plans
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column: Layered Animated 3-Phone Depth Composition with New FitTier Screens */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.68, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex justify-center self-end relative min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] items-end"
            style={{ perspective: '1200px' }}
          >
            {/* Breathing S-Tier Gold & Violet Halo */}
            <motion.div
              animate={{ scale: [1, 1.07, 1], opacity: [0.68, 0.92, 0.68] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-10 top-6 bottom-0 rounded-full pointer-events-none blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 42%, rgba(247, 213, 74, 0.28), rgba(124, 108, 240, 0.28) 48%, transparent 72%)',
              }}
              aria-hidden="true"
            />

            {/* Left Depth Wing: New Home Dashboard */}
            <motion.div
              aria-hidden="true"
              style={{
                x: leftWingX,
                y: scrollWingsY,
                WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 72%, transparent 98%)',
                maskImage: 'linear-gradient(to bottom, #000 0%, #000 72%, transparent 98%)',
              }}
              animate={{ rotate: [-6, -5, -6] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute left-2 md:left-6 lg:left-4 bottom-0 w-[195px] md:w-[225px] opacity-65 pointer-events-none select-none z-0"
            >
              <motion.div
                style={{ y: leftWingY }}
                className="rounded-[34px] p-[6px] bg-gradient-to-b from-[#3A3A46] via-[#1C1C24] to-[#121218] shadow-[0_24px_45px_rgba(0,0,0,0.85)] ring-1 ring-white/10"
              >
                <div className="rounded-[29px] overflow-hidden bg-[#08080D]">
                  <img src={HERO_LEFT_SRC} alt="" className="w-full h-auto block" />
                </div>
              </motion.div>
            </motion.div>

            {/* Right Depth Wing: New Food Snap Screen */}
            <motion.div
              aria-hidden="true"
              style={{
                x: rightWingX,
                y: scrollWingsY,
                WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 72%, transparent 98%)',
                maskImage: 'linear-gradient(to bottom, #000 0%, #000 72%, transparent 98%)',
              }}
              animate={{ rotate: [6, 5, 6] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute right-2 md:right-6 lg:right-4 bottom-0 w-[195px] md:w-[225px] opacity-65 pointer-events-none select-none z-0"
            >
              <motion.div
                style={{ y: rightWingY }}
                className="rounded-[34px] p-[6px] bg-gradient-to-b from-[#3A3A46] via-[#1C1C24] to-[#121218] shadow-[0_24px_45px_rgba(0,0,0,0.85)] ring-1 ring-white/10"
              >
                <div className="rounded-[29px] overflow-hidden bg-[#08080D]">
                  <img src={HERO_RIGHT_SRC} alt="" className="w-full h-auto block" />
                </div>
              </motion.div>
            </motion.div>

            {/* Primary Centerpiece Phone: S-Tier Gold Dial */}
            <motion.div
              className="relative z-10 w-[245px] sm:w-[280px] lg:w-[310px]"
              style={{
                y: scrollPhoneY,
                scale: scrollPhoneScale,
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
            >
              {!heroImgError ? (
                <div
                  className="relative animate-float-slow"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)',
                    maskImage:
                      'linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)',
                  }}
                >
                  <div className="rounded-[40px] sm:rounded-[44px] p-[7px] bg-gradient-to-b from-[#444452] via-[#1D1D26] to-[#111116] shadow-[0_32px_65px_rgba(0,0,0,0.92)] ring-1 ring-white/15">
                    <div className="rounded-[34px] sm:rounded-[38px] overflow-hidden bg-[#08080D]">
                      <img
                        src={HERO_CENTER_SRC}
                        alt="FitTier S-Tier dial showing 95 out of 100 score and 7-day momentum curve"
                        onError={() => setHeroImgError(true)}
                        className="w-full h-auto block select-none"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center space-y-3 bg-[#18181E] rounded-3xl aspect-[9/19] flex flex-col items-center justify-center">
                  <div className="font-display text-7xl font-bold text-[#F7D54A] animate-tier-glow">
                    S
                  </div>
                  <div className="font-display text-2xl font-bold tabular-nums text-[#F5F5F8]">
                    Locked in
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

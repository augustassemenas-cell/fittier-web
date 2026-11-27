import React, { useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { FAQ_ITEMS } from '../data/fittierData';
import {
  APP_STORE_URL,
  AppStoreBadge,
  FitTierAppIcon,
  PRIVACY_URL,
  SUPPORT_EMAIL,
  TERMS_URL,
} from './AppStoreBadge';
import { GlowCard } from './GlowCard';

export const PricingFaqFooter: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const pricingRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: pricingRef,
    offset: ['start end', 'end start'],
  });
  const shimmerX = useTransform(scrollYProgress, [0, 1], ['-90%', '190%']);
  const featuredScale = useTransform(scrollYProgress, [0, 0.45, 0.85], [0.97, 1.015, 1]);

  return (
    <>
      {/* Pricing / Paywall */}
      <section id="pricing" ref={pricingRef} className="py-12 md:py-20 border-b border-[#24242D]">
        <div className="max-w-[1140px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <h2
              className="font-display font-bold tracking-tight text-[#F5F5F8]"
              style={{ fontSize: 'clamp(1.85rem, 3.3vw, 2.65rem)', textWrap: 'balance' }}
            >
              Start free. Unlock AI when ready.
            </h2>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {/* Pro Monthly */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <GlowCard
                className="h-full rounded-3xl bg-[#18181E] border border-[#262630] p-7"
                glowColor="rgba(124, 108, 240, 0.14)"
              >
                <div>
                  <div className="font-display text-lg font-bold text-[#F5F5F8]">FitTier Pro</div>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-bold tracking-tight tabular-nums text-[#F5F5F8]">
                      $7.99
                    </span>
                    <span className="text-sm text-[#9A9AA8]">/ month</span>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-[#262630] space-y-2.5 text-sm text-[#9A9AA8]">
                    <li>Daily AI score &amp; S–F tier</li>
                    <li>Photo &amp; text meal calorie AI</li>
                    <li>Tier Coach &amp; full calendar</li>
                  </ul>
                </div>

                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#0D0D11] border border-[#262630] hover:border-[#7C6CF0] text-[#F5F5F8] text-sm font-semibold transition-colors"
                >
                  Get FitTier Pro
                </a>
              </GlowCard>
            </motion.div>

            {/* Pro Annual - Best Value (Appears first on mobile Paywall with scroll-linked spotlight) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: 0, ease: [0.16, 1, 0.3, 1] }}
              style={{ scale: featuredScale }}
              className="order-first lg:order-none h-full"
            >
              <GlowCard
                className="h-full rounded-3xl bg-[#18181E] border-2 border-[#7C6CF0] p-7 shadow-2xl shadow-[#7C6CF0]/20 relative overflow-hidden"
                glowColor="rgba(247, 213, 74, 0.18)"
              >
                <motion.div
                  aria-hidden="true"
                  style={{ x: shimmerX }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
                />
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-lg font-bold text-[#F5F5F8]">
                      FitTier Pro Annual
                    </span>
                    <span className="text-xs font-display font-bold text-[#F7D54A]">
                      Best value
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-bold tracking-tight tabular-nums text-[#F5F5F8]">
                      $39.99
                    </span>
                    <span className="text-sm text-[#9A9AA8]">/ year</span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-[#5DB65C] tabular-nums">
                    3-day free trial · Save 58%
                  </p>

                  <ul className="mt-6 pt-5 border-t border-[#262630] space-y-2.5 text-sm text-[#F5F5F8]">
                    <li>3 days free to try everything</li>
                    <li>Photo &amp; text meal calorie AI</li>
                    <li>Tier Coach &amp; personal plan</li>
                  </ul>
                </div>

                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/cta mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7C6CF0] hover:bg-[#6c5ce7] text-white text-sm font-semibold transition-colors shadow-lg shadow-[#7C6CF0]/30"
                >
                  <span>Start 3-Day Free Trial</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-1" aria-hidden="true" />
                </a>
              </GlowCard>
            </motion.div>

            {/* Unlimited */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <GlowCard
                className="h-full rounded-3xl bg-[#18181E] border border-[#262630] p-7"
                glowColor="rgba(247, 213, 74, 0.14)"
              >
                <div>
                  <div className="font-display text-lg font-bold text-[#F5F5F8]">
                    FitTier Unlimited
                  </div>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-bold tracking-tight tabular-nums text-[#F5F5F8]">
                      $24.99
                    </span>
                    <span className="text-sm text-[#9A9AA8]">/ month</span>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-[#262630] space-y-2.5 text-sm text-[#9A9AA8]">
                    <li>Everything in FitTier Pro</li>
                    <li>Highest AI photo &amp; workout limits</li>
                    <li>Extended Tier Coach sessions</li>
                  </ul>
                </div>

                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#0D0D11] border border-[#262630] hover:border-[#7C6CF0] text-[#F5F5F8] text-sm font-semibold transition-colors"
                >
                  Get FitTier Unlimited
                </a>
              </GlowCard>
            </motion.div>
          </div>

          <p className="mt-5 text-xs text-[#8E8E98] max-w-2xl leading-relaxed">
            Auto-renews unless canceled 24h before period end. Manage anytime in Apple ID settings.
          </p>
        </div>
      </section>

      {/* Compact FAQ */}
      <section id="faq" className="py-14 md:py-20 border-b border-[#24242D]">
        <div className="max-w-[1140px] mx-auto px-6">
          <h2
            className="font-display font-bold tracking-tight text-[#F5F5F8]"
            style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', textWrap: 'balance' }}
          >
            Common questions
          </h2>

          <div className="mt-6 max-w-3xl divide-y divide-[#24242D] border-t border-b border-[#24242D]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6CF0] rounded-sm cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-[#F5F5F8]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9A9AA8] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#7C6CF0]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p className="pb-4 text-sm text-[#9A9AA8] leading-relaxed max-w-[66ch]">
                          {item.a}
                          {item.link && (
                            <>
                              {' '}
                              <a
                                href={item.link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#7C6CF0] hover:underline font-medium"
                              >
                                {item.link.label}
                              </a>
                              .
                            </>
                          )}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-14 md:py-20 border-b border-[#24242D]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[1140px] mx-auto px-6 text-center"
        >
          <div className="flex justify-center mb-5">
            <FitTierAppIcon size="lg" />
          </div>
          <h2
            className="font-display font-bold tracking-tight text-[#F5F5F8]"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)', textWrap: 'balance' }}
          >
            Get your tier.
          </h2>

          <div className="mt-7 flex justify-center">
            <AppStoreBadge size="lg" />
          </div>
        </motion.div>
      </section>

      {/* Quiet Footer */}
      <footer className="pt-8 pb-24 md:pb-10">
        <div className="max-w-[1140px] mx-auto px-6 space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9A9AA8]">
            <div className="flex items-center gap-3">
              <span className="font-display text-base font-bold text-[#F5F5F8]">FitTier</span>
              <span aria-hidden="true">·</span>
              <span>&copy; 2026 FitTier</span>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={PRIVACY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F5F8] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href={TERMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F5F8] transition-colors"
              >
                Terms of Use (EULA)
              </a>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="hover:text-[#F5F5F8] transition-colors"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
          </div>

          <nav aria-label="Guides" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#8E8E98]">
            <a href="/ai-calorie-tracker.html" className="hover:text-[#F5F5F8] transition-colors">AI calorie tracker</a>
            <a href="/calorie-counter-app.html" className="hover:text-[#F5F5F8] transition-colors">Calorie counter app</a>
            <a href="/macro-tracker-app.html" className="hover:text-[#F5F5F8] transition-colors">Macro tracker</a>
            <a href="/protein-tracker.html" className="hover:text-[#F5F5F8] transition-colors">Protein tracker</a>
            <a href="/food-photo-calorie-scanner.html" className="hover:text-[#F5F5F8] transition-colors">Food photo scanner</a>
            <a href="/daily-fitness-score.html" className="hover:text-[#F5F5F8] transition-colors">Daily fitness score</a>
            <a href="/sleep-and-recovery-score.html" className="hover:text-[#F5F5F8] transition-colors">Sleep and recovery</a>
            <a href="/fitness-streak-habit-tracker.html" className="hover:text-[#F5F5F8] transition-colors">Streak tracker</a>
            <a href="/how-to-lose-weight-calorie-deficit.html" className="hover:text-[#F5F5F8] transition-colors">Calorie deficit basics</a>
          </nav>

          <p className="text-[11px] text-[#8E8E98] leading-relaxed max-w-3xl">
            FitTier is a habit and fitness tracker, not medical advice.
          </p>
        </div>
      </footer>

      {/* Sticky Mobile App Store CTA Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#262630] bg-[#0D0D11]/95 backdrop-blur-md px-4 py-2">
        <AppStoreBadge size="sm" fullWidth />
      </div>
    </>
  );
};

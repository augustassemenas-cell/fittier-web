import { MotionConfig } from 'motion/react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { PointerAura } from './components/PointerAura';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AppShowcase } from './components/AppShowcase';
import { PricingFaqFooter } from './components/PricingFaqFooter';

export default function App() {
  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0D0D11] text-[#F5F5F8]">
        <ScrollProgressBar />
        <PointerAura />
        <div className="relative z-10">
          <Navbar onNavigate={handleNavigate} />

          <main>
            <HeroSection />
            <AppShowcase />
            <PricingFaqFooter />
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}

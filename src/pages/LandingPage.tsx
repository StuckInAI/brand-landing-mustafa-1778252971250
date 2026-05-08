import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import PricingSection from '@/components/sections/PricingSection';
import CareersSection from '@/components/sections/CareersSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import PaymentSection from '@/components/sections/PaymentSection';
import CtaSection from '@/components/sections/CtaSection';

export default function LandingPage() {
  return (
    <div>
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <PaymentSection />
        <CareersSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

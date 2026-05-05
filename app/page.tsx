import { SiteHeader } from '../components/layout/SiteHeader';
import { HeroSection } from '../components/sections/HeroSection';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { PlatformSection } from '../components/sections/PlatformSection';
import { PricingSection } from '../components/sections/PricingSection';
import { FAQSection } from '../components/sections/FAQSection';
import { FooterSection } from '../components/layout/FooterSection';
import { ScrollToTop } from '../components/ui/ScrollToTop';

export default function Page() {
  return (
    <main>
      <SiteHeader />
      <HeroSection />
      <HowItWorksSection />
      <PlatformSection />
      <PricingSection />
      <FAQSection />
      <FooterSection />
      <ScrollToTop />
    </main>
  );
}

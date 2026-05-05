import { SiteHeader } from '../../components/layout/SiteHeader';
import { SignInSection } from '../../components/sections/SignInSection';
import { ScrollToTop } from '../../components/ui/ScrollToTop';

export default function SignInPage() {
  return (
    <main>
      <SiteHeader />
      <SignInSection />
      <ScrollToTop />
    </main>
  );
}

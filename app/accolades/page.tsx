import AccoladesHero from '../components/Accolades/AccoladesHero';
import RecentAwards from '../components/Accolades/Awards/RecentAwards';
import BarBookFeature from '../components/Accolades/BarBookFeature';
import Celebrated from '../components/Accolades/Celebrated';
import PressHighlights from '../components/Accolades/Press/PressHighlights';
import PressReleasesFeature from '../components/Accolades/Press/PressReleasesFeature';
import ShopBannerCocktails from '../components/Cocktails/ShopBannerCocktails';
import FooterMerch from '../components/FooterMerchCarousel/FooterMerch';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: '/accolades',
  },
};
export default function Accolades() {
  return (
    <div className="flex min-h-screen items-center justify-center overflow-x-hidden">
      <main className="flex min-h-screen w-full flex-col items-center justify-between">
        <AccoladesHero />
        <Celebrated />
        <RecentAwards />
        <PressHighlights />
        <PressReleasesFeature />
        <BarBookFeature />
        <ShopBannerCocktails />
        <FooterMerch />
      </main>
    </div>
  );
}

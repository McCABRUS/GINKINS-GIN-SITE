import type { Metadata } from 'next';
import PressReleaseHero from '@/components/PressReleases/PressReleaseHero';
import PressReleaseArticle from '@/components/PressReleases/PressReleaseArticle';
import PressReleaseAbout from '@/components/PressReleases/PressReleaseAbout';
import PressReleaseMediaContact from '@/components/PressReleases/PressReleaseMediaContact';

export const metadata: Metadata = {
  title: 'Ginkins Gin Releases Golden Bloom | Press Release',
  description:
    'Louisville-based gin brand introduces botanical elegance and refined flavors to the spirits market with Golden Bloom.',
  alternates: {
    canonical: '/press-releases/december-1',
  },
};

export default function December1PressRelease() {
  return (
    <main className="w-full overflow-x-hidden">
      <PressReleaseHero
        date="Louisville, Ky. (Dec. 1, 2026)"
        desktopTitleLines={['Ginkins Gin', 'Releases', 'Golden Bloom']}
        mobileTitle="Ginkins Gin Releases Golden Bloom gin for the holidays"
        summary="Louisville-based gin brand introduces botanical elegance and refined flavors to spirits market"
        sectionHeading="Gin For the Holidays"
      />
      <PressReleaseArticle />
      <PressReleaseAbout />
      <PressReleaseMediaContact />
    </main>
  );
}

import Image from 'next/image';
import { barlow, cormorant } from '@/ui/fonts';
import TrackableLink from '../../TrackableLink';

const pressReleaseHref = '/press-releases/december-1/';
const pressReleaseImage = '/imgs/press/goldegin-press-photo-holiday.webp';

function PressReleaseCard({ mobile = false }: { mobile?: boolean }) {
  return (
    <div
      className={`flex w-full flex-col items-center text-center ${
        mobile ? 'max-w-[314px]' : 'max-w-[1214px]'
      }`}
    >
      <Image
        src={pressReleaseImage}
        alt="Ginkins Gin Golden Bloom shared during a holiday gathering"
        width={314}
        height={381}
        className="h-[381px] w-[314px] max-w-full object-cover"
        draggable={false}
      />
      <p
        className={`${barlow.className} mt-6 text-base font-normal uppercase leading-6 text-[#6d7275] lg:text-lg lg:leading-7`}
      >
        LOUISVILLE, Ky. (Dec. 1, 2026)
      </p>
      <h3
        className={`${cormorant.className} mb-0! mt-6! w-full text-2xl! font-medium! uppercase! leading-8! text-[#d4bb40]! lg:text-[36px]! lg:leading-10!`}
      >
        Golden Bloom Gin for the holidays
      </h3>
      {mobile && (
        <TrackableLink
          href={pressReleaseHref}
          eventName="click_press_release_read_more"
          location="Accolades"
          className={`${barlow.className} mt-6 inline-flex items-center justify-center bg-[#ac1f2c] px-5 py-1.5 text-lg font-normal uppercase leading-7 text-white transition-colors hover:bg-[#611119]`}
        >
          READ MORE
        </TrackableLink>
      )}
    </div>
  );
}

export default function PressReleasesFeature() {
  return (
    <section aria-label="Press Releases" className="w-full bg-[#1e1e1e]">
      <div className="mx-auto hidden min-h-[914px] w-full flex-col items-center px-5 pt-8 pb-[41px] lg:flex">
        <div className="flex flex-col items-center text-center">
          <p
            className={`${cormorant.className} mb-0 text-[36px] font-medium uppercase leading-10 text-[#6d7275]`}
          >
            READ
          </p>
          <h2
            className={`${cormorant.className} mb-0 mt-5 text-center text-[96px]! font-medium! uppercase leading-[100px]! text-[#e3d384]!`}
          >
            PRESS RELEASES
          </h2>
        </div>

        <div className="mt-16 flex w-full justify-center">
          <PressReleaseCard />
        </div>

        <TrackableLink
          href={pressReleaseHref}
          eventName="click_press_release_read_more"
          location="Accolades"
          className={`${barlow.className} mt-20 inline-flex h-10 items-center justify-center bg-[#ac1f2c] px-5 py-1.5 text-lg font-normal uppercase leading-7 text-white transition-colors hover:bg-[#611119]`}
        >
          READ MORE
        </TrackableLink>
      </div>

      <div className="flex min-h-[964px] w-full flex-col items-center px-5 pt-[128px] pb-[62px] lg:hidden">
        <p
          className={`${cormorant.className} mb-0 text-center text-2xl font-medium uppercase leading-8 text-[#6d7275]`}
        >
          READ
        </p>
        <h2
          className={`${cormorant.className} mb-0 mt-9 max-w-[280px] text-center text-5xl! font-medium! uppercase leading-[48px]! text-[#e3d384]!`}
        >
          PRESS RELEASES
        </h2>
        <div className="mt-8 w-full max-w-[314px]">
          <PressReleaseCard mobile />
        </div>
      </div>
    </section>
  );
}

import Image from 'next/image';
import { barlow, cormorant } from '@/ui/fonts';
import PressReleaseMobileGallery from './PressReleaseMobileGallery';

const pressImages = {
  holiday: {
    src: '/imgs/press/goldegin-press-photo-holiday.webp',
    alt: 'Guests celebrating the holidays with Ginkins Golden Bloom Gin beside a Christmas tree',
  },
  gallery: [
    {
      id: 'golden-bloom-holiday-toast',
      src: '/imgs/press/goldegin-press-photo-carrusel-01.webp',
      alt: 'Guest holding a bottle of Ginkins Golden Bloom Gin at a holiday gathering',
    },
    {
      id: 'golden-bloom-bottle-presentation',
      src: '/imgs/press/goldegin-press-photo-carrusel-03.webp',
      alt: 'Hands presenting a bottle of Ginkins Golden Bloom Gin',
    },
    {
      id: 'golden-bloom-product-detail',
      src: '/imgs/press/goldegin-press-photo-carrusel-02.webp',
      alt: 'Close-up of the Ginkins Golden Bloom Gin bottle and label',
    },
  ],
};

type PressPhotoProps = {
  src: string;
  alt: string;
  className: string;
  sizes: string;
  priority?: boolean;
};

function PressPhoto({
  src,
  alt,
  className,
  sizes,
  priority = false,
}: PressPhotoProps) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover object-center"
        priority={priority}
        draggable={false}
      />
    </div>
  );
}

function ArticleCopy({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className="flex flex-col gap-8">
      <p
        className={`${barlow.className} text-base font-normal leading-6 text-(color:--primary-black) lg:text-lg lg:font-medium lg:leading-7`}
      >
        Louisville-based handcrafted small batch gin brand Ginkins Gin announces
        the release of its Golden Bloom Gin just in time for the holidays — the
        Bluegrass bred brand’s second product to join the core lineup alongside
        its flagship Louisville Dry Gin. For more information, visit{' '}
        <a
          href="https://ginkinsgin.com/"
          className={`${mobile ? 'text-(color:--primary-black)' : 'text-(color:--primary-red-200)'} underline underline-offset-2`}
        >
          GinkinsGin.com
        </a>
        .
      </p>

      <div
        className={`${barlow.className} space-y-4 text-base font-normal leading-6 text-(color:--primary-black)`}
      >
        <p>
          Ginkins Gin is a premium, award-winning gin crafted in Louisville,
          Kentucky, bringing a fresh perspective to a category ready for
          distinction. Founded in 2022 by Master Distiller Scott Ginkins and
          inspired by Kentucky’s rich distilling heritage, Ginkins Gin set out
          to prove that world-class gin can thrive in Bourbon Country, too.
        </p>
        <p>
          “With Golden Bloom, we wanted to explore a different expression of gin
          — one that celebrates the elegance of botanicals through a distinctly
          floral character, said Master Distiller Scott Ginkins.
        </p>
      </div>

      <blockquote
        className={`${cormorant.className} w-full text-3xl font-medium italic leading-9 text-(color:--primary-red-main) lg:mr-4 lg:w-[calc(100%+16px)] lg:text-4xl lg:leading-10`}
      >
        “Elderflower brings a beautiful dimension to the spirit, allowing us to
        create something delicate yet full of personality. It’s a gin that
        invites you to discover something unexpected.”
      </blockquote>

      <div
        className={`${barlow.className} space-y-4 text-base font-normal leading-6 text-(color:--primary-black)`}
      >
        <p>
          Golden Bloom Gin is an elegant, floral-forward expression, with
          delicate elderflower notes at its heart. Its aromatic character
          unfolds with soft botanical nuances and a subtle hint of orange peel,
          revealing a refined balance of floral complexity and a smooth,
          graceful finish.{' '}
          <strong className="font-bold">
            Distinctly floral rather than sweet, Golden Bloom offers a
            sophisticated interpretation of gin,
          </strong>{' '}
          crafted for those who appreciate subtlety, balance, and character.
        </p>
        <p>
          <strong className="font-bold">
            “We believe every expression should have its own story to tell,”
          </strong>{' '}
          said Ginkins. “Golden Bloom reflects our commitment to creating
          spirits that are distinctive, thoughtfully crafted, and meant to bring
          people together. We’re proud to introduce another expression of our
          Louisville-born brand and invite people to experience what makes
          Ginkins different.”
        </p>
      </div>

      <div
        className="w-full border-t"
        style={{ borderColor: 'var(--primary-red-main)' }}
        aria-hidden="true"
      />

      <p
        className={`${barlow.className} text-base font-normal leading-6 text-(color:--primary-red-main)`}
      >
        <strong className="font-bold">Golden Bloom, MSRP $44.95/750mL,</strong>{' '}
        is available now for purchase at select retailers, bars and restaurants
        in the region, with plans to expand its distribution footprint in the
        coming months.
      </p>
    </div>
  );
}

function DesktopGallery() {
  return (
    <div className="relative z-20 -mb-24 mt-10 grid grid-cols-3 items-start gap-5">
      {pressImages.gallery.map((image) => (
        <PressPhoto
          key={image.id}
          src={image.src}
          alt={image.alt}
          className="aspect-[391/563]"
          sizes="(min-width: 1024px) 30vw, 86vw"
        />
      ))}
    </div>
  );
}

export default function PressReleaseArticle() {
  return (
    <section
      aria-label="Golden Bloom Gin press release details"
      className="relative w-full overflow-visible bg-(--secondary-beige)"
    >
      <div className="mx-auto hidden w-full max-xl:px-5 max-4xl:px-37.25 md:max-w-480 lg:block">
        <div className="grid grid-cols-1 items-start gap-16 pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,46.87%)] lg:gap-[clamp(2rem,5.3vw,5rem)] lg:pt-12 xl:pt-24">
          <article>
            <ArticleCopy />
          </article>
          <PressPhoto
            src={pressImages.holiday.src}
            alt={pressImages.holiday.alt}
            className="aspect-[569/810]"
            sizes="(min-width: 1024px) 46.87vw, 100vw"
            priority
          />
        </div>
        <DesktopGallery />
      </div>

      <div className="w-full bg-(--secondary-beige) lg:hidden">
        <PressPhoto
          src={pressImages.holiday.src}
          alt={pressImages.holiday.alt}
          className="h-[500px]"
          sizes="100vw"
          priority
        />
        <div className="mx-auto max-w-160 px-5 py-12">
          <ArticleCopy mobile />
        </div>
        <PressReleaseMobileGallery images={pressImages.gallery} />
      </div>
    </section>
  );
}

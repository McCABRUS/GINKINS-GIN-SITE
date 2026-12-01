import { barlow, cormorant } from '@/ui/fonts';

const aboutCopy = (
  <>
    Ginkins Gin is redefining what it means to craft premium gin in the heart of
    Kentucky bourbon country. Founded in Louisville by Master Distiller Scott
    Ginkins, whose passion for the craft led him to study brewing and distilling
    at Heriot-Watt University in Edinburgh, Scotland, Ginkins brings together
    Scottish distilling knowledge and Kentucky craftsmanship. Ginkins
    Distillery’s signature Louisville Dry Gin is exceptionally smooth and
    citrus-forward, crafted with Kentucky limestone-filtered water and no added
    sugar or artificial additives. Presented in a distinctive quilt-inspired
    bottle that celebrates connection and individuality, Ginkins is designed to
    stand apart —from what’s inside the bottle to the experiences it inspires.
    For more information, visit{' '}
    <a
      href="https://ginkinsgin.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-(--primary-gold-main) underline underline-offset-2"
    >
      GinkinsGin.com
    </a>{' '}
    and follow on{' '}
    <a
      href="https://www.instagram.com/ginkinsgin/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-(--primary-gold-main) underline underline-offset-2"
    >
      Instagram
    </a>{' '}
    and{' '}
    <a
      href="https://www.linkedin.com/company/ginkins-distillery/home/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-(--primary-gold-main) underline underline-offset-2"
    >
      LinkedIn.
    </a>
  </>
);

export default function PressReleaseAbout() {
  return (
    <section
      aria-label="About Ginkins Gin"
      className="relative w-full bg-(--primary-black) text-background"
    >
      <div className="mx-auto hidden min-h-122.75 w-[calc(100%-40px)] max-w-302.75 pt-37.5 pb-5.25 lg:block">
        <div className="grid min-h-80 grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] items-start gap-20">
          <h2
            className={`${cormorant.className} m-0 text-[56px]! font-normal! leading-16.75! normal-case! text-background!`}
          >
            About Ginkins Gin
            <br />
            (Louisville, Ky.)
          </h2>

          <div aria-hidden="true" className="h-80 w-px bg-background" />

          <p
            className={`${barlow.className} m-0 text-base font-normal leading-6 text-background`}
          >
            {aboutCopy}
          </p>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-120 flex-col items-center gap-12 px-5 py-14 lg:hidden">
        <h2
          className={`${cormorant.className} m-0 self-stretch text-center text-[28px]! font-normal! leading-9! normal-case! text-background!`}
        >
          About Ginkins Gin
          <br />
          (Louisville, Ky.)
        </h2>

        <div
          aria-hidden="true"
          className="h-px w-full max-w-80 bg-background"
        />

        <div className="w-full px-5">
          <p
            className={`${barlow.className} m-0 text-base font-normal leading-6 text-background`}
          >
            {aboutCopy}
          </p>
        </div>
      </div>
    </section>
  );
}

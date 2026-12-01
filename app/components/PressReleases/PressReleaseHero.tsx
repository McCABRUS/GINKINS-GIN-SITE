import Image from 'next/image';
import { barlow, cormorant } from '@/ui/fonts';

type PressReleaseHeroProps = {
  date: string;
  desktopTitleLines: string[];
  mobileTitle: string;
  summary: string;
  sectionHeading: string;
};

const isotypeImage = '/imgs/home/ginkins-gin-isotype.svg';

export default function PressReleaseHero({
  date,
  desktopTitleLines,
  mobileTitle,
  summary,
  sectionHeading,
}: PressReleaseHeroProps) {
  return (
    <section
      aria-label="Ginkins Gin Golden Bloom press release"
      className="w-full overflow-hidden bg-(--primary-red-main) text-background"
    >
      <div className="flex min-h-182.75 w-full flex-col items-center justify-center gap-16 px-9 py-20 lg:hidden">
        <Image
          src={isotypeImage}
          alt=""
          aria-hidden
          width={60}
          height={60}
          priority
          draggable={false}
          className="h-15 w-15 shrink-0"
        />

        <div className="flex w-full max-w-80 flex-col items-center gap-4">
          <p
            className={`${barlow.className} self-stretch text-center text-lg font-normal uppercase leading-7 text-(--primary-gold-main) underline underline-offset-2`}
          >
            {date}
          </p>
          <h1
            id="press-release-title-mobile"
            className={`${cormorant.className} w-full text-center text-5xl! font-medium! uppercase leading-12! text-background!`}
          >
            {mobileTitle}
          </h1>
        </div>

        <p
          className={`${cormorant.className} w-full max-w-72 text-center text-3xl font-medium leading-[1.2] text-(--primary-gold-main)`}
        >
          {summary}
        </p>
      </div>

      <div className="hidden h-190.75 w-full lg:block">
        <div className="mx-auto h-full w-full max-xl:px-5 max-4xl:px-37.25 md:max-w-480">
          <div className="grid grid-cols-[minmax(0,1fr)_18rem] items-start gap-[clamp(2rem,9.52vw,9rem)] pt-40">
            <div className="flex min-w-0 flex-col items-start gap-4">
              <p
                className={`${barlow.className} text-lg font-normal uppercase leading-7 text-(--primary-gold-main) underline underline-offset-2`}
              >
                {date}
              </p>
              <h1
                id="press-release-title-desktop"
                className={`${cormorant.className} text-[clamp(48px,5.95vw,90px)]! font-bold! uppercase leading-25! text-background!`}
              >
                {desktopTitleLines.map((line) => (
                  <span className="block" key={line}>
                    {line}
                  </span>
                ))}
              </h1>
            </div>

            <div className="flex w-72 flex-col items-end gap-5">
              <p
                className={`${cormorant.className} h-56 w-full text-right text-4xl! font-medium! italic! leading-10! text-(--primary-gold-main)!`}
              >
                {summary}
              </p>
              <div className="flex h-24 w-20.25 shrink-0">
                <Image
                  src={isotypeImage}
                  alt=""
                  aria-hidden
                  width={81}
                  height={81}
                  priority
                  draggable={false}
                  className="h-20.25 w-20.25 shrink-0"
                />
              </div>
            </div>
          </div>

          <h2
            className={`${cormorant.className} mt-[clamp(5rem,8.5vw,8rem)] text-[56px]! font-bold! leading-16.75! normal-case! text-background!`}
          >
            {sectionHeading}
          </h2>
        </div>
      </div>
    </section>
  );
}

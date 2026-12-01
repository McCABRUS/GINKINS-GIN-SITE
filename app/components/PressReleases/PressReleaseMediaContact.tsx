import { barlow, cormorant } from '@/ui/fonts';
import TrackableA from '@/components/TrackableA';

type SocialNetwork = 'facebook' | 'instagram' | 'linkedin';

type SocialLink = {
  name: string;
  href: string;
  eventName: string;
  network: SocialNetwork;
};

const socialLinks: SocialLink[] = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/EstesPublicRelations/',
    eventName: 'click_press_release_facebook',
    network: 'facebook',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/estespublicrelations/',
    eventName: 'click_press_release_instagram',
    network: 'instagram',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/estes-public-relations',
    eventName: 'click_press_release_linkedin',
    network: 'linkedin',
  },
];

function SocialIcon({ network }: { network: SocialNetwork }) {
  if (network === 'facebook') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5 shrink-0"
        fill="currentColor"
      >
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.026 10.125 11.927v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.698 4.533-4.698 1.312 0 2.686.236 2.686.236v2.953h-1.513c-1.49 0-1.953.93-1.953 1.886v2.286h3.328l-.532 3.49h-2.796V24C19.612 23.099 24 18.092 24 12.073Z" />
      </svg>
    );
  }

  if (network === 'instagram') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.85-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.353V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

function ContactDetails({ mobile = false }: { mobile?: boolean }) {
  const alignment = mobile
    ? 'items-center text-center'
    : 'items-start text-left';

  return (
    <div className={`flex flex-col ${alignment}`}>
      <p
        className={`${barlow.className} text-base font-normal leading-6 text-(color:--primary-black)`}
      >
        Aubrey Stemle
      </p>
      <TrackableA
        href="mailto:Aubrey@EstesPR.com"
        eventName="click_press_release_aubrey_email"
        location="press_release_contact"
        className={`${barlow.className} text-base font-normal leading-6 text-(color:--primary-red-main) underline underline-offset-2`}
      >
        Aubrey@EstesPR.com
      </TrackableA>
      <p
        className={`${barlow.className} text-base font-normal leading-6 text-(color:--primary-black)`}
      >
        Jamie Estes
      </p>
      <TrackableA
        href="mailto:jamie@estespr.com"
        eventName="click_press_release_jamie_email"
        location="press_release_contact"
        className={`${barlow.className} text-base font-normal leading-6 text-(color:--primary-red-main) underline underline-offset-2`}
      >
        Jamie@EstesPR.com
      </TrackableA>
      <p
        className={`${barlow.className} text-base font-normal leading-6 text-(color:--primary-black)`}
      >
        Estes Public Relations
      </p>
      <TrackableA
        href="tel:+15027210335"
        eventName="click_press_release_phone"
        location="press_release_contact"
        className={`${barlow.className} text-base font-normal leading-6 text-(color:--primary-red-main) underline underline-offset-2`}
      >
        (502) 721-0335
      </TrackableA>
    </div>
  );
}

function SocialLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <ul className="flex w-full flex-col">
      {socialLinks.map((social) => (
        <li
          key={social.network}
          className={`py-2 ${mobile ? 'flex justify-center' : 'flex justify-start'}`}
        >
          <TrackableA
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            eventName={social.eventName}
            location="press_release_contact"
            className={`${barlow.className} inline-flex min-h-6 items-center gap-2 text-base font-normal leading-6 text-(color:--primary-red-main) transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--primary-red-main) ${mobile ? 'justify-center' : 'justify-start'}`}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center">
              <SocialIcon network={social.network} />
            </span>
            <span>{social.name}</span>
          </TrackableA>
        </li>
      ))}
    </ul>
  );
}

export default function PressReleaseMediaContact() {
  return (
    <section
      aria-label="Media inquiries and public relations contacts"
      className="w-full bg-(--primary-gold-main)"
    >
      <div className="mx-auto hidden min-h-96 w-full max-xl:px-5 max-4xl:px-37.25 md:max-w-480 lg:grid lg:grid-cols-[55.2%_44.8%] lg:items-start lg:py-24">
        <div className="flex flex-col items-start gap-5">
          <h2
            className={`${cormorant.className} m-0 text-4xl! font-medium! italic! leading-10! normal-case! text-(color:--primary-black)!`}
          >
            For media inquiries, please contact:
          </h2>
          <ContactDetails />
        </div>

        <SocialLinks />
      </div>

      <div className="mx-auto flex w-full max-w-160 flex-col items-center gap-20 px-5 py-14 lg:hidden">
        <div className="flex w-full flex-col items-center gap-5">
          <h2
            className={`${cormorant.className} m-0 self-stretch text-center text-4xl! font-medium! italic! leading-10! normal-case! text-(color:--primary-black)!`}
          >
            For media inquiries, please contact:
          </h2>
          <ContactDetails mobile />
        </div>

        <SocialLinks mobile />
      </div>
    </section>
  );
}

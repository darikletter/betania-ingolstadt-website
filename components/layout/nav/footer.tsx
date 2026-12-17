import Link from 'next/link';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Icon } from '../../icon';
import LocaleSwitcher from '../../locale-switcher/locale-switcher';
import {
  GlobalHeader,
  GlobalServices,
  GlobalLegal,
  GlobalSharedSocial,
  GlobalSharedContact,
  Maybe,
} from '../../../tina/__generated__/types';
import { Section } from '../section';
import { Separator } from '../../ui/separator';
import { PosterAddress } from '../../brand/poster';

interface FooterProps {
  header?: Maybe<GlobalHeader>;
  services?: Maybe<Array<Maybe<GlobalServices>>>;
  legal?: Maybe<Array<Maybe<GlobalLegal>>>;
  social?: Maybe<Array<Maybe<GlobalSharedSocial>>>;
  contact?: Maybe<GlobalSharedContact>;
}

const getSocialLabel = (url?: string | null) => {
  if (!url) {
    return 'Open social media profile (opens in a new tab)';
  }

  if (url.includes('instagram.com')) {
    return 'Open Instagram profile (opens in a new tab)';
  }

  if (url.includes('facebook.com')) {
    return 'Open Facebook profile (opens in a new tab)';
  }

  if (url.includes('youtube.com')) {
    return 'Open YouTube channel (opens in a new tab)';
  }

  if (url.includes('x.com') || url.includes('twitter.com')) {
    return 'Open X profile (opens in a new tab)';
  }

  if (url.includes('linkedin.com')) {
    return 'Open LinkedIn profile (opens in a new tab)';
  }

  return 'Open social media profile (opens in a new tab)';
};

export const Footer = async ({
  header,
  services,
  legal,
  social,
  contact,
}: FooterProps) => {
  const t = await getTranslations();

  return (
    <footer className="relative bg-footer text-footer-foreground">
      <div className="h-2 bg-primary" aria-hidden="true" />
      <Section fullWidth className="mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Image
                src="/uploads/logos/logo-transparent-weiss.png"
                alt="Logo"
                width={40}
                height={40}
              />
              <span className="font-poster text-base">
                {header?.name || 'Betania Ingolstadt'}
              </span>
            </div>
            {header?.tagline && (
              <p className="text-footer-muted">{header.tagline!}</p>
            )}
            {process.env.NEXT_PUBLIC_ENABLE_LOCALE_SWITCHER === 'true' && (
              <LocaleSwitcher className="text-footer-foreground border-footer-border" />
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold tracking-widest text-primary">{t('Contact.quickLinks')}</h3>
            <ul className="space-y-2 text-footer-muted">
              {header?.nav?.map((link) => (
                <li key={link?.href}>
                  <Link
                    className="hover:text-footer-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden rounded-sm"
                    href={link!.href!}
                  >
                    <span className="text-nowrap">{link?.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h3 className="mb-4 text-sm font-bold tracking-widest text-primary">{t('Contact.Services')}</h3>
            <ul className="space-y-2 text-footer-muted">
              {services?.map((service, index: number) => (
                <li key={index}>{service?.time}</li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          {contact && (
            <div>
              <h3 className="mb-4 text-sm font-bold tracking-widest text-primary">{t('Contact.title')}</h3>
              <ul className="space-y-2 text-footer-muted">
                <>
                  {contact.street && contact.number && contact.ort && (
                    <li>
                      <Link
                        href="https://maps.app.goo.gl/w3A3ZUWggsQTQzJb7"
                        className="hover:text-footer-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden rounded-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {contact.street} {contact.number}, {contact.ort}
                      </Link>
                    </li>
                  )}
                  {contact.phone && (
                    <li>
                      <Link
                        href={`tel:${contact.phone}`}
                        className="hover:text-footer-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden rounded-sm"
                      >
                        {contact.phone}
                      </Link>
                    </li>
                  )}
                  {contact.email && (
                    <li>
                      <Link
                        href={`mailto:${contact.email}`}
                        className="hover:text-footer-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden rounded-sm"
                      >
                        {contact.email}
                      </Link>
                    </li>
                  )}
                </>
              </ul>
            </div>
          )}
        </div>

        {/* Bottom Section */}
        <Separator className="mt-8 bg-footer-border" />
        <div className="pt-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between">
            {/* Logo and Copyright */}
            <div className="flex flex-col md:flex-row  gap-4">
              <span className="text-footer-muted text-sm">
                {t('footer.copyright', {
                  year: new Date().getFullYear(),
                })}
              </span>

              {/* Legal Links */}
              {legal && legal.length > 0 && (
                <div className="flex items-start gap-4 text-sm">
                  {legal.map((legal) => (
                    <Link
                      key={legal!.href!}
                      href={legal!.href!}
                      className="text-footer-muted hover:text-footer-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden rounded-sm"
                    >
                      {legal?.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Social Links */}
            <div className="flex  gap-6">
              {social?.map((link, index) => (
                <Link
                  key={`${link!.icon}${index}`}
                  href={link!.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={getSocialLabel(link?.url)}
                  className="text-footer-muted hover:text-footer-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden rounded-sm"
                >
                  <Icon
                    data={{ ...link!.icon, size: 'small' }}
                    className="block text-current! opacity-100!"
                    decorative
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <PosterAddress
          street={contact?.street}
          number={contact?.number}
          ort={contact?.ort}
          className="mt-10 text-center text-footer-muted"
        />
      </Section>
    </footer>
  );
};

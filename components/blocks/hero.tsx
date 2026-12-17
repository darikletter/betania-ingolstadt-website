import Link from 'next/link';
import Image from 'next/image';
import { tinaField } from 'tinacms/dist/react';
import {
  PageBlocksHero,
  PageBlocksHeroImage,
} from '../../tina/__generated__/types';
import { Icon } from '../icon';
import { Section } from '../layout/section';
import { Button } from '../ui/button';
import { useLayout } from '../layout/layout-context';
import {
  PosterAddress,
  PosterArrow,
  PosterMark,
  PosterSignature,
} from '../brand/poster';

export const Hero = ({ data }: { data: PageBlocksHero }) => {
  const { globalSettings } = useLayout();
  const contact = globalSettings?.contact;

  return (
    <Section
      fullWidth
      background={data.background!}
      id="home"
      className="relative min-h-screen overflow-hidden"
    >
      {data.image && <ImageBlock image={data.image} />}
      <div className="absolute inset-0 bg-brand-overlay" />
      <div className="absolute inset-0 bg-grain opacity-25 mix-blend-overlay" />
      {/* Orange grain glow in the corner, as on the posts */}
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-40 size-[34rem] rounded-full bg-primary/70 blur-3xl"
      />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pt-24 pb-10">
        <div className="relative w-full max-w-2xl bg-primary p-8 text-primary-foreground shadow-2xl sm:p-12">
          <PosterMark className="absolute right-6 top-6 sm:right-10 sm:top-10" />

          {data.headline && (
            <h1
              data-tina-field={tinaField(data, 'headline')}
              className="font-poster hyphens-none [overflow-wrap:normal] pr-14 text-[min(7vw,3.5rem)]"
            >
              {data.headline}
            </h1>
          )}

          {data.tagline && (
            <p
              data-tina-field={tinaField(data, 'tagline')}
              className="mt-6 text-xl font-semibold uppercase tracking-wide sm:ml-[30%] sm:text-2xl"
            >
              {data.tagline}
            </p>
          )}

          <div className="mt-10 flex items-end justify-between gap-6">
            <PosterSignature />
            <div className="flex flex-col items-end gap-6">
              <PosterArrow />
              {data.actions && (
                <ul className="flex flex-col gap-3 sm:flex-row">
                  {data.actions.map((action) => (
                    <li key={action!.label} data-tina-field={tinaField(action)}>
                      <Button
                        asChild
                        size="lg"
                        variant={action!.type === 'link' ? 'cta-outline' : 'cta'}
                        className="px-6 text-sm font-semibold uppercase tracking-widest"
                      >
                        <Link href={action!.link!}>
                          {action?.icon && (
                            <Icon data={action?.icon} decorative />
                          )}
                          <span className="text-nowrap">{action!.label}</span>
                        </Link>
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <PosterAddress
          street={contact?.street}
          number={contact?.number}
          ort={contact?.ort}
          className="mt-10 text-white/90"
        />
      </div>
    </Section>
  );
};

const ImageBlock = ({ image }: { image: PageBlocksHeroImage }) => {
  if (!image.src) return null;

  return (
    <div className="absolute inset-0">
      <Image
        src={image.src}
        alt={image.alt || 'Hero background'}
        fill
        className="object-cover object-center grayscale contrast-110"
        priority
        quality={75}
        sizes="100vw"
      />
    </div>
  );
};

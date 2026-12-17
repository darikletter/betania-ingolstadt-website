import { iconSchema } from '@/tina/fields/icon';
import Link from 'next/link';
import Image from 'next/image';
import type { Template } from 'tinacms';
import { tinaField } from 'tinacms/dist/react';
import {
  PageBlocksHero,
  PageBlocksHeroImage,
} from '../../tina/__generated__/types';
import { Icon } from '../icon';
import { Section, sectionBlockSchemaField } from '../layout/section';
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
      className="relative grid min-h-screen pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
    >
      {/* Orange post panel */}
      <div className="relative order-2 flex flex-col justify-between gap-12 bg-primary px-6 py-12 text-primary-foreground sm:px-12 lg:order-1 lg:py-16 xl:px-20">
        <div className="flex items-start justify-between gap-6">
          <PosterSignature />
          <PosterMark size={56} />
        </div>

        <div>
          {data.headline && (
            <h1
              data-tina-field={tinaField(data, 'headline')}
              className="font-poster hyphens-none [overflow-wrap:normal] text-[min(9.5vw,4.5rem)] lg:text-[min(3.8vw,5rem)]"
            >
              {data.headline}
            </h1>
          )}

          {data.tagline && (
            <p
              data-tina-field={tinaField(data, 'tagline')}
              className="mt-6 text-xl font-semibold uppercase tracking-wide sm:text-2xl"
            >
              {data.tagline}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6">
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
                      {action?.icon && <Icon data={action?.icon} decorative />}
                      <span className="text-nowrap">{action!.label}</span>
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          )}
          <PosterArrow />
        </div>
      </div>

      {/* Black-and-white photo with grain */}
      <div className="relative order-1 min-h-[45vh] overflow-hidden lg:order-2">
        {data.image && <ImageBlock image={data.image} />}
        <div className="absolute inset-0 bg-brand-overlay opacity-60" />
        <div className="absolute inset-0 bg-grain opacity-30 mix-blend-overlay" />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-32 size-96 rounded-full bg-primary/60 blur-3xl"
        />
        <PosterAddress
          street={contact?.street}
          number={contact?.number}
          ort={contact?.ort}
          className="absolute inset-x-0 bottom-6 px-4 text-center text-white/90"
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

export const heroBlockSchema: Template = {
  name: 'hero',
  label: 'Hero',
  ui: {
    previewSrc: '/blocks/hero.png',
    defaultItem: {
      tagline: "Here's some text above the other text",
      headline: 'This Big Text is Totally Awesome',
      text: 'Phasellus scelerisque, libero eu finibus rutrum, risus risus accumsan libero, nec molestie urna dui a leo.',
    },
  },
  fields: [
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sectionBlockSchemaField as any,
    {
      type: 'string',
      label: 'Headline',
      name: 'headline',
    },
    {
      type: 'string',
      label: 'Tagline',
      name: 'tagline',
    },
    {
      label: 'Actions',
      name: 'actions',
      type: 'object',
      list: true,
      ui: {
        defaultItem: {
          label: 'Action Label',
          type: 'button',
          icon: true,
          link: '/',
        },
        itemProps: (item) => ({ label: item.label }),
      },
      fields: [
        {
          label: 'Label',
          name: 'label',
          type: 'string',
        },
        {
          label: 'Type',
          name: 'type',
          type: 'string',
          options: [
            { label: 'Button', value: 'button' },
            { label: 'Link', value: 'link' },
          ],
        },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        iconSchema as any,
        {
          label: 'Link',
          name: 'link',
          type: 'string',
        },
      ],
    },
    {
      type: 'object',
      label: 'Image',
      name: 'image',
      fields: [
        {
          name: 'src',
          label: 'Image Source',
          type: 'image',
        },
        {
          name: 'alt',
          label: 'Alt Text',
          type: 'string',
          description:
            'Describe the image for screen readers. Leave empty only if the image is decorative.',
          ui: {
            validate: (value: string) => {
              const trimmed = value?.trim() || '';
              if (!trimmed) {
                return undefined;
              }

              const generic = /^(hero|background|image|photo|picture)$/i;
              if (generic.test(trimmed)) {
                return 'Use descriptive alt text, not generic words like "image" or "background".';
              }

              return undefined;
            },
          },
        },
      ],
    },
  ],
};

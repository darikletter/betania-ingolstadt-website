/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React from 'react';
import type { Template } from 'tinacms';
import Image from 'next/image';
import { tinaField } from 'tinacms/dist/react';
import { Section } from '../layout/section';
import { sectionBlockSchemaField } from '../layout/section';
import { PageBlocksPageHeader } from '@/tina/__generated__/types';
import { Typography } from '../ui/Typography';

export const PageHeader = ({ data }: { data: PageBlocksPageHeader }) => {
  return (
    <Section className="relative overflow-hidden pt-40 m-0 max-w-none min-h-80">
      {/* Background Image */}
      {data.backgroundImage && (
        <Image
          src={data.backgroundImage}
          alt={data.backgroundImageAlt || 'Church background'}
          fill
          className="object-cover z-0 grayscale contrast-110"
          priority
          loading="eager"
          sizes="100vw"
          data-tina-field={tinaField(data, 'backgroundImage')}
        />
      )}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-brand-overlay z-10" />
      <div className="absolute inset-0 bg-grain opacity-25 mix-blend-overlay z-10" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-fit max-w-3xl bg-brand px-8 py-8 text-left sm:px-12">
        <Typography className="prose-headings:font-poster">
          <h1
            className="text-brand-foreground!"
            data-tina-field={tinaField(data, 'title')}
          >
            {data.title}
          </h1>
          {data.subtitle && (
            <p
              className="text-brand-foreground!"
              data-tina-field={tinaField(data, 'subtitle')}
            >
              {data.subtitle}
            </p>
          )}
        </Typography>
      </div>
    </Section>
  );
};

export const pageHeaderBlockSchema: Template = {
  name: 'pageHeader',
  label: 'Page Header',
  ui: {
    defaultItem: {
      title: 'Kontakt',
      subtitle: 'Nehmen Sie Kontakt mit uns auf',
      backgroundImage: '/uploads/church/welcome-team.png',
    },
  },
  fields: [
    sectionBlockSchemaField as any,
    {
      type: 'string',
      label: 'Title',
      name: 'title',
    },
    {
      type: 'string',
      label: 'Subtitle',
      name: 'subtitle',
      ui: {
        component: 'textarea',
      },
    },
    {
      type: 'image',
      label: 'Background Image',
      name: 'backgroundImage',
      description: 'Background image with orange gradient overlay',
    },
    {
      type: 'string',
      label: 'Background Image Alt Text',
      name: 'backgroundImageAlt',
      description:
        'Descriptive text for the background image (used by screen readers). Leave blank only if decorative.',
      ui: {
        validate: (value: string) => {
          const trimmed = value?.trim() || '';
          if (!trimmed) {
            return undefined;
          }

          const generic = /^(background|church background|image|photo|picture)$/i;
          if (generic.test(trimmed)) {
            return 'Use descriptive alt text instead of generic text.';
          }

          return undefined;
        },
      },
    },
  ],
};

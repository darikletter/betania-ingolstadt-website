'use client';

import React from 'react';
import Image from 'next/image';
import { tinaField } from 'tinacms/dist/react';
import { Section } from '../layout/section';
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
          className="object-cover z-0"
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

/* eslint-disable @typescript-eslint/no-explicit-any */
import { sectionBlockSchemaField } from '@/components/layout/section';
import type { Template } from 'tinacms';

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

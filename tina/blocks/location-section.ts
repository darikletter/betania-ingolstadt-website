/* eslint-disable @typescript-eslint/no-explicit-any */
import { sectionBlockSchemaField } from '@/components/layout/section';
import type { Template } from 'tinacms';

export const locationSectionBlockSchema: Template = {
  name: 'location',
  label: 'Location',
  ui: {
    defaultItem: {
      title: 'Besuchen Sie uns',
    },
  },
  fields: [
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sectionBlockSchemaField as any,
    {
      type: 'string',
      label: 'Title',
      name: 'title',
    },
    {
      name: 'Image',
      label: 'Image Source',
      type: 'image',
    },
    {
      name: 'imageAlt',
      label: 'Image Alt Text',
      type: 'string',
      description:
        'Describe this image for screen readers. If the image is decorative, leave this empty.',
      ui: {
        validate: (value: string, data: { Image?: string }) => {
          if (!data?.Image) {
            return undefined;
          }

          const trimmed = value?.trim() || '';
          if (!trimmed) {
            return 'Provide alt text when an image is set.';
          }

          const generic = /^(map|image|photo|picture|location map)$/i;
          if (generic.test(trimmed)) {
            return 'Use descriptive alt text instead of generic terms.';
          }

          return undefined;
        },
      },
    },
  ],
};

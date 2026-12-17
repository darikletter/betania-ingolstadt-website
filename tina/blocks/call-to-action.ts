/* eslint-disable @typescript-eslint/no-explicit-any */
import { sectionBlockSchemaField } from '@/components/layout/section';
import { iconSchema } from '../fields/icon';
import type { Template } from 'tinacms';

export const ctaBlockSchema: Template = {
  name: 'cta',
  label: 'CTA',
  ui: {
    defaultItem: {
      title: 'Start Building',
      description:
        'Get started with TinaCMS today and take your content management to the next level.',
      actions: [
        {
          label: 'Get Started',
          type: 'button',
          link: '/',
        },
        {
          label: 'Book Demo',
          type: 'link',
          link: '/',
        },
      ],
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
      type: 'string',
      label: 'Description',
      name: 'description',
      ui: {
        component: 'textarea',
      },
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
          label: 'Variant',
          name: 'variant',
          type: 'string',
          options: [
            { label: 'Primary', value: 'primary' },
            { label: 'Secondary', value: 'secondary' },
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
  ],
};

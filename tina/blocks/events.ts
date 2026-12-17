/* eslint-disable @typescript-eslint/no-explicit-any */
import { sectionBlockSchemaField } from '@/components/layout/section';
import type { Template } from 'tinacms';

export const eventsBlockSchema: Template = {
  name: 'events',
  label: 'Events',
  ui: {
    defaultItem: {
      title: 'Kommende Veranstaltungen',
      description:
        'Seien Sie dabei und erleben Sie Gemeinschaft bei unseren verschiedenen Veranstaltungen. Jeder ist herzlich willkommen!',
      churchToolsLink: '',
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
    },
    {
      type: 'string',
      label: 'Church Tools Link',
      name: 'churchToolsLink',
      description:
        'Link to the Church Tools event page. If you leave this empty, the block will not be rendered.',
    },
  ],
};

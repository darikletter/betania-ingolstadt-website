/* eslint-disable @typescript-eslint/no-explicit-any */
import { sectionBlockSchemaField } from '@/components/layout/section';
import { iconSchema } from '../fields/icon';
import type { Template } from 'tinacms';

const serviceTypes = [
  { label: 'Service', value: 'service' },
  { label: 'Prayer Meeting', value: 'prayer' },
];

export const servicesSchema = {
  type: 'object',
  label: 'Services',
  name: 'services',
  list: true,
  ui: {
    defaultItem: {
      title: 'Gottesdienst',
      time: 'Sonntag 10:00 Uhr',
      description: 'Beschreibung des Gottesdienstes',
      type: 'service',
      features: ['Feature 1', 'Feature 2'],
      icon: {
        name: 'BiClock',
        color: 'orange',
      },
    },
  },
  fields: [
    {
      type: 'string',
      label: 'Title',
      name: 'title',
    },
    {
      type: 'string',
      label: 'Service Type',
      name: 'type',
      options: serviceTypes,
    },
    {
      type: 'string',
      label: 'Time',
      name: 'time',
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
      type: 'string',
      label: 'Features',
      name: 'features',
      list: true,
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    iconSchema as any,
  ],
};

// Services are stored in globals
export const servicesBlockSchema: Template = {
  name: 'services',
  label: 'Services',
  ui: {
    defaultItem: {
      title: 'Unsere Gottesdienste',
      description:
        'Kommen Sie und erleben Sie Gottes Gegenwart in unseren Gottesdiensten. Jeder ist herzlich willkommen!',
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
  ],
};

/* eslint-disable @typescript-eslint/no-explicit-any */
import { sectionBlockSchemaField } from '@/components/layout/section';
import { reasonKeys } from '@/lib/validations/contact';
import type { Template } from 'tinacms';

export const contactFormBlockSchema: Template = {
  name: 'contactForm',
  label: 'Contact Form',
  ui: {
    defaultItem: {
      title: 'Kontakt',
      description:
        'Nehmen Sie Kontakt mit uns auf. Wir freuen uns darauf, von Ihnen zu hören.',
      showContactForm: false,
    },
  },
  fields: [
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sectionBlockSchemaField as any,
    { type: 'string', label: 'Title', name: 'title' },
    { type: 'string', label: 'Description', name: 'description' },
    {
      type: 'object',
      label: 'Form fields',
      name: 'formFields',
      fields: [
        { type: 'string', label: 'First Name', name: 'firstName' },
        { type: 'string', label: 'Last Name', name: 'lastName' },
        { type: 'string', label: 'Email', name: 'email' },
        { type: 'string', label: 'Phone', name: 'phone' },
        {
          type: 'object',
          label: 'Reasons field',
          name: 'reasonsField',
          fields: [
            { type: 'string', label: 'Label', name: 'label' },
            {
              type: 'object',
              label: 'Reasons',
              name: 'reasons',
              list: true,
              ui: {
                max: 4,
                min: 2,
              },
              fields: [
                {
                  type: 'string',
                  label: 'Label',
                  name: 'label',
                },
                {
                  type: 'string',
                  label: 'Value',
                  name: 'value',
                  options: reasonKeys.map((key) => ({
                    label: key,
                    value: key,
                  })),
                },
              ],
            },
          ],
        },

        { type: 'string', label: 'Message', name: 'message' },
      ],
    },
    { type: 'string', label: 'Button Text', name: 'buttonText' },
  ],
};

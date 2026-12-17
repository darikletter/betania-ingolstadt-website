import type { Collection } from 'tinacms';
import { seoFieldSchema } from '@/tina/fields/seo';
import { heroBlockSchema } from '../blocks/hero';
import { contentBlockSchema } from '../blocks/content';
import { eventsBlockSchema } from '../blocks/events';
import { servicesBlockSchema } from '../blocks/services';
import { ctaBlockSchema } from '../blocks/call-to-action';
import { pageHeaderBlockSchema } from '../blocks/page-header';
import { locationSectionBlockSchema } from '../blocks/location-section';
import { contactFormBlockSchema } from '../blocks/contact-form';

const Page: Collection = {
  label: 'Pages',
  name: 'page',
  path: 'content/pages',
  format: 'mdx',
  ui: {
    router: ({ document }) => {
      // Custom router to prevent double locale
      const locale = document._sys.breadcrumbs[0];
      const path = document._sys.breadcrumbs.slice(1).join('/');

      if (document._sys.filename === 'home') {
        return `/${locale}`;
      }

      return `${locale}/${path}`;
    },
  },
  fields: [
    seoFieldSchema,
    {
      type: 'object',
      list: true,
      name: 'blocks',
      label: 'Sections',
      description: 'Add and arrange content blocks to build your page',
      ui: {
        visualSelector: true,
      },
      templates: [
        heroBlockSchema,
        pageHeaderBlockSchema,
        locationSectionBlockSchema,
        contactFormBlockSchema,
        eventsBlockSchema,
        servicesBlockSchema,
        ctaBlockSchema,
        contentBlockSchema,
      ],
    },
  ],
};

export default Page;

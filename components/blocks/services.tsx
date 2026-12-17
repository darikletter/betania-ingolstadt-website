import type { Template } from 'tinacms';
import { tinaField } from 'tinacms/dist/react';
import { Section } from '../layout/section';
import { sectionBlockSchemaField } from '../layout/section';
import { iconSchema } from '@/tina/fields/icon';
import { PageBlocksServices } from '@/tina/__generated__/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { PosterArrow, PosterSignature } from '../brand/poster';
import { Typography } from '../ui/Typography';
import { Icon } from '../icon';
import { useLayout } from '../layout/layout-context';
import { cn } from '@/lib/utils';

export const Services = ({ data }: { data: PageBlocksServices }) => {
  const { globalSettings } = useLayout();
  const { services } = globalSettings!;

  if (!services) {
    return null;
  }

  const sundayServices = services.filter(
    (service) => service?.type === 'service',
  );

  return (
    <Section background={data.background!}>
      <Typography className="text-center">
        <h2 data-tina-field={tinaField(data, 'title')}>{data.title}</h2>
        <p data-tina-field={tinaField(data, 'description')}>
          {data.description}
        </p>
      </Typography>

      <div
        className={cn(
          sundayServices.length === 1
            ? 'mt-8'
            : 'grid md:grid-cols-2 gap-8 mt-8 ',
        )}
      >
        {sundayServices.map((service, index) => (
          <Card
            key={index}
            className="relative border-0 border-t-8 border-primary shadow-lg"
          >
            <PosterArrow className="absolute right-6 top-6 size-8 text-primary" />
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                  {service?.icon ? (
                    <Icon
                      data={service.icon}
                      className="size-6 text-current! opacity-100!"
                      decorative
                    />
                  ) : (
                    <Clock className="size-6" aria-hidden="true" />
                  )}
                </span>
                <h3 className="font-poster pr-10 text-xl sm:text-2xl">
                  {service?.title}
                </h3>
              </CardTitle>
              <Badge className="mt-3 px-3 py-1 text-sm font-semibold">
                <Clock aria-hidden="true" />
                {service?.time}
              </Badge>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service?.description}
              </p>
              {service?.features && service.features.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>
                      <Badge
                        variant="outline"
                        className="whitespace-normal border-foreground/40 text-left uppercase tracking-wide"
                      >
                        {feature}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}
              <PosterSignature className="mt-8 text-muted-foreground" />
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
};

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

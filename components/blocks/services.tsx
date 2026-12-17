import { tinaField } from 'tinacms/dist/react';
import { Section } from '../layout/section';
import { PageBlocksServices } from '@/tina/__generated__/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { PosterMark, PosterSignature } from '../brand/poster';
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
            className="relative border-0 bg-primary text-primary-foreground shadow-xl"
          >
            <PosterMark size={36} className="absolute right-6 top-6" />
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <h3 className="font-poster pr-12 text-2xl text-primary-foreground">
                  {service?.title}
                </h3>
              </CardTitle>
              <p className="mt-3 flex items-center gap-2 text-lg font-semibold">
                {service?.icon ? (
                  <Icon
                    data={service.icon}
                    className="size-6 text-current! opacity-100!"
                    decorative
                  />
                ) : (
                  <Clock className="size-6" aria-hidden="true" />
                )}
                {service?.time}
              </p>
            </CardHeader>
            <CardContent>
              <p className="text-primary-foreground mb-6 leading-relaxed">
                {service?.description}
              </p>
              {service?.features && service.features.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>
                      <Badge
                        variant="outline"
                        className="whitespace-normal border-primary-foreground/60 text-left text-primary-foreground uppercase tracking-wide"
                      >
                        {feature}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}
              <PosterSignature className="mt-8" />
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
};

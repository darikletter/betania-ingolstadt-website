import Link from 'next/link';
import { tinaField } from 'tinacms/dist/react';
import { Button } from '@/components/ui/button';
import { PageBlocksCta } from '@/tina/__generated__/types';
import { Icon } from '../icon';
import { Section } from '../layout/section';
import { Typography } from '../ui/Typography';

export const CallToAction = ({ data }: { data: PageBlocksCta }) => {
  return (
    <Section background="bg-brand text-brand-foreground">
      <div className=" text-center">
        <Typography>
          <h2
            className="text-brand-foreground!"
            data-tina-field={tinaField(data, 'title')}
          >
            {data.title}
          </h2>
          <p
            className="text-brand-foreground!"
            data-tina-field={tinaField(data, 'description')}
          >
            {data.description}
          </p>
        </Typography>

        <ul className="mt-12 flex flex-wrap justify-center gap-4">
          {data.actions &&
            data.actions.map((action) => (
              <li key={action!.label} data-tina-field={tinaField(action)}>
                <Button
                  asChild
                  size="lg"
                  variant={
                    action?.variant === 'secondary' ? 'cta-outline' : 'cta'
                  }
                >
                  <Link href={action!.link!}>
                    {action?.icon && <Icon data={action?.icon} decorative />}
                    <span className="text-nowrap">{action!.label}</span>
                  </Link>
                </Button>
              </li>
            ))}
        </ul>
      </div>
    </Section>
  );
};

import { ContactFormClient } from '../contact-form-client';
import { Section } from '../layout/section';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Mail } from 'lucide-react';
import { Typography } from '@/components/ui/Typography';
import { tinaField } from 'tinacms/dist/react';
import { PageBlocksContactForm } from '@/tina/__generated__/types';

export const ContactForm = ({ data }: { data: PageBlocksContactForm }) => {
  return (
    <Section background={data.background!}>
      <Card className="shadow-lg col-span-2">
        <CardHeader>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="h-8 w-8 text-primary" aria-hidden="true" />
            </div>
            <Typography>
              <h2
                className="text-highlight!"
                data-tina-field={tinaField(data, 'title')}
              >
                {data.title}
              </h2>
              <p data-tina-field={tinaField(data, 'description')}>
                {data.description}
              </p>
            </Typography>
          </div>
        </CardHeader>
        <CardContent>
          <ContactFormClient data={data} />
        </CardContent>
      </Card>
    </Section>
  );
};

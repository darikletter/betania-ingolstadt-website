import React, { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface SectionProps extends React.HTMLProps<HTMLElement> {
  fullWidth?: boolean;
  background?: string;
  children: ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  className,
  fullWidth,
  children,
  background,
  ...props
}) => {
  return (
    <div className={resolveSectionBackground(background)}>
      <section
        className={cn(
          fullWidth ? '' : 'py-20 mx-auto max-w-5xl px-6',
          className,
        )}
        {...props}
      >
        {children}
      </section>
    </div>
  );
};

// Stored option values (and their labels, which are part of the Tina schema
// checked against Tina Cloud in CI) are kept for backwards compatibility with
// existing content; they are mapped to theme tokens so the look is defined in
// styles.css.
const sectionBackgroundClasses: Record<string, string> = {
  // Transparent: inherits the page (or parent, e.g. footer) background.
  'bg-default': '',
  'bg-white': 'bg-card text-card-foreground',
  'bg-gray-50': 'bg-muted text-foreground',
  'bg-orange-50': 'bg-section-accent text-section-accent-foreground',
};

export const resolveSectionBackground = (background?: string) =>
  background ? (sectionBackgroundClasses[background] ?? background) : '';

export const tailwindBackgroundOptions = [
  { label: 'Default', value: 'bg-default' },
  { label: 'White', value: 'bg-white' },
  { label: 'Gray', value: 'bg-gray-50' },
  { label: 'Orange', value: 'bg-orange-50' },
];

export const sectionBlockSchemaField = {
  type: 'string',
  label: 'Background',
  name: 'background',
  options: tailwindBackgroundOptions,
};

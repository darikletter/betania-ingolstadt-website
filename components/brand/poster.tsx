import Image from 'next/image';
import { ArrowDownLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Small building blocks that reproduce the recurring elements of the
 * Betania Instagram post graphics: the "— BETANIA INGOLSTADT" signature,
 * the cross in a circle and the diagonal arrow.
 */

export const PosterSignature = ({
  className,
  children = 'Betania Ingolstadt',
}: {
  className?: string;
  children?: React.ReactNode;
}) => (
  <div
    className={cn(
      'text-xs font-medium uppercase leading-tight tracking-wide',
      className,
    )}
  >
    <span className="mb-2 block h-px w-5 bg-current" aria-hidden="true" />
    <span className="block max-w-[9rem]">{children}</span>
  </div>
);

export const PosterMark = ({
  className,
  inverted = false,
  size = 48,
}: {
  className?: string;
  inverted?: boolean;
  size?: number;
}) => (
  <Image
    src={
      inverted
        ? '/uploads/logos/logo-transparent-weiss.png'
        : '/uploads/logos/betania-logo-transparent-schwarz.svg'
    }
    alt=""
    aria-hidden="true"
    width={size}
    height={size}
    className={cn('shrink-0 opacity-80', className)}
  />
);

export const PosterArrow = ({ className }: { className?: string }) => (
  <ArrowDownLeft
    aria-hidden="true"
    strokeWidth={1.25}
    className={cn('size-12', className)}
  />
);

/** Letter-spaced address line shown at the bottom of every post. */
export const PosterAddress = ({
  street,
  number,
  ort,
  className,
}: {
  street?: string | null;
  number?: string | null;
  ort?: string | null;
  className?: string;
}) => {
  if (!street || !ort) return null;
  return (
    <p
      className={cn(
        'text-xs font-medium uppercase tracking-[0.2em]',
        className,
      )}
    >
      {street}
      {number ? ` ${number}` : ''} | {ort}
    </p>
  );
};

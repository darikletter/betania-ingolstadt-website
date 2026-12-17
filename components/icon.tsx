'use client';

import {
  BiChevronRight,
  BiChurch,
  BiLogoFacebookCircle,
  BiLogoInstagram,
  BiMailSend,
  BiMap,
  BiTime,
} from 'react-icons/bi';
import {
  FaFacebookF,
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { AiFillInstagram } from 'react-icons/ai';
import type { IconType } from 'react-icons';
import React from 'react';
import { useLayout } from './layout/layout-context';
import { Maybe } from '@/tina/__generated__/types';
import { cn } from '@/lib/utils';

// Icons bundled with the page. Keep this list to the icons the content uses:
// importing the whole Boxicons set (`import * as`) adds ~775 KB of JavaScript
// to every page. Any other Boxicons name picked in the CMS still works — it is
// loaded on demand by `useBoxIcon` below.
export const IconOptions: Record<string, IconType> = {
  BiChevronRight,
  BiChurch,
  BiLogoFacebookCircle,
  BiLogoInstagram,
  BiMailSend,
  BiMap,
  BiTime,
  FaFacebookF,
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaYoutube,
  AiFillInstagram,
};

const isBoxIconName = (name: string) => /^Bi[A-Z]/.test(name);

// Loads a Boxicons icon that isn't in IconOptions, only in the browser and
// only when one is actually used.
const useBoxIcon = (name?: Maybe<string>): IconType | null => {
  const [loaded, setLoaded] = React.useState<{
    name: string;
    icon: IconType;
  } | null>(null);
  const needsLoad =
    typeof name === 'string' && !(name in IconOptions) && isBoxIconName(name);

  React.useEffect(() => {
    if (!needsLoad) return;
    let active = true;
    import('react-icons/bi').then((icons) => {
      const icon = (icons as unknown as Record<string, IconType | undefined>)[
        name
      ];
      if (active && icon) setLoaded({ name, icon });
    }).catch(() => {
      // Chunk failed to load (e.g. offline): render no icon rather than
      // leaving an unhandled rejection.
    });
    return () => {
      active = false;
    };
  }, [name, needsLoad]);

  return needsLoad && loaded?.name === name ? loaded.icon : null;
};

// TODO: Define types inside of the backend (tina folder)
// Define valid types for better type safety
type IconSize = 'xs' | 'small' | 'medium' | 'large' | 'xl' | 'custom';
type IconColor =
  | 'primary'
  | 'blue'
  | 'teal'
  | 'green'
  | 'red'
  | 'pink'
  | 'purple'
  | 'orange'
  | 'yellow'
  | 'black'
  | 'white';

const iconColorClass: Record<IconColor, string> = {
  primary: 'text-primary',
  blue: 'text-blue-400',
  teal: 'text-teal-400',
  green: 'text-green-400',
  red: 'text-red-400',
  pink: 'text-pink-400',
  purple: 'text-purple-400',
  // 'orange' is the brand colour; it follows the theme's primary token.
  orange: 'text-primary',
  yellow: 'text-yellow-400',
  black: 'text-black opacity-80',
  white: 'text-white opacity-80',
};

// TODO: move this to tina/fields/icon.tsx and add it to the schema so that its editable
const iconSizeClass: Record<IconSize, string> = {
  xs: 'w-6 h-6 shrink-0',
  small: 'w-8 h-8 shrink-0',
  medium: 'w-12 h-12 shrink-0',
  large: 'w-14 h-14 shrink-0',
  xl: 'w-16 h-16 shrink-0',
  custom: '',
};

type IconData = {
  name?: Maybe<string>;
  color?: Maybe<string>;
  size?: Maybe<string | number>;
  decorative?: Maybe<boolean>;
  ariaLabel?: Maybe<string>;
};

interface IconProps {
  data?: Maybe<IconData>;
  parentColor?: string;
  className?: string;
  tinaField?: string;
  decorative?: boolean;
  ariaLabel?: string;
}

// Helper functions for safe value extraction
const getBundledIcon = (name?: Maybe<string>): IconType | null => {
  if (!name || typeof name !== 'string') return null;
  return IconOptions[name] ?? null;
};

const getValidIconColor = (color?: Maybe<string>): IconColor => {
  if (!color || typeof color !== 'string') return 'orange';
  return color in iconColorClass ? (color as IconColor) : 'orange';
};

const getValidIconSize = (size?: Maybe<string | number>): IconSize => {
  if (!size) return 'medium';

  if (typeof size === 'string') {
    return size in iconSizeClass ? (size as IconSize) : 'medium';
  }

  // Handle numeric size by converting to index
  const sizeKeys = Object.keys(iconSizeClass) as IconSize[];
  const index = Math.max(0, Math.min(size, sizeKeys.length - 1));
  return sizeKeys[index] || 'medium';
};

export const Icon = ({
  data,
  parentColor = '',
  className = '',
  tinaField = '',
  decorative,
  ariaLabel,
}: IconProps) => {
  const { theme } = useLayout();
  const lazyIcon = useBoxIcon(data?.name);

  // Early return if no data provided
  if (!data) {
    return null;
  }

  // Extract and validate all values with safe defaults
  const IconSVG = getBundledIcon(data.name) ?? lazyIcon;
  const iconColor = getValidIconColor(data.color);
  const iconSize = getValidIconSize(data.size);

  // Return null if the icon name is invalid (or still loading)
  if (!IconSVG) {
    return null;
  }

  const iconSizeClasses = iconSizeClass[iconSize];
  const resolvedDecorative =
    decorative ?? (typeof data.decorative === 'boolean' ? data.decorative : true);
  const resolvedAriaLabel =
    ariaLabel ?? (typeof data.ariaLabel === 'string' ? data.ariaLabel : undefined);

  // Determine the final color based on parent color and theme
  const finalColor: IconColor = (() => {
    if (parentColor === 'primary' && iconColor === theme?.color) {
      return 'white';
    }
    return iconColor;
  })();

  // Common props for tina field
  const tinaProps = tinaField ? { 'data-tina-field': tinaField } : {};
  const a11yProps = resolvedDecorative
    ? { 'aria-hidden': true, focusable: false }
    : { role: 'img', 'aria-label': resolvedAriaLabel || undefined };

  // IconSVG comes from a static lookup (or the lazily loaded Boxicons
  // module), not a component created during render.
  return React.createElement(IconSVG, {
    ...tinaProps,
    ...a11yProps,
    className: cn(
      `${iconSizeClasses} ${iconColorClass[finalColor]} ${className}`
    ),
  });
};

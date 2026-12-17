import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import LocaleSwitcher from '../../../locale-switcher/locale-switcher';
import { GlobalHeader } from '../../../../tina/__generated__/types';
import { HeaderMobileMenu } from './header-mobile-menu';
import { ThemeToggle } from '../../../theme-toggle';

interface HeaderProps {
  header: GlobalHeader;
}

export const Header = ({ header }: HeaderProps) => {
  if (!header) {
    return null;
  }

  return (
    <header>
      <nav className="bg-background/85 backdrop-blur-md border-b fixed z-20 w-full h-16">
        <div className="mx-auto max-w-6xl px-6 h-full">
          <div className="relative flex items-center justify-between h-full">
            {/* Left side: Logo + Navigation */}
            <div className="flex items-center gap-8 h-full">
              {/* Logo */}
              <Link
                href="/"
                className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden rounded-sm inline-flex items-center gap-3"
              >
                <Image
                  src="/uploads/logos/logo-transparent-weiss.png"
                  alt="Logo"
                  width={40}
                  height={40}
                  className="hidden dark:block"
                />
                <Image
                  src="/uploads/logos/betania-logo-transparent-schwarz.svg"
                  alt="Logo"
                  width={40}
                  height={40}
                  className="block dark:hidden"
                />
                <span className="hidden sm:inline font-poster text-sm">
                  {header.name || 'Betania'}
                </span>
              </Link>

              {/* Navigation - Desktop */}
              <div className="hidden lg:block h-full">
                <ul className="flex gap-8 text-xs font-medium uppercase tracking-[0.18em] h-full items-center">
                  {header.nav?.map((item, index) => (
                    <li key={index} className="h-full flex items-center">
                      <Link
                        href={item!.href!}
                        className="text-muted-foreground hover:text-highlight flex duration-150 h-full items-center focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden rounded-sm"
                      >
                        <span>{item!.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right side: Theme toggle + Language Switcher */}
            <div className="hidden lg:flex items-center gap-2 h-full">
              <ThemeToggle />
              {process.env.NEXT_PUBLIC_ENABLE_LOCALE_SWITCHER === 'true' && (
                <LocaleSwitcher className="border-none" />
              )}
            </div>

            {/* Mobile menu (client component) */}
            <HeaderMobileMenu nav={header.nav ?? null} />
          </div>
        </div>
      </nav>
    </header>
  );
};

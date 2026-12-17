import React from 'react';
import { Metadata } from 'next';
import { Archivo, Inter as FontSans } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from '@/components/theme-provider';
import { OrganizationStructuredData } from '@/components/structured-data';

import '@/styles.css';
import { TailwindIndicator } from '@/components/ui/breakpoint-indicator';

import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { setRequestLocale } from 'next-intl/server';

const fontSans = FontSans({
  subsets: ['latin'],
  variable: '--font-sans',
});

// Wide, bold grotesk used for headlines in the Instagram post graphics.
// The width axis lets headings use the expanded cut (font-stretch: 125%).
const fontDisplay = Archivo({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  variable: '--font-display',
});

const DEFAULT_SITE_URL = 'https://www.betania.de';

function parseSiteUrl(value: string | undefined): URL {
  try {
    return new URL(value || DEFAULT_SITE_URL);
  } catch {
    return new URL(DEFAULT_SITE_URL);
  }
}

const siteUrl = parseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'Betania Ingolstadt',
    template: '%s | Betania Ingolstadt',
  },
  description:
    'Wir sind eine junge und moderne Gemeinde. Eine Gemeinde die voller Feuer und Liebe für den Herrn ist. Unser Herz schlägt für Jesus!',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: '/uploads/logos/betania-logo-bg.png',
    apple: '/uploads/logos/betania-logo-bg.png',
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering for everything rendered inside this layout
  // (NextIntlClientProvider, getLocale, getTranslations, ...).
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn(fontSans.variable, fontDisplay.variable)}
    >
      <head>
        <OrganizationStructuredData locale={locale} />
        <meta
          name="google-site-verification"
          content="kCDyDaB5jR0oqTh7YPgbrcPKYGuybnOBRosZp1j0NIc"
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
          <TailwindIndicator />
          <SpeedInsights />
          <Analytics />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

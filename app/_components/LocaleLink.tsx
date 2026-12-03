'use client';

// next/link'in dile duyarlı hali. Sitedeki tüm linkler bunu kullanır:
// /tr/... sayfasındaki "/article/x" linki otomatik olarak "/tr/article/x" olur.
// Dış linkler (https://...), mailto: ve # linkleri olduğu gibi kalır.

import React from 'react';
import NextLink from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { DEFAULT_LOCALE, isLocale, localizeHref, type Locale } from './i18n';

export function useLocale(): Locale {
  const params = useParams<{ lang?: string }>();
  const lang = params?.lang;
  return isLocale(lang) ? lang : DEFAULT_LOCALE;
}

// useRouter'ın dile duyarlı hali: push/replace/prefetch adresleri otomatik çevirir
export function useLocaleRouter() {
  const router = useRouter();
  const locale = useLocale();
  return React.useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) => router.push(localizeHref(href, locale), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) => router.replace(localizeHref(href, locale), options),
      prefetch: (href: string, options?: Parameters<typeof router.prefetch>[1]) => router.prefetch(localizeHref(href, locale), options),
    }),
    [router, locale]
  );
}

type Props = React.ComponentProps<typeof NextLink>;

function LocaleLink({ href, ...rest }: Props) {
  const locale = useLocale();
  const localized = typeof href === 'string' ? localizeHref(href, locale) : href;
  return <NextLink href={localized} {...rest} />;
}

export default LocaleLink;

import type { MetadataRoute } from 'next';
import { SITE_URL } from './_components/seo';

// Arama motorlarının siteyi taramasına izin verir ve site haritasının yerini söyler.
// Siteyi tekrar Google'a kapatmak istersen OPEN değerini false yap.
const OPEN = true;

export default function robots(): MetadataRoute.Robots {
  if (!OPEN) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/search'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

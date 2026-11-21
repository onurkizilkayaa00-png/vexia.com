import type { MetadataRoute } from 'next';

// GELİŞTİRME MODU: Site yayına açılana kadar arama motorları siteyi dizine eklemez.
// Yayına açarken bu dosyayı sil ya da "disallow: '/'" satırını "allow: '/'" yap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', disallow: '/' },
  };
}

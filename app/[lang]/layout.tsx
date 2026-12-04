import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import { notFound } from "next/navigation";
import GoogleAnalytics from "@/app/_components/GoogleAnalytics";
import { INDEXED_LOCALES, LOCALES, isLocale, langAlternates, localizeHref } from "@/app/_components/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://www.thevexia.com";
const SITE_DESCRIPTION =
  "Thoughtful analysis, rigorous journalism, and independent perspective on world affairs, politics, economy, technology and culture.";

// Tüm sitenin varsayılan Google ve paylaşım ayarları.
// Sayfaların kendi başlık/açıklamaları (haberler, kategoriler, biyografiler vb.) bunların üzerine yazar.
const baseMetadata: Metadata = {
  // Sitenin adresi: paylaşım görselleri ve canonical adresler buna göre tam adrese çevrilir
  metadataBase: new URL(SITE_URL),
  // Ana sayfanın Google başlığı
  title: "The Vexia: World News, Politics, Economy, Culture & Analysis",
  description: SITE_DESCRIPTION,
  applicationName: "The Vexia",
  alternates: { canonical: "/" },
  openGraph: {
    title: "The Vexia",
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: "The Vexia",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Vexia",
    description: SITE_DESCRIPTION,
  },
  // Google Search Console doğrulama kodu: Vercel > Settings > Environment Variables
  // bölümüne GOOGLE_SITE_VERIFICATION adıyla eklenir (kod dosyaya yazılmaz).
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

// Her dil için sayfaları derleme sırasında hazırla
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// İçeriği henüz çevrilmemiş diller (bkz. INDEXED_LOCALES) Google'a kapalı tutulur
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const indexed = (INDEXED_LOCALES as string[]).includes(lang);
  // Ana sayfanın dile göre canonical adresi ve diğer dillerdeki karşılıkları (hreflang)
  const meta: Metadata = { ...baseMetadata, alternates: langAlternates('/', lang), openGraph: { ...baseMetadata.openGraph, url: localizeHref('/', lang) } };
  return indexed ? meta : { ...meta, robots: { index: false, follow: true } };
}

// Google'ın siteyi bir haber kuruluşu olarak tanıması için (tüm sayfalarda)
const organizationLd = {
  "@context": "https://schema.org",
  "@type": "NewsMediaOrganization",
  name: "The Vexia",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-v.png`,
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  // Arapça için sağdan sola yazım, Arapça içerik geldiğinde açılacak (şimdilik içerik İngilizce)
  const dir = "ltr";

  return (
    <html
      lang={lang}
      dir={dir}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd).replace(/</g, "\\u003c") }}
        />
        {children}
        {/* Google Analytics (Cookie Preferences sayfasından kapatılabilir) */}
        <GoogleAnalytics />
      </body>
    </html>
  );
}

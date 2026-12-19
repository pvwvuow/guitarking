import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@/components/gk/analytics";

const SITE_URL = "https://gitarking.ir/";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Guitar King | پادشاه اکوردها",
  description:
    "آرشیو آماده‌ی آکورد ۷۹۸ آهنگ فارسی از ۱۹۲ خواننده؛ متن و آکورد هر آهنگ با تغییر گام و پخش همزمان، بدون نیاز به آپلود فایل.",
  keywords: [
    "گیتار",
    "اکورد",
    "آکورد",
    "guitar chords",
    "آکورد آهنگ فارسی",
    "guitar king",
    "گیتارکینگ",
  ],
  alternates: { canonical: SITE_URL },
  applicationName: "GuitarKing",
  authors: [{ name: "GuitarKing" }],
  creator: "GuitarKing",
  publisher: "GuitarKing",
  category: "music",
  formatDetection: { telephone: false, email: false, address: false },
  appleWebApp: { capable: true, title: "GuitarKing", statusBarStyle: "black-translucent" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  manifest: "manifest.webmanifest",
  openGraph: {
    title: "Guitar King | پادشاه اکوردها",
    description: "آرشیو آماده‌ی آکورد ۷۹۸ آهنگ فارسی از ۱۹۲ خواننده، با تغییر گام.",
    type: "website",
    locale: "fa_IR",
    siteName: "Guitar King",
    url: SITE_URL,
    images: [{ url: "emblem.png", width: 512, height: 548, alt: "نشان گیتارکینگ — Guitar King" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guitar King | پادشاه اکوردها",
    description: "آرشیو آماده‌ی آکورد ۷۹۸ آهنگ فارسی از ۱۹۲ خواننده، با تغییر گام.",
    images: ["emblem.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

/* GitHub Pages cannot set response headers, so the CSP ships as a meta
   tag. Next's static export needs inline script/style, hence
   'unsafe-inline' there; everything else is locked to self plus the
   font CDNs and the external audio hosts actually used by songs.
   frame-ancestors / X-Frame-Options cannot be set via meta — that
   needs a real host or CDN in front (see docs/LAUNCH.md). */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://gc.zgo.at https://static.cloudflareinsights.com https://cloud.umami.is",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net",
  "font-src 'self' data: https://fonts.gstatic.com https://cdn.jsdelivr.net",
  "img-src 'self' data: blob: https://*.goatcounter.com",
  "media-src 'self' blob: https://dl.gisomusic.com https://dl.mahanmusic.net https://dl.hamavayetaraneh.com https://dl.rozmusic.com https://dl.uptune.ir https://media.tebyan.net https://dl.musicdel.ir",
  "connect-src 'self' https://*.goatcounter.com https://cloudflareinsights.com https://cloud.umami.is https://guitarking-sheet.pvwvuow.workers.dev https://guitarking-auth.pvwvuow.workers.dev https://*.supabase.co wss://*.supabase.co",
  "frame-src 'none'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": SITE_URL + "#website",
      name: "Guitar King",
      alternateName: "گیتارکینگ",
      url: SITE_URL,
      inLanguage: "fa-IR",
      description:
        "آرشیو آماده‌ی آکورد ۷۹۸ آهنگ فارسی از ۱۹۲ خواننده با تغییر گام و پخش همزمان؛ آپلودر فایل صوتی نیست.",
      publisher: { "@id": SITE_URL + "#org" },
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: SITE_URL + "#/search?q={search_term_string}" },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": SITE_URL + "#org",
      name: "GuitarKing",
      alternateName: "گیتارکینگ",
      url: SITE_URL,
      logo: SITE_URL + "emblem.png",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        {/* Square favicon so Google Search shows the emblem beside
            the result; the old non-square emblem.svg/PNG was not
            picked up. */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <link rel="apple-touch-icon" href="/emblem.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        {/* Font CSS loads async (media=print until loaded) so it never
            blocks first paint: the skeleton must show immediately and
            stay until the fonts themselves arrive (font gate in
            page.tsx waits for data-loaded, then document.fonts). */}
        <link
          rel="stylesheet"
          media="print"
          data-gk-font-css=""
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
        />
        <link
          rel="stylesheet"
          media="print"
          data-gk-font-css=""
          href="https://fonts.googleapis.com/css2?family=Gulzar&family=Cinzel:wght@400;600;700;900&family=Playfair+Display:ital,wght@0,500;0,700;0,800;0,900;1,600;1,800&display=swap"
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.querySelectorAll('link[data-gk-font-css]').forEach(function(l){var d=function(){l.media='all';l.dataset.loaded='1'};l.addEventListener('load',d);l.addEventListener('error',d);if(l.sheet&&l.sheet.cssRules&&l.sheet.cssRules.length)d()})",
          }}
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
          />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Gulzar&family=Cinzel:wght@400;600;700;900&family=Playfair+Display:ital,wght@0,500;0,700;0,800;0,900;1,600;1,800&display=swap"
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('gk-theme')==='light')document.documentElement.classList.add('light')}catch(e){}"}} />
      <script dangerouslySetInnerHTML={{__html:"if('serviceWorker' in navigator){addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}"}} />
      <body className="antialiased bg-background text-foreground min-h-screen">
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}

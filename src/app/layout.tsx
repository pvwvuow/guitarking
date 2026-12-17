import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Guitar King | پادشاه اکوردها",
  description:
    "آرشیو اکورد آهنگ‌های تازه برای گیتاریست‌ها + اکوردنویس آنلاین گیتارکینگ: آهنگت را آپلود کن، برگه‌ی اکورد را با تغییر گام و پخش همزمان بگیر.",
  keywords: [
    "گیتار",
    "اکورد",
    "آکورد",
    "guitar chords",
    "chord detection",
    "guitar king",
    "گیتارکینگ",
  ],
  openGraph: {
    title: "Guitar King | پادشاه اکوردها",
    description:
      "آرشیو اکورد آهنگ‌های تازه برای گیتاریست‌ها + اکوردنویس آنلاین گیتارکینگ.",
    type: "website",
    locale: "fa_IR",
    siteName: "Guitar King",
  },
  twitter: {
    card: "summary",
    title: "Guitar King | پادشاه اکوردها",
    description:
      "آرشیو اکورد آهنگ‌های تازه برای گیتاریست‌ها + اکوردنویس آنلاین گیتارکینگ.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="icon" href="favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="apple-touch-icon.png" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gulzar&family=Cinzel:wght@400;600;700;900&family=Playfair+Display:ital,wght@0,500;0,700;0,800;0,900;1,600;1,800&display=swap"
        />
      </head>
      <script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('gk-theme')==='light')document.documentElement.classList.add('light')}catch(e){}"}} />
      <body className="antialiased bg-background text-foreground min-h-screen">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

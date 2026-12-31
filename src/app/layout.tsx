import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./mobile-fixes.css";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@/components/gk/analytics";
import { CloudSync } from "@/components/gk/cloud-sync";
import { SONG_COUNT_FA, ARTIST_COUNT_FA } from "@/lib/catalogue-counts";

const SITE_URL = "https://gitarking.ir/";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "گیتارکینگ | آکورد گیتار آهنگ‌های فارسی — GuitarKing",
  description:
    `آرشیو آماده‌ی آکورد ${SONG_COUNT_FA} آهنگ فارسی از ${ARTIST_COUNT_FA} خواننده؛ متن و آکورد هر آهنگ با تغییر گام و پخش همزمان، بدون نیاز به آپلود فایل.`,
  keywords: [
    "گیتار",
    "اکورد",
    "آکورد",
    "guitar chords",
    "آکورد آهنگ فارسی",
    "guitar king",
    "گیتارکینگ",
  ],
  /* No alternates.canonical: generate-seo.ts stamps each static
     page's self-canonical into its HTML; a layout canonical makes
     Next hydration append a second, conflicting home canonical on
     song/artist pages and Google ignores both. */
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
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "گیتارکینگ | آکورد گیتار آهنگ‌های فارسی — GuitarKing",
    description: `آرشیو آماده‌ی آکورد ${SONG_COUNT_FA} آهنگ فارسی از ${ARTIST_COUNT_FA} خواننده، با تغییر گام.`,
    type: "website",
    locale: "fa_IR",
    siteName: "GuitarKing",
    url: SITE_URL,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "گیتارکینگ — آکورد گیتار آهنگ‌های فارسی" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "گیتارکینگ | آکورد گیتار آهنگ‌های فارسی — GuitarKing",
    description: `آرشیو آماده‌ی آکورد ${SONG_COUNT_FA} آهنگ فارسی از ${ARTIST_COUNT_FA} خواننده، با تغییر گام.`,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  /* viewport-fit=cover: without it env(safe-area-inset-bottom) is 0 on
     notched phones/PWA and the floating bottom nav sat on the home
     indicator (mobile glitch audit gk-v125). */
  viewportFit: "cover",
  /* gk-v165: single theme-color following the USER's chosen theme
     (inline script below + toggle in page.tsx update it). The old
     prefers-color-scheme pair let the phone's dark mode paint the
     browser chrome black over the light theme. */
  themeColor: "#620a0b",
  /* gk-v184 three-state theme: declare both schemes supported so
     Android WebView/Chrome never force-darkens; the inline script
     narrows this meta to the single chosen scheme (auto keeps both). */
  colorScheme: "light dark",
};

/* GitHub Pages cannot set response headers, so the CSP ships as a meta
   tag. Next's static export needs inline script/style, hence
   'unsafe-inline' there; everything else is locked to self plus the
   font CDNs and the external audio hosts actually used by songs.
   Yektanet ads: script/style from cdn.yektanet.com; ad images, media,
   XHR/beacons (audience.*) and any ad iframe from *.yektanet.com.
   frame-ancestors / X-Frame-Options cannot be set via meta — that
   needs a real host or CDN in front. */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://gc.zgo.at https://static.cloudflareinsights.com https://cloud.umami.is https://challenges.cloudflare.com https://cdn.yektanet.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net https://cdn.yektanet.com",
  "font-src 'self' data: https://fonts.gstatic.com https://cdn.jsdelivr.net https://*.yektanet.com",
  "img-src 'self' data: blob: https://*.goatcounter.com https://*.yektanet.com",
  "media-src 'self' blob: https://dl.gisomusic.com https://dl.mahanmusic.net https://dl.hamavayetaraneh.com https://dl.rozmusic.com https://dl.uptune.ir https://media.tebyan.net https://dl.musicdel.ir https://*.yektanet.com",
  "connect-src 'self' https://*.goatcounter.com https://cloudflareinsights.com https://cloud.umami.is https://guitarking-sheet.pvwvuow.workers.dev https://guitarking-auth.pvwvuow.workers.dev https://*.supabase.co wss://*.supabase.co https://*.yektanet.com",
  "frame-src https://challenges.cloudflare.com https://*.yektanet.com",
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
      name: "GuitarKing",
      alternateName: "گیتارکینگ",
      url: SITE_URL,
      inLanguage: "fa-IR",
      description:
        `آرشیو آماده‌ی آکورد ${SONG_COUNT_FA} آهنگ فارسی از ${ARTIST_COUNT_FA} خواننده با تغییر گام و پخش همزمان؛ آپلودر فایل صوتی نیست.`,
      publisher: { "@id": SITE_URL + "#org" },
      dateModified: "2026-12-25",
    },
    {
      "@type": "Organization",
      "@id": SITE_URL + "#org",
      name: "GuitarKing",
      alternateName: "گیتارکینگ",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: SITE_URL + "emblem.png", width: 512, height: 548 },
      description:
        `آرشیو آماده‌ی آکورد ${SONG_COUNT_FA} آهنگ فارسی از ${ARTIST_COUNT_FA} خواننده با تغییر گام، پخش همزمان و تیونر آنلاین گیتار.`,
      sameAs: ["https://t.me/gitarking_ir"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        url: "https://t.me/gitarking_ir",
        availableLanguage: ["fa", "en"],
      },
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
        <style dangerouslySetInnerHTML={{ __html: "html{background:#0a0a0a;color-scheme:only dark}html.light{background:#f6f3ec;color-scheme:only light}body{margin:0;background:#0a0a0a}html.light body{background:#f6f3ec}#gk-boot{display:none;visibility:visible;position:fixed;inset:0;z-index:99998;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:linear-gradient(180deg,#620a0b,#0a0a0a 55%);transition:opacity .35s ease;font-family:Arial,Helvetica,sans-serif}html.gk-app-boot #gk-boot{display:flex}#gk-boot.gk-boot-hide{opacity:0;pointer-events:none;visibility:hidden}#gk-boot{animation:gk-boot-failsafe .4s ease 4s forwards}@keyframes gk-boot-failsafe{to{opacity:0;visibility:hidden;pointer-events:none}}html.gk-prelang body{animation:gk-prelang-failsafe .1s linear 4s forwards}@keyframes gk-prelang-failsafe{to{visibility:visible}}html.light #gk-boot{background:linear-gradient(180deg,#fbfaf8,#f6f3ec 55%)}#gk-boot .gk-boot-logo{font-weight:700;font-size:min(15vw,84px);line-height:1;letter-spacing:-.02em;direction:ltr;color:#fff;animation:gk-boot-pulse 1.6s ease-in-out infinite}html.light #gk-boot .gk-boot-logo{color:#111}#gk-boot .gk-boot-logo b{color:#c8102e;font-weight:700}#gk-boot .gk-boot-bar{width:min(38vw,150px);height:3px;border-radius:99px;background:rgba(128,128,128,.25);overflow:hidden;direction:ltr}#gk-boot .gk-boot-bar i{display:block;height:100%;width:40%;border-radius:99px;background:#c8102e;animation:gk-boot-slide 1.1s ease-in-out infinite}@keyframes gk-boot-slide{0%{transform:translateX(-110%)}100%{transform:translateX(280%)}}@keyframes gk-boot-pulse{0%,100%{opacity:1}50%{opacity:.55}}@media (prefers-reduced-motion:reduce){#gk-boot .gk-boot-logo,#gk-boot .gk-boot-bar i{animation:none}}" }} />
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
        {/* Font CSS is a plain render-blocking stylesheet on purpose
            (Mohammad 2026-12-19: fonts looked different on every
            load). The previous async media=print trick raced: with
            cached CSS the load event could fire before the inline
            script attached its listener, and the cross-origin
            cssRules fallback check throws — so the links sometimes
            stayed media=print and the fonts never applied at all
            that load, and sometimes they did. Blocking CSS registers
            every @font-face deterministically before first paint;
            the skeleton gate in page.tsx then waits for the font
            files themselves via document.fonts. display=swap (not
            swap) so text never paints in a fallback then swaps. */}
        {/* gk-v170 perf: preload only Vazirmatn Black (900, hero); Regular swaps in. */}
        {/* gk-v167 perf: Black is waited on by the font gate and used
            by the hero/headings, but was only discovered after JS ran;
            preload it with Regular/Bold so the gate lifts sooner. */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/fonts/webfonts/Vazirmatn-Black.woff2"
        />
        <link rel="preload" as="image" href="/emblem.svg" fetchPriority="high" />
        {/* Vazirmatn @font-face inlined (was a render-blocking jsdelivr
            stylesheet, ~761ms in Lighthouse); same files, display=swap */}
        <style dangerouslySetInnerHTML={{ __html: [400,500,600,700,800,900].map((w) => `@font-face{font-family:Vazirmatn;src:url(https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/fonts/webfonts/Vazirmatn-${{400:"Regular",500:"Medium",600:"SemiBold",700:"Bold",800:"ExtraBold",900:"Black"}[w]}.woff2) format("woff2");font-weight:${w};font-style:normal;font-display:swap}`).join("") }} />
        {/* gk-v167 perf: decorative families (Gulzar/Cinzel/Playfair)
            load async so their CSS no longer blocks first paint; the
            font gate in page.tsx waits for this sheet (id below)
            before revealing content, so no fallback-font swap. */}
        <link
          id="gk-decor-fonts"
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Gulzar&family=Cinzel:wght@700;900&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: "(function(){var l=document.getElementById('gk-decor-fonts');if(!l)return;var swap=function(){l.rel='stylesheet'};var idle=function(){if(window.requestIdleCallback)requestIdleCallback(swap,{timeout:2500});else setTimeout(swap,800)};if(document.readyState==='complete')idle();else addEventListener('load',idle,{once:true})})()" }} />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Gulzar&family=Cinzel:wght@700;900&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap"
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        {/* Yektanet ads (Mohammad approved 2026-12-25): async loader,
            placements pos-article-display-125062 / pos-banner-display-22222 */}
        <script id="ua-script-GKPLKj7T" dangerouslySetInnerHTML={{ __html: "!function(t,e,n){t.yektanetAnalyticsObject=n,t[n]=t[n]||function(){t[n].q.push(arguments)},t[n].q=t[n].q||[];function load(){var r=new Date,c='https://cdn.yektanet.com/rg_woebegone/scripts_v3/GKPLKj7T/rg.complete.js?v='+r.getFullYear().toString()+'0'+r.getMonth()+'0'+r.getDate()+'0'+r.getHours(),l=e.createElement('script');l.async=!0;l.src=c;e.getElementsByTagName('head')[0].appendChild(l)}/* gk-v135 WebsiteHealthLabs: ads/analytics must not compete with first paint/LCP or add third-party cookies before content; load at idle after window load. Placement rescan in page.tsx still fills slots. */function idle(){if(t.requestIdleCallback)t.requestIdleCallback(load,{timeout:3500});else setTimeout(load,1200)}if(e.readyState==='complete')idle();else t.addEventListener('load',idle,{once:true})}(window,document,'yektanet');" }} />
      </head>
      <script dangerouslySetInnerHTML={{__html:"try{var _tp=localStorage.getItem('gk-theme');if(_tp!=='light'&&_tp!=='dark')_tp='auto';var _tr=_tp==='auto'?(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):_tp;var _de=document.documentElement;_de.dataset.gkTheme=_tp;_de.dataset.gkResolvedTheme=_tr;_de.classList.toggle('light',_tr==='light');_de.style.colorScheme='only '+_tr;var _tc=document.querySelector('meta[name=theme-color]');if(_tc)_tc.setAttribute('content',_tr==='light'?'#fbfaf8':'#620a0b');var _cs=document.querySelector('meta[name=color-scheme]');if(_cs)_cs.setAttribute('content',_tp==='auto'?'light dark':'only '+_tr);var _m=localStorage.getItem('gk-name-mode');var _en=_m==='en'||(_m!=='fa'&&!!(localStorage.getItem('gk-likes')||localStorage.getItem('gk-recent')||localStorage.getItem('gk-folders')));document.documentElement.dataset.gkLang=_en?'en':'fa';document.documentElement.lang=_en?'en':'fa';document.documentElement.dir=_en?'ltr':'rtl';var _C=window.Capacitor;var _native=!!(_C&&((_C.isNativePlatform&&_C.isNativePlatform())||(_C.getPlatform&&_C.getPlatform()!=='web')));if(_en&&!_native)document.documentElement.classList.add('gk-prelang');var _pwa=!_native&&!!((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true);if(_pwa)document.documentElement.classList.add('gk-app-boot')}catch(e){}"}} />
      <script dangerouslySetInnerHTML={{__html:"(function(){try{var _u=new URL(location.href);if(_u.searchParams.has('gk-reload')){_u.searchParams.delete('gk-reload');history.replaceState(null,'',_u.toString())}}catch(e){}var gkReloadPending=null;function gkAudioPlaying(){try{var a=document.querySelectorAll('audio');for(var i=0;i<a.length;i++)if(!a[i].paused&&!a[i].ended)return true}catch(e){}return false}function gkDoReload(){try{sessionStorage.setItem('gk-last-reload',String(Date.now()))}catch(e){}var u=new URL(location.href);u.searchParams.set('gk-reload',String(Date.now()));location.replace(u.toString())}/* gk-v133: ONE shared reload guard. Before, version-mismatch, controllerchange and chunk-error each had their own 20s guard and the version check ran every 60s + on focus, reloading before the new worker finished installing - so one publish reloaded the page again and again. Now: at most one reload per target version per session, other reasons share a 10-minute guard, never mid-song. */function gkHardReload(tag){try{if(tag){if(sessionStorage.getItem('gk-reloaded-for')===tag)return;sessionStorage.setItem('gk-reloaded-for',tag)}else{var last=Number(sessionStorage.getItem('gk-last-reload')||0);if(Date.now()-last<600000)return}}catch(e){}if(gkAudioPlaying()&&!document.hidden){if(!gkReloadPending){gkReloadPending=setInterval(function(){if(!gkAudioPlaying()||document.hidden){clearInterval(gkReloadPending);gkReloadPending=null;gkDoReload()}},4000)}return}gkDoReload()}function gkChunkErr(m){return /ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module|error loading dynamically imported module/i.test(String(m||''))}addEventListener('error',function(e){if(gkChunkErr(e&&e.message))gkHardReload(null)},true);addEventListener('unhandledrejection',function(e){var r=e&&e.reason;if(gkChunkErr(r&&(r.message||r)))gkHardReload(null)});if('serviceWorker' in navigator){var gkHadController=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',function(){if(gkHadController)gkHardReload(null)});var gkLastCheck=0;function gkCheckVersion(){var now=Date.now();if(now-gkLastCheck<300000)return;gkLastCheck=now;try{var c=navigator.serviceWorker.controller;if(!c)return;var ch=new MessageChannel();ch.port1.onmessage=function(e){var mine=e.data&&e.data.version;fetch('/sw.js',{cache:'reload'}).then(function(r){return r.text()}).then(function(t){var m=t.match(/gk-v[0-9]+/);if(!m||!mine||m[0]===mine)return;var target=m[0];try{if(sessionStorage.getItem('gk-reloaded-for')===target)return}catch(err){}navigator.serviceWorker.getRegistration().then(function(r){if(!r){gkHardReload(target);return}return r.update().then(function(){var w=r.installing||r.waiting;if(!w){gkHardReload(target);return}var done=false;function go(){if(done)return;done=true;gkHardReload(target)}w.addEventListener('statechange',function(){if(w.state==='activated'||w.state==='redundant')go()});setTimeout(go,8000)})}).catch(function(){gkHardReload(target)})}).catch(function(){})};c.postMessage({type:'gk-version'},[ch.port2])}catch(e){}}navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(function(r){r.update();gkCheckVersion();setInterval(function(){r.update();gkCheckVersion()},300000);addEventListener('focus',function(){r.update();gkCheckVersion()})}).catch(function(){});document.addEventListener('visibilitychange',function(){if(!document.hidden&&navigator.serviceWorker.controller)navigator.serviceWorker.getRegistration().then(function(r){if(r)return r.update()}).catch(function(){})})}})()"}} />
      <script dangerouslySetInnerHTML={{__html:"addEventListener('load',function(e){var t=e.target;if(t&&t.tagName==='IMG')t.classList.add('gk-img-loaded')},true);addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='IMG')t.classList.add('gk-img-loaded')},true)"}} />
      <body className="antialiased bg-background text-foreground min-h-screen">
        {/* gk-v185: ONE GK only (Mohammad 2026-12-31: native GK -> black -> web GK loading). Native app: NO web boot and NO gk-prelang body-hide; the native splash is the single GK and app-mode.js hides it only on gk-app-ready (homepage painted), so no black gap and no second GK. Web boot remains PWA-standalone only. gk-v182: GK boot shell is APP-ONLY (Mohammad 2026-12-31:
            native Capacitor / installed PWA standalone); website browser
            loads normally with no GK splash — CSS keeps #gk-boot
            display:none unless the pre-body script adds html.gk-app-boot.
            gk-v183: boot can NEVER trap (Mohammad: GK then black page in app) — hard 3.5s timeout removes boot+gk-prelang regardless of ready signal, load/DOMContentLoaded also hide it, CSS failsafe at 4s, NO watchdog reload (reload loop in Capacitor WebView).
            gk-v178: themed boot/loading shell (Mohammad: after GK splash a
            blank black/white page flashed until load). Server-rendered
            overlay + inline critical CSS in <head> paint instantly in
            the user's theme; it stays until window load (min 900ms in
            the native app so GK reads as the splash, max 4s failsafe)
            then fades only once the app signals ready (gk-app-ready); an 8s watchdog reloads once, then unhides SSR content — never blank (gk-v181: gk-prelang hid body incl. boot, boot timed out alone). Replaces the old native-only timed intro that
            faded at 950ms regardless of whether the page was ready. */}
        <div id="gk-boot" aria-hidden="true">
          <div className="gk-boot-logo">G<b>K</b></div>
          <div className="gk-boot-bar"><i /></div>
        </div>
        <script dangerouslySetInnerHTML={{__html:"(function(){var b=document.getElementById('gk-boot');var t0=Date.now();var min=document.documentElement.classList.contains('gk-app-boot')?900:0;var done=false;function hide(){if(done)return;done=true;var wait=Math.max(0,min-(Date.now()-t0));setTimeout(function(){try{document.documentElement.classList.remove('gk-prelang');document.documentElement.classList.remove('gk-app-boot')}catch(e){}if(b){b.classList.add('gk-boot-hide');b.style.display='none';setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b)},400)}},wait)}function ready(){return !!window.__gkAppReady}function check(){if(ready())hide()}addEventListener('gk-app-ready',check);var iv=setInterval(function(){check();if(done)clearInterval(iv)},150);if(document.readyState==='complete')setTimeout(hide,1200);else addEventListener('load',function(){setTimeout(hide,600)},{once:true});document.addEventListener('DOMContentLoaded',function(){setTimeout(hide,1800)});setTimeout(function(){clearInterval(iv);hide()},3500)})()"}} />
        <CloudSync />{children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}

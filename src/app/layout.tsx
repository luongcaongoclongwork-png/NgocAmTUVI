import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import { Suspense } from "react";
import HideOnAdmin from "@/components/HideOnAdmin";
import NavProgress from "@/components/NavProgress";
import SiteChrome from "@/components/thuy-mac/SiteChrome";
import InkFooter from "@/components/thuy-mac/InkFooter";
import { SITE_URL } from "@/lib/site-url";
import { getSiteSettings, isSafeHttpUrl } from "@/lib/site-settings";

/*
 * Fonts are self-hosted from public/fonts (src/app/fonts.css), latin + vietnamese subsets, the same families and
 * weights as before: Playfair Display for /admin and the lá số tool, Be Vietnam Pro for body (300–900; 900 for Trung
 * Cung, 700 for the print chart), Cormorant Garamond for Thuỷ Mặc headings, Noto Serif Display for calendar numerals.
 * next/font/google fetched them on every dev start, and one failed fetch stuck in the cache took every page down
 * (2026-11-06, 2026-12-14).
 */

// Preloaded because the first screen of every public page uses them; every other file loads only when a page's text asks for it.
const FIRST_SCREEN_FONTS = ["latin", "vietnamese"].flatMap((subset) => [
  `/fonts/cormorant-garamond-${subset}-400-normal.woff2`,
  ...[400, 500, 600].map((weight) => `/fonts/be-vietnam-pro-${subset}-${weight}-normal.woff2`),
]);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ngọc Âm — Tử Vi · Phong Thuỷ",
  description:
    "Ngọc Âm – Tử Vi, Phong Thuỷ Hậu Nhân Khâm Thiên Giám, Vua Minh Mạng, Triều Nguyễn. Xuyên vấn Tử Vi, tư vấn Phong Thuỷ, tri thức Phật học và vật phẩm phong thuỷ.",
  // The share preview for Zalo, Facebook and the like; pages may override the image.
  openGraph: {
    siteName: "Ngọc Âm",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/og/ngoc-am.jpg", width: 1200, height: 630, alt: "Tranh thuỷ mặc sông Hương, Ngọc Âm" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/ngoc-am.jpg"] },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await getSiteSettings();
  return (
    <html
      lang="vi"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
      // The inline script below adds `js` before first paint; React must not
      // treat that extra class as a hydration mismatch.
      suppressHydrationWarning
    >
      <head>
        {FIRST_SCREEN_FONTS.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        {/* Marks "JavaScript is running" so scroll-reveal content is only
            hidden when something will reveal it again (see .js .reveal). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-full flex flex-col bg-ivory text-ink font-body">
        <Suspense fallback={null}>
          <NavProgress />
        </Suspense>
        {/* /admin has its own header; the printable chart has none. */}
        <SiteChrome zalo={{ url: isSafeHttpUrl(settings.zaloUrl) ? settings.zaloUrl : "", phone: settings.phone }} />
        <main id="noi-dung" className="flex-1">{children}</main>
        <HideOnAdmin>
          <InkFooter />
        </HideOnAdmin>
      </body>
    </html>
  );
}

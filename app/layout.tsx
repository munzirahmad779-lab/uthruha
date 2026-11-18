import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AgenWidget } from "@/components/agen-widget";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kitabah.web.id"),
  title: {
    default: "كتابة Kitabah · Ruang Kerja Karya Ilmiah Berbahasa Arab",
    template: "%s · Kitabah",
  },
  description:
    "Ruang kerja penulisan skripsi, tesis, disertasi, dan artikel jurnal berbahasa Arab: struktur bab Arab, bank frasa akademik, pemeriksa ortografi, transliterasi, sitasi, dan pemadu jurnal.",
  keywords: [
    "skripsi bahasa Arab",
    "tesis bahasa Arab",
    "disertasi bahasa Arab",
    "jurnal bahasa Arab",
    "penulisan akademik Arab",
    "الكتابة الأكاديمية",
    "أطروحة",
    "رسالة علمية",
  ],
  authors: [{ name: "Kitabah" }],
  openGraph: {
    title: "كتابة Kitabah · Ruang Kerja Karya Ilmiah Berbahasa Arab",
    description:
      "Dari topik yang masih kabur menjadi naskah skripsi, tesis, disertasi, atau artikel jurnal berbahasa Arab yang tertata.",
    type: "website",
    locale: "id_ID",
    siteName: "Kitabah",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kitabah, ruang kerja karya ilmiah berbahasa Arab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "كتابة Kitabah · Ruang Kerja Karya Ilmiah Berbahasa Arab",
    description:
      "Dari topik yang masih kabur menjadi naskah skripsi, tesis, disertasi, atau artikel jurnal berbahasa Arab yang tertata.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0e23",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@600;700;800&family=JetBrains+Mono:wght@400;600&family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Noto+Kufi+Arabic:wght@400;500;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap"
        />
      </head>
      <body className="min-h-dvh bg-parchment-50" suppressHydrationWarning>
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-sm focus:text-parchment-100"
        >
          Lompat ke konten
        </a>
        <SiteHeader />
        <main id="konten">{children}</main>
        <SiteFooter />
        {/* Fase 3 (keputusan J): widget chat bawaan kini AgenWidget (Premium).
            Widget estafet mailbox lama TIDAK dihapus, tetapi bukan lagi
            bawaan, ia hanya dimuat bila WIDGET_MAILBOX_AKTIF=1 di env. */}
        {process.env.WIDGET_MAILBOX_AKTIF === "1" && (
          <Script src="/widget-claude.js" strategy="afterInteractive" />
        )}
        <AgenWidget />
      </body>
    </html>
  );
}

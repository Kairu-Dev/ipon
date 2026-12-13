import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Manrope, Newsreader } from "next/font/google";
import { ConvexClientProvider } from "@/components/convex-client-provider";
import { SessionWatcher } from "@/components/auth/session-watcher";
import { ThemeRippleOverlay } from "@/components/motion/theme-ripple-overlay";
import { SITE_URL } from "@/lib/seo";
import { THEME_INIT_SCRIPT } from "@/lib/theme-script";
import { LANDING_COPY } from "@/locale/landing";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: LANDING_COPY.seo.title,
    template: LANDING_COPY.seo.titleTemplate,
  },
  description: LANDING_COPY.seo.description,
  keywords: [...LANDING_COPY.seo.keywords],
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: LANDING_COPY.brand.name,
    title: LANDING_COPY.seo.ogTitle,
    description: LANDING_COPY.seo.ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: LANDING_COPY.seo.ogTitle,
    description: LANDING_COPY.seo.ogDescription,
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        suppressHydrationWarning
        className={`${manrope.variable} ${newsreader.variable} h-full antialiased`}
      >
        <head>
          <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          {/* eslint-disable-next-line @next/next/no-page-custom-font */}
          <link
            href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
            rel="stylesheet"
          />
        </head>
        <body
          suppressHydrationWarning
          className="bg-background text-on-background min-h-full flex flex-col font-body-base transition-colors duration-200"
        >
          <ConvexClientProvider>
            <SessionWatcher />
            <ThemeRippleOverlay />
            {children}
          </ConvexClientProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}

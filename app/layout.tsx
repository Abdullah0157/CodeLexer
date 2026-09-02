import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/content/site";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/nav/Loader";
import { CommandPalette } from "@/components/nav/CommandPalette";
import { ScrollProgress } from "@/components/nav/ScrollProgress";
import { LexAgent } from "@/components/agent/LexAgent";
import { ReviewPopup } from "@/components/reviews/ReviewPopup";
import { ParticleField } from "@/components/fx/ParticleField";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // The browser tab shows the bare brand name. The longer descriptive line
  // lives on in openGraph/twitter below, where link previews and search
  // results can still use it.
  title: {
    default: "CodeLexer",
    template: "%s | CodeLexer",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "software engineering company",
    "custom software development",
    "AI development company",
    "enterprise software",
  ],
  openGraph: {
    type: "website",
    title: "CodeLexer, Elite Software Engineering Company",
    description: site.description,
    siteName: site.name,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeLexer, Elite Software Engineering Company",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090C" },
    { media: "(prefers-color-scheme: light)", color: "#FBFBFD" },
  ],
  colorScheme: "dark light",
};

/**
 * Apply the persisted theme before paint to avoid a flash. Runs
 * inline (before hydration); falls back silently if storage is off.
 */
const themeScript = `(function(){try{var t=localStorage.getItem('cl-theme');if(t){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Loader />
        <ScrollProgress />
        <a href="#main" className="skip-link">Skip to content</a>
        <div className="bg-fx" aria-hidden="true" />
        <ParticleField />
        <MotionProvider>
          <Nav />
          <main id="main" className="relative z-[1] flex-1">
            {children}
          </main>
          <Footer />
          <CommandPalette />
          <ReviewPopup />
          <LexAgent />
        </MotionProvider>
      </body>
    </html>
  );
}

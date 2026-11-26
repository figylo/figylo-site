import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { graph, person, softwareApplication, website } from "@/lib/jsonld";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono-jb",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [{ name: site.author, url: site.authorUrl }],
  creator: site.author,
  publisher: site.author,
  category: "technology",
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "rBX5aOIntIKaVkgmC7sc4sH_aINKVgbZ6oehZlUd5Z8",
  },
  appleWebApp: {
    title: site.name,
    capable: true,
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  /*
   * One per theme, so the browser chrome on mobile matches the page rather
   * than staying black behind a white site.
   */
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#08080c" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    /*
      `suppressHydrationWarning` is required here, not a shortcut around a
      bug. The script below writes `data-theme` onto this element before React
      hydrates, so the DOM deliberately carries an attribute the server HTML
      does not — the server cannot know the preference, since it lives in the
      reader's localStorage. React would otherwise report that difference as a
      hydration mismatch on every page load.

      It suppresses one element deep, which is exactly the scope wanted: the
      <html> tag's own attributes, and nothing inside it.
    */
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Runs before the first paint, so a forced theme is on <html> by the
          time anything renders. Without it a reader who chose light would get
          one frame of the dark default on every navigation — the flash that
          makes a theme toggle feel broken.

          Deliberately tiny, deliberately inline, and wrapped in try/catch
          because storage throws rather than returns null in some privacy
          modes. Doing nothing there is correct: the page falls back to the
          system preference, which is the default anyway.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("figylo-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-dvh antialiased">
        {/*
          The site-wide entities, emitted once. Pages add their own WebPage and
          BreadcrumbList nodes that reference these by @id, so the application
          and its author are one entity across every URL rather than a new one
          per page.
        */}
        <JsonLd data={graph(website(), person(), softwareApplication())} />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>

        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

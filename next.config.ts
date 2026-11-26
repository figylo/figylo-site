import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Tauri app one directory up has its own lockfile; pin the root here so
  // Turbopack doesn't guess the parent repo.
  turbopack: {
    root: import.meta.dirname,
  },
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    // Screenshots are local PNGs; these widths cover the layouts we render them at.
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    /*
     * Everything the site published under the FigyTerm name, pointed at where
     * it lives now.
     *
     * Two renames happened at once and the map has to carry both: `/features`
     * became `/services`, and five of the services took `figy-` names of their
     * own. There is deliberately no `/features/:slug` catch-all — every slug
     * changed, so a catch-all would forward real traffic to a 404. Each path
     * is listed, and a new service means a new line here only if it ever had
     * a `/features` URL.
     *
     * The three that are no longer pages — autocomplete, git and the language
     * servers — go to the service that absorbed them rather than to the index,
     * because that page still answers the question they were asked.
     */
    const moved: Record<string, string> = {
      "/features": "/services",
      "/features/terminal": "/services/figy-terminal",
      "/features/code-editor": "/services/figy-code-editor",
      "/features/api-client": "/services/figy-man",
      "/features/drawing": "/services/figy-drawing",
      "/features/browser": "/services/figy-browser",
      "/features/claude-code": "/services/claude-code",
      "/features/figy-harness": "/services/figy-harness",
      "/features/autocomplete": "/services/figy-terminal",
      "/features/git": "/services/figy-code-editor",
      "/features/code-intelligence": "/services/figy-code-editor",

      /*
       * `/fig-alternative` was the most-linked page the site had under the old
       * name — the whole argument for the product was on it. The Fig framing
       * is retired, but the inbound links are not, and the terminal is where
       * that traffic was heading anyway.
       */
      "/fig-alternative": "/services/figy-terminal",
    };

    return Object.entries(moved).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
      {
        source: "/screenshots/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;

export const site = {
  name: "Figylo",
  /**
   * The brand line. It belongs in the hero, on the OG images and in the
   * README — anywhere a human reads before they have decided anything.
   *
   * Deliberately kept out of `<title>` and the meta description: it contains
   * no term anyone searches for, which is the right trade for a headline and
   * the wrong one for a search result. `tagline` does that job instead.
   */
  brandLine: "Your workspace. Your way.",
  /*
   * The home page <title>, and the hardest-working string on the site.
   *
   * It names the category rather than the brand line, because a title is read
   * by engines before it is read by people, and "Your workspace. Your way."
   * tells a search engine nothing about what is on offer.
   *
   * Kept under ~60 characters with the brand first, so it survives Google's
   * truncation intact.
   */
  tagline: "The AI-native developer workspace",
  /**
   * The meta description. Deliberately ~160 characters — past that Google
   * truncates, and the tail is wasted. The full pitch lives in
   * `longDescription`, where structured data has no such limit.
   */
  description:
    "The free, open-source AI-native developer workspace: terminal, editor, git, API client and an AI agent window in one flow. Local, no account.",
  longDescription:
    "Figylo is a free, open-source AI-native developer workspace for macOS, Linux and Windows. Seven services in one window: Figy Harness, its own sandboxed coding agent, which can query the language servers the app already runs; an embedded Claude Code window; Figy Terminal, with IDE-level autocomplete; Figy Code Editor, with git and language servers; Figy Man, a REST API client; Figy Drawing; and Figy Browser. One shortcut each. Everything runs on your machine except the agents, which talk only to the model you point them at. Everything developers need, one flow.",
  shortDescription:
    "A free, open-source AI-native developer workspace for macOS, Linux and Windows — terminal, editor, API client and AI agent, all local.",
  /**
   * The proof line. Used as the hero sub-head and the /services lede, so the
   * claim in `tagline` is backed on the same screen that makes it.
   */
  proofLine: "Everything developers need. One flow.",
  /*
   * The canonical origin, and the single place it is written down. Canonical
   * tags, Open Graph URLs, the sitemap, robots.txt's `host`, `llms.txt` and
   * every `@id` in the structured data are built from it, so the environment
   * variable only ever needs to differ for a preview deployment.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://figylo.dev",
  /*
   * Repository URLs still carry the old name: the app repo rename is out of
   * scope for the website rebrand (see docs/figylo-rebrand.md §9). These are
   * live, working links, not an oversight — change them only when
   * `code4mk/figyterm` itself is renamed, and change `installCommands` in the
   * same edit.
   */
  repo: "https://github.com/code4mk/figyterm",
  releases: "https://github.com/code4mk/figyterm/releases",
  docs: "https://github.com/code4mk/figyterm/tree/main/docs",
  issues: "https://github.com/code4mk/figyterm/issues",
  author: "code4mk",
  authorUrl: "https://code4mk.org",
  license: "MIT",
  /** Per-platform one-liners. Windows installs from the .exe, so it has none. */
  installCommands: {
    macos:
      "curl -fsSL https://raw.githubusercontent.com/code4mk/figyterm/main/install.sh | sh",
    linux:
      "curl -fsSL https://raw.githubusercontent.com/code4mk/figyterm/main/install-linux.sh | sh",
  },
  /*
   * Ordered by intent, not by volume.
   *
   * The brand block comes first: these are the searches with intent behind
   * them, where someone already knows what they are looking for.
   */
  keywords: [
    "figylo",
    "figylo workspace",
    "figylo terminal",
    "figylo app",
    "figy harness",
    "figy terminal",
    "figy code editor",
    "figy man",
    "figy drawing",
    "figy browser",

    /* Category cluster — the ground the rebrand is claiming. */
    "developer workspace",
    "ai native developer workspace",
    "ai workspace for developers",
    "all in one developer workspace",
    "developer workspace app",
    "terminal with built-in code editor",
    "terminal with api client",
    "terminal with everything built in",

    /* AI cluster. The new search surface the rename opens up — and "local"
       next to "AI" is both under-served and a claim this app can make. */
    "ai terminal",
    "terminal with ai agent",
    "ai coding workspace",
    "claude code gui",
    "claude code window",
    "claude code terminal",
    "ai agent desktop app",
    "ai agent in terminal",
    "figylo agent",
    "open source coding agent",
    "local coding agent",
    "sandboxed coding agent",
    "bring your own model agent",
    "openrouter coding agent",
    "local ai developer tools",
    "offline ai coding tool",

    /* Competitor-alternative cluster. High intent: whoever types one of these
       has already decided to switch and is choosing what to switch to. Warp
       now competes on exactly the same ground, which makes these worth more
       after the rebrand rather than less. */
    "open source warp alternative",
    "warp terminal free alternative",
    "warp terminal alternative",
    "iTerm2 alternative",
    "iterm2 alternative linux",
    "iterm2 alternative windows",
    "hyper terminal alternative",
    "tabby terminal alternative",
    "kitty terminal alternative",
    "alacritty alternative with autocomplete",
    "windows terminal alternative",
    "best terminal emulator 2026",
    "modern terminal emulator",

    /* API client cluster. "postman" itself is a navigational brand query and
       unwinnable; everything below is the same person one modifier later. */
    "postman alternative",
    "postman alternative offline",
    "postman alternative open source",
    "lightweight postman alternative",
    "insomnia alternative",
    "bruno api client alternative",
    "api client without account",
    "offline rest client",
    "rest client desktop app",
    "http client for developers",

    /* Terminal and platform long tail — still the largest single source of
       arrivals, and unaffected by the rename. */
    "best macOS terminal",
    "macOS terminal app",
    "mac terminal replacement",
    "linux terminal autocomplete",
    "windows terminal autocomplete",
    "cross-platform terminal",
    "terminal autocomplete",
    "terminal with IDE autocomplete",
    "zsh autocomplete",
    "powershell autocomplete",
    "open source terminal",
    "tauri terminal",
    "rust terminal emulator",
    "oh my zsh themes",
    "split pane terminal mac",
    "appimage terminal",

    /* Panel-specific long tail — one cluster per feature page. */
    "terminal with git client",
    "git diff viewer app",
    "terminal with language server",
    "lsp in terminal editor",
    "excalidraw desktop app",
    "diagram tool for developers",
    "terminal with embedded browser",
    "terminal markdown preview",
    "fuzzy command history search",
    "terminal system monitor",

    /* Problem-shaped queries — how people describe the need before they know
       the product category. */
    "how to get autocomplete in terminal",
    "terminal that suggests commands",
    "edit files without leaving terminal",
    "edit files in terminal",
    "private terminal no telemetry",
    "terminal with no account required",
    "one app for terminal editor and api client",
  ],
} as const;

/**
 * Every page on the site, in one place.
 *
 * `sitemap.ts` and the footer both read this, so a new page cannot be added
 * to the navigation and forgotten by search engines — or the other way round.
 * Feature detail pages are generated from `lib/services.ts` instead, since
 * their slugs already live there.
 */
export const routes = [
  { href: "/", label: "Home", priority: 1, changeFrequency: "weekly" },
  { href: "/services", label: "Services", priority: 0.9, changeFrequency: "weekly" },
  { href: "/download", label: "Download", priority: 0.9, changeFrequency: "weekly" },
  { href: "/shortcuts", label: "Shortcuts", priority: 0.7, changeFrequency: "monthly" },
  { href: "/specs", label: "Command specs", priority: 0.7, changeFrequency: "monthly" },
  { href: "/faq", label: "FAQ", priority: 0.7, changeFrequency: "monthly" },
  { href: "/privacy", label: "Privacy", priority: 0.5, changeFrequency: "yearly" },
] as const;

/** Top-level navigation. `Services` opens the mega menu built from the catalogue. */
export const navLinks: { href: string; label: string; menu?: boolean }[] = [
  { href: "/services", label: "Services", menu: true },
  { href: "/download", label: "Download" },
  { href: "/shortcuts", label: "Shortcuts" },
  { href: "/faq", label: "FAQ" },
];

export type FooterLink = { href: string; label: string; external?: boolean };

export const footerColumns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/services", label: "All services" },
      { href: "/download", label: "Download" },
      { href: "/shortcuts", label: "Keyboard shortcuts" },
      { href: "/specs", label: "Command specs" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Project",
    links: [
      { href: site.repo, label: "GitHub repository", external: true },
      { href: site.releases, label: "Releases & changelog", external: true },
      { href: `${site.repo}/blob/main/docs/CONTRIBUTING.md`, label: "Contributing", external: true },
      { href: site.issues, label: "Report an issue", external: true },
      { href: `${site.repo}/blob/main/LICENSE`, label: "MIT licence", external: true },
    ],
  },
  {
    title: "Documentation",
    links: [
      { href: `${site.repo}/blob/main/docs/INSTALLATION.md`, label: "Installation guide", external: true },
      { href: `${site.repo}/blob/main/docs/SPECS.md`, label: "Spec authoring guide", external: true },
      { href: `${site.repo}/blob/main/docs/CODE-EDITOR.md`, label: "Editor design notes", external: true },
      { href: `${site.repo}/blob/main/docs/LSP.md`, label: "Language server notes", external: true },
      { href: "/faq", label: "FAQ" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
];

export const stats = [
  { value: "100%", label: "Local — nothing leaves your machine" },
  { value: "7", label: "Tools in one window" },
  { value: "0", label: "Trackers, accounts or sign-ups" },
  { value: "3", label: "Platforms — macOS, Linux, Windows" },
] as const;

export const pillars = [
  {
    icon: "shield",
    title: "Local by default",
    body: "Completions, indexes, history and collections are computed and kept on your machine. No accounts, no telemetry, no analytics — the only request Figylo makes on its own is an update check against GitHub Releases.",
  },
  {
    icon: "zap",
    title: "Native, not a web app",
    body: "A Tauri 2 shell with a real PTY behind it. Input has no perceptible latency, memory stays measured in tens of megabytes, and every heavy panel loads the first time you open it — never at launch.",
  },
  {
    icon: "github",
    title: "Open source, forever",
    body: "MIT licensed and developed in public, design notes and all. Read the code that runs your shell, file an issue, or ship a completion spec for your own CLI in a single pull request.",
  },
] as const;

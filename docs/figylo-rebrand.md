# Rebrand: FigyTerm → Figylo

**Status:** built, not deployed · **Scope:** `frontend/` (this repo) only ·
**Date:** 2026-11-26

> **Built so far:** the rename, the removal of the Fig framing, the seven-service
> restructure, the `/features` → `/services` move with redirects, the Figy
> Harness service page, and a light/dark theme. **Not done:** the domain, the
> logo mark, and any visual check in a browser — the typecheck passes, but
> nothing here has been looked at running.

The product outgrew its name. "FigyTerm" says terminal, and the app is now a
terminal *plus* a code editor with git and language servers, a REST API client,
a Claude Code window, a drawing board and an embedded browser — with more
planned. **Figylo** is the umbrella name for all of it: an **AI-native
developer workspace**. Everything developers need. One flow.

---

## 1. Decisions already made

| Question | Decision |
|---|---|
| Domain | **A new standalone domain** (not a `code4mk.org` subdomain) |
| Sub-brands | **The `Figy*` family is the service names** — Figy Harness, Figy Terminal, Figy Code Editor, Figy Man, Figy Drawing, Figy Browser. The seventh service, the embedded Claude Code window, keeps its own name because it is Anthropic's product |
| Structure | **Seven services, not ten features.** Autocomplete is part of the terminal; git and the language servers are part of the editor |
| URLs | **`/features/*` → `/services/*`**, with 301s, including the three folded-in pages |
| Scope | **This website only.** The app repo stays `github.com/code4mk/figyterm` for now |
| Fig positioning | **Drop the Fig framing** — no `/fig-alternative` page, no "fig" keyword cluster, no disambiguation block |

### A concern, stated once

Dropping the Fig framing is the one decision with a measurable cost. Today the
home `<title>`, the keyword list, `/fig-alternative`, the home comparison
block, four FAQ entries and the whole of `llms.txt` are built around "FigyTerm
is the Fig alternative" — that is currently the site's main way in from search.
Removing it means the new site starts from near-zero organic traffic on a new
domain at the same time.

The upside is real too: the name collision that motivated all of that copy
(`FigyTerm` ↔ `figterm`) **disappears with the rename**. "Figylo" collides with
nothing, so the defensive writing is no longer earning its place. The plan
below therefore does what was decided, and mitigates the cost in §8 — it
preserves the *product fact* that Figylo reads Fig's completion spec format
(on `/specs` and the autocomplete feature page) while removing Fig as
positioning. A spec format is a compatibility note, not an identity.

### Still to settle before Phase 1 starts

1. ~~**The exact domain.**~~ **Settled: `figylo.dev`**, registered. It is in
   `site.url` as the fallback, so the site builds against it with no
   environment variable set at all. `.dev` is on the HSTS preload list, which
   means HTTPS is not negotiable on it — no http:// anything, ever, including
   in a redirect source.
2. **The logo mark.** `public/logo-mark.png` is the FigyTerm mark and is used
   in the nav, the footer, the README and every OG image. A new mark is needed,
   or an explicit decision to keep the existing one.
3. **Does the website repo rename too?** It is currently
   `github.com/figyterm/figyterm-site`, Vercel project `figyterm`. Renaming
   both is cosmetic but cheap, and is listed as an optional step in Phase 5.

---

## 2. What Figylo is — the new positioning

The old one-liner led with a category ("Fig alternative") because the name was
ambiguous. The new one leads with what the product is, and the proof is that it
does everything in one flow.

### The brand lines

| Line | Where it belongs |
|---|---|
| **Your workspace. Your way.** | The brand line. Hero, OG images, README, the app's about screen. It carries feeling, not keywords |
| **AI-native developer workspace** | The category line. `<title>`, meta description, structured data, `llms.txt`. It carries the keywords |
| **Everything developers need. One flow.** | The proof line. Hero sub-line and the home page section that replaces the vs-Fig block |

These are three different jobs and should not be collapsed into one string.
"Your workspace. Your way." is the right thing to *see* first and the wrong
thing to put in a `<title>` — it tells a search engine nothing about what is
being sold. The file already makes this argument in a comment above `tagline`;
the plan keeps the split explicit by adding a separate `brandLine` field so
nobody has to choose.

**Positioning statement (internal):**

> Figylo is the AI-native developer workspace: a fast native terminal with
> IDE-level autocomplete, and in the same window an editor, git, language
> servers, an API client, an AI agent window, a drawing board and a browser.
> Everything developers need, one flow, all local — and yours to arrange.

### What "AI-native" commits us to

It is a claim, so the site has to back it. Two consequences, both real work:

1. **The AI agent window moves up.** It is currently 6th of 9 in
   `lib/features.ts`, and that array drives the `/features` order, the mega
   menu, `llms.txt` and the JSON-LD `featureList`. If the category line says
   AI-native, the agent window belongs in the top two and on the home page
   above the fold. Reordering the array does all four at once.
2. **"AI-native" has to mean more than "an agent is bundled."** The honest
   version of the claim here is *the agent works where you work* — same
   window, same project, conversations that keep running while you use the
   editor and the terminal beside them. That is the differentiator against a
   browser tab with a chatbot in it, and it should be the first thing the
   agent-window copy says. Anything stronger than that would be writing a
   cheque the app doesn't cash yet.

**Proposed strings for `lib/site.ts`** (drop-in, lengths checked against the
constraints the current file documents):

| Field | Proposed value | Notes |
|---|---|---|
| `name` | `Figylo` | |
| `brandLine` | `Your workspace. Your way.` | **New field.** Hero, OG images, README. Never in `<title>` |
| `tagline` | `The AI-native developer workspace` | 33 chars → title `Figylo — The AI-native developer workspace` at 42, comfortably inside Google's truncation |
| `tagline` (alt) | `AI-native workspace: terminal, editor, AI agent` | 47 chars → 56-char title. Use this one if the category term alone proves too thin in Search Console |
| `description` | `The free, open-source AI-native developer workspace: terminal, editor, git, API client and an AI agent window in one flow. Local, no account. macOS, Linux, Windows.` | **~164 chars — count it before shipping.** Drop `no account.` to land near 150 |
| `shortDescription` | `A free, open-source AI-native developer workspace for macOS, Linux and Windows — terminal, editor, API client and AI agent, all local.` | |
| `longDescription` | Current text with "terminal" → "AI-native developer workspace", the agent window promoted to the front of the feature list, and the final Fig sentence removed | Structured data has no length limit; this is where the full pitch lives |
| `disambiguation` | **Delete the field** and every reader of it | §4 |

The proof line, for the hero sub-head and the `/features` lede:

> **Everything developers need. One flow.** Terminal, editor, git, language
> servers, API client, AI agent, drawing board and browser — one window, one
> shortcut each, nothing loaded until you ask.

### Naming rules for the `Figy*` family

The umbrella is **Figylo**. The surfaces inside it keep their own names:

| Service | What it is | URL |
|---|---|---|
| **Figy Harness** | Figylo's own agent runtime — turn loop, tools, permissions, ledger | `/services/figy-harness` |
| **Claude Code** | Anthropic's CLI, hosted in a window Figylo draws the frame around | `/services/claude-code` |
| **Figy Terminal** | The terminal: panes, tabs, history, autocomplete | `/services/figy-terminal` |
| **Figy Code Editor** | The editor, with git and language servers inside it | `/services/figy-code-editor` |
| **Figy Man** | The REST API client | `/services/figy-man` |
| **Figy Drawing** | The drawing board and its notes | `/services/figy-drawing` |
| **Figy Browser** | The embedded browser | `/services/figy-browser` |

The service name is the page's H1; the tagline underneath carries the
description the name used to do. `metaTitle` stays descriptive — "Figy
Terminal" is not what anyone searches for, and the `<title>` is still the
hardest-working string on each page.

Rule of thumb for copy: *Figylo does X* for anything app-wide (installs,
updates, privacy, platforms); *Figy Man sends the request* / *Figy Terminal
draws the pane* on that service's own page, and wherever the distinction earns
the extra noun. Never write "Figylo Terminal" or "the Figylo API client" — the
service name is the name.

A nice side-effect: FigyTerm demoting from product to component means the old
name stays truthful, so old links and old mentions don't become wrong, just
narrower.

---

## 3. Change inventory

35 source files contain the brand. Grouped by what the change actually is:

### 3a. Data and config — the real work (6 files)

Everything else mostly reads from these.

| File | Change |
|---|---|
| `lib/site.ts` | `name`, new `brandLine`, `tagline`, `description`, `shortDescription`, `longDescription`, `url`, `keywords` (full rewrite), delete `disambiguation`, remove `/fig-alternative` from `routes` + `navLinks` + `footerColumns`. `repo`/`releases`/`docs`/`issues`/`installCommands` **stay** pointing at `code4mk/figyterm` (scope: website only) — add a comment saying so, so it doesn't read as an oversight |
| `lib/content.ts` | `comparison` table: rename the `figyterm` key to `figylo`, drop the `fig` column (§4). 9 of 19 `faqs` mention Fig or the old name — rewrite 4, delete 3 Fig-only ones ("Is FigyTerm the same as Fig or figterm?", "What happened to Fig?", "Is FigyTerm a good Fig alternative?"), add 2 new ones ("What is Figylo?", "Why did FigyTerm become Figylo?") |
| `lib/features.ts` | ~28 prose mentions across 9 feature entries. Mostly `FigyTerm` → `Figylo`; the two Fig-spec passages on the autocomplete feature stay as compatibility notes. **Also reorder the array** — the AI agent window moves from 6th to 1st or 2nd, which reorders `/features`, the mega menu, `llms.txt` and the JSON-LD `featureList` in one edit (§2) |
| `lib/screenshots.ts` | 27 `alt` strings, all of the form "FigyTerm's …" → "Figylo's …". Mechanical, but they are real accessibility text, so read them rather than sed them |
| `lib/jsonld.ts` | `alternateName: ["FigyTerm Terminal", "Figy Term"]` → `["FigyTerm", "Figy Lo"]` — keeping the old product name as an `alternateName` is the single cheapest piece of brand-equity carry-over. Delete `disambiguatingDescription`. `applicationSubCategory` "Terminal Emulator" → "Developer Workspace" |
| `lib/og.tsx` | 1 mention in the OG image template |

### 3b. Routes (16 files)

| File | Change |
|---|---|
| `app/layout.tsx` | No brand strings of its own — it reads `site`. Verify the title template still fits after the rename |
| `app/page.tsx` | 10 brand mentions + the entire "FigyTerm vs Fig" section (lines ~128–170) **deleted** and replaced with the **"Everything developers need. One flow."** block, built from the `features` array so it can never drift from the catalogue. The AI agent window also needs a presence above the fold, per §2 |
| `app/fig-alternative/page.tsx` + `opengraph-image.tsx` | **Delete both.** 42 Fig references, the whole page is the Fig argument |
| `app/specs/page.tsx` | Keep the Fig-spec-format explanation (product fact), drop `"fig specs"` / `"fig completion spec format"` from the page keywords, soften the "Fig's spec catalogue did not have to die with Fig" heading |
| `app/features/page.tsx` | Rewrite the lede — it currently opens "FigyTerm started as a Fig alternative". Replace with the proof line from §2 |
| `app/llms.txt/route.ts` | Rewrite. Delete the "Disambiguation — read this first" section entirely; lead with what Figylo is. Add one line: "Figylo was formerly named FigyTerm" — this is exactly the file where a rename note pays for itself |
| `app/robots.ts` | The explanatory comment cites the Fig confusion as the reason AI crawlers are named. Rewrite the comment; the crawler list itself stays |
| `app/faq/`, `app/download/`, `app/privacy/`, `app/shortcuts/`, `app/features/[slug]/` | Prose mentions only, 1–7 each |
| `app/*/opengraph-image.tsx` (8 files) | Each hardcodes the brand; all need the new name, and all regenerate on deploy |
| `app/sitemap.ts` | No change — reads `routes`. Confirm the deleted route is gone from the output |

### 3c. Components (10 files)

| File | Change |
|---|---|
| `components/Hero.tsx` | Full rewrite of the headline. Currently: an eyebrow linking to `/fig-alternative`, a `<h1>` reading "FigyTerm — the open-source **Fig alternative**", and a code comment explaining the SEO reasoning. New `<h1>`: **"Your workspace. Your way."** with the gradient on the second sentence, the category line directly beneath it so the page still states what it is, and the proof line as the sub-head. See §7 |
| `components/VsFig.tsx` | **Delete.** Its only consumer is `/fig-alternative` |
| `components/Footer.tsx` | Remove "Not affiliated with Fig or Amazon Web Services" |
| `Install.tsx`, `Pillars.tsx`, `Screenshot.tsx`, `Shortcuts.tsx`, `Showcase.tsx`, `TerminalDemo.tsx` | 1–12 prose mentions each |

### 3d. Assets and repo metadata (4)

- `public/logo-mark.png` — new mark (open question #2)
- `app/icon.png`, `app/apple-icon.png` — regenerate from the new mark
- `package.json` — `name: "figyterm-web"` → `"figylo-web"`, plus `description`
- `README.md` — 6 mentions, the title block and the live URL

---

## 4. Removing the Fig framing — what goes, what stays

**Removed:**

- `/fig-alternative` (page + OG image), `components/VsFig.tsx`
- The home page's vs-Fig section and its four-row mini table
- `site.disambiguation` and `disambiguatingDescription` in the structured data
- The `fig*` keyword cluster — roughly the first 12 entries of `site.keywords`
  plus `figterm alternative`, `fig.io alternative`, `amazon q developer cli alternative`
- The three Fig-history FAQ entries
- The `llms.txt` disambiguation section
- The footer's affiliation disclaimer
- The `fig` column in the comparison table — which leaves the table comparing
  Figylo against the built-in terminal only. Either rename it to "Figylo vs
  your current terminal" (recommended, it is a cleaner argument) or retire it

**Kept, as product facts rather than positioning:**

- "Reads Fig's completion spec format, so community specs work unchanged" on
  `/specs` and `/features/autocomplete`. This is a compatibility claim and a
  genuine reason to choose Figylo; it is also how spec authors find the site
- The `specs`/`shortcuts` data in `lib/content.ts`, untouched

**Replacement keyword strategy** (the list is currently ~95 entries, half of
them Fig-shaped). Lead clusters after the rewrite:

1. Brand — `figylo`, `figylo terminal`, `figylo app`, `figyterm` (the old name
   keeps pulling for a long time — keep it as a keyword even though it is not
   positioning), `figyman`, `figy harness`
2. Category — `developer workspace`, `ai native developer workspace`,
   `ai workspace for developers`, `all in one developer workspace`,
   `terminal with built-in editor`, `terminal with api client`
3. AI cluster — the one the category line opens up, and the only genuinely new
   search surface the rebrand buys: `ai terminal`, `terminal with ai agent`,
   `ai coding workspace`, `claude code gui`, `claude code window`,
   `ai agent desktop app`, `local ai developer tools`. The last matters —
   "local" plus "AI" is a real and under-served query shape, and it is a claim
   this app can actually make
4. Competitor-alternative — the existing Warp / iTerm2 / Hyper / Tabby /
   Postman / Insomnia clusters, all of which survive unchanged and are the
   best-converting entries in the current list. Warp in particular now
   competes on the same ground, so `open source warp alternative` gets more
   valuable, not less
5. Problem-shaped — the existing "how to get autocomplete in terminal" cluster,
   unchanged

---

## 5. Domain migration

The old domain is `figyterm.code4mk.org` (Vercel project `figyterm`). The new
one is a standalone registration, which means a full host move, not a rename.

1. ~~Register `figylo.dev`~~ — done. Add it to the Vercel project and set it
   as the **primary** domain, so Vercel issues the canonical redirect
2. Keep `figyterm.code4mk.org` attached to the same project as a redirect
   domain. Vercel 308s a non-primary domain to the primary and keeps the path,
   and the app's own redirects then finish the job — so an old deep link makes
   two hops and still lands correctly:
   `figyterm.code4mk.org/features/git` → `figylo.dev/features/git` →
   `figylo.dev/services/figy-code-editor`. **Do not** delete the old domain; it
   should keep redirecting for at least 12 months
3. The fallback in `lib/site.ts` is already `https://figylo.dev`, so
   `NEXT_PUBLIC_SITE_URL` only needs setting if a preview deployment should
   claim a different origin — leave it unset in production. Everything canonical flows from
   here: `metadataBase`, canonicals, `sitemap.xml`, `robots.txt` `host`,
   JSON-LD `@id`s, `llms.txt` links, OG image URLs
4. ~~Add the path redirects~~ — done, in `next.config.ts`. Eleven paths,
   listed one by one rather than behind a `/features/:slug` catch-all, because
   every slug changed in the same pass
5. Google Search Console: add the new property, use **Change of Address** on
   the old one, resubmit `sitemap.xml` on both
6. Update outbound references that point *at* the site: the app repo's README
   and `package.json` homepage, the GitHub org/profile links, the Vercel
   project name (optional), and any posts or listings that link to
   `figyterm.code4mk.org`

---

## 6. Phased execution

Each phase is one commit and one review point — nothing here is "run a sed and
ship it".

| Phase | What | Rough size |
|---|---|---|
| **1 — Foundation** | `lib/site.ts` rewritten: name, `brandLine`, the three lines from §2, URL, keywords, routes. `lib/jsonld.ts`. Nothing else. The site will read oddly at this point; that's expected | 2 files |
| **2 — Remove Fig** | Delete `/fig-alternative`, `VsFig.tsx`, the home vs-Fig section; add the redirect; clean `content.ts` FAQs and the comparison table; rewrite `robots.ts`'s comment and `llms.txt` | ~8 files, 2 deletions |
| **3 — Copy pass** | `features.ts` (prose **and** the agent-window reorder, §2), `screenshots.ts` alt text, the `Hero.tsx` stack from §7, the home page's replacement block, the remaining components and page prose. Decide on Figy Harness here | ~20 files |
| **4 — Assets** | Logo mark, icons, OG image templates, `package.json`, `README.md` | ~12 files |
| **5 — Launch** | Domain, env var, Search Console, outbound links. Optional: rename the GitHub repo and Vercel project | infra |

Verification after each phase (the app is not run from here — the user does
that):

```bash
npm run typecheck
grep -rin "figyterm" app components lib    # expect: only deliberate legacy mentions
grep -rn "fig-alternative" app components lib
```

---

## 7. Copy drafts to decide on

### The hero stack (recommended)

```
eyebrow   AI-NATIVE DEVELOPER WORKSPACE
h1        Your workspace. Your way.          ← gradient on "Your way."
sub       Everything developers need. One flow. Terminal, editor, git,
          language servers, API client, AI agent, drawing board and
          browser — one window, one shortcut each, nothing loaded until
          you ask.
chips     Native · Local · Open source · macOS, Linux, Windows
cta       Download Figylo        See what's inside →
```

The eyebrow already exists in `Hero.tsx` — it currently holds "Fig shut down.
FigyTerm picks up where it left off." and links to `/fig-alternative`. Putting
the category line there is a straight swap, and it is what lets the `<h1>` be a
brand line without the page losing its keywords: set in caps and letter-spaced,
it reads as a label rather than a headline.

**The tradeoff, stated plainly:** an `<h1>` of "Your workspace. Your way."
contains no term anyone searches for. That is a deliberate trade — the brand
line is stronger at converting someone who has arrived, the category line is
what gets them there, and on a brand-new domain the eyebrow + `<title>` +
JSON-LD carry the category well enough. If Search Console shows the home page
failing to rank for "developer workspace" after a couple of months, the fix is
the alternative below, not a rewrite.

**Alternative** — keyword-forward `<h1>`, if that happens:

```
h1        The AI-native developer workspace
sub       Your workspace. Your way. Everything developers need, one flow.
```

### The rename note

One paragraph, for `/faq` and `llms.txt`:

> Figylo was called FigyTerm until 2026. The name changed because the product
> did: it started as a terminal with IDE-level autocomplete and became an
> AI-native developer workspace — editor, git, language servers, API client, AI
> agent window, drawing board and browser in the same window. Same project,
> same MIT licence, same author, same repository.

### Section headings to reuse the lines

- `/features` lede — **Everything developers need. One flow.**
- Home, the block replacing vs-Fig — **One window. One flow.**
- `/download` closing CTA — **Your workspace. Your way.**
- Settings/customisation copy, wherever it lands — "Your way" is a promise
  about arranging panes, themes and shortcuts. If the site never shows that,
  the brand line is decoration. The theme picker and pane-layout screenshots
  already exist in `lib/screenshots.ts`; give them a home page slot

---

## 8. SEO risk register

| Risk | Severity | Mitigation |
|---|---|---|
| New domain starts at zero authority | High | 308 redirects from the old domain (kept ≥12 months), Search Console Change of Address, `figyterm` retained as a keyword and a JSON-LD `alternateName` |
| Losing the Fig keyword cluster, which is the current main entry point | High | Accepted per the decision. Offset by leaning on the competitor-alternative cluster (Warp, iTerm2, Postman, Insomnia) — already in the keyword list and higher-intent — and by the 9 feature pages, which are the site's real long-tail surface |
| `/fig-alternative` 404s | Medium | Permanent redirect to `/features/autocomplete` (§5.4) |
| LLMs keep answering "FigyTerm" for a year | Medium | The rename note in `llms.txt` and `/faq`, `alternateName` in the structured data, and an unchanged `robots.ts` AI-crawler allowlist |
| "AI-native" invites comparison with Warp, Cursor and Zed, which are better funded | Medium | Compete where they can't: local-first, no account, MIT, and the agent is the `claude` CLI exactly as it ships rather than a wrapper. Every one of those is already a page on this site — the rebrand just has to stop burying them |
| An "AI-native" claim the product doesn't back reads as hype | Medium | §2.2 — scope the claim to "the agent works where you work" and promote the agent window so the page proves it within one scroll |
| OG images cached under old URLs | Low | Regenerate on deploy; Vercel's OG routes are content-addressed per deploy |
| The app still installs as `figyterm` | Low, but visible | Expected — the repo rename is out of scope. Say so on `/download` in one line rather than letting it look like a mistake |

---

## 9. Out of scope (tracked for later)

- `github.com/code4mk/figyterm` → `figylo`, the install scripts, the Tauri
  bundle identifier, the `.app` name and the auto-updater feed
- `github.com/figyterm/figyterm-site` → `figylo-site`, Vercel project rename
- Social handles, if any exist under the old name
- Announcement post — worth writing, since "FigyTerm is now Figylo" is a page
  that earns links from both names

import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { specs } from "@/lib/content";

/**
 * `/llms.txt` — a plain-text brief for language models, per llmstxt.org.
 *
 * An HTML page buried in navigation and CSS is a poor way to tell a model what
 * a product is; a short, unambiguous, machine-first document is a good one.
 *
 * Generated from the same catalogue the pages are, so it cannot drift out of
 * date the way a hand-maintained copy would.
 */
export const dynamic = "force-static";

function body(): string {
  const serviceLines = services
    .map(
      (f) =>
        `- [${f.name}](${site.url}/services/${f.slug}): ${f.tagline}${
          f.shortcut ? ` Shortcut: ${f.shortcut.mac} (macOS) / ${f.shortcut.other} (Linux, Windows).` : ""
        }`,
    )
    .join("\n");

  const specLines = specs
    .map((s) => `- \`${s.command}\` — ${s.coverage.toLowerCase()}`)
    .join("\n");

  return `# ${site.name}

> ${site.description}

## What it is

${site.longDescription}

- Platforms: macOS 12+ (Apple Silicon and Intel), Linux x86_64, Windows 10
  1809+ x64
- Licence: ${site.license}, free, no paid tier
- Privacy: no telemetry, no analytics, no account. The only network request the
  app makes on its own is an update check against GitHub Releases.
- Shells: zsh, bash and fish on macOS and Linux; PowerShell 7, Windows
  PowerShell or cmd.exe on Windows

## The seven services

${serviceLines}

## Built-in completion specs

${specLines}

Plus filesystem paths, shell built-ins, and any spec you write yourself. Specs
are plain TypeScript; the authoring guide is at
${site.repo}/blob/main/docs/SPECS.md

## Install

- macOS: \`${site.installCommands.macos}\`
- Linux: \`${site.installCommands.linux}\`
- Windows: download the \`.exe\` installer from ${site.releases}

Full instructions, including the unsigned-binary warnings macOS and Windows
show: ${site.url}/download

## Pages

- [Home](${site.url}/): overview and screenshots
- [Services](${site.url}/services): the seven services, one page each
- [Download](${site.url}/download): per-platform install instructions
- [Keyboard shortcuts](${site.url}/shortcuts): every chord, in both platform
  spellings
- [Command specs](${site.url}/specs): the completion spec catalogue and format
- [FAQ](${site.url}/faq): common questions
- [Privacy](${site.url}/privacy): what is collected (nothing) and where data lives

## Source

- Repository: ${site.repo}
- Releases: ${site.releases}
- Design documents: ${site.docs}
- Issues: ${site.issues}
- Author: ${site.author} (${site.authorUrl})
`;
}

export function GET() {
  return new Response(body(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

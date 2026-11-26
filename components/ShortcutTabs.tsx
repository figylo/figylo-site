"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { ShortcutTables } from "./Shortcuts";
import { shortcutGroups } from "@/lib/content";
import { services } from "@/lib/services";

/**
 * The shortcut tables, filtered by service.
 *
 * The tab strip is derived from the data rather than written out: a service
 * appears here only once it has a group tagged with its slug, which means a
 * service with no shortcuts yet cannot show an empty tab, and gains one the
 * day it gets its first chord. "Workspace" covers the window-level chords —
 * opening a panel, the palette, settings — which belong to no single service,
 * and is the tab that opens first.
 */
const WORKSPACE = {
  slug: "workspace",
  label: "Workspace",
  icon: "columns",
} as const;

export function ShortcutTabs() {
  // Widened to string: `as const` on the data types these as a literal union,
  // which a service slug could never be compared against.
  const used = new Set<string>(shortcutGroups.map((group) => group.service));

  const tabs = [
    ...(used.has(WORKSPACE.slug) ? [WORKSPACE] : []),
    ...services
      .filter((service) => used.has(service.slug))
      .map((service) => ({
        slug: service.slug,
        label: service.navLabel,
        icon: service.icon,
      })),
  ];

  const [active, setActive] = useState(tabs[0].slug);
  const shown = shortcutGroups.filter((group) => group.service === active);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter shortcuts by service"
        className="mx-auto flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-xl border border-edge bg-panel/60 p-1 ring-edge"
      >
        {tabs.map((tab) => {
          const selected = tab.slug === active;
          return (
            <button
              key={tab.slug}
              type="button"
              role="tab"
              id={`shortcuts-tab-${tab.slug}`}
              aria-selected={selected}
              aria-controls="shortcuts-panel"
              onClick={() => setActive(tab.slug)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                selected
                  ? "bg-brand text-white shadow-lg shadow-brand/25"
                  : "text-fg-muted hover:bg-surface-hover hover:text-fg"
              }`}
            >
              <Icon name={tab.icon} className="size-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="shortcuts-panel"
        aria-labelledby={`shortcuts-tab-${active}`}
        className="mt-10"
      >
        {/*
          Narrower when filtered: two services' worth of chords in a three
          column grid leaves a half-empty row that reads as missing content.
        */}
        <ShortcutTables
          groups={shown}
          columns={shown.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2"}
        />
      </div>
    </div>
  );
}

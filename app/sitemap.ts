import type { MetadataRoute } from "next";
import { routes, site } from "@/lib/site";
import { services } from "@/lib/services";

/**
 * Built from the same two arrays the navigation is, so a page cannot exist in
 * one and be missing from the other.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages = routes.map((route) => ({
    // No trailing slash on the root: `alternates.canonical` resolves to the
    // bare origin, and a sitemap that disagrees with the canonical it points
    // at is asking the crawler to pick.
    url: `${site.url}${route.href === "/" ? "" : route.href}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const featurePages = services.map((service) => ({
    url: `${site.url}/services/${service.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...pages, ...featurePages];
}

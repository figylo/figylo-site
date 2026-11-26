import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { service as findService, services } from "@/lib/services";
import { site } from "@/lib/site";

export const alt = `${site.name} service`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Prerender one card per service, alongside the pages themselves. */
export function generateStaticParams() {
  return services.map((f) => ({ slug: f.slug }));
}

export default async function FeatureOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = findService(slug);

  return renderOgCard({
    eyebrow: service?.navLabel ?? "Services",
    title: service?.name ?? site.name,
    lede: service?.tagline ?? site.shortDescription,
    accent: service?.accent,
  });
}

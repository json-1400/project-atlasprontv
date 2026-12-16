import type { Metadata } from "next";
import entities from "../../entities.json";

export interface BuildMetadataInput {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  noIndex?: boolean;
  ogType?: "website" | "article";
}

export function buildCanonicalUrl(path: string): string {
  const clean = path === "/" ? "/" : path.replace(/\/+$/, "");
  return `${entities.siteUrl}${clean === "/" ? "" : clean}`;
}

export function buildPageMetadata(input: BuildMetadataInput): Metadata {
  const canonicalUrl = buildCanonicalUrl(input.path);
  const ogImagePath = input.ogImage ?? "/images/og/brand-og.webp";
  const absoluteOgImage = ogImagePath.startsWith("http")
    ? ogImagePath
    : `${entities.siteUrl}${ogImagePath}`;

  return {
    title: {
      absolute: input.title,
    },
    description: input.description,
    alternates: input.noIndex
      ? { canonical: canonicalUrl }
      : {
          canonical: canonicalUrl,
          languages: {
            "fr-FR": canonicalUrl,
            "x-default": canonicalUrl,
          },
        },
    openGraph: {
      type: input.ogType ?? "website",
      locale: "fr_FR",
      siteName: entities.siteName,
      title: input.title,
      description: input.description,
      url: canonicalUrl,
      images: [
        {
          url: absoluteOgImage,
          width: 1200,
          height: 675,
          alt: input.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [absoluteOgImage],
    },
    robots: input.noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
        },
  };
}

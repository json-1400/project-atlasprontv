import entities from "../../entities.json";
import type { BreadcrumbItem } from "@/components/layout/Breadcrumbs";
import { buildCanonicalUrl } from "./seo";

export type SchemaNode = Record<string, unknown>;

export function buildBaseGraphNodes(): SchemaNode[] {
  const org = entities.entities.organization;
  const site = entities.entities.website;

  return [
    {
      "@type": "Organization",
      "@id": org["@id"],
      name: org.name,
      url: org.url,
      email: org.email,
      logo: {
        "@type": "ImageObject",
        url: org.logoUrl,
        width: 512,
        height: 512,
      },
    },
    {
      "@type": "WebSite",
      "@id": site["@id"],
      name: site.name,
      url: site.url,
      inLanguage: site.inLanguage,
      publisher: {
        "@id": org["@id"],
      },
    },
  ];
}

export function buildWebPageNode(params: {
  path: string;
  title: string;
  description: string;
}): SchemaNode {
  const url = buildCanonicalUrl(params.path);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: params.title,
    description: params.description,
    inLanguage: "fr-FR",
    isPartOf: {
      "@id": entities.entities.website["@id"],
    },
    about: {
      "@id": entities.entities.organization["@id"],
    },
  };
}

export function buildBreadcrumbNode(
  path: string,
  items: readonly BreadcrumbItem[]
): SchemaNode {
  const url = buildCanonicalUrl(path);
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: buildCanonicalUrl(item.href) } : {}),
    })),
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function buildFaqNode(
  path: string,
  faqs: readonly FaqEntry[]
): SchemaNode {
  const url = buildCanonicalUrl(path);
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function wrapGraph(nodes: readonly SchemaNode[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [...buildBaseGraphNodes(), ...nodes],
  };
}

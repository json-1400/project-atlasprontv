import entities from "../../entities.json";
import type { BreadcrumbItem } from "@/components/layout/Breadcrumbs";
import type { PlanDefinition } from "./pricing";
import { buildCanonicalUrl } from "./seo";
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildWebPageNode,
  wrapGraph,
  type FaqEntry,
  type SchemaNode,
} from "./schema-core";

export function buildProductPageGraph(params: {
  plan: PlanDefinition;
  path: string;
  title: string;
  description: string;
  breadcrumbs: readonly BreadcrumbItem[];
  faqs: readonly FaqEntry[];
}): Record<string, unknown> {
  const url = buildCanonicalUrl(params.path);
  const productNode: SchemaNode = {
    "@type": "Product",
    "@id": `${url}#product`,
    name: params.plan.name,
    sku: params.plan.sku,
    description: params.plan.summary,
    image: `${entities.siteUrl}${params.plan.imagePath}`,
    brand: {
      "@type": "Brand",
      "@id": entities.entities.brand["@id"],
      name: entities.entities.brand.name,
    },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "EUR",
      price: params.plan.priceEur.toFixed(2),
      availability: "https://schema.org/InStock",
      seller: {
        "@id": entities.entities.organization["@id"],
      },
    },
  };

  return wrapGraph([
    buildWebPageNode({
      path: params.path,
      title: params.title,
      description: params.description,
    }),
    productNode,
    buildBreadcrumbNode(params.path, params.breadcrumbs),
    buildFaqNode(params.path, params.faqs),
  ]);
}

export function buildCollectionPageGraph(params: {
  path: string;
  title: string;
  description: string;
  breadcrumbs: readonly BreadcrumbItem[];
  items: readonly { name: string; path: string }[];
  faqs?: readonly FaqEntry[];
}): Record<string, unknown> {
  const url = buildCanonicalUrl(params.path);
  const nodes: SchemaNode[] = [
    {
      "@type": "CollectionPage",
      "@id": `${url}#collection`,
      url,
      name: params.title,
      description: params.description,
      inLanguage: "fr-FR",
      isPartOf: { "@id": entities.entities.website["@id"] },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#itemlist`,
      itemListElement: params.items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: buildCanonicalUrl(item.path),
      })),
    },
    buildBreadcrumbNode(params.path, params.breadcrumbs),
  ];

  if (params.faqs && params.faqs.length > 0) {
    nodes.push(buildFaqNode(params.path, params.faqs));
  }

  return wrapGraph(nodes);
}

export function buildSoftwareAppGraph(params: {
  path: string;
  title: string;
  description: string;
  appName: string;
  version: string | null;
  operatingSystem: string;
  breadcrumbs: readonly BreadcrumbItem[];
  faqs: readonly FaqEntry[];
}): Record<string, unknown> {
  const url = buildCanonicalUrl(params.path);
  const softwareNode: SchemaNode = {
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: params.appName,
    operatingSystem: params.operatingSystem,
    applicationCategory: "MultimediaApplication",
    ...(params.version ? { softwareVersion: params.version } : {}),
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "EUR",
    },
  };

  return wrapGraph([
    buildWebPageNode({
      path: params.path,
      title: params.title,
      description: params.description,
    }),
    softwareNode,
    buildBreadcrumbNode(params.path, params.breadcrumbs),
    buildFaqNode(params.path, params.faqs),
  ]);
}

export function buildArticleGraph(params: {
  path: string;
  title: string;
  description: string;
  imagePath: string;
  datePublished: string;
  dateModified: string;
  breadcrumbs: readonly BreadcrumbItem[];
  faqs: readonly FaqEntry[];
}): Record<string, unknown> {
  const url = buildCanonicalUrl(params.path);
  const articleNode: SchemaNode = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: params.title,
    description: params.description,
    image: `${entities.siteUrl}${params.imagePath}`,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    inLanguage: "fr-FR",
    author: {
      "@type": "Organization",
      "@id": entities.entities.authorEditorial["@id"],
      name: entities.entities.authorEditorial.name,
    },
    publisher: {
      "@id": entities.entities.organization["@id"],
    },
    mainEntityOfPage: {
      "@id": `${url}#webpage`,
    },
  };

  return wrapGraph([
    buildWebPageNode({
      path: params.path,
      title: params.title,
      description: params.description,
    }),
    articleNode,
    buildBreadcrumbNode(params.path, params.breadcrumbs),
    buildFaqNode(params.path, params.faqs),
  ]);
}

export function buildSimplePageGraph(params: {
  path: string;
  title: string;
  description: string;
  breadcrumbs: readonly BreadcrumbItem[];
  faqs?: readonly FaqEntry[];
}): Record<string, unknown> {
  const nodes: SchemaNode[] = [
    buildWebPageNode({
      path: params.path,
      title: params.title,
      description: params.description,
    }),
    buildBreadcrumbNode(params.path, params.breadcrumbs),
  ];
  if (params.faqs && params.faqs.length > 0) {
    nodes.push(buildFaqNode(params.path, params.faqs));
  }
  return wrapGraph(nodes);
}

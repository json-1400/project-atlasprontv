import type { FaqEntry } from "@/lib/schema-core";

export type GuideCategorySlug =
  | "smart-tv-boitiers"
  | "depannage"
  | "qualite-4k-chaines"
  | "comparatifs";

export interface GuideCategoryInfo {
  slug: GuideCategorySlug;
  name: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
}

export interface GuideSection {
  heading: string;
  paragraphs: readonly string[];
}

export interface GuideArticle {
  slug: string;
  category: GuideCategorySlug;
  h1: string;
  title: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  datePublished: string;
  dateModified: string;
  directAnswer: string;
  keyTakeaways: readonly [string, string, string, string];
  tableTitle: string;
  tableHeaders: readonly string[];
  tableRows: readonly (readonly string[])[];
  sections: readonly GuideSection[];
  faqs: readonly FaqEntry[];
}

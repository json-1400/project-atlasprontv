import { SMART_TV_GUIDES_A } from "./smart-tv-a";
import { SMART_TV_GUIDES_B } from "./smart-tv-b";
import { DEPANNAGE_GUIDES_A } from "./depannage-a";
import { DEPANNAGE_GUIDES_B } from "./depannage-b";
import { QUALITE_GUIDES } from "./qualite-4k";
import { COMPARATIFS_GUIDES } from "./comparatifs";
import type { GuideArticle, GuideCategorySlug } from "./types";

export const ALL_GUIDES: readonly GuideArticle[] = [
  ...SMART_TV_GUIDES_A,
  ...SMART_TV_GUIDES_B,
  ...DEPANNAGE_GUIDES_A,
  ...DEPANNAGE_GUIDES_B,
  ...QUALITE_GUIDES,
  ...COMPARATIFS_GUIDES,
];

export function getGuideBySlug(slug: string): GuideArticle | null {
  return ALL_GUIDES.find((guide) => guide.slug === slug) ?? null;
}

export function getGuidesByCategory(
  category: GuideCategorySlug
): readonly GuideArticle[] {
  return ALL_GUIDES.filter((guide) => guide.category === category);
}

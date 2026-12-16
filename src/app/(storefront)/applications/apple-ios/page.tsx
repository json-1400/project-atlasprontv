import { AppDetailView } from "@/components/storefront/AppDetailView";
import { getAppGuideBySlug } from "@/lib/apps-data";
import { buildPageMetadata } from "@/lib/seo";

const app = getAppGuideBySlug("apple-ios");

export const metadata = buildPageMetadata({
  path: app.path,
  title: app.title,
  description: app.description,
  ogImage: app.heroImage,
});

export default function AppleIosPage() {
  return <AppDetailView app={app} />;
}

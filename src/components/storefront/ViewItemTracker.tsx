"use client";
// CLIENT: Fires GA4 view_item event once when a product detail page mounts

import { useEffect } from "react";
import { trackViewItem } from "@/lib/analytics";

export function ViewItemTracker({
  sku,
  name,
  priceEur,
  category,
}: {
  sku: string;
  name: string;
  priceEur: number;
  category: string;
}) {
  useEffect(() => {
    trackViewItem({
      item_id: sku,
      item_name: name,
      price: priceEur,
      quantity: 1,
      item_category: category,
    });
  }, [sku, name, priceEur, category]);

  return null;
}

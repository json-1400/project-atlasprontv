"use client";
// CLIENT: Deduplicated GA4 purchase tracking via sessionStorage on /confirmation

import { useEffect } from "react";
import { trackPurchaseOnce } from "@/lib/analytics";

export function PurchaseTracker({
  orderId,
  sku,
  planName,
  priceEur,
  category,
  couponCode,
}: {
  orderId: string;
  sku: string;
  planName: string;
  priceEur: number;
  category: string;
  couponCode: string | null;
}) {
  useEffect(() => {
    if (!orderId) return;
    trackPurchaseOnce({
      transactionId: orderId,
      valueEur: priceEur,
      coupon: couponCode,
      item: {
        item_id: sku,
        item_name: planName,
        price: priceEur,
        quantity: 1,
        item_category: category,
      },
    });
  }, [orderId, sku, planName, priceEur, category, couponCode]);

  return null;
}

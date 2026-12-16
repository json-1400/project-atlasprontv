"use client";
// CLIENT: Browser-side GA4 e-commerce event tracking and sessionStorage deduplication

type GtagCommand = "event" | "config" | "js";

declare global {
  interface Window {
    gtag?: (
      command: GtagCommand,
      eventName: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

export interface Ga4ItemPayload {
  item_id: string;
  item_name: string;
  price: number;
  quantity: number;
  item_category: string;
}

function sendGa4Event(
  eventName: string,
  params: Record<string, unknown>
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

export function trackViewItem(item: Ga4ItemPayload): void {
  sendGa4Event("view_item", {
    currency: "EUR",
    value: item.price,
    items: [item],
  });
}

export function trackBeginCheckout(
  item: Ga4ItemPayload,
  coupon?: string | null
): void {
  sendGa4Event("begin_checkout", {
    currency: "EUR",
    value: item.price,
    coupon: coupon ?? undefined,
    items: [item],
  });
}

export function trackPurchaseOnce(params: {
  transactionId: string;
  valueEur: number;
  coupon?: string | null;
  item: Ga4ItemPayload;
}): void {
  if (typeof window === "undefined") return;
  const storageKey = `atlas_ga4_purchase_${params.transactionId}`;
  try {
    if (window.sessionStorage.getItem(storageKey)) {
      return;
    }
    sendGa4Event("purchase", {
      transaction_id: params.transactionId,
      currency: "EUR",
      value: params.valueEur,
      coupon: params.coupon ?? undefined,
      items: [params.item],
    });
    window.sessionStorage.setItem(storageKey, "1");
  } catch {
    sendGa4Event("purchase", {
      transaction_id: params.transactionId,
      currency: "EUR",
      value: params.valueEur,
      coupon: params.coupon ?? undefined,
      items: [params.item],
    });
  }
}

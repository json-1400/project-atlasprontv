"use client";
// CLIENT: Zero-network-on-load floating chat button that lazy-loads ChatDrawer only on click

import { useState } from "react";
import dynamic from "next/dynamic";
import { MessageCircle } from "lucide-react";

const LazyChatDrawer = dynamic(
  () => import("./ChatDrawer").then((mod) => mod.ChatDrawer),
  { ssr: false }
);

export function ChatLauncher() {
  const [open, setOpen] = useState(false);

  if (open) {
    return <LazyChatDrawer onClose={() => setOpen(false)} />;
  }

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label="Ouvrir le chat en direct"
      className="fixed bottom-20 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#7410DA] px-4 py-3 text-xs font-semibold text-white shadow-md hover:bg-[#5E0DB3] lg:bottom-6 lg:right-6"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>Chat en direct</span>
    </button>
  );
}

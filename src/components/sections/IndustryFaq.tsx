"use client";

import { useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import type { Question } from "@/content/faq";

export function IndustryFaq({ items }: { items: Question[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  return <Accordion items={items} openId={openId} onToggle={(id) => setOpenId((o) => (o === id ? null : id))} />;
}

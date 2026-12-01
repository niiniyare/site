"use client";

import { useEffect, useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { questions } from "@/content/faq";

export function FaqList() {
  const [openId, setOpenId] = useState<string | null>(questions[0].id);

  // Links such as /faq#faq-offline open that answer
  useEffect(() => {
    const openFromHash = () => {
      const match = questions.find((q) => window.location.hash === `#faq-${q.id}`);
      if (!match) return;
      setOpenId(match.id);
      requestAnimationFrame(() => document.getElementById(`faq-${match.id}`)?.scrollIntoView({ block: "center" }));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return <Accordion items={questions} openId={openId} onToggle={(id) => setOpenId((o) => (o === id ? null : id))} />;
}

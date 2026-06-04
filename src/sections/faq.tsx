"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { faqs } from "@/lib/data";
import { sectionBg } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqs;
    return faqs.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="faq" className={`${sectionBg.white} section-padding`}>
      <div className="mx-auto max-w-[900px] px-6">
        <ScrollReveal className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            FAQ
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-bold">
            Questions before you quote
          </h2>
        </ScrollReveal>

        <ScrollReveal className="relative mt-10">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search questions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-14 w-full rounded-[var(--radius-form)] border border-border bg-muted/50 pl-12 pr-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Search FAQ"
          />
        </ScrollReveal>

        <div className="mt-8 space-y-3">
          {filtered.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-[var(--radius-form)] border border-border bg-card"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium">{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <p className="border-t border-border px-6 pb-5 pt-2 text-sm leading-relaxed text-muted-foreground">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

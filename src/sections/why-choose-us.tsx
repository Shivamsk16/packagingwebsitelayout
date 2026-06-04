"use client";

import {
  Gem,
  Globe,
  Leaf,
  Package,
  Palette,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  ScrollReveal,
  ScrollRevealItem,
} from "@/components/animations/scroll-reveal";
import { whyChooseUs } from "@/lib/data";
import { sectionBg } from "@/lib/section-styles";

const iconMap: Record<string, LucideIcon> = {
  Leaf,
  Gem,
  Zap,
  Globe,
  Palette,
  Package,
};

export function WhyChooseUsSection() {
  return (
    <section className={`${sectionBg.white} section-padding`}>
      <div className="mx-auto max-w-[1400px] px-6">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Why LuxePak
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold">
            Manufacturing partner, not just a printer
          </h2>
        </ScrollReveal>

        <ScrollReveal
          stagger
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon] ?? Package;
            return (
              <ScrollRevealItem key={item.id}>
                <motion.div
                  className="group h-full rounded-[var(--radius-card)] border border-border bg-card p-8 shadow-soft transition-colors hover:border-accent/40"
                  whileHover={{ y: -4 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              </ScrollRevealItem>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}

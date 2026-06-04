"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { trustLogos } from "@/lib/data";
import { sectionBg } from "@/lib/section-styles";

export function TrustSection() {
  const doubled = [...trustLogos, ...trustLogos];

  return (
    <section className={`${sectionBg.white} border-y border-[#EDEDED] py-16`}>
      <ScrollReveal className="mx-auto max-w-[1400px] px-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#6B6B6B]">
          Trusted by 1,000+ brands
        </p>
      </ScrollReveal>

      <div className="relative mt-10 overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent" />
        <div className="marquee-track flex w-max gap-16 px-8">
          {doubled.map((logo, i) => (
            <span
              key={`${logo}-${i}`}
              className="whitespace-nowrap font-display text-xl font-semibold text-[#111111]/20 transition-colors duration-300 hover:text-[#111111]/55"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

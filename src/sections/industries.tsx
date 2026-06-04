"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { industries } from "@/lib/data";
import { sectionBg } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className={`${sectionBg.pastel} section-padding relative z-[1] pb-8`}
    >
      <div className="mx-auto max-w-[1400px] px-6">
        <ScrollReveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Industries
          </p>
          <h2 className="mt-4 max-w-xl font-display text-[clamp(2rem,4vw,3.25rem)] font-bold">
            Built for brands in every vertical
          </h2>
        </ScrollReveal>

        <div className="mt-16 space-y-24">
          {industries.map((industry, index) => {
            const reversed = index % 2 === 1;
            return (
              <ScrollReveal key={industry.id}>
                <article
                  className={cn(
                    "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
                    reversed && "lg:[&>*:first-child]:order-2"
                  )}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] shadow-premium">
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">
                      0{index + 1}
                    </span>
                    <h3 className="mt-2 font-display text-3xl font-bold lg:text-4xl">
                      {industry.title}
                    </h3>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                      {industry.description}
                    </p>
                    <dl className="mt-8 flex gap-10">
                      {industry.stats.map((stat) => (
                        <div key={stat.label}>
                          <dt className="font-display text-2xl font-bold text-accent">
                            {stat.value}
                          </dt>
                          <dd className="mt-1 text-sm text-muted-foreground">
                            {stat.label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <Link
                      href={industry.caseStudyHref}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold hover:text-accent"
                    >
                      View case study
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

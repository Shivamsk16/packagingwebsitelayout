"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  ScrollReveal,
  ScrollRevealItem,
} from "@/components/animations/scroll-reveal";
import { ButtonLink } from "@/components/ui/button";
import { products } from "@/lib/data";
import { sectionBg } from "@/lib/section-styles";

export function ProductsSection() {
  return (
    <section id="products" className={`${sectionBg.lavender} section-padding`}>
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <ScrollReveal>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#5B3CC4]">
              What we make
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight text-[#111111]">
              Packaging formats engineered for shelf impact
            </h2>
          </ScrollReveal>
          <ButtonLink href="#quote" variant="outline" size="md">
            Get a Quote
          </ButtonLink>
        </div>

        <ScrollReveal stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ScrollRevealItem key={product.id}>
              <motion.article
                className={`glass-white group overflow-hidden rounded-[var(--radius-card)] ${
                  index === 0 ? "lg:col-span-2" : ""
                }`}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.5 }}
              >
                <div
                  className={`relative overflow-hidden ${
                    index === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-[#111111]">
                    {product.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B6B6B]">
                    {product.description}
                  </p>
                  <Link
                    href={product.href}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1732A8] hover:text-[#5B3CC4]"
                  >
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.article>
            </ScrollRevealItem>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

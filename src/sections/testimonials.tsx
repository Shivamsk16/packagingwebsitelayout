"use client";

import { Star } from "lucide-react";
import Image from "next/image";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { testimonials } from "@/lib/data";
import { sectionBg } from "@/lib/section-styles";

export function TestimonialsSection() {
  return (
    <section className={`${sectionBg.white} section-padding`}>
      <div className="mx-auto max-w-[1400px] px-6">
        <ScrollReveal className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Testimonials
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold">
            Brands that bet on better packaging
          </h2>
        </ScrollReveal>

        <ScrollReveal className="mt-14">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!overflow-visible"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <article className="glass-white flex h-full flex-col rounded-[var(--radius-card)] border border-[#EDEDED] p-8">
                  <div className="flex gap-1 text-accent">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-6 flex-1 font-display text-xl font-medium leading-snug">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={t.avatar}
                        alt={t.author}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <p className="font-semibold">{t.author}</p>
                      <p className="text-sm text-muted-foreground">
                        {t.role}, {t.company}
                      </p>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </ScrollReveal>
      </div>
    </section>
  );
}

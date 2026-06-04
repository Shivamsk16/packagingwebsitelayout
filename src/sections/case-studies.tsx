"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { caseStudies } from "@/lib/data";
import { sectionBg } from "@/lib/section-styles";

gsap.registerPlugin(ScrollTrigger);

export function CaseStudiesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!trackRef.current || !sectionRef.current) return;
      const track = trackRef.current;
      const scrollWidth = track.scrollWidth - window.innerWidth + 48;

      gsap.to(track, {
        x: () => -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className={`${sectionBg.pastel} relative z-[1] overflow-hidden pt-4`}
    >
      <div className="pb-0 pt-8">
        <ScrollReveal className="relative z-[1] mx-auto max-w-[1400px] px-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#1732A8]">
            Proof
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4vw,3.5rem)] font-bold text-[#111111]">
            Packaging transformations that moved the needle
          </h2>
        </ScrollReveal>
      </div>

      <div
        ref={trackRef}
        className="flex gap-8 px-6 py-16 will-change-transform"
      >
        {caseStudies.map((study) => (
          <article
            key={study.id}
            className="glass-white relative z-[1] w-[min(85vw,420px)] shrink-0 rounded-[var(--radius-card)] p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[#111111]">
                  {study.brand}
                </h3>
                <p className="text-sm text-[#6B6B6B]">{study.industry}</p>
              </div>
              <span className="rounded-full bg-[#D4AF37]/20 px-3 py-1 text-xs font-semibold text-[#1732A8]">
                {study.roi}
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div>
                <p className="mb-2 text-xs uppercase tracking-wider text-[#6B6B6B]">
                  Before
                </p>
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    src={study.beforeImage}
                    alt={`${study.brand} before`}
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-wider text-[#1732A8]">
                  After
                </p>
                <div className="relative aspect-square overflow-hidden rounded-xl ring-2 ring-[#D4AF37]/60">
                  <Image
                    src={study.afterImage}
                    alt={`${study.brand} after`}
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[#6B6B6B]">
              {study.result}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

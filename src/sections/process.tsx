"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { processSteps } from "@/lib/data";
import { sectionBg } from "@/lib/section-styles";

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!lineRef.current) return;
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 40%",
            scrub: 1,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section id="process" ref={sectionRef} className={`${sectionBg.white} section-padding`}>
      <div className="mx-auto max-w-[1400px] px-6">
        <ScrollReveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            How it works
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold">
            From concept to delivery
          </h2>
        </ScrollReveal>

        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-8 hidden h-px origin-left bg-border lg:block">
            <div
              ref={lineRef}
              className="h-full w-full origin-left bg-accent"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          <ol className="grid gap-10 lg:grid-cols-5">
            {processSteps.map((step) => (
              <li key={step.id} className="relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card font-display text-2xl font-bold shadow-soft">
                  {step.step}
                </div>
                <h3 className="mt-6 font-display text-lg font-bold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

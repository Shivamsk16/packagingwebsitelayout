"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { heroStats } from "@/lib/data";
import { images } from "@/lib/images";
import { sectionBg } from "@/lib/section-styles";

const floatingCards = [
  { src: images.hero.cardBox, label: "Rigid Box", className: "right-[8%] top-[12%] z-20" },
  { src: images.hero.cardBeauty, label: "Beauty Kit", className: "left-[4%] top-[38%] z-30" },
  { src: images.hero.cardBag, label: "Retail Bag", className: "right-[18%] bottom-[18%] z-10" },
];

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-line", {
        y: 80,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
      })
        .from(".hero-sub", { y: 30, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".hero-cta", { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.4")
        .from(".hero-stat", { y: 20, opacity: 0, duration: 0.6, stagger: 0.08 }, "-=0.3")
        .from(".hero-visual", { scale: 0.9, opacity: 0, duration: 1.2 }, "-=0.8");
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className={`${sectionBg.hero} relative min-h-screen overflow-hidden pt-32 pb-20 lg:pt-40`}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-24 top-16 h-[420px] w-[420px] rounded-full bg-[#E15CC5]/25 blur-[100px]" />
        <div className="absolute right-0 top-1/3 h-[360px] w-[360px] rounded-full bg-[#5B3CC4]/30 blur-[90px]" />
        <div className="absolute bottom-20 left-1/3 h-[280px] w-[280px] rounded-full bg-[#ECA8C8]/20 blur-[80px]" />
        <motion.div
          className="absolute left-[12%] top-[22%] h-16 w-32 rounded-full bg-white/10"
          animate={{ y: [0, -14, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[20%] top-[18%] h-10 w-10 rounded-full bg-[#D4AF37]/40"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[30%] right-[10%] h-24 w-24 rounded-3xl bg-[#203CBF]/50"
          animate={{ rotate: [0, 12, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-6 lg:grid-cols-2 lg:gap-8">
        <div>
          <p className="hero-line mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            Trusted by 1,200+ brands worldwide
          </p>
          <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-white">
            <span className="hero-line block">Custom Packaging</span>
            <span className="hero-line block text-gradient-gold">
              Designed To Elevate
            </span>
            <span className="hero-line block">Your Brand</span>
          </h1>
          <p className="hero-sub mt-8 max-w-lg text-lg leading-relaxed text-white/80">
            Packaging that sells before customers buy. Premium structures,
            flawless print, and manufacturing you can scale with confidence.
          </p>
          <div className="hero-cta mt-10 flex flex-wrap gap-4">
            <ButtonLink href="#quote" variant="primary" size="lg">
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink
              href="#products"
              variant="secondary"
              size="lg"
              className="border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              Explore Packaging
            </ButtonLink>
          </div>
          <dl className="hero-stat mt-14 grid grid-cols-3 gap-6 border-t border-white/20 pt-10">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl font-bold text-white lg:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs text-white/65 sm:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual relative mx-auto aspect-square w-full max-w-[560px]">
          <motion.div
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
            className="relative h-full w-full"
          >
            <div className="absolute inset-[12%] overflow-hidden rounded-[var(--radius-card)] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.45)]">
              <Image
                src={images.hero.main}
                alt="Premium luxury packaging mockup"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 560px"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1732A8]/40 via-transparent to-transparent" />
            </div>

            {floatingCards.map((card, i) => (
              <motion.div
                key={card.label}
                className={`absolute w-[38%] ${card.className}`}
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="glass-white overflow-hidden rounded-2xl p-2">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image
                      src={card.src}
                      alt={card.label}
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                  </div>
                  <p className="mt-2 px-2 pb-1 text-xs font-medium text-[#111111]">
                    {card.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

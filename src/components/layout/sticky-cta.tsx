"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function StickyCta() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [200, 400], [0, 1]);
  const y = useTransform(scrollY, [200, 400], [20, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 md:hidden"
    >
      <Link
        href="#quote"
        className="flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-premium"
      >
        Get a Quote
        <ArrowUpRight className="h-4 w-4" aria-hidden />
      </Link>
    </motion.div>
  );
}

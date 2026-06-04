"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="relative z-[60] bg-[#1732A8] text-white">
      <div className="mx-auto flex max-w-[1400px] items-center justify-center gap-2 px-4 py-2.5 text-center text-xs sm:text-sm">
        <Sparkles className="hidden h-3.5 w-3.5 text-[#D4AF37] sm:block" aria-hidden />
        <p>
          <span className="font-medium">Launch offer:</span> Free structural design
          on orders over 5,000 units — ends this month.
        </p>
        <Link
          href="#quote"
          className="inline-flex items-center gap-1 font-semibold text-[#D4AF37] hover:underline"
        >
          Get a Quote
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

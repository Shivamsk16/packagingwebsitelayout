import { Globe, Mail, MessageCircle, Share2 } from "lucide-react";
import Link from "next/link";
import { megaMenuProducts, siteConfig } from "@/lib/data";
import { sectionBg } from "@/lib/section-styles";

const footerSections = [
  {
    title: "Products",
    links: megaMenuProducts,
  },
  {
    title: "Industries",
    links: [
      { label: "Food & Beverage", href: "#industries" },
      { label: "Cosmetics", href: "#industries" },
      { label: "Fashion", href: "#industries" },
      { label: "Jewelry", href: "#industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "Process", href: "#process" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "#" },
      { label: "Packaging Guide", href: "#" },
      { label: "FAQ", href: "#faq" },
      { label: "Configurator", href: "#configurator" },
    ],
  },
];

export function Footer() {
  return (
    <footer className={`${sectionBg.footer} border-t border-white/10`}>
      <div className="section-padding mx-auto max-w-[1400px] px-6">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Link href="/" className="font-display text-3xl font-bold text-white">
              {siteConfig.name}
            </Link>
            <p className="mt-4 max-w-sm text-white/60">
              Premium custom packaging for brands that refuse to look generic.
              Manufacturing excellence. Luxury presentation.
            </p>
            <div className="mt-8 flex gap-3">
              <a
                href={siteConfig.social.instagram}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
                aria-label="Instagram"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
                aria-label="LinkedIn"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.twitter}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
                aria-label="Social"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#D4AF37]">
                {section.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">Stay ahead</h3>
            <p className="mt-1 text-sm text-white/60">
              Packaging trends, launch tips & production insights.
            </p>
            <form className="mt-4 flex max-w-md gap-2">
              <label htmlFor="newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter"
                type="email"
                placeholder="you@brand.com"
                className="h-12 flex-1 rounded-[var(--radius-form)] border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              />
              <button
                type="submit"
                className="h-12 rounded-full bg-[#D4AF37] px-6 text-sm font-semibold text-[#111111]"
              >
                Subscribe
              </button>
            </form>
          </div>
          <div className="text-sm text-white/60">
            <p>{siteConfig.email}</p>
            <p className="mt-1">{siteConfig.phone}</p>
            <p className="mt-1">{siteConfig.address}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-[#D4AF37]">
              Privacy
            </Link>
            <Link href="#" className="hover:text-[#D4AF37]">
              Terms
            </Link>
            <Link href="#contact" className="inline-flex items-center gap-1 hover:text-[#D4AF37]">
              <Mail className="h-4 w-4" />
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { megaMenuProducts, navLinks, siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [onHero, setOnHero] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setOnHero(window.scrollY < window.innerHeight * 0.75);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const heroNav = onHero && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed left-1/2 top-[42px] z-50 w-[calc(100%-2rem)] max-w-[1400px] -translate-x-1/2 transition-all duration-700",
          scrolled ? "top-4" : "top-[42px]"
        )}
      >
        <nav
          className={cn(
            "flex items-center justify-between gap-4 rounded-[1.5rem] px-4 py-3 transition-all duration-700 sm:px-6",
            scrolled
              ? "glass-panel shadow-soft"
              : heroNav
                ? "bg-white/10 backdrop-blur-md border border-white/15"
                : "bg-transparent"
          )}
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className={cn(
              "font-display text-xl font-bold tracking-tight",
              heroNav && !scrolled ? "text-white" : "text-foreground"
            )}
          >
            {siteConfig.name}
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
              link.hasMega ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button
                    type="button"
                    className={cn(
                      "rounded-full px-4 py-2 text-sm transition-colors",
                      heroNav && !scrolled
                        ? "text-white/80 hover:bg-white/10 hover:text-white"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                    aria-expanded={megaOpen}
                  >
                    {link.label}
                  </button>
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        transition={{ duration: 0.35 }}
                        className="absolute left-0 top-full pt-4"
                      >
                        <div className="glass-panel grid w-[520px] grid-cols-2 gap-1 rounded-[1.5rem] p-4 shadow-premium">
                          {megaMenuProducts.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              className="rounded-xl px-4 py-3 text-sm transition-colors hover:bg-muted"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm transition-colors",
                    heroNav && !scrolled
                      ? "text-white/80 hover:bg-white/10 hover:text-white"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border transition-colors",
                  heroNav && !scrolled
                    ? "border-white/25 text-white hover:bg-white/10"
                    : "border-border hover:bg-muted"
                )}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
            )}
            <ButtonLink
              href="#quote"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Get a Quote
            </ButtonLink>
            <button
              type="button"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border lg:hidden",
                heroNav && !scrolled
                  ? "border-white/25 text-white"
                  : "border-border"
              )}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between p-6">
              <span className="font-display text-xl font-bold">{siteConfig.name}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col gap-2 px-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-4 text-lg font-medium hover:bg-muted"
                >
                  {link.label}
                </Link>
              ))}
              <ButtonLink href="#quote" variant="primary" size="lg" className="mt-4 w-full">
                Get a Quote
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

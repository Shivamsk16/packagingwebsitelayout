"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/data";
import { sectionBg } from "@/lib/section-styles";

export function ContactSection() {
  return (
    <section id="contact" className={`${sectionBg.white} section-padding`}>
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Contact
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-bold">
              Let&apos;s build packaging your customers remember
            </h2>
            <ul className="mt-10 space-y-6">
              <li className="flex gap-4">
                <Phone className="h-5 w-5 text-accent" aria-hidden />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href={`tel:${siteConfig.phone}`} className="font-medium">
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="h-5 w-5 text-accent" aria-hidden />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="font-medium">
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="h-5 w-5 text-accent" aria-hidden />
                <div>
                  <p className="text-sm text-muted-foreground">Studio</p>
                  <p className="font-medium">{siteConfig.address}</p>
                </div>
              </li>
            </ul>
          </ScrollReveal>

          <ScrollReveal>
            <form
              className="glass-white rounded-[var(--radius-card)] p-8"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="Name"
                  className="h-12 rounded-[var(--radius-form)] border border-border bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
                <input
                  placeholder="Email"
                  type="email"
                  className="h-12 rounded-[var(--radius-form)] border border-border bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
              </div>
              <input
                placeholder="Subject"
                className="mt-4 h-12 w-full rounded-[var(--radius-form)] border border-border bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
              <textarea
                placeholder="Tell us about your project"
                rows={5}
                className="mt-4 w-full resize-none rounded-[var(--radius-form)] border border-border bg-background px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
              <Button type="submit" className="mt-6 w-full sm:w-auto">
                Send message
              </Button>
            </form>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-16 overflow-hidden rounded-[var(--radius-card)] border border-border">
          <iframe
            title="LuxePak studio location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423286.27405770525!2d-118.6919207!3d34.0201613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            className="h-[320px] w-full border-0 grayscale transition-all duration-500 hover:grayscale-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}

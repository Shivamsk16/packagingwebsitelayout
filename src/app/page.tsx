import { CaseStudiesSection } from "@/sections/case-studies";
import { ConfiguratorSection } from "@/sections/configurator";
import { ContactSection } from "@/sections/contact";
import { FaqSection } from "@/sections/faq";
import { HeroSection } from "@/sections/hero";
import { IndustriesSection } from "@/sections/industries";
import { ProcessSection } from "@/sections/process";
import { ProductsSection } from "@/sections/products";
import { QuoteFunnelSection } from "@/sections/quote-funnel";
import { TestimonialsSection } from "@/sections/testimonials";
import { TrustSection } from "@/sections/trust";
import { WhyChooseUsSection } from "@/sections/why-choose-us";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ProductsSection />
      <WhyChooseUsSection />
      <ConfiguratorSection />
      <IndustriesSection />
      <CaseStudiesSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <QuoteFunnelSection />
      <ContactSection />
    </>
  );
}

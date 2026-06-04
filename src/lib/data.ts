import type {
  CaseStudy,
  FAQ,
  Industry,
  ProcessStep,
  ProductCategory,
  Testimonial,
} from "@/types";
import { images } from "@/lib/images";

export const siteConfig = {
  name: "LuxePak",
  tagline: "Premium Custom Packaging",
  phone: "+1 (888) 555-0142",
  email: "hello@luxepak.com",
  address: "1200 Design District, Los Angeles, CA 90015",
  social: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
};

export const navLinks = [
  { label: "Products", href: "#products", hasMega: true },
  { label: "Industries", href: "#industries" },
  { label: "Custom Packaging", href: "#configurator" },
  { label: "Resources", href: "#resources" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const megaMenuProducts = [
  { label: "Custom Boxes", href: "#products" },
  { label: "Pouches", href: "#products" },
  { label: "Luxury Packaging", href: "#products" },
  { label: "Food Packaging", href: "#products" },
  { label: "Cosmetic Packaging", href: "#products" },
  { label: "CBD Packaging", href: "#products" },
  { label: "Retail Packaging", href: "#products" },
];

export const trustLogos = [
  "Aurora Beauty",
  "Nova Foods",
  "Velvet Jewels",
  "Peak Retail",
  "Bloom Cosmetics",
  "Craft & Co",
  "Elevate DTC",
  "Pure Harvest",
];

export const products: ProductCategory[] = [
  {
    id: "boxes",
    title: "Custom Boxes",
    description: "Rigid, folding carton & mailer boxes engineered for unboxing moments.",
    image: images.products.boxes,
    href: "#quote",
  },
  {
    id: "bags",
    title: "Paper Bags",
    description: "Retail-ready bags with premium finishes and reinforced handles.",
    image: images.products.bags,
    href: "#quote",
  },
  {
    id: "pouches",
    title: "Pouches",
    description: "Stand-up, flat & spouted pouches for food, beauty & supplements.",
    image: images.products.pouches,
    href: "#quote",
  },
  {
    id: "luxury",
    title: "Luxury Packaging",
    description: "Foil, embossing & magnetic closures for high-end brand experiences.",
    image: images.products.luxury,
    href: "#quote",
  },
  {
    id: "food",
    title: "Food Packaging",
    description: "FDA-compliant materials with barrier protection and shelf appeal.",
    image: images.products.food,
    href: "#quote",
  },
  {
    id: "cosmetic",
    title: "Cosmetic Packaging",
    description: "Elegant structures designed for prestige beauty & skincare lines.",
    image: images.products.cosmetic,
    href: "#quote",
  },
  {
    id: "retail",
    title: "Retail Packaging",
    description: "Display-ready packaging optimized for conversion at point of sale.",
    image: images.products.retail,
    href: "#quote",
  },
];

export const whyChooseUs = [
  {
    id: "eco",
    title: "Eco Friendly",
    description: "FSC-certified materials and recyclable structures without compromising luxury.",
    icon: "Leaf",
  },
  {
    id: "materials",
    title: "Premium Materials",
    description: "Curated substrates, coatings & finishes used by global prestige brands.",
    icon: "Gem",
  },
  {
    id: "speed",
    title: "Fast Production",
    description: "Rush prototyping from 5 days and production timelines you can plan around.",
    icon: "Zap",
  },
  {
    id: "shipping",
    title: "Global Shipping",
    description: "Warehousing and fulfillment across North America, EU & APAC.",
    icon: "Globe",
  },
  {
    id: "design",
    title: "Custom Design Support",
    description: "In-house structural designers and brand consultants on every project.",
    icon: "Palette",
  },
  {
    id: "moq",
    title: "Low MOQ",
    description: "Start from 250 units — ideal for launches, seasonal drops & testing.",
    icon: "Package",
  },
];

export const industries: Industry[] = [
  {
    id: "food",
    title: "Food & Beverage",
    description:
      "Shelf-stopping structures with food-safe barriers, window options & resealable formats built for velocity.",
    image: images.industries.food,
    stats: [
      { label: "Avg. shelf lift", value: "+34%" },
      { label: "Launch time", value: "12 days" },
    ],
    caseStudyHref: "#case-studies",
  },
  {
    id: "cosmetics",
    title: "Cosmetics & Beauty",
    description:
      "Tactile unboxing experiences with soft-touch lamination, magnetic closures & insert systems.",
    image: images.industries.cosmetics,
    stats: [
      { label: "Repeat purchase", value: "+28%" },
      { label: "MOQ from", value: "500" },
    ],
    caseStudyHref: "#case-studies",
  },
  {
    id: "fashion",
    title: "Fashion & Apparel",
    description:
      "Mailers, garment boxes & tissue systems that extend your brand narrative beyond the product.",
    image: images.industries.fashion,
    stats: [
      { label: "Unboxing NPS", value: "92" },
      { label: "Lead time", value: "10 days" },
    ],
    caseStudyHref: "#case-studies",
  },
  {
    id: "jewelry",
    title: "Jewelry",
    description:
      "Presentation boxes with velvet inserts, ribbon pulls & certificate sleeves for heirloom brands.",
    image: images.industries.jewelry,
    stats: [
      { label: "Perceived value", value: "+41%" },
      { label: "Finishes", value: "40+" },
    ],
    caseStudyHref: "#case-studies",
  },
  {
    id: "electronics",
    title: "Electronics",
    description:
      "Protective inserts, anti-static options & precision die-cuts for premium tech unboxing.",
    image: images.industries.electronics,
    stats: [
      { label: "Damage rate", value: "-62%" },
      { label: "Tooling", value: "Included" },
    ],
    caseStudyHref: "#case-studies",
  },
  {
    id: "cannabis",
    title: "Cannabis & CBD",
    description:
      "Compliant child-resistant structures with premium print and batch traceability.",
    image: images.industries.cannabis,
    stats: [
      { label: "Compliance", value: "100%" },
      { label: "SKU variants", value: "Unlimited" },
    ],
    caseStudyHref: "#case-studies",
  },
  {
    id: "retail",
    title: "Retail",
    description:
      "Display-ready packaging engineered for planograms, hang tabs & high-velocity retail.",
    image: images.industries.retail,
    stats: [
      { label: "Conversion lift", value: "+22%" },
      { label: "Regions", value: "32" },
    ],
    caseStudyHref: "#case-studies",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "aurora",
    brand: "Aurora Beauty",
    industry: "Cosmetics",
    beforeImage: images.caseStudies.auroraBefore,
    afterImage: images.caseStudies.auroraAfter,
    roi: "+38% repeat purchase",
    result: "Soft-touch rigid box with magnetic closure lifted premium perception.",
  },
  {
    id: "nova",
    brand: "Nova Foods",
    industry: "Food & Beverage",
    beforeImage: images.caseStudies.novaBefore,
    afterImage: images.caseStudies.novaAfter,
    roi: "+34% shelf velocity",
    result: "Window pouch redesign increased trial rate in 420 retail doors.",
  },
  {
    id: "velvet",
    brand: "Velvet Jewels",
    industry: "Jewelry",
    beforeImage: images.caseStudies.velvetBefore,
    afterImage: images.caseStudies.velvetAfter,
    roi: "+41% AOV",
    result: "Ribbon-pull presentation box became signature brand moment.",
  },
  {
    id: "peak",
    brand: "Peak Retail",
    industry: "DTC",
    beforeImage: images.caseStudies.peakBefore,
    afterImage: images.caseStudies.peakAfter,
    roi: "+52% social shares",
    result: "Instagrammable mailer inside drove UGC and reduced CAC.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: "consult",
    step: 1,
    title: "Consultation",
    description: "Discovery call to align on brand goals, timelines, and unit volumes.",
  },
  {
    id: "design",
    step: 2,
    title: "Design",
    description: "Structural design, dielines, and print-ready artwork with revision rounds.",
  },
  {
    id: "prototype",
    step: 3,
    title: "Prototype",
    description: "Physical samples and material proofs before production approval.",
  },
  {
    id: "production",
    step: 4,
    title: "Production",
    description: "Quality-controlled manufacturing with live milestone updates.",
  },
  {
    id: "delivery",
    step: 5,
    title: "Delivery",
    description: "Global logistics, warehousing options, and launch-ready fulfillment.",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "LuxePak transformed our launch packaging. The unboxing experience alone drove a measurable lift in repeat orders.",
    author: "Sarah Chen",
    role: "Founder",
    company: "Aurora Beauty",
    rating: 5,
    avatar: images.avatars.sarah,
  },
  {
    id: "2",
    quote:
      "From prototype to 50k units, their team was responsive, precise, and obsessed with print quality.",
    author: "Marcus Webb",
    role: "Head of Operations",
    company: "Nova Foods",
    rating: 5,
    avatar: images.avatars.marcus,
  },
  {
    id: "3",
    quote:
      "We evaluated five suppliers. LuxePak was the only partner that felt like an extension of our brand team.",
    author: "Elena Rossi",
    role: "Creative Director",
    company: "Velvet Jewels",
    rating: 5,
    avatar: images.avatars.elena,
  },
];

export const faqs: FAQ[] = [
  {
    id: "1",
    category: "Ordering",
    question: "What is your minimum order quantity?",
    answer:
      "MOQs start at 250 units for most formats. Luxury rigid boxes may start at 500 depending on finishes.",
  },
  {
    id: "2",
    category: "Timeline",
    question: "How long does production take?",
    answer:
      "Standard production is 12–18 business days after approval. Rush options are available from 5 days.",
  },
  {
    id: "3",
    category: "Design",
    question: "Do you provide design support?",
    answer:
      "Yes. Our in-house team handles structural design, dielines, and print-ready artwork.",
  },
  {
    id: "4",
    category: "Materials",
    question: "Are your materials eco-friendly?",
    answer:
      "We offer FSC-certified paperboard, recyclable films, and compostable options where applicable.",
  },
  {
    id: "5",
    category: "Shipping",
    question: "Do you ship internationally?",
    answer:
      "We fulfill to North America, Europe, and APAC with customs documentation support.",
  },
  {
    id: "6",
    category: "Pricing",
    question: "How is pricing calculated?",
    answer:
      "Pricing depends on format, size, material, finishes, and quantity. Use our configurator for estimates.",
  },
];

export const heroStats = [
  { value: "1,200+", label: "Brands served" },
  { value: "48hr", label: "Quote turnaround" },
  { value: "99.2%", label: "On-time delivery" },
];

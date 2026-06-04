export type ProductCategory = {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
};

export type Industry = {
  id: string;
  title: string;
  description: string;
  image: string;
  stats: { label: string; value: string }[];
  caseStudyHref: string;
};

export type CaseStudy = {
  id: string;
  brand: string;
  industry: string;
  beforeImage: string;
  afterImage: string;
  roi: string;
  result: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  avatar: string;
};

export type FAQ = {
  id: string;
  question: string;
  answer: string;
  category: string;
};

export type ProcessStep = {
  id: string;
  step: number;
  title: string;
  description: string;
};

export type PackagingOption = {
  id: string;
  label: string;
  priceMultiplier: number;
};

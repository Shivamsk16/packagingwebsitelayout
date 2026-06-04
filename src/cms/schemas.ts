/**
 * Sanity / Strapi schema definitions for CMS integration (Phase 4).
 * Wire these to your headless CMS of choice.
 */

export const productSchema = {
  name: "product",
  fields: [
    { name: "title", type: "string", required: true },
    { name: "slug", type: "slug", required: true },
    { name: "description", type: "text" },
    { name: "image", type: "image" },
    { name: "category", type: "reference", to: "category" },
    { name: "materials", type: "array", of: "string" },
    { name: "sizes", type: "array", of: "string" },
    { name: "moq", type: "number" },
    { name: "featured", type: "boolean" },
  ],
} as const;

export const categorySchema = {
  name: "category",
  fields: [
    { name: "title", type: "string" },
    { name: "slug", type: "slug" },
    { name: "description", type: "text" },
  ],
} as const;

export const caseStudySchema = {
  name: "caseStudy",
  fields: [
    { name: "brand", type: "string" },
    { name: "industry", type: "string" },
    { name: "beforeImage", type: "image" },
    { name: "afterImage", type: "image" },
    { name: "roi", type: "string" },
    { name: "result", type: "text" },
  ],
} as const;

export const testimonialSchema = {
  name: "testimonial",
  fields: [
    { name: "quote", type: "text" },
    { name: "author", type: "string" },
    { name: "role", type: "string" },
    { name: "company", type: "string" },
    { name: "rating", type: "number" },
    { name: "avatar", type: "image" },
  ],
} as const;

export const faqSchema = {
  name: "faq",
  fields: [
    { name: "question", type: "string" },
    { name: "answer", type: "text" },
    { name: "category", type: "string" },
  ],
} as const;

export const blogPostSchema = {
  name: "blogPost",
  fields: [
    { name: "title", type: "string" },
    { name: "slug", type: "slug" },
    { name: "excerpt", type: "text" },
    { name: "body", type: "richtext" },
    { name: "coverImage", type: "image" },
    { name: "publishedAt", type: "datetime" },
  ],
} as const;

export const resourceSchema = {
  name: "resource",
  fields: [
    { name: "title", type: "string" },
    { name: "type", type: "string" },
    { name: "file", type: "file" },
    { name: "description", type: "text" },
  ],
} as const;

export const colors = {
  primary: "#111111",
  secondary: "#FFFFFF",
  accent: "#D4AF37",
  muted: "#F5F5F5",
  surface: "#1C1C1C",
  border: "#EDEDED",
} as const;

export const spacing = {
  sectionDesktop: "clamp(5rem, 8vw, 12.5rem)",
  sectionTablet: "clamp(5rem, 6vw, 7.5rem)",
  sectionMobile: "4rem",
} as const;

export const radius = {
  card: "1.5rem",
  button: "9999px",
  form: "1.25rem",
} as const;

export const motion = {
  duration: { fast: 0.6, normal: 0.9, slow: 1.2 },
  stagger: 0.1,
  ease: [0.22, 1, 0.36, 1] as const,
} as const;

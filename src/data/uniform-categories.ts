export interface Industry {
  slug: string;
  name: string;
  description: string;
  shopPath: string;
}

export const industries: Industry[] = [
  {
    slug: "medical",
    name: "Medical & Healthcare",
    description:
      "Designed for the demands of clinical environments — our medical uniforms combine antimicrobial fabrics, ergonomic fits, and easy-care materials that stand up to 12-hour shifts and constant washing.",
    shopPath: "/industries/medical",
  },
  {
    slug: "school",
    name: "School & Education",
    description:
      "Smart, durable, and easy to care for — our school uniforms are designed to survive the school day and look great doing it, with grow-room allowances and adjustable features.",
    shopPath: "/industries/school",
  },
  {
    slug: "corporate",
    name: "Corporate & Office",
    description:
      "Your team is your brand. Our corporate uniform range is designed to project professionalism, consistency, and confidence in every customer-facing role.",
    shopPath: "/industries/corporate",
  },
  {
    slug: "industrial",
    name: "Industrial & Workwear",
    description:
      "Safety is non-negotiable on the job site. Our industrial workwear range keeps your team protected and comfortable in tough conditions, meeting KEBS and ISO safety standards.",
    shopPath: "/industries/industrial",
  },
  {
    slug: "hospitality",
    name: "Hospitality & Food",
    description:
      "First impressions matter in hospitality. Our range covers everything from front-of-house elegance to back-of-house functionality, built for heat, spills and daily washing.",
    shopPath: "/industries/hospitality",
  },
  {
    slug: "security",
    name: "Security & Law",
    description:
      "Authority starts with appearance. Our security uniform range is designed to project confidence and professionalism while standing up to daily duty.",
    shopPath: "/industries/security",
  },
  {
    slug: "sports",
    name: "Sports & Athletics",
    description:
      "Performance meets identity. Our sports uniform range is built for athletes who demand the best — moisture-wicking jerseys, durable kits and team colours that last.",
    shopPath: "/industries/sports",
  },
];

export const industryBySlug = Object.fromEntries(
  industries.map((industry) => [industry.slug, industry]),
) as Record<string, Industry>;

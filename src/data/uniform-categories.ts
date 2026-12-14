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
    shopPath: "/products/medical-wear",
  },
  {
    slug: "school",
    name: "School & Education",
    description:
      "Smart, durable, and easy to care for — our school uniforms are designed to survive the school day and look great doing it, with grow-room allowances and adjustable features.",
    shopPath: "/products/school-uniforms",
  },
  {
    slug: "corporate",
    name: "Corporate & Office",
    description:
      "Your team is your brand. Our corporate uniform range is designed to project professionalism, consistency, and confidence in every customer-facing role.",
    shopPath: "/products/corporate-wear",
  },
  {
    slug: "industrial",
    name: "Industrial & Workwear",
    description:
      "Safety is non-negotiable on the job site. Our industrial workwear range keeps your team protected and comfortable in tough conditions, meeting KEBS and ISO safety standards.",
    shopPath: "/products/workwear-overalls",
  },
  {
    slug: "hospitality",
    name: "Hospitality & Food",
    description:
      "First impressions matter in hospitality. Our range covers everything from front-of-house elegance to back-of-house functionality, built for heat, spills and daily washing.",
    shopPath: "/products/hospitality-wear",
  },
  {
    slug: "tourism",
    name: "Tourism & African Heritage",
    description:
      "Celebrate African heritage through shukas and heritage-inspired apparel, alongside distinctive uniforms for tour guides, lodges, and cultural experiences.",
    shopPath: "/products/shukas-heritage",
  },
  {
    slug: "security",
    name: "Security & Law",
    description:
      "Authority starts with appearance. Our security uniform range is designed to project confidence and professionalism while standing up to daily duty.",
    shopPath: "/products/workwear-overalls",
  },
  {
    slug: "agriculture",
    name: "Agriculture & Agribusiness",
    description:
      "Durable overalls, protective workwear, and practical uniforms for farms, food processors, and agribusiness teams working in demanding conditions.",
    shopPath: "/products/workwear-overalls",
  },
  {
    slug: "sports",
    name: "Sports & Athletics",
    description:
      "Performance meets identity. Our sports uniform range is built for athletes who demand the best — moisture-wicking jerseys, durable kits and team colours that last.",
    shopPath: "/products/tracksuits-sportswear",
  },
];

export const industryBySlug = Object.fromEntries(
  industries.map((industry) => [industry.slug, industry]),
) as Record<string, Industry>;

import {
  GraduationCap,
  Briefcase,
  ShieldAlert,
  Factory,
  Utensils,
  Hospital,
  Trophy,
  TreePalm,
  Tractor,
} from "lucide-react";

export interface Industry {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  shopPath: string;
  productCount: number;
  image: string;
  features: string[];
  icon: typeof GraduationCap;
}

export const industries: Industry[] = [
  {
    slug: "school",
    name: "School & Education",
    eyebrow: "Education Uniforms",
    description:
      "Smart, durable, and easy to care for — our school uniforms are designed to survive the school day and look great doing it, with grow-room allowances and adjustable features. We work directly with school administrators to match exact colour specifications, add crests, and meet every dress code requirement.",
    shopPath: "/products/school-uniforms",
    productCount: 64,
    image:
      "https://res.cloudinary.com/dipkbpinx/image/upload/v1787920184/weaverbird/products/q1y64ybehztnzg8gs46e.jpg",
    features: [
      "Durable school fabrics",
      "Grow-room allowances",
      "Exact colour matching",
      "Crest and logo branding",
      "Men's and women's cuts",
      "Bulk order support",
    ],
    icon: GraduationCap,
  },
  {
    slug: "medical",
    name: "Medical & Healthcare",
    eyebrow: "Healthcare Uniforms",
    description:
      "Designed for the demands of clinical environments — our medical uniforms combine antimicrobial fabrics, ergonomic fits, and easy-care materials that stand up to 12-hour shifts and constant washing. From scrubs to lab coats, every piece is built to perform without compromising comfort or hygiene standards.",
    shopPath: "/products/medical-wear",
    productCount: 46,
    image:
      "https://res.cloudinary.com/dipkbpinx/image/upload/v1788938310/weaverbird/products/bsdlmd5g6lowhknqrx1t.jpg",
    features: [
      "Antimicrobial fabric",
      "Comfortable for long shifts",
      "Easy-care materials",
      "Men's and women's cuts",
      "Custom embroidery available",
      "Free design consultation",
    ],
    icon: Hospital,
  },

  {
    slug: "corporate",
    name: "Corporate & Office",
    eyebrow: "Corporate Uniforms",
    description:
      "Your team is your brand. Our corporate uniform range is designed to project professionalism, consistency, and confidence in every customer-facing role — from tailored blazers to branded polo shirts, we help you build a cohesive corporate identity.",
    shopPath: "/products/corporate-wear",
    productCount: 20,
    image:
      "https://res.cloudinary.com/dipkbpinx/image/upload/v1788163761/weaverbird/products/uyki7qzgicpplaclxasb.jpg",
    features: [
      "Wrinkle-resistant fabric",
      "Tailored and relaxed fits",
      "Pantone colour matching",
      "Logo branding or print",
      "Men's and women's cuts",
      "Free design consultation",
    ],
    icon: Briefcase,
  },
  {
    slug: "industrial",
    name: "Industrial & Workwear",
    eyebrow: "Safety Workwear",
    description:
      "Safety is non-negotiable on the job site. Our industrial workwear range keeps your team protected and comfortable in tough conditions — from overalls to hi-vis jackets, every piece meets KEBS and ISO safety standards and is engineered for the demands of real work.",
    shopPath: "/products/workwear-overalls",
    productCount: 30,
    image:
      "https://res.cloudinary.com/dipkbpinx/image/upload/v1788938410/weaverbird/products/bonjwp1l3amfnyhswcbw.jpg",
    features: [
      "Hardwearing fabrics",
      "Comfortable working fits",
      "Hi-vis options available",
      "Logo branding or print",
      "Protective workwear options",
      "Bulk order support",
    ],
    icon: Factory,
  },
  {
    slug: "hospitality",
    name: "Hospitality & Food",
    eyebrow: "Hospitality Uniforms",
    description:
      "First impressions matter in hospitality. Our range covers everything from front-of-house elegance to back-of-house functionality — chef jackets, server aprons, hotel vests, and housekeeping uniforms built for heat, spills and daily washing.",
    shopPath: "/products/hospitality-wear",
    productCount: 36,
    image:
      "https://res.cloudinary.com/dipkbpinx/image/upload/v1788934209/weaverbird/products/w7cdgjj4suc3hsw3shcr.jpg",
    features: [
      "Heat and spill resistant",
      "Comfortable service fits",
      "Easy-care fabric weights",
      "Front and back of house",
      "Logo embroidery available",
      "Free design consultation",
    ],
    icon: Utensils,
  },
  {
    slug: "tourism",
    name: "Tourism & African Heritage",
    eyebrow: "Heritage Apparel",
    description:
      "Celebrate African heritage through shukas and heritage-inspired apparel, alongside distinctive uniforms for tour guides, lodges, and cultural experiences. Bold patterns, authentic fabrics, and finishes that tell a story.",
    shopPath: "/products/shukas-heritage",
    productCount: 20,
    image:
      "https://res.cloudinary.com/dipkbpinx/image/upload/v1788545785/weaverbird/uhcxkgl1sb7sfkpevaxw.jpg",
    features: [
      "Authentic heritage patterns",
      "Distinctive team apparel",
      "Comfortable all-day fits",
      "Custom branding available",
      "Tour guide options",
      "Free design consultation",
    ],
    icon: TreePalm,
  },
  {
    slug: "security",
    name: "Security & Law",
    eyebrow: "Security Uniforms",
    description:
      "Authority starts with appearance. Our security uniform range is designed to project confidence and professionalism while meeting Kenyan regulatory compliance requirements. Durable, functional, and sharp — exactly what your team needs on duty.",
    shopPath: "/products/workwear-overalls",
    productCount: 20,
    image:
      "https://res.cloudinary.com/dipkbpinx/image/upload/v1788938630/weaverbird/products/tbj9y83ecojrhnz6ex1o.jpg",
    features: [
      "Durable duty-ready fabric",
      "Functional utility fits",
      "Regulatory-ready options",
      "Badge and logo branding",
      "Comfortable for long shifts",
      "Bulk order support",
    ],
    icon: ShieldAlert,
  },
  {
    slug: "agriculture",
    name: "Agriculture & Agribusiness",
    eyebrow: "Farm & Field",
    description:
      "Durable overalls, protective workwear, and practical uniforms for farms, food processors, and agribusiness teams working in demanding conditions. Built to shrug off mud, dust, and long days outdoors.",
    shopPath: "/products/workwear-overalls",
    productCount: 20,
    image:
      "https://res.cloudinary.com/dipkbpinx/image/upload/v1797323776/weaverbird/products/cccnblgrlvdcravix8vo.jpg",
    features: [
      "Durable outdoor fabrics",
      "Protective workwear options",
      "Comfortable working fits",
      "Easy-care materials",
      "Logo branding available",
      "Bulk order support",
    ],
    icon: Tractor,
  },
  {
    slug: "sports",
    name: "Sports & Athletics",
    eyebrow: "Sports Uniforms",
    description:
      "Performance meets identity. Our sports uniform range is built for athletes who demand the best — moisture-wicking jerseys, durable kits and team colours that last. From school sports days to professional leagues.",
    shopPath: "/products/tracksuits-sportswear",
    productCount: 25,
    image:
      "https://res.cloudinary.com/dipkbpinx/image/upload/v1788937991/weaverbird/products/fd7kexllrbzeewrskx4s.jpg",
    features: [
      "Moisture-wicking fabrics",
      "Flexible performance fits",
      "Custom team colours",
      "Sublimation printing",
      "Durable match-day kits",
      "Free design consultation",
    ],
    icon: Trophy,
  },
];

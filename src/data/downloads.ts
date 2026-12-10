import type { LucideIcon } from "lucide-react";
import {
  FileText,
  Building2,
  ShieldCheck,
  Palette,
  ReceiptText,
  BookOpen,
  Ruler,
  Leaf,
  RefreshCw,
} from "lucide-react";

export type Resource = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  button: string;
  icon: LucideIcon;
  file?: string;
  downloadName?: string;
  fileType?: "PDF" | "ZIP";
  href?: string;
  fallback?: { label: string; href: string };
  related?: { label: string; href: string };
  details?: { label: string; value: string }[];
  status?: string;
};

export const RESOURCES: Resource[] = [
  {
    id: "business-registration",
    eyebrow: "COMPANY REGISTRATION",
    title: "Business Registration Certificate",
    description:
      "Confirms the legal registration of Weaverbird Garments Manufacturers and establishes the company's legal identity.",
    button: "Download Certificate",
    icon: Building2,
    file: "/resources/business-permit.pdf",
    downloadName: "Weaverbird-Business-Registration-Certificate.pdf",
    fileType: "PDF",
    related: { label: "About Weaverbird", href: "/about" },
    details: [
      { label: "REGISTERED NAME", value: "Weaverbird Garments Manufacturers" },
      { label: "REGISTRATION NO.", value: "9355291" },
      { label: "EFFECTIVE DATE", value: "04/02/2026" },
      { label: "EXPIRY", value: "31/12/2026" },
      { label: "ISSUED BY", value: "COUNTY GOVERNMENT OF KIAMBU" },
    ],
  },
  {
    id: "tax-compliance",
    eyebrow: "KENYA REVENUE AUTHORITY",
    title: "Tax Compliance Certificate",
    description:
      "Confirms the company's tax compliance status with the Kenya Revenue Authority (KRA), including the fulfilment of applicable tax filing and payment obligations.",
    button: "Download Certificate",
    icon: ShieldCheck,
    file: "/resources/tax-compliance-certificate.pdf",
    downloadName: "Weaverbird-Tax-Compliance-Certificate.pdf",
    fileType: "PDF",
    related: {
      label: "Verify on KRA iTax (TCC Checker)",
      href: "https://ecitizen.kra.go.ke/checkers/Checkers-Certs-And-Licenses",
    },
    details: [
      { label: "REGISTERED NAME", value: "Weaverbird Garments Manufacturers" },
      { label: "REGISTRATION NO.", value: "KRAMTO1569124726" },
      { label: "EFFECTIVE DATE", value: "25/07/2026" },
      { label: "EXPIRY", value: "24/07/2027" },
      { label: "ISSUED BY", value: "KENYA REVENUE AUTHORITY" },
    ],
  },
  {
    id: "kra-pin",
    eyebrow: "KENYA REVENUE AUTHORITY",
    title: "KRA PIN Certificate",
    description:
      "Official KRA registration document containing Weaverbird's Personal Identification Number (PIN), used for tax identification and business transactions.",
    button: "Download Certificate",
    icon: ReceiptText,
    file: "/resources/kra-pin-certificate.pdf",
    downloadName: "Weaverbird-KRA-PIN-Certificate.pdf",
    fileType: "PDF",
    related: { label: "Contact our team", href: "/contact" },
  },
  {
    id: "brand-assets",
    eyebrow: "BRAND RESOURCES",
    title: "Weaverbird Brand Assets",
    description:
      "Access official Weaverbird logos and brand materials for marketing, partnerships, publications and corporate communications.",
    button: "Download Brand Assets",
    icon: Palette,
    file: "/resources/weaverbird-brand-assets.zip",
    downloadName: "Weaverbird-Brand-Assets.zip",
    fileType: "ZIP",
    related: { label: "About Weaverbird", href: "/about" },
  },
  {
    id: "catalogue",
    eyebrow: "PRODUCT RESOURCES",
    title: "Product Catalogue",
    description:
      "Explore our complete range of school uniforms, corporate wear, workwear, medical wear, hospitality uniforms, sportswear, promotional merchandise and more.",
    button: "Download Catalogue",
    icon: BookOpen,
    file: "/resources/catalogue.pdf",
    downloadName: "Weaverbird-Product-Catalogue.pdf",
    fileType: "PDF",
    related: { label: "Browse products", href: "/products" },
  },
  {
    id: "company-profile",
    eyebrow: "COMPANY INFORMATION",
    title: "Company Profile",
    description:
      "Learn more about Weaverbird Garments Manufacturers, our history, manufacturing capabilities, product range, branch network and institutional experience.",
    button: "Download Company Profile",
    icon: FileText,
    file: "/resources/weaver-bird-company-profile.pdf",
    downloadName: "Weaverbird-Company-Profile.pdf",
    fileType: "PDF",
    related: { label: "About Weaverbird", href: "/about" },
  },
  {
    id: "technical-data-sheet",
    eyebrow: "PRODUCT SPECIFICATIONS",
    title: "Technical Data Sheet",
    description:
      "View product materials, specifications, construction details and key garment features.",
    button: "Download Technical Data Sheet",
    icon: FileText,
    file: "/resources/technical_datasheet.pdf",
    downloadName: "Weaverbird-Technical-Datasheet.pdf",
    fileType: "PDF",
    related: { label: "Our services", href: "/services" },
  },
  {
    id: "size-guide",
    eyebrow: "PRODUCT RESOURCES",
    title: "Size Guide",
    description: "Use our sizing guide to select appropriate garment sizes and measurements.",
    button: "Download Size Guide",
    icon: Ruler,
    file: "/resources/size-guide.pdf",
    downloadName: "Garment-Size-Guide.pdf",
    fileType: "PDF",
    related: { label: "Ask our team", href: "/contact" },
  },
  {
    id: "care-guide",
    eyebrow: "GARMENT CARE",
    title: "Uniform Care Guide",
    description:
      "Learn how to wash, dry, iron and care for uniforms to maintain their appearance and durability.",
    button: "View Care Guide",
    icon: FileText,
    href: "/blog/uniform-care",
    related: { label: "Blog & Insights", href: "/blog" },
  },
  {
    id: "returns-policy",
    eyebrow: "COMPANY POLICIES",
    title: "Returns & Exchange Policy",
    description: "Review our guidelines for product returns and exchanges.",
    button: "Download Policy",
    icon: RefreshCw,
    file: "/resources/return-and-exchange-policy.pdf",
    downloadName: "Weaverbird-Returns-and-Exchange-Policy.pdf",
    fileType: "PDF",
    related: { label: "All Policies", href: "/policies" },
  },
  {
    id: "environmental-policy",
    eyebrow: "COMPANY POLICIES",
    title: "Environmental Policy",
    description:
      "Learn about Weaverbird's approach to responsible manufacturing and environmental practices.",
    button: "View Policy",
    icon: Leaf,
    href: "/policies/environmental-policy",
    related: { label: "All Policies", href: "/policies" },
  },
];

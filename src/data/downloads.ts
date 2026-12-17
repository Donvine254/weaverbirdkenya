import type { LucideIcon } from "lucide-react";
import {
  FileText,
  Building2,
  ShieldCheck,
  Palette,
  ReceiptText,
  Ruler,
  Landmark,
  RefreshCw,
  Store,
  Shirt,
  Award,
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
    status: "Current",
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
    status: "Current",
    related: {
      label: "Verify on KRA iTax (TCC Checker)",
      href: "https://ecitizen.kra.go.ke/checkers/Checkers-Certs-And-Licenses",
    },
    details: [
      { label: "KRA PIN", value: "P051316345B" },
      { label: "REGISTRATION NO.", value: "KRAMTO1569124726" },
      { label: "EFFECTIVE DATE", value: "25/07/2026" },
      { label: "EXPIRY", value: "24/07/2027" },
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
    related: {
      label: "Verify on KRA PIN Checker",
      href: "https://itax.kra.go.ke/KRA-Portal/pinChecker.htm",
    },
    details: [
      { label: "Taxpayer Name", value: "Weaver Bird Garment Manufacturers Limited" },
      { label: "KRA PIN", value: "P051316345B" },
      { label: "REGISTRATION Date", value: "13/11/2009" },
    ],
  },
  {
    id: "registration-certificate",
    eyebrow: "BUSINESS REGISTRATION",
    title: "Certificate of Incorporation",
    description:
      "Official company registration document confirming the legal registration and identity of Weaverbird Garments Manufacturers.",
    button: "Download Certificate",
    icon: Landmark,
    file: "/resources/registration-certificate.pdf",
    downloadName: "Weaverbird-Registration-Certificate.pdf",
    fileType: "PDF",
    details: [
      { label: "COMPANY NAME", value: "Weaver Bird Garment Manufacturers Limited" },
      { label: "COMPANY NUMBER", value: "CPR/2009/1387" },
      { label: "INCORPORATION DATE", value: "12 November 2009" },
      {
        label: "REGISTERED ADDRESS",
        value: "Off Thika-Garissa Highway, Along Kianjau - Athena Road",
      },
    ],
  },
  {
    id: "brand-assets",
    eyebrow: "BRAND RESOURCES",
    title: "Weaverbird Brand Assets",
    description:
      "Access official Weaverbird logos and brand materials for marketing, partnerships, publications and corporate communications. All assets are provided to ensure consistent representation of the Weaverbird brand across digital platforms, print materials, corporate documents and promotional communications.",
    button: "Download Brand Assets",
    icon: Palette,
    file: "/resources/weaverbird-brand-assets.zip",
    downloadName: "Weaverbird-Brand-Assets.zip",
    fileType: "ZIP",
    related: { label: "Copyright Policy", href: "/resources/trademark-and-copyright-policy.pdf" },
    details: [
      { label: "Brand Name", value: "Weaver Bird Garment" },
      { label: "Updated At", value: "01/08/2026" },
    ],
  },
  {
    id: "catalogue",
    eyebrow: "PRODUCT RESOURCES",
    title: "Product Catalogue",
    description:
      "Explore our complete range of school uniforms, corporate wear, workwear, medical wear, hospitality uniforms, sportswear, promotional merchandise and more.",
    button: "Download Catalogue",
    icon: Shirt,
    file: "/resources/catalogue.pdf",
    downloadName: "Weaverbird-Product-Catalogue.pdf",
    fileType: "PDF",
    related: { label: "Browse product Listings", href: "/products" },
    details: [
      { label: "BRAND", value: "Weaverbird Garments" },
      { label: "PRODUCT CATEGORIES", value: "7 Categories" },
      { label: "DOCUMENT TYPE", value: "Product Catalogue" },
      { label: "FILE FORMAT", value: "PDF Document" },
    ],
  },
  {
    id: "company-profile",
    eyebrow: "CORPORATE INFORMATION",
    title: "Company Profile",
    description:
      "Learn more about Weaverbird Garments Manufacturers, our history, manufacturing capabilities, product range, branch network and institutional experience.",
    icon: Store,
    file: "/resources/weaver-bird-company-profile.pdf",
    downloadName: "Weaverbird-Company-Profile.pdf",
    fileType: "PDF",
    button: "Download Company Profile",
    details: [
      { label: "COMPANY NAME", value: "Weaver Bird Garment Manufacturers Limited" },
      {
        label: "INCORPORATION DATE",
        value: "12 November 2009",
      },
      {
        label: "COMPANY NUMBER",
        value: "CPR/2009/1387",
      },
      {
        label: "REGISTERED ADDRESS",
        value: "Off Thika-Garissa Highway, Along Kianjau - Athena Road",
      },
    ],
    related: {
      label: "Learn more about us",
      href: "/about",
    },
  },
  {
    id: "kam-certificate",
    eyebrow: "INDUSTRY MEMBERSHIP",
    title: "KAM Membership Certificate",
    description:
      "Official membership recognition by the Kenya Association of Manufacturers (KAM), demonstrating Weaverbird's membership in Kenya's manufacturing industry.",
    button: "Download Certificate",
    icon: Award,
    file: "/resources/kam-certificate.pdf",
    downloadName: "Weaverbird-KAM-Membership-Certificate.pdf",
    fileType: "PDF",
    status: " Current",
    details: [
      { label: "ORGANIZATION", value: "Kenya Association of Manufacturers" },
      { label: "MEMBERSHIP NUMBER", value: "KAM-13-15-17" },
      { label: "VALIDITY", value: "January – December 2026" },
      { label: "MEMBERSHIP STATUS", value: "2026 Membership" },
    ],
    related: {
      label: "Visit KAM website",
      href: "https://kam.co.ke/",
    },
  },
  {
    id: "technical-data-sheet",
    eyebrow: "PRODUCT SPECIFICATIONS",
    title: "Technical Data Sheet",
    description:
      "Explore the technical specifications of our garment products, including fabric characteristics, material composition, construction details, finishing standards and product features. Designed to help procurement teams, institutions and buyers assess product suitability and technical requirements.",
    button: "Download Technical Data Sheet",
    icon: FileText,
    file: "/resources/technical_datasheet.pdf",
    downloadName: "Weaverbird-Technical-Datasheet.pdf",
    fileType: "PDF",
    details: [
      {
        label: "DOCUMENT TYPE",
        value: "Technical Reference",
      },
      {
        label: "COVERAGE",
        value: "Garment Specifications",
      },
      {
        label: "INFORMATION",
        value: "Materials & Construction",
      },
      {
        label: "FORMAT",
        value: "PDF Document",
      },
    ],
    related: {
      label: "Explore our services",
      href: "/services",
    },
  },
  {
    id: "size-guide",
    eyebrow: "PRODUCT RESOURCES",
    title: "Garment Size Guide",
    description:
      "Find the appropriate garment sizes using our sizing and measurement guide. This resource helps customers, institutions and procurement teams understand garment measurements and make informed sizing selections when ordering uniforms and apparel.",
    button: "Download Size Guide",
    icon: Ruler,
    file: "/resources/size-guide.pdf",
    downloadName: "Weaverbird-Garment-Size-Guide.pdf",
    fileType: "PDF",
    details: [
      {
        label: "DOCUMENT TYPE",
        value: "Sizing Reference",
      },
      {
        label: "COVERAGE",
        value: "Garment Sizes & Measurements",
      },
      {
        label: "APPLICATION",
        value: "Uniforms & Apparel",
      },
      {
        label: "FORMAT",
        value: "PDF Document",
      },
    ],
    related: {
      label: "View interactive size guide",
      href: "/size-guide",
    },
  },
  {
    id: "care-guide",
    eyebrow: "GARMENT CARE",
    title: "Uniform Care Guide",
    description:
      "Learn how to properly wash, dry, iron and store your uniforms to maintain their appearance, comfort and durability. Follow practical garment care recommendations to help preserve fabric quality and extend the useful life of your apparel.",
    button: "View Care Guide",
    icon: Shirt,
    href: "/blog/uniform-care",
    details: [
      {
        label: "RESOURCE TYPE",
        value: "Garment Care Guide",
      },
      {
        label: "COVERAGE",
        value: "Washing & Drying",
      },
      {
        label: "ADDITIONAL GUIDANCE",
        value: "Ironing & Storage",
      },
      {
        label: "FORMAT",
        value: "Online Resource",
      },
    ],
    related: {
      label: "More articles & insights",
      href: "/blog",
    },
  },
  {
    id: "returns-policy",
    eyebrow: "CUSTOMER INFORMATION",
    title: "Returns & Exchange Policy",
    description:
      "Understand Weaverbird's guidelines and procedures for returning or exchanging purchased products. This policy outlines the applicable conditions, requirements and process for handling return and exchange requests, helping customers make informed purchasing decisions.",
    button: "Download Policy",
    icon: RefreshCw,
    file: "/resources/return-and-exchange-policy.pdf",
    downloadName: "Weaverbird-Returns-and-Exchange-Policy.pdf",
    fileType: "PDF",
    details: [
      {
        label: "DOCUMENT TYPE",
        value: "Customer Policy",
      },
      {
        label: "COVERAGE",
        value: "Product Returns & Exchanges",
      },
      {
        label: "APPLICABILITY",
        value: "Purchased Products",
      },
      {
        label: "FORMAT",
        value: "PDF Document",
      },
    ],
    related: {
      label: "View all company policies",
      href: "/policies",
    },
  },
];

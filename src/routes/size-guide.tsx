import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownToLine, ExternalLink, Ruler, Scissors, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageHero } from "@/components/page-hero";
import { PageCta } from "@/components/page-cta";
import { seoMeta } from "@/lib/seo";
import { AllProductCategories } from "@/data/products";

export const Route = createFileRoute("/size-guide")({
  head: () =>
    seoMeta({
      title: "Garment Size Guide",
      description:
        "Find accurate size charts for sweaters, polo shirts, T-shirts, shirts, trousers, shorts, skirts, tracksuits and fleece jackets.",
      path: "/size-guide",
    }),
  component: SizeGuidePage,
});

type SizeRow = { size: string; [key: string]: string };

const sweaterRows: SizeRow[] = [
  { size: "22", Shoulder: "9", Chest: "20", "Full Length": "17 ½", "Sleeve Length": "15 ½" },
  { size: "24", Shoulder: "10", Chest: "22", "Full Length": "18 ½", "Sleeve Length": "16 ½" },
  { size: "26", Shoulder: "10", Chest: "24", "Full Length": "19 ½", "Sleeve Length": "17 ½" },
  { size: "28", Shoulder: "11", Chest: "25", "Full Length": "20 ½", "Sleeve Length": "18 ½" },
  { size: "30", Shoulder: "13", Chest: "28", "Full Length": "21 ½", "Sleeve Length": "19 ½" },
  { size: "32", Shoulder: "13", Chest: "28", "Full Length": "23 ½", "Sleeve Length": "20" },
  { size: "34", Shoulder: "14", Chest: "30", "Full Length": "25 ½", "Sleeve Length": "21" },
  { size: "36", Shoulder: "17", Chest: "32", "Full Length": "26 ½", "Sleeve Length": "21 ½" },
  { size: "38", Shoulder: "17", Chest: "35", "Full Length": "27 ½", "Sleeve Length": "22 ½" },
  { size: "40", Shoulder: "18", Chest: "40", "Full Length": "29 ½", "Sleeve Length": "23" },
  { size: "42", Shoulder: "18", Chest: "40", "Full Length": "31 ½", "Sleeve Length": "23" },
];

const sleevelessRows: SizeRow[] = [
  { size: "22", Shoulder: "9", Chest: "20", "Full Length": "17 ½" },
  { size: "24", Shoulder: "10", Chest: "22", "Full Length": "18 ½" },
  { size: "26", Shoulder: "10", Chest: "24", "Full Length": "19 ½" },
  { size: "28", Shoulder: "11", Chest: "25", "Full Length": "20 ½" },
  { size: "30", Shoulder: "13", Chest: "28", "Full Length": "21 ½" },
  { size: "32", Shoulder: "13", Chest: "28", "Full Length": "23 ½" },
  { size: "34", Shoulder: "14", Chest: "30", "Full Length": "25 ½" },
  { size: "36", Shoulder: "17", Chest: "32", "Full Length": "26 ½" },
  { size: "38", Shoulder: "17", Chest: "35", "Full Length": "27 ½" },
  { size: "40", Shoulder: "18", Chest: "40", "Full Length": "29 ½" },
  { size: "42", Shoulder: "18", Chest: "40", "Full Length": "31 ½" },
];

const poloRows: SizeRow[] = [
  {
    size: "Chest",
    "55": '13"',
    "60": '14"',
    "65": '15"',
    "70": '17"',
    "75": '18"',
    "80": '20"',
    "85": '21"',
    "90": '22"',
    "100": '23"',
    "110": '24"',
  },
  {
    size: "Full Length",
    "55": '23"',
    "60": '24"',
    "65": '25"',
    "70": '26"',
    "75": '27"',
    "80": '28"',
    "85": '29"',
    "90": '30"',
    "100": '31½"',
    "110": '32½"',
  },
  {
    size: "Sleeve Length",
    "55": '4½"',
    "60": '5"',
    "65": '5½"',
    "70": '5½"',
    "75": '6"',
    "80": '6½"',
    "85": '6½"',
    "90": '7"',
    "100": '7½"',
    "110": '8"',
  },
];

const tshirtRows: SizeRow[] = [
  {
    size: "Chest",
    "2": '10"',
    "4": '10½"',
    "6": '11"',
    "8": '12"',
    "10": '13"',
    "12": '14"',
    "14": '15"',
    "16": '16"',
    "18": '17"',
  },
  {
    size: "Full Length",
    "2": '15"',
    "4": '16"',
    "6": '17"',
    "8": '18"',
    "10": '18½"',
    "12": '19"',
    "14": '20"',
    "16": '21"',
    "18": '22"',
  },
  {
    size: "Sleeve Length",
    "2": '4½"',
    "4": '4½"',
    "6": '5"',
    "8": '5"',
    "10": '5½"',
    "12": '5½"',
    "14": '5½"',
    "16": '6"',
    "18": '6½"',
  },
];

const shirtRows: SizeRow[] = [
  {
    size: "20",
    Shoulder: "11",
    Chest: "12",
    "F length": "19",
    "S length S/S": "5½",
    "S length L/S": "15",
  },
  {
    size: "22",
    Shoulder: "11½",
    Chest: "13",
    "F length": "20",
    "S length S/S": "6",
    "S length L/S": "16½",
  },
  {
    size: "24",
    Shoulder: "12",
    Chest: "13½",
    "F length": "20½",
    "S length S/S": "6½",
    "S length L/S": "17",
  },
  {
    size: "26",
    Shoulder: "12½",
    Chest: "15",
    "F length": "22",
    "S length S/S": "7",
    "S length L/S": "20",
  },
  {
    size: "28",
    Shoulder: "13½",
    Chest: "16½",
    "F length": "23",
    "S length S/S": "7½",
    "S length L/S": "20½",
  },
  {
    size: "30",
    Shoulder: "14",
    Chest: "18½",
    "F length": "23½",
    "S length S/S": "7½",
    "S length L/S": "22",
  },
  {
    size: "S",
    Shoulder: "14½",
    Chest: "19",
    "F length": "24½",
    "S length S/S": "7½",
    "S length L/S": "22½",
  },
  {
    size: "M",
    Shoulder: "15",
    Chest: "20",
    "F length": "26",
    "S length S/S": "8",
    "S length L/S": "23",
  },
  {
    size: "L",
    Shoulder: "15½",
    Chest: "21",
    "F length": "27",
    "S length S/S": "8",
    "S length L/S": "24",
  },
  {
    size: "XL",
    Shoulder: "16",
    Chest: "22",
    "F length": "28",
    "S length S/S": "8½",
    "S length L/S": "24½",
  },
];

const skirtRows: SizeRow[] = [
  { size: "24", Wst: "22", FL: "23" },
  { size: "26", Wst: "24", FL: "23" },
  { size: "28", Wst: "26", FL: "23" },
  { size: "30", Wst: "28", FL: "24" },
  { size: "32", Wst: "30", FL: "24" },
  { size: "34", Wst: "32", FL: "24" },
  { size: "36", Wst: "34", FL: "25" },
  { size: "38", Wst: "36", FL: "25" },
];

const tracksuitRows: SizeRow[] = [
  { size: "22", Sh: "15.5", Ch: "20.5", SL: "20", FL: "22", TW: "22", TL: "24" },
  { size: "24", Sh: "16.5", Ch: "21.5", SL: "21", FL: "24", TW: "24", TL: "26" },
  { size: "26", Sh: "17", Ch: "22.5", SL: "22", FL: "26", TW: "26", TL: "28" },
  { size: "28", Sh: "17.5", Ch: "23.5", SL: "23", FL: "28", TW: "28", TL: "30" },
  { size: "30", Sh: "18", Ch: "24.5", SL: "24", FL: "30", TW: "30", TL: "32" },
  { size: "32", Sh: "18.5", Ch: "25.5", SL: "25", FL: "32", TW: "32", TL: "34" },
  { size: "34", Sh: "19", Ch: "26.5", SL: "26", FL: "34", TW: "34", TL: "36" },
  { size: "36", Sh: "20", Ch: "27.5", SL: "27", FL: "36", TW: "36", TL: "38" },
  { size: "38", Sh: "21", Ch: "28.5", SL: "28", FL: "38", TW: "38", TL: "40" },
  { size: "40", Sh: "22", Ch: "29.5", SL: "29", FL: "40", TW: "40", TL: "42" },
  { size: "42", Sh: "23", Ch: "30.5", SL: "30", FL: "42", TW: "42", TL: "44" },
];

const fleeceRows: SizeRow[] = [
  { size: "24", Sh: "13", Ch: "26", FL: "20", SL: "21" },
  { size: "26", Sh: "14", Ch: "28", FL: "21", SL: "21.5" },
  { size: "28", Sh: "14.5", Ch: "30", FL: "22", SL: "22" },
  { size: "30", Sh: "15", Ch: "32", FL: "24", SL: "22.5" },
  { size: "32", Sh: "15.5", Ch: "34", FL: "25", SL: "23" },
  { size: "34", Sh: "16", Ch: "36", FL: "26", SL: "23.5" },
  { size: "S", Sh: "16.5", Ch: "38", FL: "27", SL: "24" },
  { size: "M", Sh: "17", Ch: "40", FL: "28", SL: "24.5" },
  { size: "L", Sh: "17.5", Ch: "42", FL: "29", SL: "25" },
  { size: "XL", Sh: "18", Ch: "44", FL: "30", SL: "25.5" },
  { size: "XXL", Sh: "18.5", Ch: "46", FL: "31", SL: "26" },
];

const trouserRows = [
  ["22", "22×22, 22×24, 22×26"],
  ["24", "24×24, 24×26, 24×28, 24×30"],
  ["26", "26×26, 26×28, 26×30, 26×32, 26×34, 26×36, 26×38"],
  ["28", "28×28, 28×30, 28×32, 28×34, 28×36, 28×38, 28×40"],
  ["30", "30×32, 30×34, 30×36, 30×38, 30×40, 30×42"],
  ["32", "32×34, 32×36, 32×38, 32×40, 32×42"],
  ["34", "34×38, 34×40, 34×42, 34×44"],
] as const;

function findProductImage(names: string[]) {
  for (const name of names) {
    for (const category of AllProductCategories.categories) {
      const product = category.products.find((item) => item.name === name);
      if (product?.image) return product.image;
    }
  }
  return undefined;
}

const garmentImages = {
  sweater: findProductImage(["Sweaters", "Crew Neck Jumpers", "V-Neck Jumpers"]),
  sleeveless: findProductImage(["Sleeveless Pullovers"]),
  polo: findProductImage(["Classic Polos", "Piqué Polos"]),
  tshirt: findProductImage(["PE T-Shirts", "Round Neck Tees"]),
  shirt: findProductImage(["Shirts"]),
  trousers: findProductImage(["Trousers"]),
  skirt: findProductImage(["Skirts (Pleated / A-Line)", "Smart Skirts"]),
  tracksuit: findProductImage(["Team Tracksuits"]),
  fleece: findProductImage(["Fleece Jackets", "Fleece Sweaters"]),
};

function SizeTable({
  columns,
  rows,
  sizeLabel = "Size",
}: {
  columns: { key: string; label: string }[];
  rows: SizeRow[];
  sizeLabel?: string;
}) {
  return (
    <div className="overflow-x-auto border border-border bg-card">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
        <thead className="bg-secondary">
          <tr>
            <th className="border-b border-border px-4 py-3 font-semibold text-primary-deep">
              {sizeLabel}
            </th>
            {columns.map((column) => (
              <th
                key={column.key}
                className="border-b border-l border-border px-4 py-3 font-semibold text-primary-deep"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.size} className={index % 2 === 1 ? "bg-secondary/35" : "bg-card"}>
              <th className="border-t border-border px-4 py-2.5 font-bold text-primary-deep">
                {row.size}
              </th>
              {columns.map((column) => (
                <td
                  key={column.key}
                  className="border-l border-t border-border px-4 py-2.5 text-foreground"
                >
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ChartSection({
  number,
  title,
  children,
  image,
}: {
  number: number;
  title: string;
  children: ReactNode;
  image?: string;
}) {
  return (
    <section className="scroll-mt-28">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-primary-deep text-sm font-bold text-primary-deep">
          {number}
        </span>
        <h3 className="text-xl font-bold text-primary-deep sm:text-2xl">{title}</h3>
      </div>
      {image ? (
        <div className="grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[380px_minmax(0,1fr)]">
          <div className="mx-auto w-full max-w-[380px] lg:mx-0">
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="h-auto w-full object-contain sm:h-[280px] sm:object-contain lg:h-[340px]"
            />
          </div>
          <div className="min-w-0">{children}</div>
        </div>
      ) : (
        children
      )}
    </section>
  );
}

function SizeGuidePage() {
  return (
    <div className="min-h-dvh bg-background" style={{ fontFamily: "var(--font-sans)" }}>
      <Header current="Size Guide" />
      <main id="main-content">
        <PageHero
          eyebrow="Garment Size Guide"
          icon={Ruler}
          image="https://res.cloudinary.com/dipkbpinx/image/upload/v1797500920/x2ygh2tyeipwexuem9pi.jpg"
          title="Find Your Perfect Fit"
          subtitle="Accurate sizing charts for every uniform category — measure once, order with confidence."
        />

        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-maroon">
                How To Measure
              </p>
              <h2
                className="mt-3 text-3xl font-bold text-primary-deep sm:text-4xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Get Accurate Measurements
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                Use a soft measuring tape and follow these steps for the most accurate fit. When
                between sizes, we recommend sizing up.
              </p>
            </div>

            <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "Chest / Bust",
                  text: "Wrap the tape measure around the fullest part of your chest, keeping it parallel to the floor. Keep one finger between the tape and your body for comfort.",
                  tip: "Measure over a light shirt for best results.",
                },
                {
                  number: "02",
                  title: "Waist",
                  text: "Measure around your natural waistline — the narrowest part of your torso, usually about 1 inch above your belly button.",
                  tip: "Don't suck in! Breathe normally.",
                },
                {
                  number: "03",
                  title: "Hips",
                  text: "Stand with feet together and measure around the fullest part of your hips and seat, about 7–9 inches below your natural waist.",
                  tip: "Keep the tape level all the way around.",
                },
                {
                  number: "04",
                  title: "Inseam",
                  text: "Measure from the crotch seam down to the bottom of the leg along the inner thigh. Best done with a pair of well-fitting trousers.",
                  tip: "Use a pair of pants you already love as reference.",
                },
                {
                  number: "05",
                  title: "Shoulder Width",
                  text: "Measure from the edge of one shoulder to the other across the back, following the natural curve of your shoulders.",
                  tip: "Have a friend help for accuracy.",
                },
                {
                  number: "06",
                  title: "Height",
                  text: "Stand straight against a wall without shoes. Mark the top of your head and measure from the floor to the mark.",
                  tip: "Height helps determine shirt length and trouser break.",
                },
              ].map((step) => (
                <article key={step.number} className="bg-card p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-maroon text-sm font-bold text-maroon">
                      {step.number}
                    </span>
                    <h3 className="text-lg font-bold text-primary-deep">{step.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{step.text}</p>
                  <p className="mt-4 border-l-2 border-maroon pl-3 text-xs font-semibold leading-5 text-primary-deep">
                    {step.tip}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-maroon">
                  How to Measure
                </p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground sm:text-base">
                  Use a soft measuring tape and measure the garment or body as shown below. Our size
                  charts are based on standard garment measurements. All measurements are in inches
                  unless otherwise stated.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                <a
                  href="/resources/size-guide.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-maroon px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark sm:w-auto"
                >
                  <ExternalLink className="h-4 w-4" /> View PDF
                </a>
                <a
                  href="/resources/size-guide.pdf"
                  download="Weaverbird-Garment-Size-Guide.pdf"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-secondary sm:w-auto"
                >
                  <ArrowDownToLine className="h-4 w-4" /> Download
                </a>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["01", "Shoulder", "Measure from one shoulder seam to the other."],
                ["02", "Chest", "Measure across the chest at the widest point."],
                ["03", "Full Length", "Measure from the highest shoulder point to the hem."],
                ["04", "Sleeve Length", "Measure from the shoulder seam to the end of the sleeve."],
                ["05", "Waist", "Measure around the waist at the natural waistline."],
                ["06", "Trouser Length", "Measure from the highest point to the desired hem."],
              ].map(([number, title, text]) => (
                <div key={number} className="flex gap-3 rounded-xl border border-border p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-maroon text-xs font-bold text-white">
                    {number}
                  </span>
                  <div>
                    <p className="font-bold text-primary-deep">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-10 flex flex-wrap gap-2">
            {[
              ["Knitwear", "#knitwear"],
              ["Polos & Shirts", "#tops"],
              ["Bottoms", "#bottoms"],
              ["Outerwear", "#outerwear"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary-deep transition hover:border-primary hover:bg-secondary"
              >
                {label}
              </a>
            ))}
          </div>

          <div id="knitwear" className="space-y-12 scroll-mt-28">
            <div className="border-b-2 border-primary-deep pb-3 text-lg font-bold uppercase tracking-wide text-primary-deep">
              Knitwear & Sweater
            </div>
            <ChartSection number={1} title="Sweater and Cardigan" image={garmentImages.sweater}>
              <SizeTable
                columns={[
                  { key: "Shoulder", label: "Shoulder" },
                  { key: "Chest", label: "Chest" },
                  { key: "Full Length", label: "Full Length" },
                  { key: "Sleeve Length", label: "Sleeve Length" },
                ]}
                rows={sweaterRows}
              />
            </ChartSection>
            <ChartSection number={2} title="Sleeveless Sweater" image={garmentImages.sleeveless}>
              <SizeTable
                columns={[
                  { key: "Shoulder", label: "Shoulder" },
                  { key: "Chest", label: "Chest" },
                  { key: "Full Length", label: "Full Length" },
                ]}
                rows={sleevelessRows}
              />
            </ChartSection>
          </div>

          <div id="tops" className="mt-16 space-y-12 scroll-mt-28">
            <div className="border-b-2 border-primary-deep pb-3 text-lg font-bold uppercase tracking-wide text-primary-deep">
              Polo Shirts, T-Shirts & Shirts
            </div>
            <ChartSection number={1} title="Polo Shirt" image={garmentImages.polo}>
              <SizeTable
                sizeLabel="Measurement"
                columns={["55", "60", "65", "70", "75", "80", "85", "90", "100", "110"].map(
                  (key) => ({ key, label: key }),
                )}
                rows={poloRows}
              />
            </ChartSection>
            <ChartSection number={2} title="T-Shirt Size Chart" image={garmentImages.tshirt}>
              <SizeTable
                sizeLabel="Measurement"
                columns={["2", "4", "6", "8", "10", "12", "14", "16", "18"].map((key) => ({
                  key,
                  label: key,
                }))}
                rows={tshirtRows}
              />
            </ChartSection>
            <ChartSection number={3} title="Shirts" image={garmentImages.shirt}>
              <SizeTable
                columns={[
                  { key: "Shoulder", label: "Shoulder" },
                  { key: "Chest", label: "Chest" },
                  { key: "F length", label: "F length" },
                  { key: "S length S/S", label: "S length S/S" },
                  { key: "S length L/S", label: "S length L/S" },
                ]}
                rows={shirtRows}
              />
            </ChartSection>
          </div>

          <div id="bottoms" className="mt-16 space-y-12 scroll-mt-28">
            <div className="border-b-2 border-primary-deep pb-3 text-lg font-bold uppercase tracking-wide text-primary-deep">
              Bottoms & Outerwear
            </div>
            <ChartSection
              number={1}
              title="Trouser / Shorts Size Chart & Available Sizes"
              image={garmentImages.trousers}
            >
              <div className="overflow-x-auto border border-border bg-card">
                <table className="w-full min-w-[520px] border-collapse text-sm">
                  <thead className="bg-secondary">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-primary-deep">Waist</th>
                      <th className="border-l border-border px-4 py-3 text-left font-semibold text-primary-deep">
                        Available Sizes
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {trouserRows.map(([waist, sizes], index) => (
                      <tr key={waist} className={index % 2 === 1 ? "bg-secondary/35" : "bg-card"}>
                        <th className="border-t border-border px-4 py-3 text-left font-bold text-primary-deep">
                          {waist}
                        </th>
                        <td className="border-l border-t border-border px-4 py-3">{sizes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ChartSection>
            <ChartSection number={2} title="Skirts" image={garmentImages.skirt}>
              <SizeTable
                columns={[
                  { key: "Wst", label: "Waist" },
                  { key: "FL", label: "Full Length" },
                ]}
                rows={skirtRows}
              />
            </ChartSection>
          </div>

          <div id="outerwear" className="mt-16 space-y-12 scroll-mt-28">
            <ChartSection number={3} title="Tracksuits" image={garmentImages.tracksuit}>
              <SizeTable
                columns={[
                  { key: "Sh", label: "Shoulder" },
                  { key: "Ch", label: "Chest" },
                  { key: "SL", label: "Sleeve" },
                  { key: "FL", label: "Full Length" },
                  { key: "TW", label: "Trouser Waist" },
                  { key: "TL", label: "Trouser Length" },
                ]}
                rows={tracksuitRows}
              />
            </ChartSection>
            <ChartSection number={4} title="Fleece Jackets" image={garmentImages.fleece}>
              <SizeTable
                columns={[
                  { key: "Sh", label: "Shoulder" },
                  { key: "Ch", label: "Chest" },
                  { key: "FL", label: "Full Length" },
                  { key: "SL", label: "Sleeve Length" },
                ]}
                rows={fleeceRows}
              />
            </ChartSection>
          </div>
        </div>
        <PageCta
          title="Ready to Place an Order?"
          text="Share your garment category, quantities and sizing requirements, and our team will help you complete your order."
          quoteFirst={true}
        />
      </main>
      <Footer />
    </div>
  );
}

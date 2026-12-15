import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Factory, FileText, Phone, ShoppingBag } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/page-hero";
import { SectionBand } from "@/components/section-band";
import { industries, type Industry } from "@/data/industries";
import { seoMeta } from "@/lib/seo";

export const Route = createFileRoute("/industries")({
  head: () =>
    seoMeta({
      title: "Industries We Serve",
      description:
        "Shop school uniforms, medical scrubs, corporate wear, industrial workwear, hospitality uniforms, security uniforms, sports kits, and more from a trusted uniform manufacturer in Kenya.",
      path: "/industries",
      image:
        "https://res.cloudinary.com/dipkbpinx/image/upload/v1783868775/weaverbird/u4iqolm38vfhoqkj47ne.jpg",
      keywords: [
        "uniform manufacturer Kenya",
        "uniform supplier Kenya",
        "custom uniforms Kenya",
        "school uniforms Kenya",
        "school uniform supplier Kenya",
        "school uniform manufacturer Kenya",
        "medical scrubs Kenya",
        "medical uniforms Kenya",
        "healthcare uniforms Kenya",
        "nurse uniforms Kenya",
        "lab coats Kenya",
        "corporate uniforms Kenya",
        "office uniforms Kenya",
        "branded corporate wear Kenya",
        "industrial workwear Kenya",
        "safety workwear Kenya",
        "overalls Kenya",
        "hospitality uniforms Kenya",
        "hotel uniforms Kenya",
        "chef uniforms Kenya",
        "restaurant uniforms Kenya",
        "security uniforms Kenya",
        "security guard uniforms Kenya",
        "agriculture workwear Kenya",
        "tourism uniforms Kenya",
        "sports uniforms Kenya",
        "sports kits Kenya",
        "team uniforms Kenya",
      ].join(", "),
    }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <div className="min-h-dvh bg-background font-sans" style={{ fontFamily: "var(--font-sans)" }}>
      <Header current="Industries" />
      <main id="main-content">
        <PageHero
          eyebrow="Uniforms for Every Sector"
          icon={Factory}
          className="bg-center"
          image="https://res.cloudinary.com/dipkbpinx/image/upload/v1783868775/weaverbird/u4iqolm38vfhoqkj47ne.jpg"
          title="Industries We Serve"
          subtitle="Purpose-made uniforms and workwear for the teams and organizations that keep Kenya moving."
        />
        <IndustriesSections />
        <ContactCta />
        <SectionBand />
      </main>
      <Footer />
    </div>
  );
}

function IndustrySection({ industry, index }: { industry: Industry; index: number }) {
  const Icon = industry.icon;
  const flip = index % 2 === 1;

  return (
    <section
      id={`industry-${industry.slug}`}
      className="group border-b border-slate-200 bg-background"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-14">
        <div className={flip ? "lg:order-2" : ""}>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-deep text-primary-foreground shadow-sm">
              <Icon className="h-5 w-5" />
            </span>
            <span>{industry.eyebrow}</span>
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-primary-deep sm:text-4xl">
            {industry.name}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {industry.description}
          </p>
          <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {industry.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-maroon/10 text-maroon">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={industry.shopPath}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary-deep px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:-translate-y-0.5 hover:bg-primary hover:shadow-lg sm:w-auto sm:justify-start"
            >
              <ShoppingBag className="h-4 w-4" />
              Shop {industry.name.split(" &")[0]} Uniforms
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/quote"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-maroon px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-deep hover:text-primary-foreground sm:w-auto sm:justify-start"
            >
              <FileText className="h-4 w-4" />
              Get a Bulk Quote
            </a>
          </div>
        </div>

        <div className={flip ? "lg:order-1" : ""}>
          <div className="relative aspect-[1.42] overflow-hidden rounded-2xl bg-primary-deep shadow-sm transition-shadow duration-300 group-hover:shadow-xl">
            <img
              src={industry.image}
              alt={`${industry.name} uniforms`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary-darker/75 via-primary-darker/10 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full bg-maroon px-4 py-2 text-xs font-bold text-primary-foreground shadow-md">
              {industry.productCount}+ Products
            </span>
            <div className="absolute bottom-5 left-5 text-primary-foreground drop-shadow-md">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/85">
                {industry.name}
              </p>
              <p className="mt-1 text-4xl font-bold">{String(index + 1).padStart(2, "0")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IndustriesSections() {
  return (
    <div id="industries">
      {industries.map((industry, index) => (
        <IndustrySection key={industry.slug} industry={industry} index={index} />
      ))}
    </div>
  );
}

export function ContactCta() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-primary-darker"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/2 h-105 w-105 -translate-y-1/2 rounded-full bg-maroon/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-105 rounded-full bg-accent-green/15 blur-[120px]"
      />
      <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
          Not Sure Where to Start?
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
          Let Our Specialists Find the Right Uniform for Your Industry
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base text-primary-foreground/70">
          Every industry has its own requirements — fabric standards, safety rules, dress codes and
          branding. Tell us what yours are and we will put a specification and a price in front of
          you.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="tel:+254722264464"
            className="inline-flex items-center gap-2 rounded-md bg-maroon px-8 py-4 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:-translate-y-0.5 hover:bg-maroon-dark hover:shadow-xl"
          >
            <Phone className="h-4 w-4" />
            Call Us: +254 722 264 464
          </a>
          <a
            href="/products"
            className="inline-flex items-center gap-2 rounded-md border border-white/20 px-8 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:border-accent-green hover:text-accent-green-soft"
          >
            Browse Uniforms
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

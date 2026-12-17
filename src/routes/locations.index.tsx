import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Phone, Truck } from "lucide-react";
import { locations, type LocationCard } from "@/data/locations";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/page-hero";
import { seoMeta } from "@/lib/seo";

export const Route = createFileRoute("/locations/")({
  head: () => {
    const locationKeywords = locations.flatMap((location) => [
      `Weaverbird ${location.name}`,
      `Weaverbird uniforms ${location.name}`,
      `uniforms in ${location.name}`,
      `uniform shop ${location.name}`,
    ]);

    return seoMeta({
      title: "Uniforms Delivered Nationwide",
      description:
        "Find Weaverbird uniforms in Nairobi, Kiambu, Thika, Mombasa, Kisumu and cities across Kenya. We deliver medical scrubs, school uniforms, corporate wear and workwear nationwide.",
      path: "/locations",
      keywords: [
        ...locationKeywords,
        "school uniforms Kenya",
        "medical scrubs Kenya",
        "corporate uniforms Kenya",
        "workwear Kenya",
        "uniform delivery Kenya",
      ].join(", "),
    });
  },
  component: LocationsPage,
});

function LocationCard({ location }: { location: LocationCard }) {
  return (
    <a
      href={`/locations/${location.slug}`}
      className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-lg"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={location.imageUrl}
          alt={`${location.name} uniforms delivery area`}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-linear-to-t from-primary/60 to-transparent" />
        <div className="absolute bottom-3 left-4">
          <h3 className="text-xl font-black text-white">{location.name}</h3>
          <p className="text-white/80 text-xs">{location.distance}</p>
        </div>
      </div>
      <div className="p-5">
        <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {location.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {location.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-primary/5 px-2.5 py-1 text-[10px] font-semibold text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-maroon transition-all group-hover:gap-2">
          View {location.name} Uniforms
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </a>
  );
}

export default function LocationsPage() {
  return (
    <div className="min-h-dvh bg-background font-sans" style={{ fontFamily: "var(--font-sans)" }}>
      <Header current="Locations" />
      <main id="main-content">
        {/* Hero */}
        <PageHero
          eyebrow="Nationwide Delivery"
          icon={Truck}
          className="bg-top-left"
          image="https://res.cloudinary.com/dipkbpinx/image/upload/v1791188243/weaverbird/sj4tru2ok2xrnrajc7lo.jpg"
          title="Uniforms Near You in Kenya"
          subtitle=" Weaverbird delivers premium medical scrubs, school uniforms, corporate wear, and
              industrial workwear to every major town in Kenya. Find your city below."
        />

        {/* Locations grid */}
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-maroon">
                Service Areas
              </p>
              <h2 className="mb-3 text-3xl font-black text-primary md:text-4xl">
                Find Uniforms in Your City
              </h2>
              <p className="mx-auto max-w-xl text-sm text-muted-foreground">
                We supply uniforms to hospitals, schools, corporates, hotels, factories, and
                security firms in these key locations.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {locations.map((location) => (
                <LocationCard key={location.slug} location={location} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative isolate overflow-hidden bg-primary px-6 py-16">
          {/* Subtle geometric pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
            style={{
              backgroundImage: `
        linear-gradient(45deg, transparent 48%, white 49%, white 51%, transparent 52%),
        linear-gradient(-45deg, transparent 48%, white 49%, white 51%, transparent 52%)
      `,
              backgroundSize: "36px 36px",
            }}
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-2xl font-black text-white md:text-3xl">
              Don&apos;t See Your City?
            </h2>

            <p className="mb-8 text-sm leading-relaxed text-white/70">
              We deliver nationwide to all 47 counties in Kenya. Whether you&apos;re in a major city
              or a smaller town, we can supply your uniforms with reliable shipping and tracking.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="tel:+254722264464"
                className="cursor-pointer whitespace-nowrap rounded-md bg-maroon px-8 py-3.5 text-sm font-bold text-white transition-colors hover:bg-accent-red/90"
              >
                <Phone className="mr-2 inline h-4 w-4" />
                Call Us: +254 722 264 464
              </a>

              <a
                href="products/school-uniforms"
                className="cursor-pointer whitespace-nowrap rounded-md border-2 border-white/30 px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-white hover:text-primary"
              >
                Shop All Uniforms
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

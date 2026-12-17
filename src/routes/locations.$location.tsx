import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronRight, MapPin, Phone } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { locations, type LocationCard } from "@/data/locations";
import { locationDetails } from "@/data/location-details";
import { industries } from "@/data/uniform-categories";
import { seoMeta } from "@/lib/seo";

export const Route = createFileRoute("/locations/$location")({
  loader: ({ params }) => {
    const location = locations.find((item) => item.slug === params.location);
    if (!location) throw notFound();

    return { location };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Location not found" }, { name: "robots", content: "noindex" }] };
    }

    const { location } = loaderData;
    return seoMeta({
      title: `Weaverbird Uniforms in ${location.name}`,
      description: `Shop medical scrubs, school uniforms, corporate wear, and workwear in ${location.name}, Kenya. Weaverbird delivers to ${location.name} and nearby areas.`,
      path: `/locations/${location.slug}`,
      image: location.imageUrl,
      keywords: [
        `Weaverbird ${location.name}`,
        `Weaverbird uniforms ${location.name}`,
        `uniforms in ${location.name}`,
        `uniforms in ${location.name} Kenya`,
        `school uniforms ${location.name}`,
        `uniform shop ${location.name}`,
        `buy uniforms ${location.name}`,
        ...location.tags.map((tag) => `${tag.toLowerCase()} uniforms in ${location.name}`),
        `uniform delivery ${location.name} Kenya`,
      ].join(", "),
    });
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { location } = Route.useLoaderData();

  return (
    <div className="min-h-dvh bg-background font-sans" style={{ fontFamily: "var(--font-sans)" }}>
      <Header current="Locations" />
      <LocationDetailPage location={location} />
      <Footer />
    </div>
  );
}

function IndustryCard({ townName }: { townName: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {industries.map((industry) => (
        <Link
          key={industry.slug}
          to="/products/$category"
          params={{ category: industry.shopPath.slice("/products/".length) }}
          className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg"
        >
          <h3 className="mb-2 text-lg font-bold text-primary">{industry.name}</h3>
          <p className="mb-4 text-sm leading-relaxed text-foreground">{industry.description}</p>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-maroon transition-all group-hover:gap-2">
            Shop {industry.name.split(" ")[0]} Uniforms in {townName}
            <ArrowRight className="w-4 h-4" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function LocationDetailPage({ location }: { location: LocationCard }) {
  const details = locationDetails[location.slug] ?? { areas: [], highlights: [] };

  return (
    <main className="min-h-screen bg-background">
      <nav aria-label="Breadcrumb" className="px-6 py-4">
        <ol className="mx-auto flex max-w-7xl items-center gap-2 text-sm">
          <li>
            <Link to="/" className="text-primary transition-colors hover:text-maroon">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-4 w-4 text-primary" />
          </li>
          <li>
            <Link to="/locations" className="text-primary transition-colors hover:text-maroon">
              Locations
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-4 w-4 text-primary" />
          </li>
          <li aria-current="page" className="font-medium text-foreground">
            {location.name}
          </li>
        </ol>
      </nav>
      {/* Hero */}
      <section className="relative h-90 md:h-110 flex items-center justify-center overflow-hidden">
        <img
          src={location.imageUrl}
          alt={`${location.name} uniforms delivery area`}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-linear-to-b from-primary-darker/65 via-primary-darker/55 to-primary-darker/70" />
        <div className="relative z-10 text-center px-6 max-w-3xl flex flex-col items-center">
          <p className="mb-3 inline-block rounded-md bg-card/95 px-4 py-1 text-xs font-bold uppercase tracking-[0.25em] text-maroon">
            {location.distance}
          </p>
          <h1 className="text-white font-black text-3xl md:text-5xl leading-tight mb-4">
            Buy Uniforms in {location.name}
          </h1>
          <p className="mb-8 text-base leading-relaxed text-primary-foreground md:text-lg">
            Premium medical scrubs, school uniforms, corporate wear, and industrial workwear
            delivered to {location.name} and surrounding areas.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/branches"
              className="cursor-pointer rounded-md bg-maroon px-6 py-3 text-sm font-bold text-white transition-colors hover:opacity-90"
            >
              <MapPin className="w-4 h-4 mr-2 inline" />
              Find a Branch Near You
            </Link>
            <Link
              to="/quote"
              className="hidden sm:block cursor-pointer rounded-md border-2 border-primary-foreground/30 px-6 py-3 text-sm font-bold text-primary-foreground transition-all hover:bg-primary-foreground hover:text-primary"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-14 md:py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-center text-base leading-relaxed text-foreground md:text-lg">
            {location.description}
          </p>
        </div>
      </section>

      {/* Industry grid */}
      <section className="pb-16 md:pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-maroon">
              What We Supply
            </p>
            <h2 className="mb-3 text-3xl font-black text-primary md:text-4xl">
              Uniforms for {location.name} Industries
            </h2>
            <p className="mx-auto max-w-xl text-sm text-foreground">
              Specialized uniform solutions for every professional sector in the {location.name}{" "}
              region.
            </p>
          </div>
          <IndustryCard townName={location.name} />
        </div>
      </section>

      {/* Delivery areas + highlights */}
      <section className="pb-16 md:pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="h-5 w-5 text-maroon" />
              <h2 className="text-2xl font-black text-primary">
                We Also Deliver to These {location.name} Areas
              </h2>
            </div>
            <p className="mb-6 text-sm text-foreground">
              Our delivery network covers all neighborhoods and suburbs around {location.name}.
            </p>
            <div className="flex flex-wrap gap-2">
              {details.areas.map((area) => (
                <span
                  key={area}
                  className="rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-primary p-8">
            <h2 className="mb-6 text-2xl font-black text-primary-foreground">
              Why {location.name} Chooses Weaverbird
            </h2>
            <ul className="space-y-4">
              {details.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                  <span className="text-sm leading-relaxed text-primary-foreground">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Map */}
      {location.mapEmbed && (
        <section id="branch-map" className="pb-16 md:pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            {location.address && (
              <div className="flex items-center justify-center gap-2 mb-6 text-center">
                <MapPin className="h-4 w-4 text-maroon" />
                <p className="text-sm font-semibold text-primary">{location.address}</p>
              </div>
            )}
            <div className="h-80 overflow-hidden rounded-2xl border border-border md:h-[400px]">
              <iframe
                src={location.mapEmbed}
                title={`${location.name} map`}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section
        className="relative w-full overflow-hidden p-8 text-center text-white lg:p-12"
        style={{
          backgroundImage: `
          linear-gradient(
            135deg,
            oklch(0.13 0.05 155 / 0.55),
            oklch(0.10 0.06 155 / 0.70)
          ),
          url('https://res.cloudinary.com/dipkbpinx/image/upload/v1788344567/edqz76gblvoq3uksx78n.jpg')
        `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-2xl font-black text-primary-foreground md:text-3xl">
            Ready to Order Uniforms in {location.name}?
          </h2>

          <p className="mb-8 text-sm leading-relaxed text-white">
            Get a free quote for bulk orders, browse our online store, or call us directly for
            personalized service.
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
              href="/quote"
              className="cursor-pointer whitespace-nowrap rounded-md border-2 border-white/30 px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-white hover:text-primary"
            >
              Get A Quote
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Headset,
  Navigation,
  Factory,
  Store,
  ArrowRight,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/page-hero";
import {
  FacebookCircleLogo,
  InstagramIcon,
  TwitterXIcon,
  TiktokColorLogo,
  WhatsappLogo,
} from "@/assets/icons";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Weaver Bird Kenya" },
      {
        name: "description",
        content:
          "Get in touch with Weaverbird Kenya. Call, email or visit our factory in Thika. Find a store near you across our 12 nationwide branches.",
      },
      {
        name: "keywords",
        content:
          "contact Weaverbird Kenya, uniform supplier contact, garment manufacturer phone number Kenya, uniform factory Thika contact, order uniforms Kenya, uniform WhatsApp Kenya",
      },
      { property: "og:title", content: "Contact Weaverbird Kenya" },
      {
        property: "og:description",
        content:
          "Reach our team by phone, email or WhatsApp. Visit our Thika factory or find your nearest branch.",
      },
      { property: "og:url", content: "https://weaverbirdkenya.com/contact" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:image",
        content:
          "https://res.cloudinary.com/dipkbpinx/image/upload/w_1200,h_630,c_fill,q_auto,f_jpg/v1788943972/weaverbird/mnpf4rlrru8sz3vzy6xl.jpg",
      },
      {
        name: "twitter:image",
        content:
          "https://res.cloudinary.com/dipkbpinx/image/upload/w_1200,h_630,c_fill,q_auto,f_jpg/v1788943972/weaverbird/mnpf4rlrru8sz3vzy6xl.jpg",
      },
    ],
    links: [{ rel: "canonical", href: "https://weaverbirdkenya.com/contact" }],
  }),
  component: ContactPage,
});

const FACTORY_MAP = "https://maps.app.goo.gl/ZDgsjr48u5BqzZHv6";

function ContactPage() {
  return (
    <div className="min-h-dvh bg-background font-sans" style={{ fontFamily: "var(--font-sans)" }}>
      <Header current="Contact" />
      <main id="main-content">
        <PageHero
          eyebrow="Get in Touch"
          icon={Headset}
          className="bg-left-bottom"
          image="https://res.cloudinary.com/dipkbpinx/image/upload/v1791978016/weaverbird/Client%20Logos/risllw1zhokbzdzoh7vt.jpg"
          title={
            <>
              Contact <span style={{ color: "oklch(0.78 0.18 145)" }}>Weaverbird</span>
            </>
          }
          subtitle="Reach our team by phone, email or WhatsApp — or drop by our Thika factory. We reply within one working day."
        />
        <div className="mx-auto max-w-7xl space-y-12 px-6 py-12 lg:py-16">
          <ContactMethods />
          <SocialSection />
          <FactorySection />
          <LocationMap />
          <FindStoreCta />
        </div>
      </main>
      <Footer />
    </div>
  );
}

type Method = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  value: string;
  detail: string;
  href: string;
  cta: string;
};

function ContactMethods() {
  const methods: Method[] = [
    {
      icon: Phone,
      title: "Call the office",
      value: "+254 722 264 464",
      detail: "Mobile, Mon – Sat, 8am – 5pm EAT",
      href: "tel:+254722264464",
      cta: "Call now",
    },
    {
      icon: WhatsappLogo,
      title: "WhatsApp / Mobile",
      value: "+254 722 264 464",
      detail: "Fastest for quotes and order updates",
      href: "https://wa.me/254722264464",
      cta: "Open WhatsApp",
    },
    {
      icon: Mail,
      title: "Email us",
      value: "info@weaverbirdkenya.com",
      detail: "For quotes, tenders and partnerships",
      href: "mailto:info@weaverbirdkenya.com",
      cta: "Send email",
    },
  ];
  return (
    <section>
      <SectionHeader
        eyebrow="— Contact methods"
        title="How would you like to reach us?"
        subtitle="Pick the channel that suits you — our team responds during business hours."
      />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {methods.map((m) => (
          <a
            key={m.title}
            href={m.href}
            aria-label={`${m.cta} for ${m.title}`}
            target={m.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer noopener"
            className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <span
              className="grid h-10 w-10 place-items-center rounded-full bg-black text-white"
              style={{ boxShadow: "var(--shadow-red)" }}
            >
              <m.icon className="h-6 w-6" />
            </span>
            <h3
              className="mt-5 text-lg font-bold text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {m.title}
            </h3>
            <p className="mt-1 text-sm font-semibold text-foreground">{m.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{m.detail}</p>
            <span
              className="mt-6 inline-flex items-center gap-1 text-sm font-semibold transition group-hover:gap-2"
              style={{ color: "var(--color-maroon)" }}
            >
              {m.cta} <ArrowRight className="h-4 w-4" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function SocialSection() {
  const socials = [
    {
      icon: FacebookCircleLogo,
      label: "Facebook",
      handle: "@WeaverbirdKenya",
      href: "https://facebook.com/weaverbirdgarmentsltd",
    },
    {
      icon: InstagramIcon,
      label: "Instagram",
      handle: "@weaverbirdkenya",
      href: "https://instagram.com/weaverbirdkenya",
    },

    {
      icon: TiktokColorLogo,
      label: "TikTok",
      handle: "@weaverbirdkenya",
      href: "https://www.tiktok.com/@weaverbirdkenya",
    },
    {
      icon: TwitterXIcon,
      label: "Twitter/X",
      handle: "@Weaverbirdkenya",
      href: "https://x.com/weaverbirdkenya",
    },
  ];
  return (
    <section>
      <SectionHeader
        eyebrow="Social media"
        title="Follow us online"
        subtitle="Latest catalogues, factory tours and behind-the-scenes work."
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={`${s.label} profile for Weaverbird Kenya`}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full">
              <s.icon />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-bold text-foreground">{s.label}</div>
              <div className="truncate text-xs text-muted-foreground">{s.handle}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function FactorySection() {
  return (
    <section>
      <SectionHeader
        eyebrow="— Visit us"
        title="Factory & Headquarters"
        subtitle="Come and see how we design, cut, stitch and brand every garment."
      />
      <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden min-h-[280px]">
            <img
              src="https://res.cloudinary.com/dipkbpinx/image/upload/v1788342376/weaverbird/oxt8bi13anjhlumag5gl.jpg"
              alt="Weaverbird factory and headquarters in Thika"
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="p-6 lg:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-maroon">
                <Factory className="h-5 w-5 text-white" />
              </span>
              <div>
                <h3
                  className="text-xl font-bold text-foreground"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Weaverbird Thika Factory
                </h3>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Headquarters & Production
                </div>
              </div>
            </div>
            <ul className="mt-6 space-y-4 text-sm text-foreground">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-maroon" />
                <span>
                  Off Thika-Garissa Highway, along Kianjau – Athena Rd, near Broadway Sec. School,
                  Thika, Kenya.
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="h-5 w-5 shrink-0 text-maroon" />
                <div className="flex flex-col">
                  <span>Mon – Sun: 8:00 am – 8:00 pm</span>
                  <span className="text-xs text-muted-foreground">Our Retail Outlets are open every day</span>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-maroon" />
                <a
                  href="mailto:sales@weaverbirdkenya.com"
                  aria-label="Email Weaverbird sales team"
                  className="hover:underline"
                >
                  sales@weaverbirdkenya.com
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-maroon" />
                <a
                  href="tel:+254722264464"
                  aria-label="Call Weaverbird toll-free line +254 722 264 464"
                  className="hover:underline"
                >
                  +254 722 264 464
                </a>
              </li>
            </ul>
            <div className="mt-8 flex  gap-3">
              <a
                href={FACTORY_MAP}
                aria-label="Get directions to the Weaverbird Thika factory"
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg active:scale-95 bg-maroon"
                style={{ boxShadow: "var(--shadow-red)" }}
              >
                <Navigation className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                Get Directions
              </a>
              <a
                href="tel:02022051487"
                title="Book a visit appointment at the Weaverbird factory in Thika"
                aria-label="Book a visit appointment at the Weaverbird factory in Thika"
                className="hidden md:inline-flex items-center gap-2 whitespace-nowrap rounded-md px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg active:scale-95"
                style={{
                  background: "var(--primary)",
                  boxShadow: "var(--shadow-green)",
                }}
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>
                  Book a Visit
                  <span className="hidden lg:inline"> Appointment</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LocationMap() {
  return (
    <section aria-labelledby="location-map-heading">
      {/* Section heading */}
      <div className="mb-8">
        <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#7d0010]">
          <span className="h-px w-3 bg-[#7d0010]" />
          Find Us
        </p>

        <h2
          id="location-map-heading"
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Our Location
        </h2>

        <p className="mt-3 text-muted-foreground">
          Find Weaverbird Garments headquarters and factory in Thika, Kenya.
        </p>
      </div>

      {/* Map */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d107341.50271069305!2d37.02751142272563!3d-1.0853788378986349!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f4f006f636a91%3A0xe41e13372a8459a0!2sWeaver%20Bird%20Garments%20Ltd%2C%20Headquarters!5e0!3m2!1sen!2ske!4v1791280633667!5m2!1sen!2ske"
          title="Weaver Bird Garments Ltd Headquarters"
          className="block h-[360px] md:h-[400px] w-full border-0 sm:h-[420px] lg:h-[480px]"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>
  );
}

function FindStoreCta() {
  return (
    <section
      className="overflow-hidden rounded-2xl p-8 text-center text-white lg:p-12"
      style={{ background: "var(--gradient-hero, var(--primary-darker))" }}
    >
      <span
        className="mx-auto grid h-12 w-12 bg-maroon place-items-center rounded-full"
        style={{ boxShadow: "var(--shadow-red)" }}
      >
        <Store className="h-8 w-8 text-white" />
      </span>
      <h2
        className="mt-5 text-2xl font-bold sm:text-3xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Prefer to visit in person?
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
        We have 14 retail branches across Kenya. Find the shop closest to you and drop by anytime.
      </p>
      <Link
        to="/branches"
        className="group mt-6 inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg active:scale-95 bg-maroon"
        style={{ boxShadow: "var(--shadow-red)" }}
      >
        Find a store near you
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      <div className="text-xs font-semibold uppercase tracking-widest text-maroon">{eyebrow}</div>
      <h2
        className="mt-2 text-3xl font-bold text-foreground sm:text-4xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

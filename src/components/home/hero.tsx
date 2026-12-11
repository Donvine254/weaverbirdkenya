import { ChevronRight, Landmark, Truck, Store, ArrowRight, CircleStar, Shirt } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { products } from "@/assets/uniforms";
/* ----------------- Hero ----------------- */
export function Hero() {
  const tiles = products
    .filter((product) => ["school", "corporate", "security", "sports"].includes(product.id))
    .map(({ title, img, icon }) => ({
      label: title,
      img,
      icon,
    }));
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <img
        src="https://res.cloudinary.com/dipkbpinx/image/upload/q_auto,f_auto,w_1400,c_fill/v1783869677/weaverbird/nmszxatomphtat2xspfs.jpg"
        alt=""
        aria-hidden
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={1400}
        height={900}
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.13 0.05 155 / 0.92) 0%, oklch(0.13 0.05 155 / 0.5) 100%)",
        }}
      />
      <div className="relative grid items-center gap-12 px-6 py-14 sm:py-18 lg:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]  lg:py-24 xl:grid-cols-[minmax(520px,0.85fr)_minmax(0,1.15fr)]  2xl:grid-cols-[minmax(600px,0.8fr)_minmax(0,1.2fr)] 2xl:py-32">
        <div className="text-white">
          <h1
            className="text-3xl font-extrabold leading-tight sm:text-5xl  2xl:text-7xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Kenya's Leading
            <br />
            <span style={{ color: "oklch(0.78 0.18 145)" }}>Uniform &amp; Apparel</span>
            <br />
            Manufacturer
          </h1>
          <p className="mt-4 max-w-2xl text-xs sm:text-base leading-relaxed text-white/75 2xl:max-w-2xl 2xl:text-sm">
            Weaverbird Garments Manufacturers Ltd is a Kenyan uniform manufacturing company
            specializing in school uniforms, corporate wear, security uniforms, sportswear and
            hospitality apparel. We manufacture quality garments at competitive factory prices and
            supply businesses, schools and institutions across Kenya.
          </p>
          <ul className="mt-4 grid max-w-xl grid-cols-2 gap-x-8 gap-y-3 text-xs text-white/85 sm:text-sm 2xl:max-w-2xl 2xl:text-base">
            {[
              { i: Landmark, t: "Established in 1996" },
              { i: Store, t: "14 Retail Locations" },
              { i: Truck, t: "Nationwide Delivery" },
              { i: CircleStar, t: "Unbeatable Quality" },
            ].map(({ i: Icon, t }) => (
              <li key={t} className="flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0" style={{ color: "oklch(0.78 0.18 145)" }} />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/quote"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg active:scale-95 sm:w-auto bg-maroon"
              style={{
                boxShadow: "var(--shadow-red)",
              }}
            >
              Request a Quote
              <ChevronRight className="h-5 w-5 transition-transform duration-300 group-hover:animate-[moveLeft_1s_ease-in-out_infinite]" />
            </Link>

            <Link
              to="/products"
              className="inline-flex w-full items-center justify-center gap-2 group rounded-md border border-white/30 px-3 py-3 text-sm font-semibold text-white transition-all hover:border-white/50 hover:bg-maroon active:scale-95 sm:w-auto sm:px-6"
            >
              <Shirt className="h-5 w-5" />
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {tiles.map(({ label, img, icon: Icon }) => (
            <div
              key={label}
              className="group relative aspect-[5/4] overflow-hidden rounded-md animate-scale-in"
            >
              <img
                src={img}
                alt={label}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width={512}
                height={400}
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <div className="grid h-6 w-6  place-items-center rounded-full bg-green-950 ring ring-white/80">
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-white">{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { industries } from "@/data/industries";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Users, ChartNoAxesColumnIncreasing } from "lucide-react";

/* ----------------- Industries ----------------- */
export function Industries() {
  return (
    <section id="industries" className="pt-10 sm:pt-14">
      <div className="px-4 sm:px-6">
        <div className="max-w-3xl">
          <div className="mb-3 flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-maroon">
            <span className="h-px w-8 bg-maroon" />
            One Partner. Every Brand
          </div>

          <h2
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Industries We Serve
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-gray-500 sm:text-base">
            Quality uniforms and workwear trusted by organizations across Kenya in every major
            sector.
          </p>
        </div>

        {/* ---------------- Mobile ---------------- */}
        <div className="mt-7 space-y-2.5 sm:hidden">
          {industries.map(({ slug, icon: Icon, name, eyebrow, image, shopPath }) => (
            <Link
              key={slug}
              to={shopPath}
              aria-label={`Explore ${name}`}
              className="group flex items-center overflow-hidden rounded-xl border border-black/[0.06] bg-white shadow-sm transition hover:shadow-md"
            >
              {/* Image */}
              <div className="h-[76px] w-[92px] shrink-0 overflow-hidden">
                <img
                  src={image}
                  alt={name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-maroon text-white">
                  <Icon size={16} strokeWidth={1.8} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-foreground">{name}</h3>

                  <p className="mt-0.5 truncate text-[11px] text-gray-500">{eyebrow}</p>
                </div>

                <ArrowRight
                  size={16}
                  className="shrink-0 cursor-pointer text-gray-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-maroon"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* ---------------- Tablet / Desktop ---------------- */}
        <div className="mt-8 hidden auto-rows-[135px] grid-cols-2 gap-3 sm:grid sm:gap-4 md:auto-rows-[150px] md:grid-cols-4 lg:auto-rows-[165px]">
          {industries.map(({ slug, icon: Icon, name, eyebrow, description, image, shopPath }) => {
            const isFeatured = slug === "medical" || slug === "school";

            return (
              <Link
                key={slug}
                to={shopPath}
                aria-label={`Explore ${name}`}
                className={`group relative overflow-hidden rounded-2xl bg-gray-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  isFeatured ? "col-span-2 row-span-2" : ""
                }`}
              >
                <img
                  src={image}
                  alt={name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />

                <div
                  className={`absolute inset-0 bg-gradient-to-t ${
                    isFeatured
                      ? "from-black/90 via-black/30 to-black/5"
                      : "from-black/85 via-black/20 to-transparent"
                  }`}
                />

                {isFeatured && (
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-maroon shadow-sm">
                    Featured
                  </span>
                )}

                <div
                  className={`absolute right-3 top-3 flex items-center justify-center rounded-full bg-maroon text-white shadow-lg ring-1 ring-white/20 ${
                    isFeatured ? "h-11 w-11 sm:right-4 sm:top-4" : "h-9 w-9"
                  }`}
                >
                  <Icon size={isFeatured ? 20 : 16} strokeWidth={1.8} />
                </div>

                <div
                  className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 ${
                    isFeatured ? "p-5 sm:p-6" : "p-3 sm:p-4"
                  }`}
                >
                  <div className="min-w-0">
                    {isFeatured ? (
                      <>
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75 sm:text-xs">
                          {eyebrow}
                        </p>
                        <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl lg:text-3xl">
                          {name}
                        </h3>
                        <p className="mt-2 line-clamp-2 max-w-xl text-xs leading-relaxed text-white/80 sm:text-sm">
                          {description}
                        </p>
                      </>
                    ) : (
                      <>
                        <h3 className="line-clamp-2 text-sm font-bold leading-tight text-white md:text-base">
                          {name}
                        </h3>
                        <p className="mt-1 line-clamp-1 text-[11px] text-white/75 lg:text-xs">
                          {eyebrow}
                        </p>
                      </>
                    )}
                  </div>

                  <div
                    className={`flex shrink-0 items-center justify-center rounded-full bg-white text-foreground shadow-sm transition-all duration-300 group-hover:bg-maroon group-hover:text-white ${
                      isFeatured ? "h-10 w-10" : "h-8 w-8"
                    }`}
                  >
                    <ArrowRight
                      size={isFeatured ? 18 : 15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ---------------- Trust strip ---------------- */}
        <div className="mt-5 hidden rounded-2xl bg-maroon/[0.045] px-6 py-5 sm:grid sm:grid-cols-3 lg:px-10">
          <div className="flex items-center gap-4 border-r border-maroon/15 pr-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center text-maroon">
              <Users size={25} strokeWidth={1.7} />
            </div>

            <div>
              <p className="text-sm font-bold text-foreground">Trusted by Organizations</p>
              <p className="mt-0.5 text-xs text-gray-500">Across Africa</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-r border-maroon/15 px-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center text-maroon">
              <ShieldCheck size={25} strokeWidth={1.7} />
            </div>

            <div>
              <p className="text-sm font-bold text-foreground">Quality & Reliability</p>
              <p className="mt-0.5 text-xs text-gray-500">Uniforms you can depend on</p>
            </div>
          </div>

          <div className="flex items-center gap-4 pl-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center text-maroon">
              <ChartNoAxesColumnIncreasing size={25} strokeWidth={1.7} />
            </div>

            <div>
              <p className="text-sm font-bold text-foreground">Solutions for Every Sector</p>
              <p className="mt-0.5 text-xs text-gray-500">From schools to industry</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

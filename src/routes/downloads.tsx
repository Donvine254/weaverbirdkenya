import { createFileRoute } from "@tanstack/react-router";
import { Eye, FolderDown, ArrowDownToLine, ExternalLink } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/page-hero";
import { PageCta } from "@/components/page-cta";
import { RESOURCES, type Resource } from "@/data/downloads";
import { seoMeta } from "@/lib/seo";

export const Route = createFileRoute("/downloads")({
  head: () =>
    seoMeta({
      title: "Downloads & Resources",
      description:
        "Access Weaverbird product information, sizing resources, company documents, policies, and garment care guides.",
      path: "/downloads",
      keywords:
        "Weaverbird downloads, uniform size guide Kenya, garment care guide, Weaverbird catalog, uniform product information, company documents, uniform resources Kenya",
    }),
  component: DownloadsPage,
});

function DownloadsPage() {
  return (
    <div className="min-h-dvh bg-background" style={{ fontFamily: "var(--font-sans)" }}>
      <Header current="Downloads" />
      <main id="main-content">
        <PageHero
          eyebrow="Resources"
          icon={FolderDown}
          image="https://res.cloudinary.com/dipkbpinx/image/upload/v1791188243/weaverbird/sj4tru2ok2xrnrajc7lo.jpg"
          title="Downloads & Resources"
          subtitle="Access Weaverbird product information, sizing resources, company documents, policies, and garment care guides."
        />
        <section className="mx-auto max-w-7xl px-6 py-16">
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-12">
            {RESOURCES.map((r) => (
              <ResourceCard key={r.id} r={r} />
            ))}
          </ul>
        </section>
        <PageCta
          title="Need More Information?"
          text="Can't find the information you need? Contact our team for product specifications, quotations or custom manufacturing requirements."
          quoteFirst={false}
        />
      </main>
      <Footer />
    </div>
  );
}

function ResourceCard({ r }: { r: Resource }) {
  const Icon = r.icon;
  const available = !!(r.file || r.href);

  const btn =
    "inline-flex items-center justify-center sm:justify-start gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.98]";

  return (
    <li
      className="flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6"
        style={{
          background: "var(--gradient-hero)",
        }}
      >
        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-wider text-white/60">
            {r.eyebrow}
          </p>

          <h2 className="mt-1 text-base font-bold leading-snug text-white sm:text-lg">{r.title}</h2>
        </div>

        <span className="shrink-0">
          <Icon className="h-7 w-7" style={{ color: "var(--color-gold)" }} strokeWidth={1.8} />
        </span>
      </div>

      {/* Card content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-muted-foreground">{r.description}</p>
        {/* Status */}
        {r.status && (
          <div className="mt-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-green-600/20 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-700 dark:text-green-400">
              <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
              {r.status}
            </span>
          </div>
        )}
        {/* Certificate details */}
        {r.details && r.details.length > 0 && (
          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4">
            {r.details.map((detail) => {
              const fullWidth = [
                "COMPANY NAME",
                "REGISTERED ADDRESS",
                "TAXPAYER NAME",
                "ADDRESS",
              ].includes(detail.label.toUpperCase());

              return (
                <div
                  key={detail.label}
                  className={`min-w-0 ${fullWidth ? "col-span-2" : "col-span-1"}`}
                >
                  <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                    {detail.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold text-foreground">
                    {detail.value}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto pt-6">
          {r.file ? (
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 md:gap-4">
              <a
                href={r.file}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} w-full sm:w-fit bg-maroon text-white hover:bg-maroon-dark`}
              >
                <Eye className="h-4 w-4" />
                View {r.fileType === "ZIP" ? "Assets" : "Document"}
              </a>

              <a
                href={r.file}
                download={r.downloadName}
                className={`${btn} w-full sm:w-fit border border-border bg-card text-foreground hover:bg-secondary`}
              >
                <ArrowDownToLine className="h-4 w-4" />
                Download {r.fileType === "ZIP" ? "ZIP" : "PDF"}
              </a>
            </div>
          ) : r.href ? (
            <a href={r.href} className={`${btn} w-fit bg-maroon text-white hover:bg-maroon-dark`}>
              <ExternalLink className="h-4 w-4" />
              {r.button}
            </a>
          ) : (
            <button
              type="button"
              disabled
              className={`${btn} w-fit cursor-not-allowed bg-secondary text-muted-foreground`}
            >
              Coming Soon
            </button>
          )}

          {r.fallback && !available && (
            <a
              href={r.fallback.href}
              className="mt-3 block text-sm font-semibold text-primary hover:underline"
            >
              {r.fallback.label} →
            </a>
          )}
          {/* RELATED LINKS */}
          <div className="mt-4">
            {r.related && (
              <a
                href={r.related.href}
                className="text-start font-bold text-maroon text-sm cursor-pointer"
              >
                {r.related.label} →
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

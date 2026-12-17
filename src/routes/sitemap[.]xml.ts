import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { ARTICLE_POSTS } from "@/data/blog";
import { locations } from "@/data/locations";
import { AllProductCategories } from "@/data/products";

const BASE_URL = "https://weaverbirdkenya.com";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          { path: "/services", changefreq: "monthly", priority: "0.9" },
          { path: "/industries", changefreq: "monthly", priority: "0.9" },
          { path: "/products", changefreq: "monthly", priority: "0.9" },
          { path: "/branches", changefreq: "monthly", priority: "0.8" },
          { path: "/locations", changefreq: "monthly", priority: "0.8" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
          { path: "/quote", changefreq: "monthly", priority: "0.9" },
          { path: "/blog/uniform-care", changefreq: "yearly", priority: "0.6" },
          { path: "/blog", changefreq: "weekly", priority: "0.7" },
          { path: "/downloads", changefreq: "monthly", priority: "0.7" },
          { path: "/faq", changefreq: "monthly", priority: "0.7" },
          { path: "/size-guide", changefreq: "monthly", priority: "0.7" },
          { path: "/policies", changefreq: "monthly", priority: "0.5" },
          { path: "/policies/terms-of-use", changefreq: "yearly", priority: "0.3" },
          { path: "/policies/privacy-policy", changefreq: "yearly", priority: "0.3" },
          { path: "/policies/cookies-policy", changefreq: "yearly", priority: "0.3" },
          { path: "/policies/environmental-policy", changefreq: "yearly", priority: "0.3" },
          ...AllProductCategories.categories.map((c) => ({
            path: `/products/${c.id}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          ...ARTICLE_POSTS.map((p) => ({
            path: `/blog/${p.slug}`,
            changefreq: "yearly" as const,
            priority: "0.6",
          })),
          ...locations.map((location) => ({
            path: `/locations/${location.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});

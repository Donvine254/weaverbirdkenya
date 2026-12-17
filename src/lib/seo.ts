const SITE_NAME = "Weaver Bird Kenya";
const SITE_URL = "https://weaverbirdkenya.com";

export function socialShareImage(image: string) {
  return image.includes("/upload/w_")
    ? image
    : image.replace("/upload/", "/upload/w_1200,h_630,c_fill,q_auto,f_jpg/");
}

interface SeoMetaOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string;
}

export function seoMeta({ title, description, path = "", image, keywords }: SeoMetaOptions) {
  const fullTitle = `${title} — ${SITE_NAME}`;
  const url = `${SITE_URL}${path}`;

  return {
    meta: [
      { title: fullTitle },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "googlebot", content: "index, follow" },
      {
        name: "description",
        content: description,
      },
      ...(keywords ? [{ name: "keywords", content: keywords }] : []),
      {
        name: "author",
        content: "Weaverbird",
      },

      // Open Graph
      {
        property: "og:site_name",
        content: SITE_NAME,
      },
      {
        property: "og:title",
        content: fullTitle,
      },
      {
        property: "og:description",
        content: description,
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: url,
      },

      // Twitter / X
      {
        name: "twitter:card",
        content: image ? "summary_large_image" : "summary",
      },
      {
        name: "twitter:site",
        content: "@weaverbirdkenya",
      },
      {
        name: "twitter:title",
        content: fullTitle,
      },
      {
        name: "twitter:description",
        content: description,
      },

      ...(image
        ? [
            {
              property: "og:image",
              content: image,
            },
            {
              name: "twitter:image",
              content: image,
            },
          ]
        : []),
    ],

    links: [
      {
        rel: "canonical",
        href: url,
      },
    ],
  };
}

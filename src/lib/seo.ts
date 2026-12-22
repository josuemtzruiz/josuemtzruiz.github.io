import type { Metadata } from "next";
import { config } from "@/data/config";
import type { BlogMetadata } from "@/lib/mdx";

const SITE_NAME = config.fullName;

export const absoluteUrl = (path: string) => new URL(path, config.site).toString();

type PageSeo = {
  /** Page name; the full name is appended unless `absoluteTitle` is set. */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  /** Route with trailing slash, exactly as it is served. */
  path: string;
  /** 1200x630 JPG: LinkedIn and WhatsApp do not reliably show WebP. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
};

/**
 * Next replaces (does not merge) `openGraph` and `twitter` per page, so every
 * page builds the full set here to keep its own title when shared.
 */
export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  image = config.ogImg,
  imageAlt = `${config.fullName}, desarrollador full stack`,
  type = "website",
  publishedTime,
  modifiedTime,
  section,
}: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${config.fullName}`;
  const images = [{ url: absoluteUrl(image), width: 1200, height: 630, alt: imageAlt }];
  const base = {
    title: fullTitle,
    description,
    url: absoluteUrl(path),
    siteName: SITE_NAME,
    locale: "es_MX",
    images,
  };

  return {
    title: fullTitle,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph:
      type === "article"
        ? {
            ...base,
            type,
            publishedTime,
            modifiedTime,
            section,
            authors: [absoluteUrl("/")],
          }
        : type === "profile"
          ? { ...base, type, firstName: "Josué Ignacio", lastName: "Martínez Ruiz" }
          : { ...base, type },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

/* ---------------------------- Structured data ---------------------------- */

export const PERSON_ID = absoluteUrl("/#person");
const WEBSITE_ID = absoluteUrl("/#website");

export const personRef = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: config.fullName,
  url: absoluteUrl("/"),
};

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: config.fullName,
  givenName: "Josué Ignacio",
  familyName: "Martínez Ruiz",
  alternateName: ["Josué Martínez", "Josué Martínez Ruiz", "Lalocarrito"],
  url: absoluteUrl("/"),
  description: config.description.short,
  jobTitle: "Desarrollador Full Stack",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hermosillo",
    addressRegion: "Sonora",
    addressCountry: "MX",
  },
  worksFor: [
    { "@type": "Organization", name: "VSense", url: "https://vsense.site/" },
    { "@type": "Organization", name: "SEscolar", url: "https://sescolar.com/" },
  ],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Universidad de Sonora",
    url: "https://www.unison.mx/",
  },
  award: [
    "2.º lugar en AI-SED 2026",
    "Top 82 de 633 equipos en el Hackatón México 2026",
    "Galactic Problem Solver, NASA Space Apps Challenge 2026",
  ],
  knowsAbout: [
    "Desarrollo web",
    "Bases de datos",
    "C#",
    ".NET",
    "SQL",
    "PostgreSQL",
    "Next.js",
    "React",
    "Python",
    "Java",
    "Unity",
    "Diseño de PCB",
  ],
  knowsLanguage: ["es", "en"],
  sameAs: [config.social.linkedin, config.social.github],
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: absoluteUrl("/"),
  name: SITE_NAME,
  alternateName: ["Josué Martínez Ruiz", "Portafolio de Josué Martínez"],
  description: config.description.long,
  inLanguage: "es-MX",
  publisher: { "@id": PERSON_ID },
};

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

const breadcrumbs = (...items: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Inicio", "/"] as [string, string], ...items].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absoluteUrl(path),
  })),
});

export const homeJsonLd = () =>
  graph(website, person, {
    "@type": "ProfilePage",
    "@id": absoluteUrl("/#profile"),
    url: absoluteUrl("/"),
    name: config.title,
    inLanguage: "es-MX",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  });

export const resumeJsonLd = () =>
  graph(
    person,
    {
      "@type": "ProfilePage",
      url: absoluteUrl("/resume/"),
      name: `Currículum de ${config.fullName}`,
      inLanguage: "es-MX",
      mainEntity: { "@id": PERSON_ID },
    },
    breadcrumbs(["Currículum", "/resume/"])
  );

type PostSeo = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  category: string;
  date: string;
  updated: string;
};

export const postPath = (slug: string) => `/blogs/${slug}/`;
export const postShareImage = (slug: string) => `/assets/seo/${slug}.jpg`;

export const toPostSeo = ({
  slug,
  metadata: m,
}: {
  slug: string;
  metadata: BlogMetadata;
}): PostSeo => ({
  slug,
  title: m.title,
  summary: m.summary,
  image: m.image ?? postShareImage(slug),
  category: m.category,
  date: m.date,
  updated: m.updated,
});

export const blogJsonLd = (posts: PostSeo[]) =>
  graph(
    {
      "@type": "Blog",
      "@id": absoluteUrl("/blogs/#blog"),
      url: absoluteUrl("/blogs/"),
      name: `Blog de ${config.fullName}`,
      inLanguage: "es-MX",
      author: personRef,
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: absoluteUrl(postPath(p.slug)),
        image: absoluteUrl(postShareImage(p.slug)),
        datePublished: p.date,
        author: personRef,
      })),
    },
    breadcrumbs(["Blog", "/blogs/"])
  );

export const postJsonLd = (p: PostSeo) =>
  graph(
    {
      "@type": "BlogPosting",
      "@id": absoluteUrl(`${postPath(p.slug)}#post`),
      mainEntityOfPage: absoluteUrl(postPath(p.slug)),
      headline: p.title,
      description: p.summary,
      image: [absoluteUrl(postShareImage(p.slug)), absoluteUrl(p.image)],
      datePublished: p.date,
      dateModified: p.updated,
      articleSection: p.category,
      inLanguage: "es-MX",
      author: personRef,
      publisher: personRef,
    },
    breadcrumbs(["Blog", "/blogs/"], [p.title, postPath(p.slug)])
  );

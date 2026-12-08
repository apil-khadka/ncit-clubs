// Everything search engines read: page titles, descriptions and structured data (JSON-LD).
// Keeping it in one file means the wording and the schema stay consistent across pages.

import type { Club } from "./content";
import { hasContent } from "./content";

export const SITE_NAME = "NCIT Clubs";
export const COLLEGE_NAME = "Nepal College of Information Technology";
export const COLLEGE_URL = "https://ncit.edu.np";

export const HOME_TITLE = "NCIT Student Clubs: Nepal College of Information Technology";
export const HOME_DESCRIPTION =
  "Every student club at Nepal College of Information Technology (NCIT), Lalitpur: IEEE, CITC, NOSK and more. See what each club does and how to join.";

// "CITC at NCIT: What It Does and How to Join". The name is not repeated when it already says NCIT.
export function clubTitle(club: Club): string {
  const name = club.data.name;
  const where = name.includes("NCIT") ? "" : " at NCIT";
  return `${name}${where}: What It Does and How to Join`;
}

export function clubDescription(club: Club): string {
  if (club.data.summary !== "") {
    return club.data.summary;
  }
  return `${club.data.name} is a student club at ${COLLEGE_NAME} (NCIT). Details are coming soon.`;
}

type Json = Record<string, unknown>;

function abs(site: URL, path: string): string {
  return new URL(path, site).href;
}

const college = (): Json => ({
  "@type": "CollegeOrUniversity",
  "@id": `${COLLEGE_URL}/#college`,
  name: COLLEGE_NAME,
  alternateName: "NCIT",
  url: COLLEGE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Balkumari, Lalitpur",
    addressCountry: "NP",
  },
});

export function websiteSchema(site: URL): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs(site, "/#website"),
    name: SITE_NAME,
    alternateName: "NCIT Student Clubs",
    url: abs(site, "/"),
    description: HOME_DESCRIPTION,
    inLanguage: "en",
  };
}

export function homeSchema(site: URL, clubs: Club[], sameAs: string[]): Json[] {
  const listed = clubs.filter(hasContent);
  return [
    websiteSchema(site),
    {
      "@context": "https://schema.org",
      ...college(),
      sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Student clubs at NCIT",
      url: abs(site, "/"),
      isPartOf: { "@id": abs(site, "/#website") },
      about: { "@id": `${COLLEGE_URL}/#college` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: listed.length,
        itemListElement: listed.map(function (club, index) {
          return {
            "@type": "ListItem",
            position: index + 1,
            url: abs(site, `/clubs/${club.id}/`),
            name: club.data.name,
          };
        }),
      },
    },
  ];
}

export function breadcrumbSchema(site: URL, trail: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(function (step, index) {
      return {
        "@type": "ListItem",
        position: index + 1,
        name: step.name,
        item: abs(site, step.path),
      };
    }),
  };
}

export function clubSchema(site: URL, club: Club): Json {
  const d = club.data;
  const sameAs = [d.join, ...d.links.map((link) => link.url)].filter(
    (url): url is string => typeof url === "string",
  );
  const schema: Json = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": abs(site, `/clubs/${club.id}/#club`),
    name: d.fullName ?? d.name,
    url: abs(site, `/clubs/${club.id}/`),
    description: d.summary !== "" ? d.summary : undefined,
    parentOrganization: { "@id": `${COLLEGE_URL}/#college` },
  };
  if (d.fullName && d.fullName !== d.name) {
    schema.alternateName = d.name;
  }
  if (d.founded) {
    schema.foundingDate = String(d.founded);
  }
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }
  return schema;
}

export function newsSchema(
  site: URL,
  post: { id: string; data: { title: string; summary: string; date: Date } },
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.data.title,
    description: post.data.summary,
    datePublished: post.data.date.toISOString(),
    mainEntityOfPage: abs(site, `/news/${post.id}/`),
    image: abs(site, "/og-image.png"),
    publisher: { "@type": "Organization", name: SITE_NAME, url: abs(site, "/") },
    author: { "@type": "Organization", name: SITE_NAME },
  };
}

// Everything search engines read: page titles, descriptions and structured data (JSON-LD).
// Keeping it in one file means the wording and the schema stay consistent across pages.

import type { Club } from "./content";
import { hasContent } from "./content";

export const SITE_NAME = "NCIT Clubs";
export const COLLEGE_NAME = "Nepal College of Information Technology";
export const COLLEGE_URL = "https://ncit.edu.np";
export const COLLEGE_LOCATION = "Balkumari, Lalitpur, Nepal";

// Written for the searches students actually make: "NCIT clubs", "student clubs
// at NCIT", "college clubs in Nepal". One title, about 60 characters.
export const HOME_TITLE = "NCIT Clubs | Student Clubs at NCIT College, Lalitpur, Nepal";
export const HOME_DESCRIPTION =
  "Discover student clubs in Nepal at NCIT, the Nepal College of Information Technology in Lalitpur. Explore IEEE, CITC, NOSK and more, and how to join.";

export const NEWS_INDEX_TITLE = "NCIT Club News and Announcements | NCIT Clubs";
export const NEWS_INDEX_DESCRIPTION =
  "News, events and announcements from the student clubs at NCIT (Nepal College of Information Technology) in Lalitpur, Nepal.";

// The questions on the home page. The visible FAQ and its FAQPage structured
// data are both built from this one list, so they can never drift apart.
export const HOME_FAQS: { question: string; answer: string }[] = [
  {
    question: "What clubs are there at NCIT?",
    answer:
      "The IEEE NCIT Student Branch, the IEEE NCIT Computer Society chapter, CITC, the AWS Builder Group, NOSK (Nepal Open Source Klub), NTK (Nepal Tek Community), the department clubs CESS, ITETS and SEAN, and the NCIT Alumni Network. Each club has its own page with what it does and how to join.",
  },
  {
    question: "How do I join a club at NCIT?",
    answer:
      "Open the club's page, follow its Join button or social links, and attend its next event. Some clubs are open to every NCIT student, department clubs focus on their own department, and IEEE asks students to become IEEE student members first. Each club page explains its own rules.",
  },
  {
    question: "Where is NCIT located?",
    answer: "NCIT is the Nepal College of Information Technology, in Balkumari, Lalitpur, Nepal. Its official website is ncit.edu.np.",
  },
  {
    question: "Can students from other colleges join NCIT clubs?",
    answer:
      "It depends on the club. NOSK is open to everyone interested in open source, not only NCIT students. Most other clubs are mainly for NCIT students, so check the club's own page before you go.",
  },
  {
    question: "Is this the official NCIT website?",
    answer:
      "No. NCIT Clubs is a student-run directory made by NCIT students. For admissions, notices and other official information, visit the college website, ncit.edu.np.",
  },
  {
    question: "How can I add or update a club listing?",
    answer:
      "Every club page has a Suggest an edit link that opens the club's file on GitHub. You can also use the add-or-update issue links in the footer of this site.",
  },
];

// "CITC Club at NCIT, Nepal: What It Does and How to Join". The place is not
// repeated when the club name already says NCIT, and "Club" is only added when
// the name does not already end in a word like Group or Society.
export function clubTitle(club: Club): string {
  const name = club.data.name;
  if (name.includes("NCIT")) {
    return `${name}: What It Does and How to Join`;
  }
  const needsClubWord = !/(Club|Group|Network|Society)$/.test(name);
  return `${name}${needsClubWord ? " Club" : ""} at NCIT, Nepal: What It Does and How to Join`;
}

export function clubDescription(club: Club): string {
  if (club.data.summary !== "") {
    return club.data.summary;
  }
  return `${club.data.name} is a student club at ${COLLEGE_NAME} (NCIT) in Lalitpur, Nepal. Details are coming soon.`;
}

type Json = Record<string, unknown>;

function abs(site: URL, path: string): string {
  return new URL(path, site).href;
}

const collegeAddress = (): Json => ({
  "@type": "PostalAddress",
  streetAddress: "Balkumari",
  addressLocality: "Lalitpur",
  addressRegion: "Bagmati",
  addressCountry: "NP",
});

const college = (): Json => ({
  "@type": "CollegeOrUniversity",
  "@id": `${COLLEGE_URL}/#college`,
  name: COLLEGE_NAME,
  alternateName: "NCIT",
  url: COLLEGE_URL,
  description: "Nepal College of Information Technology (NCIT) is a college in Balkumari, Lalitpur, Nepal.",
  address: collegeAddress(),
});

const publisher = (site: URL): Json => ({
  "@type": "Organization",
  "@id": abs(site, "/#organization"),
  name: SITE_NAME,
  url: abs(site, "/"),
  logo: siteLogo(site),
  image: abs(site, "/og-image.png"),
});

// Google wants a square logo (at least 112px) for an organisation, not the wide social image.
const siteLogo = (site: URL): Json => ({
  "@type": "ImageObject",
  "@id": abs(site, "/#logo"),
  url: abs(site, "/icon-512.png"),
  contentUrl: abs(site, "/icon-512.png"),
  width: 512,
  height: 512,
  caption: SITE_NAME,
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
    inLanguage: "en-NP",
    publisher: publisher(site),
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${abs(site, "/")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function homeSchema(site: URL, clubs: Club[], sameAs: string[]): Json[] {
  const listed = clubs.filter(hasContent);
  return [
    websiteSchema(site),
    {
      "@context": "https://schema.org",
      ...publisher(site),
      description: "A student-run directory of the clubs at Nepal College of Information Technology (NCIT) in Lalitpur, Nepal.",
    },
    {
      "@context": "https://schema.org",
      ...college(),
      sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Student clubs at NCIT in Lalitpur, Nepal",
      description: HOME_DESCRIPTION,
      url: abs(site, "/"),
      inLanguage: "en-NP",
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
            name: club.data.fullName ?? club.data.name,
            description: club.data.summary !== "" ? club.data.summary : undefined,
            image: club.data.logo ? abs(site, club.data.logo) : undefined,
          };
        }),
      },
    },
    faqSchema(site, HOME_FAQS),
  ];
}

export function faqSchema(site: URL, faqs: { question: string; answer: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": abs(site, "/#faq"),
    mainEntity: faqs.map(function (faq) {
      return {
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      };
    }),
  };
}

export function breadcrumbSchema(site: URL, trail: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": abs(site, trail[trail.length - 1].path) + "#breadcrumb",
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

export function clubSchema(site: URL, club: Club): Json[] {
  const d = club.data;
  const pageUrl = abs(site, `/clubs/${club.id}/`);
  const sameAs = [d.join, ...d.links.map((link) => link.url)].filter(
    (url): url is string => typeof url === "string" && !url.startsWith("mailto:"),
  );
  const email = d.links.find((link) => link.url.startsWith("mailto:"))?.url.replace("mailto:", "");
  const website = d.links.find((link) => link.label === "Website")?.url;

  const org: Json = {
    "@type": "Organization",
    "@id": `${pageUrl}#club`,
    name: d.fullName ?? d.name,
    alternateName: d.fullName && d.fullName !== d.name ? d.name : undefined,
    // The club's own website when it has one; this page is the directory entry.
    url: website ?? pageUrl,
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
    description: d.description !== "" ? paragraphsFirst(d.description) : d.summary || undefined,
    address: collegeAddress(),
    location: { "@type": "Place", name: COLLEGE_NAME, address: collegeAddress() },
    parentOrganization: { "@id": `${COLLEGE_URL}/#college` },
    memberOf: { "@id": `${COLLEGE_URL}/#college` },
    areaServed: "Lalitpur, Nepal",
    foundingDate: d.founded ? String(d.founded) : undefined,
    email,
    sameAs: sameAs.length > 0 ? sameAs : undefined,
  };
  if (d.logo) {
    org.logo = {
      "@type": "ImageObject",
      url: abs(site, d.logo),
      contentUrl: abs(site, d.logo),
      caption: `${d.fullName ?? d.name} logo`,
    };
    org.image = abs(site, d.logo);
  }
  if (d.join) {
    org.potentialAction = {
      "@type": "JoinAction",
      name: `Join ${d.name}`,
      target: d.join,
    };
  }

  const page: Json = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: clubTitle(club),
    description: clubDescription(club),
    inLanguage: "en-NP",
    isPartOf: { "@id": abs(site, "/#website") },
    about: { "@id": `${pageUrl}#club` },
    mainEntity: { "@id": `${pageUrl}#club` },
    primaryImageOfPage: d.logo ? { "@type": "ImageObject", url: abs(site, d.logo) } : undefined,
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
  };

  return [page, { "@context": "https://schema.org", ...org }];
}

function paragraphsFirst(text: string): string {
  return text.split(/\n\s*\n/)[0].replace(/\s+/g, " ").trim();
}

export function newsSchema(
  site: URL,
  post: { id: string; data: { title: string; summary: string; date: Date } },
): Json {
  const published = post.data.date.toISOString();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.data.title,
    description: post.data.summary,
    datePublished: published,
    dateModified: published,
    inLanguage: "en-NP",
    mainEntityOfPage: abs(site, `/news/${post.id}/`),
    image: abs(site, "/og-image.png"),
    publisher: publisher(site),
    author: { "@type": "Organization", name: SITE_NAME, url: abs(site, "/") },
  };
}

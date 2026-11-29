// Search and social metadata. Used by the build-time prerender (scripts/prerender.mjs)
// and by pages that update document.title in the browser.
import { profile } from "./profile";
import { caseStudies } from "./caseStudies";
import { skillGroups } from "./skills";
import { education } from "./achievements";

// Canonical address of the live site (GitHub Pages). Other deploys (Netlify previews)
// point their canonical tags here so search engines index one copy.
export const SITE_URL = "https://annibadakh.github.io";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

const home = {
  path: "/",
  title: "Aniket Badakh | Software Engineer – Node.js, React, AWS",
  description:
    "Aniket Badakh, software engineer at FirstCry. Backend and full-stack: Node.js, TypeScript, React, SQL and AWS. Projects, case studies, experience and contact.",
  type: "website",
};

export const caseStudiesIndex = {
  path: "/case-studies/",
  title: "Case studies | Aniket Badakh, Software Engineer",
  description:
    "Software engineering case studies by Aniket Badakh: Razorpay payments, event-driven WhatsApp messaging on AWS, QR-tracked logistics and a privacy-first WhatsApp assistant.",
  type: "collection",
};

export const pages = [
  home,
  caseStudiesIndex,
  ...caseStudies.map((cs) => ({
    path: `/case-studies/${cs.slug}/`,
    title: `${cs.title} case study | Aniket Badakh`,
    description: `${cs.subtitle}. ${cs.adr.decision}`.slice(0, 158).replace(/\s+\S*$/, "") + "…",
    type: "article",
    slug: cs.slug,
  })),
];

export const homeTitle = home.title;
export const caseStudyTitle = (cs) => `${cs.title} case study | Aniket Badakh`;

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  jobTitle: profile.role,
  description: profile.intro,
  email: `mailto:${profile.email}`,
  worksFor: { "@type": "Organization", name: "FirstCry.com (BrainBees Solutions Ltd.)", url: profile.current.url },
  alumniOf: { "@type": "CollegeOrUniversity", name: education[0].school },
  address: { "@type": "PostalAddress", addressRegion: "Maharashtra", addressCountry: "IN" },
  knowsAbout: skillGroups.flatMap((g) => g.items).slice(0, 30),
  sameAs: [profile.socials.github, profile.socials.linkedin, profile.socials.leetcode],
};

// JSON-LD for a page: ProfilePage + Person on the home page, Article on case studies.
const crumb = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
});

export function structuredData(page) {
  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: profile.name,
    alternateName: ["Aniket Badakh Portfolio", "aniket.dev"],
    inLanguage: "en",
  };
  if (page.type === "collection") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        website,
        person,
        {
          "@type": "CollectionPage",
          url: `${SITE_URL}${page.path}`,
          name: page.title,
          description: page.description,
          author: { "@id": `${SITE_URL}/#person` },
          inLanguage: "en",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: caseStudies.map((cs, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${SITE_URL}/case-studies/${cs.slug}/`,
              name: cs.title,
            })),
          },
        },
        crumb([["Home", "/"], ["Case studies", "/case-studies/"]]),
      ],
    };
  }
  if (page.type === "article") {
    const cs = caseStudies.find((c) => c.slug === page.slug);
    return {
      "@context": "https://schema.org",
      "@graph": [
        website,
        person,
        {
          "@type": "Article",
          headline: cs.title,
          description: page.description,
          url: `${SITE_URL}${page.path}`,
          image: OG_IMAGE,
          author: { "@id": `${SITE_URL}/#person` },
          keywords: cs.stack.join(", "),
          inLanguage: "en",
          isPartOf: { "@type": "CollectionPage", url: `${SITE_URL}/case-studies/` },
        },
        crumb([["Home", "/"], ["Case studies", "/case-studies/"], [cs.title, page.path]]),
      ],
    };
  }
  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      person,
      { "@type": "ProfilePage", url: `${SITE_URL}/`, name: page.title, mainEntity: { "@id": `${SITE_URL}/#person` }, inLanguage: "en" },
    ],
  };
}

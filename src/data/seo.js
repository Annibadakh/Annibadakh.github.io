// Search and social metadata. Used by the build-time prerender (scripts/prerender.mjs)
// and by pages that update document.title in the browser.
import { profile } from "./profile";
import { caseStudies } from "./caseStudies";
import { skillGroups } from "./skills";
import { education } from "./achievements";

// Canonical address of the live site (GitHub Pages). Other deploys (Netlify previews)
// point their canonical tags here so search engines index one copy.
export const SITE_URL = "https://annibadakh.github.io/my-portfolio";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

const home = {
  path: "/",
  title: "Aniket Badakh | Software Engineer – Node.js, React, AWS",
  description:
    "Aniket Badakh, software engineer at FirstCry. Backend and full-stack: Node.js, TypeScript, React, SQL and AWS. Projects, case studies, experience and contact.",
  type: "website",
};

export const pages = [
  home,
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
export function structuredData(page) {
  const website = { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: profile.name, inLanguage: "en" };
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
        },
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

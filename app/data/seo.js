import { contacts, profile } from "./portfolio";
import { projects } from "./projects";
import { site } from "./site.mjs";

const title = `${site.name} — ${site.role}`;
const description = `${site.name} is a software developer who builds web apps and desktop tools with React, TypeScript, and Rust. Explore Fly, swty.click, One Mail, and Pollcast.`;
const summary = "Web apps and desktop tools, from peer-to-peer file sharing to live polls.";
const alt = `${site.name}, ${site.role}. An ink portrait framed by torn white paper on a corkboard.`;
const socials = contacts.filter(({ href }) => href.startsWith("https://"));
const xProfile = socials.find(({ label }) => label === "X");
const handle = xProfile && `@${new URL(xProfile.href).pathname.split("/")[1]}`;

export const homeMetadata = {
  title,
  description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: site.url },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description: summary,
    images: [
      { url: "/social/portfolio.jpg", type: "image/jpeg", width: 1200, height: 630, alt },
      { url: "/social/portfolio-square.jpg", type: "image/jpeg", width: 1200, height: 1200, alt },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: summary,
    site: handle,
    creator: handle,
    images: [{ url: "/social/portfolio-x.jpg", alt }],
  },
};

const personId = `${site.url}#person`;
const websiteId = `${site.url}#website`;

export const profileGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: site.url,
      name: site.name,
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      url: site.url,
      name: title,
      description,
      isPartOf: { "@id": websiteId },
      mainEntity: {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        url: site.url,
        jobTitle: site.role,
        description: profile.bio,
        image: new URL(profile.portrait.src, site.url).href,
        sameAs: socials.map(({ href }) => href),
      },
      mentions: projects.map(({ name, description, href }) => ({
        "@type": "CreativeWork",
        name,
        description,
        url: href,
        creator: { "@id": personId },
      })),
    },
  ],
};

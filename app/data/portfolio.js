import { FaGithub, FaLinkedin, FaRegEnvelope, FaXTwitter } from "react-icons/fa6";
import portrait from "../portrait.png";
import { site } from "./site.mjs";

export const profile = {
  name: site.name,
  role: site.role,
  bio: "I build web apps and desktop tools.",
  portrait,
};

export const experience = [
  {
    role: "Full Stack Developer Intern",
    company: "International Institute of SDG's and Public Policy Research",
    timeline: "Jan 2026 – Apr 2026",
    location: "India · Remote",
    description: "Built scalable APIs and designed animations for",
    site: "iisppracademy.com",
  },
];

export const quote = {
  text: "Well done is better than well said.",
  author: "Benjamin Franklin",
};

export const navigation = [
  { href: "#home", label: "Home" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
];

const email = process.env.NEXT_PUBLIC_EMAIL || "mandalpritam8617@gmail.com";

export const contacts = [
  {
    label: "GitHub",
    icon: FaGithub,
    color: "#8957d7",
    href: process.env.NEXT_PUBLIC_GITHUB || "https://github.com/pritamdev-bit",
  },
  {
    label: "LinkedIn",
    icon: FaLinkedin,
    color: "#0a72cb",
    href: process.env.NEXT_PUBLIC_LINKEDIN || "https://www.linkedin.com/in/mandalpritam8617/",
  },
  {
    label: "X",
    icon: FaXTwitter,
    color: "#158dcc",
    href: process.env.NEXT_PUBLIC_X || "https://x.com/rick_jsx",
  },
  { label: "Email", icon: FaRegEnvelope, color: "#df4735", href: `mailto:${email}` },
];

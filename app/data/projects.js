import fly from "../sketches/fly.png";
import swty from "../sketches/swty.png";
import oneMail from "../sketches/one-mail.png";
import pollcast from "../sketches/pollcast.png";
import flyColor from "../../information/Fly file sharing hero preview.png";
import swtyColor from "../../information/Pastel swty.click link hero.png";
import oneMailColor from "../../information/One Mail.png";
import pollcastColor from "../../information/PollCast live polling dashboard.png";

export const projects = [
  {
    name: "Fly",
    href: "https://getfly.space",
    description: "Peer-to-peer file sharing",
    image: fly,
    alt: "Fly showing a share link and code for a ZIP file",
    color: flyColor,
    technologies: [
      "Tauri",
      "Rust",
      "React",
      "TypeScript",
      "Vite",
      "Tokio",
      "Iroh",
      "Cloudflare Workers",
    ],
  },
  {
    name: "swty.click",
    href: "https://swty.click",
    description: "Short links and bio pages",
    image: swty,
    alt: "swty.click form for shortening a URL or creating a bio page",
    color: swtyColor,
    technologies: [
      "Astro",
      "React",
      "TypeScript",
      "Fastify",
      "PostgreSQL",
      "Redis",
      "Node.js",
      "Drizzle ORM",
      "Better Auth",
      "Vite",
      "Tailwind CSS",
    ],
  },
  {
    name: "One Mail",
    href: "https://github.com/pritamdev-bit/one-mail",
    description: "Multi-account email",
    image: oneMail,
    alt: "One Mail inbox with Gmail, Zoho Mail, and iCloud accounts",
    color: oneMailColor,
    technologies: [
      "Tauri",
      "Rust",
      "React",
      "TypeScript",
      "Vite",
      "SQLite",
      "Tokio",
    ],
  },
  {
    name: "Pollcast",
    href: "https://pollcast.pritam.codes",
    description: "Live polls",
    image: pollcast,
    alt: "Pollcast showing live votes on a four-day workweek",
    color: pollcastColor,
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Socket.IO",
      "MongoDB",
      "Mongoose",
      "Clerk",
      "Vite",
      "Tailwind CSS",
    ],
  },
];

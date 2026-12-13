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
    description: "Peer-to-peer file sharing",
    image: fly,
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
    description: "Short links and bio pages",
    image: swty,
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
    description: "Multi-account email",
    image: oneMail,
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
    description: "Live polls",
    image: pollcast,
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

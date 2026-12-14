import {
  SiAstro,
  SiBetterauth,
  SiClerk,
  SiCloudflareworkers,
  SiDrizzle,
  SiExpress,
  SiFastify,
  SiMongodb,
  SiMongoose,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiRust,
  SiSocketdotio,
  SiSqlite,
  SiTailwindcss,
  SiTauri,
  SiTokio,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { TbNetwork } from "react-icons/tb";
import PaperTooltip from "./PaperTooltip";
import styles from "./TechStack.module.css";

const icons = {
  Astro: [SiAstro, "#e04d19"],
  "Better Auth": [SiBetterauth, "#6051d4"],
  Clerk: [SiClerk, "#6c47ff"],
  "Cloudflare Workers": [SiCloudflareworkers, "#e47716"],
  "Drizzle ORM": [SiDrizzle, "#739814"],
  Express: [SiExpress, "#427c62"],
  Fastify: [SiFastify, "#6453b9"],
  Iroh: [TbNetwork, "#d6506c"], // No Iroh mark in Simple Icons.
  MongoDB: [SiMongodb, "#078443"],
  Mongoose: [SiMongoose, "#b32638"],
  "Node.js": [SiNodedotjs, "#498c35"],
  PostgreSQL: [SiPostgresql, "#336791"],
  React: [SiReact, "#0797be"],
  Redis: [SiRedis, "#d52c20"],
  Rust: [SiRust, "#c04d21"],
  "Socket.IO": [SiSocketdotio, "#6e51bd"],
  SQLite: [SiSqlite, "#147bb8"],
  "Tailwind CSS": [SiTailwindcss, "#0b9fc4"],
  Tauri: [SiTauri, "#0797a8"],
  Tokio: [SiTokio, "#cd387f"],
  TypeScript: [SiTypescript, "#3178c6"],
  Vite: [SiVite, "#8854f3"],
};

export default function TechStack({ technologies, compact = false }) {
  const items = compact ? technologies.slice(0, 6) : technologies;
  return (
    <span className={compact ? styles.icons : styles.details} translate="no">
      {items.map((name) => {
        const [Icon, color] = icons[name];
        return (
          <span key={name} role={compact ? "img" : undefined} aria-label={compact ? name : undefined}>
            <PaperTooltip label={name}>
              <Icon aria-hidden="true" style={{ "--accent": color }} />
            </PaperTooltip>
            {!compact && name}
          </span>
        );
      })}
    </span>
  );
}

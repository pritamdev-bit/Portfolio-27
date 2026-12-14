<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Pritam Mandal’s portfolio

## Current state

As of 2026-12-15, the single-page portfolio builds successfully with Next.js 16.5.1, React 19, JavaScript, CSS Modules, and npm on Node.js 24. The last verified application revision is `db3d586`. Check `git status` and recent commits for changes since this handoff.

The canonical URL is `https://pritam.codes/`. The last public DNS check returned no A or AAAA records for the root domain. The production build and crawler responses were verified locally. Recheck DNS and hosting before reporting live search or sharing results.

## Where to make changes

- `app/page.jsx` composes the page. Keep individual sections and their styles in `app/components/`. Global theme variables live in `app/style.css` and the local Kalam font loads in `app/layout.jsx`.
- `app/data/site.mjs` holds the name, role, and domain. `app/data/portfolio.js` holds the bio, contacts, navigation, fallback quote, and January–April 2026 Full Stack Developer internship. Public contact overrides are listed in `.env.example`.
- `app/data/projects.js` contains Fly, swty.click, One Mail, and Pollcast. It pairs the original artwork in `information/` with drawings in `app/sketches/`. Keep the original composition and aspect ratio inside each 4:3 slot.
- `app/data/quotes.js` fetches a short DummyJSON quote on reload and avoids immediate repeats when session storage is available. `Quote.jsx` keeps the Benjamin Franklin fallback on failure. Quote text is limited to two lines.
- `app/data/seo.js` defines the metadata and JSON-LD. The tab title is **Pritam Mandal | Software Developer**. The meta description is **Pritam Mandal is a software developer who builds web apps and desktop tools.** Social descriptions are separate. The sitemap and robots routes use the canonical domain.

## Design and behavior to preserve

- Keep the clean, textured art paper, irregular torn edges, thin single-stroke borders, corkboard, and black pin. Use generous section spacing and aligned left edges. The name is largest, the role sits close beneath it, and the bio is smaller.
- `Paper.module.css` and `Header.jsx` coordinate scrolling. The pin lifts first. The sticky header tears away as the divider disappears. At the top the sheet rejoins before the pin returns. Check both themes and reduced motion.
- Each project card opens its external link in a new tab. The enlarged preview was removed. Preserve the animated second outline, aged-paper hover, and color transitions. Check the portrait for inversion or a gray rectangle when switching themes.
- Bio and tech icons use torn-paper hover labels. Footer icons omit hover labels. Both email links attempt to copy before opening the mail app and show “Mail copied” only on success.
- Social cards use a torn opening over the actual cork texture, a single-line black Kalam name, and a smaller charcoal role. Keep the lettering free of underlines. The square source has translucent corners, so preserve the opaque paper backing in `scripts/social-images.mjs`.

## Verification

- Use `npm ci` for a fresh checkout, `npm run dev` for development, and `npm run build` for production verification. There are currently no dedicated test or lint scripts.
- Use `npm start` after a build. The default port is 3000. The previous local preview used `npm start -- --hostname 127.0.0.1 --port 3028`. Check which server is running before testing. A production preview needs a rebuild and restart to reflect code changes.
- For visual changes, check desktop and phone widths, light and dark modes, hover and keyboard focus. For metadata changes, inspect the rendered HTML head, JSON-LD, `/robots.txt`, and `/sitemap.xml`.
- After changing the name, role, or `information/social/` artwork, run `npm run social`. Inspect the 1200×630, 1200×600, and 1200×1200 JPEGs in `public/social/` for clipping and dark corners. Include updated exports with the source changes.

Refresh this handoff when project structure, deployment status, or established design decisions change. Keep project notes outside the Next.js-managed blocks above.

# Pritam Mandal | Software Developer

![Pritam Mandal’s sketchbook portfolio](public/social/portfolio.jpg)

My portfolio brings together my internship experience and four web and desktop projects. It uses Next.js, React, CSS Modules, and locally hosted Kalam lettering. Hover over a sketch to see it in color, or switch to dark mode for a charcoal paper background.

## Projects

| Project | What it does |
| --- | --- |
| [Fly](https://getfly.space) | Shares files directly between devices |
| [swty.click](https://swty.click) | Shortens links and creates bio pages |
| [One Mail](https://github.com/pritamdev-bit/one-mail) | Combines multiple email accounts in one desktop inbox |
| [Pollcast](https://pollcast.pritam.codes) | Collects votes and displays live results |

## Run locally

The project has been tested with Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The default contact links work without configuration. To override them, copy [.env.example](.env.example) to `.env.local` and fill in the public values before starting or building the site.

## Update the portfolio

- Edit [site.mjs](app/data/site.mjs) for the name, role, and canonical URL.
- Edit [portfolio.js](app/data/portfolio.js) for the bio, experience, contact links, and fallback quote.
- Edit [projects.js](app/data/projects.js) for project links, artwork, and technology stacks.
- Edit [seo.js](app/data/seo.js) for search metadata, social previews, and structured data.

After changing the name, role, or [source artwork](information/social), run `npm run social` and commit the regenerated JPEGs in [public/social](public/social).

## Preview a production build

```sh
npm run build
npm start
```

Check [robots.txt](http://localhost:3000/robots.txt) and [sitemap.xml](http://localhost:3000/sitemap.xml) against the intended public domain before deploying.

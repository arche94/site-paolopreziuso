# paolopreziuso.com

Source for Paolo Preziuso’s personal portfolio. The site presents selected software projects, work experience, education, and contact links. It is built as a static site with [Astro](https://astro.build) and published to [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/).

## Requirements

- Node.js `>=22.23.4` (see `package.json`)
- npm
- Wrangler CLI for local Worker previews and deployment (`npm install --global wrangler`)

## Local development

From this directory, install the project dependencies and start Astro’s development server:

```bash
npm install
npm run dev
```

Open <http://localhost:4321>. Astro serves the site with live reload.

Available scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Astro development server. |
| `npm run build` | Generate the static site in `dist/`. |
| `npm run preview` | Preview the generated site with Astro. Run `npm run build` first. |
| `npm run worker:dev` | Build the site, then serve it in Wrangler’s local Workers runtime. |
| `npm run deploy` | Build and deploy the `dist/` assets using Wrangler. |

There is currently no `test` script or automated test suite in `package.json`.

## Project structure

```text
src/
  components/       Shared Astro components, including the navigation
  content/
    site/            Site identity, introduction, and contact details
    portfolio/       Project, experience, and education data
    ui/              Navigation and section labels
  layouts/           Shared HTML document layout and metadata
  pages/             Home page and custom 404 page
  styles/            Global styles and design tokens
public/
  admin/             Sveltia CMS admin shell and configuration
  logo.svg           Site logo
wrangler.jsonc       Cloudflare Worker and static asset configuration
astro.config.mjs     Astro static output and canonical site URL
```

The home page combines the JSON files in `src/content/`. Project entries are sorted by their `order` value; experience and education are combined into a timeline. Update those JSON files to change the published portfolio content.

The `/admin/` directory contains a Sveltia CMS setup, but its current configuration points to legacy YAML files and folders that are not present in this project. Edit the JSON content directly unless that CMS configuration is brought into sync first.

## Build and deployment

Build locally with:

```bash
npm run build
```

Wrangler serves the generated `dist/` directory as static assets. To deploy, authenticate Wrangler for the Cloudflare account and run:

```bash
npm run deploy
```

For CI, provide `CLOUDFLARE_API_TOKEN` with permission to deploy Workers and `CLOUDFLARE_ACCOUNT_ID`. The Worker name and asset settings are in `wrangler.jsonc`. The canonical public URL is configured in `astro.config.mjs` and the site content in `src/content/site/home.json`.

## Technology

- Astro, static output
- Astro components and CSS
- Cloudflare Workers Static Assets, deployed with Wrangler
- JSON files for portfolio content
- Google Fonts: Inter, JetBrains Mono, Fraunces, and IBM Plex Serif

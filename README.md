# Usama Portfolio

A responsive, frontend-only portfolio built with React, TypeScript, Vite and Tailwind CSS. Profile copy, skills, projects, and image assets are bundled with the site, so it runs without a backend, database, credentials, or environment variables.

## Run locally

Requires Node.js 18 or newer.

```bash
cd client
npm install
npm run dev
```

Build and preview the static site with:

```bash
npm run build
npm run preview
```

The Vite application and its dependencies live in `client/`. Once its dependencies are installed, the root scripts are convenience wrappers for `dev`, `build`, `preview`, and `typecheck`.

## Portfolio content

Edit `client/src/lib/portfolio-data.ts` to update the profile, social links, skills, and project cards. Place image assets in `client/public/images` and refer to them by their public paths. Contact form submissions open the visitor's configured email application with the message prefilled.

## Deployment

Deploy the `client/` directory as a static Vite site. `client/vercel.json` provides the single page app fallback and asset cache headers; there are no API rewrites.

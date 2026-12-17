# front4

Axiom Technical Wear storefront built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lenis.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Output directory: `dist`

## Cloudflare Deployment

- **Cloudflare Pages**: Connect the repository, set Build command to `npm run build`, and Build output directory to `dist` (`public/_redirects` handles SPA fallback).
- **Cloudflare Workers (Static Assets)**: Configured via `wrangler.jsonc` (`npx wrangler deploy` after `npm run build`).

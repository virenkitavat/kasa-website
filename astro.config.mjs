import { defineConfig } from 'astro/config';

// The site's own address, used for share previews and canonical links.
// On Vercel this is the production address (your own domain once it's connected);
// elsewhere it falls back to the Vercel address.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'kasa-website-murex.vercel.app';

export default defineConfig({
  site: `https://${host}`,
  server: { host: true },
});

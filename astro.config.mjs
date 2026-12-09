import { defineConfig } from 'astro/config';

// The site's own address, used for share previews and canonical links.
// kasacafelondon.com redirects to www, so www is the address to use.
export default defineConfig({
  site: 'https://www.kasacafelondon.com',
  server: { host: true },
});

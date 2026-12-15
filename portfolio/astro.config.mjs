// Astro configuration.
// When the final web address is known (for example https://nandhini.netlify.app),
// put it in `site` below. Astro then uses it for full URLs in link previews.
import { defineConfig } from 'astro/config';

export default defineConfig({
  // site: 'https://your-final-address.netlify.app',
  trailingSlash: 'ignore',
});

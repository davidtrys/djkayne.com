// @ts-check
import { defineConfig } from 'astro/config';

// Static output for S3 + CloudFront. Each route builds to /route/index.html.
export default defineConfig({
  site: 'https://djkayne.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  vite: {
    build: {
      // Emit compiled scripts as external /_astro/*.js files so CloudFront can
      // enforce `script-src 'self'` without maintaining inline script hashes.
      assetsInlineLimit: 0,
    },
  },
});

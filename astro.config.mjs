// @ts-check
import { defineConfig } from 'astro/config';

// Static output for S3 + CloudFront. Each route builds to /route/index.html.
export default defineConfig({
  site: 'https://djkayne.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});

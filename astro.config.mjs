import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: isPages
    ? 'https://sodfhiuewfhiuw.github.io/ai-workflow-animation'
    : 'http://localhost:4321',
  base: isPages ? '/ai-workflow-animation' : '/',
  output: 'static',
  devToolbar: { enabled: false },
  integrations: [sitemap()],
  build: { format: 'directory' },
  trailingSlash: 'always'
});

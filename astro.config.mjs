// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://strategic-assistant.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});

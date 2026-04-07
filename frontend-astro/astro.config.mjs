// @ts-check
import { defineConfig, envField } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://igor-tech.github.io',
  base: '/supra-georgian-restaurant',
  env: {
    schema: {
      PUBLIC_STRAPI_URL: envField.string({
        context: 'client',
        access: 'public',
        default: 'http://localhost:1337',
      }),
      STRAPI_API_TOKEN: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
    },
  },
});

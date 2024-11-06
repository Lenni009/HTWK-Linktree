import { defineConfig } from 'vitepress';
import { fileURLToPath } from 'node:url';

// https://vitepress.dev/reference/site-config
export const shared = defineConfig({
  // base: '/linktree/',
  title: 'HTWK Linktree',
  description: 'HTWK Links',
  cleanUrls: true,
  srcExclude: ['**/README.md'],
  markdown: {
    image: {
      lazyLoading: true,
    },
  },
  sitemap: {
    hostname: `https://${process.env.PROJECT_URL || 'https://htwk-leipzig.de'}/`,
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    outline: 'deep',

    socialLinks: [
      {
        icon: 'gitlab',
        link: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/htwk-linktree',
      },
      { icon: 'discord', link: 'https://discord.gg/em8phdkMsz' },
    ],
  },
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('../../src', import.meta.url)),
      },
    },
  },
});

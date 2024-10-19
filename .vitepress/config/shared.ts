import { defineConfig } from 'vitepress';
import { fileURLToPath } from 'node:url';
import { gitlabIcon } from '../../src/assets/gitlab';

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
    hostname: 'https://htwk-linktree.pages.dev/',
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    outline: 'deep',

    socialLinks: [
      {
        icon: {
          svg: gitlabIcon,
        },
        link: 'https://gitlab.dit.htwk-leipzig.de/lennart.yaguboglu/htwk-linktree',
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

import { defineConfig } from 'vitepress';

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
  // sitemap: {
  //   hostname: 'https://htwk-linktree.pages.dev/',
  // },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    outline: 'deep',
    search: {
      provider: 'local',
    },

    socialLinks: [{ icon: 'discord', link: 'https://discord.gg/em8phdkMsz' }],
  },
});

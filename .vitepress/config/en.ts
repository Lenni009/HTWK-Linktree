import { defineConfig } from 'vitepress';
import { sharedHead } from './head';

// https://vitepress.dev/reference/site-config
export const en = defineConfig({
  lang: 'en',

  head: sharedHead,
  themeConfig: {
    sidebar: {
      '/en/general/': [
        {
          base: '/en/general',
          items: [
            {
              text: 'About me',
              link: '/',
            },
          ],
        },
        {
          text: 'Other',
          link: '/en/other/',
        },
      ],
      '/en/other/': {
        base: '/en/other',
        items: [
          {
            text: 'Projects',
            link: '/',
          },
        ],
      },
    },

    nav: [
      { text: 'General', link: '/en/general/', activeMatch: '/en/general/' },
      { text: 'Specific Studies', link: '/en/other/', activeMatch: '/en/other/' },
    ],

    footer: {
      message: '<a href="imprint">Imprint</a> | <a href="privacy">Privacy</a>',
    },
  },
});

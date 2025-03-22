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
              text: 'General',
              link: '/',
            },
            {
              text: 'Location Plan',
              link: '/location',
            },
            {
              text: 'Canteen',
              link: '/mensa',
            },
            {
              text: 'Timetable',
              link: '/schedule',
            },
            {
              text: 'Library',
              link: '/library',
            },
            {
              text: 'KI',
              link: '/ai',
            },
            {
              text: 'VPN',
              link: '/vpn',
            },
            {
              text: 'University Groups',
              link: '/groups',
            },
            {
              text: 'Mobile Apps',
              link: '/mobile',
            },
            {
              text: 'Software',
              link: '/software',
            },
            {
              text: 'Social Media',
              link: '/social',
            },
          ],
        },
        {
          text: 'SSV',
          base: '/en/general',
          items: [
            // {
            //   text: 'StuRa',
            //   link: '/stura',
            // },
            // {
            //   text: 'FSR AS',
            //   link: '/fsras',
            // },
            // {
            //   text: 'FSR Bau',
            //   link: '/fsrbau',
            // },
            // {
            //   text: 'FSR DIT',
            //   link: '/fsrdit',
            // },
            {
              text: 'FSR IM',
              link: '/fsrim',
            },
            // {
            //   text: 'FSR ING',
            //   link: '/fsring',
            // },
            // {
            //   text: 'FSR WW',
            //   link: '/fsrww',
            // },
          ],
        },
        {
          text: 'Other',
          link: '/en/other/',
        },
      ],
      '/en/other/': [
        {
          base: '/en/other',
          items: [
            {
              text: 'Studies',
              link: '/',
            },
          ],
        },
        // {
        //   base: '/en/other',
        //   items: [
        //     {
        //       text: 'Computer Science',
        //       link: '/cs',
        //     },
        //   ],
        // },
      ],
    },

    nav: [
      { text: 'General', link: '/en/general/', activeMatch: '/en/general/' },
      { text: 'Specific Studies', link: '/en/other/', activeMatch: '/en/other/' },
    ],

    footer: {
      message: '<a href="/en/imprint">Imprint</a> | <a href="/en/privacy">Privacy</a>',
    },
  },
});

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
          items: [
            {
              text: 'StuRa',
              link: '/stura',
            },
            {
              text: 'FSR AS',
              link: '/as',
            },
            {
              text: 'FSR Bau',
              link: '/bau',
            },
            {
              text: 'FSR DIT',
              link: '/dit',
            },
            {
              text: 'FSR IM',
              link: '/im',
            },
            {
              text: 'FSR ING',
              link: '/ing',
            },
            {
              text: 'FSR WW',
              link: '/wiwi',
            },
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

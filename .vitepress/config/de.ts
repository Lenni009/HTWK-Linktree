import { defineConfig } from 'vitepress';
import { sharedHead } from './head';

// https://vitepress.dev/reference/site-config
export const de = defineConfig({
  lang: 'de',

  head: sharedHead,
  themeConfig: {
    sidebar: {
      '/general/': [
        {
          base: '/general',
          items: [
            {
              text: 'Allgemein',
              link: '/',
            },
            {
              text: 'Lageplan',
              link: '/location',
            },
            {
              text: 'Mensa',
              link: '/mensa',
            },
            {
              text: 'Stundenplan',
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
              text: 'Hochschulgruppen',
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
          text: 'Andere',
          link: '/other/',
        },
      ],
      '/other/': [
        {
          base: '/other',
          items: [
            {
              text: 'Studiengänge',
              link: '/',
            },
          ],
        },
        // {
        //   base: '/other',
        //   items: [
        //     {
        //       text: 'Informatik',
        //       link: '/cs',
        //     },
        //   ],
        // },
      ],
    },
    nav: [
      { text: 'Allgemein', link: '/general/', activeMatch: '/general/' },
      { text: 'Spezielle Studiengänge', link: '/other/', activeMatch: '/other/' },
    ],

    footer: {
      message: '<a href="/imprint">Impressum</a> | <a href="/privacy">Datenschutz</a>',
    },

    docFooter: {
      prev: 'Vorherige Seite',
      next: 'Nächste Seite',
    },

    outline: {
      label: 'Auf dieser Seite',
      level: 'deep',
    },

    langMenuLabel: 'Sprache ändern',
    returnToTopLabel: 'Zurück nach oben',
    sidebarMenuLabel: 'Menü',
    darkModeSwitchLabel: 'Farbschema',
    lightModeSwitchTitle: 'Zum hellen Modus wechseln',
    darkModeSwitchTitle: 'Zum dunklen Modus wechseln',
  },
});

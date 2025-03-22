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
              text: 'Bibliothek',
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
          base: '/general',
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

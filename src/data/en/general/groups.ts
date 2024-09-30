import type { Website } from '@/types/card';

export const groups: Website[] = [
  {
    header: 'Sports',
    body: `Available sports at the HTWK Leipzig and the University Leipzig. Sports programmes do not necessarily take place on the HTWK campus.

    The costs stated are per semester.

    You have to register separately, the HTWK login does not work!`,
    links: [
      {
        text: 'Website',
        link: 'https://sport.htwk-leipzig.de/',
      },
    ],
  },
  {
    header: 'University Groups',
    body: 'Groups about different topics and fields of interest.',
    links: [
      {
        text: 'Website',
        link: 'https://stura.htwk-leipzig.de/en/about-us/university-groups',
      },
    ],
  },
];

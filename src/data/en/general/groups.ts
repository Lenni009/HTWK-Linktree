import type { Website } from '@/types/card';

const groups: Website[] = [
  {
    id: 'sports',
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
    id: 'unigroups',
    header: 'University Groups',
    body: 'Groups about different topics and fields of interest.',
    links: [
      {
        text: 'Website',
        link: 'https://stura.htwk-leipzig.de/en/about-us/university-groups',
      },
    ],
  },
  {
    id: 'studinitiatives',
    header: 'Student Initiatives',
    body: 'Groups similar to the university groups, but not officially recognised by the student council.',
    links: [
      {
        text: 'Website',
        link: 'https://www.htwk-leipzig.de/leben/studentische-initiativen',
      },
    ],
  },
];

export default groups;

import type { Website } from '@/types/card';

const vpn: Website[] = [
  {
    id: 'hardwarelab',
    header: 'Hardwarelabor',
    body: `Einführung, Raumbuchung und Medienserver des Hardwarelabors. Beinhaltet außerdem Dokumentation zu vergangenen Projekten.`,
    links: [
      {
        text: 'Webseite',
        link: 'https://hardwarelabor.imn.htwk-leipzig.de/',
      },
    ],
  },
  // {
  //   id: 'itszservice',
  //   header: 'ITSZ Service Portal',
  //   body: `No data.`,
  //   links: [
  //     {
  //       text: 'Webseite',
  //       link: 'https://servicedesk.htwk-leipzig.de/otrs/customer.pl',
  //     },
  //   ],
  // },
  {
    id: 'forms',
    header: 'Formulare',
    body: `Digitale Beantragung und Verwaltung für Transponder und Schlüssel.`,
    links: [
      {
        text: 'Webseite',
        link: 'https://formulare.htwk-leipzig.de/',
      },
    ],
  },
];

export default vpn;

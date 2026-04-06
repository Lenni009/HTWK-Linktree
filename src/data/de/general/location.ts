import type { Website } from '@/types/card';

const locations: Website[] = [
  {
    id: 'htwkarte',
    header: 'HTWKarte',
    body: `Interaktive Karte der Gebäude und Räume des südlichen Hochschulcampus mit Rauminfos und Kontaktdaten.

    Beinhaltet außerdem Infos zu Kontaktpersonen für bestimmte Räume.

    Wird von Studierenden entwickelt.`,
    responsible: 'Benedikt Beigang',
    links: [
      {
        text: 'GitLab',
        link: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/htwkarte',
      },
      {
        text: 'Webseite',
        link: 'https://map.htwk-leipzig.de/',
      },
    ],
  },
  {
    id: 'location',
    header: 'Lageplan',
    body: 'Liste aller Gebäude der HTWK in Leipzig.',
    links: [
      {
        text: 'Webseite',
        link: 'https://www.htwk-leipzig.de/hochschule/standorte-lageplan',
      },
    ],
  },
];

export default locations;

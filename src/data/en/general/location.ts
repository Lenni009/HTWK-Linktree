import type { Website } from '@/types/card';

const locations: Website[] = [
  {
    id: 'htwkarte',
    header: 'HTWKarte',
    body: `Interactive map of the buildings and rooms of the southern university campus, including room data and contact information.

    Also contains information on contact people for specific rooms.

    Developed by students.`,
    responsible: 'Benedikt Beigang',
    links: [
      {
        text: 'GitLab',
        link: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/htwkarte',
      },
      {
        text: 'Website',
        link: 'https://map.htwk-leipzig.de/',
      },
    ],
  },
  {
    id: 'location',
    header: 'Location Plan',
    body: 'List of all buildings of the HTWK in Leipzig.',
    links: [
      {
        text: 'Website',
        link: 'https://www.htwk-leipzig.de/hochschule/standorte-lageplan',
      },
    ],
  },
];

export default locations;

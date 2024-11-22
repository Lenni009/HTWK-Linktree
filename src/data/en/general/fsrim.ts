import type { Website } from '@/types/card';

const fsrim: Website[] = [
  {
    id: 'fsrimweb',
    header: 'FSR IM Website',
    body: `Main website of the FSR IM.`,
    links: [
      {
        text: 'Website',
        link: 'https://fsrim.htwk-leipzig.de/der-fachschaftsrat',
      },
    ],
  },
  {
    id: 'fsrimrooms',
    header: 'FSR IM Rooms',
    body: `Rooms accessible to students of the Informatik & Medien faculty.`,
    links: [
      {
        text: 'Website',
        link: 'https://fsrim.htwk-leipzig.de/raumzugaenge', // TODO: get the proper link, this is just an offline guess
      },
    ],
  },
  {
    id: 'fsrimprotocols',
    header: 'FSR IM Protocols',
    body: `Protocols of FSR IM meetings.`,
    links: [
      {
        text: 'Website',
        link: 'https://fsrim.htwk-leipzig.de/raumzugaenge', // TODO: get the proper link, this is just copy-paste from above
      },
    ],
  },
  {
    id: 'fsriminsta',
    header: 'FSR IM Instagram',
    body: `Instagram Account of the FSR IM. Most news are posted here.`,
    links: [
      {
        text: 'Website',
        link: 'https://fsrim.htwk-leipzig.de/raumzugaenge', // TODO: get the proper link, this is just copy-paste from above
      },
    ],
  },
  {
    id: 'fsrimdiscord',
    header: 'FSR IM Discord',
    body: `Discord Server for students of the Informatik & Medien faculty.`,
    links: [
      {
        text: 'Website',
        link: 'https://fsrim.htwk-leipzig.de/raumzugaenge', // TODO: get the proper link, this is just copy-paste from above
      },
    ],
  },
  // TODO: are there more social media accounts? WhatsApp might have been deleted.
];

export default fsrim;

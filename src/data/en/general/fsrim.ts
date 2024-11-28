import { imTimestamps } from '@/helpers/years';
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
        link: 'https://fsrim.htwk-leipzig.de/raumzugaenge',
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
        link: `https://fsrim.htwk-leipzig.de/sitzungsprotokolle/fsr-im-${imTimestamps()}`,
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
        link: 'http://www.instagram.com/fsr_informatik_medien',
      },
    ],
  },
  {
    id: 'fsrimdiscord',
    header: 'FSR IM Discord',
    body: `Discord Server for students of the Informatik & Medien faculty.`,
    links: [
      {
        text: 'Invite',
        link: 'https://discord.gg/FHpc2Gu',
      },
    ],
  },
];

export default fsrim;

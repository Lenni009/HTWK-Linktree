import { imTimestamps } from '@/helpers/years';
import type { Website } from '@/types/card';

const fsrim: Website[] = [
  {
    id: 'fsrimweb',
    header: 'FSR IM Webseite',
    body: `Webseite des FSR IM.`,
    links: [
      {
        text: 'Webseite',
        link: 'https://fsrim.htwk-leipzig.de/der-fachschaftsrat',
      },
    ],
  },
  {
    id: 'fsrimrooms',
    header: 'FSR IM Räume',
    body: `Räume, die von allen Studierenden der Fakultät Informatik & Medien genutzt werden können.`,
    links: [
      {
        text: 'Webseite',
        link: 'https://fsrim.htwk-leipzig.de/raumzugaenge',
      },
    ],
  },
  {
    id: 'fsrimprotocols',
    header: 'FSR IM Protokolle',
    body: `Protokolle der FSR IM Sitzungen.`,
    links: [
      {
        text: 'Webseite',
        link: `https://fsrim.htwk-leipzig.de/sitzungsprotokolle/fsr-im-${imTimestamps()}`,
      },
    ],
  },
  {
    id: 'fsriminsta',
    header: 'FSR IM Instagram',
    body: `Instagram Account des FSR IM. Die meisten Neuigkeiten werden hier geposted.`,
    links: [
      {
        text: 'Webseite',
        link: 'http://www.instagram.com/fsr_informatik_medien',
      },
    ],
  },
  {
    id: 'fsrimdiscord',
    header: 'FSR IM Discord',
    body: `Discord Server für Studierende der Fakultät Informatik & Medien.`,
    links: [
      {
        text: 'Einladung',
        link: 'https://discord.gg/FHpc2Gu',
      },
    ],
  },
];

export default fsrim;

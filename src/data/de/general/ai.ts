import type { Website } from '@/types/card';

const aiTools: Website[] = [
  {
    id: 'hawki',
    header: 'HAWKI',
    body: `KI Chat-Plattform der HTWK für diverse Large Language KI Modelle.

    Nur aus dem Hochschulnetz oder per VPN erreichbar.`,
    links: [
      {
        text: 'Webseite',
        link: 'https://hawki.htwk-leipzig.de/',
      },
    ],
  },
  {
    id: 'chatai',
    header: 'Chat AI',
    body: `Lokaler KI Chat Service für Deutsche Studierende der als Grundlage für die HAWKI der HTWK dient.`,
    links: [
      {
        text: 'Webseite',
        link: 'https://chat-ai.academiccloud.de/',
      },
    ],
  },
  {
    id: 'voiceai',
    header: 'Voice AI',
    body: `Voice AI Services (Text zu Sprache, Sprache zu Text).`,
    links: [
      {
        text: 'Webseite',
        link: 'https://voice-ai.academiccloud.de/',
      },
    ],
  },
];

export default aiTools;

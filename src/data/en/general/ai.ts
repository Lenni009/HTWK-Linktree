import type { Website } from '@/types/card';

const aiTools: Website[] = [
  {
    id: 'hawki',
    header: 'HAWKI',
    body: `HTWK's AI chat platform for multiple large language AI models.

    Only accessible from the university network or via VPN.`,
    links: [
      {
        text: 'Website',
        link: 'https://hawki.htwk-leipzig.de/',
      },
    ],
  },
  {
    id: 'chatai',
    header: 'Chat AI',
    body: `Local AI chat service for German students, serving as the base for the HTWK's HAWKI.`,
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
    body: `Voice AI Services (Text to speech, speech to text).`,
    links: [
      {
        text: 'Website',
        link: 'https://voice-ai.academiccloud.de/',
      },
    ],
  },
];

export default aiTools;

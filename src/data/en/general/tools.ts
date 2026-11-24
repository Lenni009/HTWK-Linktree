import type { Website } from '@/types/card';

const tools: Website[] = [
  {
    id: 'nextcloud',
    header: 'NextCloud',
    body: '10GB online cloud storage, accessible from everywhere. Also allows for real-time collaboration on the same documents.',
    links: [{ text: 'Website', link: 'https://cloud.imn.htwk-leipzig.de/' }],
  },
  {
    id: 'gigamove',
    header: 'GigaMove',
    body: 'Filesharing service for files up to 100GB.',
    links: [{ text: 'Website', link: 'https://gigamove.rwth-aachen.de/en' }],
  },
  {
    id: 'vaultwarden',
    header: 'Vaultwarden',
    body: 'Password manager for individuals and groups.',
    links: [{ text: 'Website', link: 'https://vault.fsr.imn.htwk-leipzig.de' }],
  },
  {
    id: 'overleaf',
    header: 'Overleaf',
    body: 'Online LaTeX editor.',
    links: [{ text: 'Website', link: 'https://overleaf.fsr.imn.htwk-leipzig.de' }],
  },
  {
    id: 'qrcodegenerator',
    header: 'QR-Code Generator',
    body: `A simple QR-code generator that can be used without signing up.

    Developed by students.`,
    responsible: 'Lennart Yaguboglu',
    links: [
      { text: 'GitLab', link: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/qr-code-generator' },
      { text: 'Website', link: 'https://qr.fsr.imn.htwk-leipzig.de' },
    ],
  },
  {
    id: 'pages',
    header: 'HTWK Pages',
    body: `Hosting for static websites.

    Developed by students.`,
    responsible: 'Lennart Yaguboglu',
    links: [
      { text: 'GitLab', link: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/pages' },
      { text: 'Documentation', link: 'https://pages.fsr.imn.htwk-leipzig.de/' },
      { text: 'Dashboard', link: 'https://dashboard.pages.fsr.imn.htwk-leipzig.de/' },
    ],
  },
  {
    id: 'zulip',
    header: 'Zulip',
    body: 'Chat app for all HTWK members.',
    links: [{ text: 'Website', link: 'https://chat.htwk-leipzig.de/' }],
  },
  {
    id: 'bigbluebutton',
    header: 'BigBlueButton',
    body: 'Video conferencing system with built-in chat, whiteboard, and video recording features. All HTWK members can create conference rooms.',
    links: [{ text: 'Website', link: 'https://bbb.htwk-leipzig.de/' }],
  },
  {
    id: 'arsnova',
    header: 'ARSnova',
    body: 'Audience response system for creating surveys, quizzes, and Q&A sections.',
    links: [{ text: 'Website', link: 'https://arsnova.imn.htwk-leipzig.de' }],
  },
  {
    id: 'penpot',
    header: 'Penpot',
    body: 'Designtool for software applications.',
    links: [{ text: 'Website', link: 'https://penpot.fsr.imn.htwk-leipzig.de' }],
  },
];

export default tools;

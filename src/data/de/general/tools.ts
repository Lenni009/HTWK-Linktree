import type { Website } from '@/types/card';

const tools: Website[] = [
  {
    id: 'nextcloud',
    header: 'NextCloud',
    body: '10GB online Cloudspeicher, von überall aus erreichbar. Ermöglicht auch die Zusammenarbeit in Echtzeit an denselben Dokumenten.',
    links: [{ text: 'Webseite', link: 'https://cloud.imn.htwk-leipzig.de/' }],
  },
  {
    id: 'gigamove',
    header: 'GigaMove',
    body: 'Filesharing Dienst für Datein bis zu 100GB.',
    links: [{ text: 'Webseite', link: 'https://gigamove.rwth-aachen.de/de' }],
  },
  {
    id: 'vaultwarden',
    header: 'Vaultwarden',
    body: 'Passwortmanager für Einzelpersonen und Gruppen.',
    links: [{ text: 'Webseite', link: 'https://vault.fsr.imn.htwk-leipzig.de' }],
  },
  {
    id: 'overleaf',
    header: 'Overleaf',
    body: 'Online-LaTeX-Editor.',
    links: [{ text: 'Webseite', link: 'https://overleaf.fsr.imn.htwk-leipzig.de' }],
  },
  {
    id: 'qrcodegenerator',
    header: 'QR-Code Generator',
    body: `Ein einfacher QR-Code-Generator, der ohne Anmeldung genutzt werden kann.

    Wird von Studierenden entwickelt.`,
    responsible: 'Lennart Yaguboglu',
    links: [
      { text: 'GitLab', link: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/qr-code-generator' },
      { text: 'Webseite', link: 'https://qr.fsr.imn.htwk-leipzig.de' },
    ],
  },
  {
    id: 'pages',
    header: 'HTWK Pages',
    body: `Hosting für statische Webseiten.

    Wird von Studierenden entwickelt.`,
    responsible: 'Lennart Yaguboglu',
    links: [
      { text: 'GitLab', link: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/pages' },
      { text: 'Dokumentation', link: 'https://pages.fsr.imn.htwk-leipzig.de/' },
      { text: 'Dashboard', link: 'https://dashboard.pages.fsr.imn.htwk-leipzig.de/' },
    ],
  },
  {
    id: 'zulip',
    header: 'Zulip',
    body: 'Chatsystem mit allen HTWK Angehörigen.',
    links: [{ text: 'Webseite', link: 'https://chat.htwk-leipzig.de/' }],
  },
  {
    id: 'bigbluebutton',
    header: 'BigBlueButton',
    body: 'Videokonferenzsystem mit eingebautem Chat, Whiteboard und Videoaufzeichnungen. Alle HTWK Angehörigen können Konferenzräume erstellen.',
    links: [{ text: 'Webseite', link: 'https://bbb.htwk-leipzig.de/' }],
  },
  {
    id: 'arsnova',
    header: 'ARSnova',
    body: 'Audience Response System um Umfragen, Quizzes und Q&A Bereiche zu erstellen.',
    links: [{ text: 'Webseite', link: 'https://arsnova.imn.htwk-leipzig.de' }],
  },
  {
    id: 'penpot',
    header: 'Penpot',
    body: 'Designtool für Softwareanwendungen.',
    links: [{ text: 'Webseite', link: 'https://penpot.fsr.imn.htwk-leipzig.de' }],
  },
];

export default tools;

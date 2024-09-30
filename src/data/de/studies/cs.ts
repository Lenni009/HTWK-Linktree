import type { Website } from '@/types/card';

const cs: Website[] = [
  {
    id: 'gitlab',
    header: 'GitLab',
    body: 'Online Host für Git Repos für Kollaboration und Versionsverwaltung.',
    links: [
      {
        text: 'Webseite',
        link: 'https://gitlab.dit.htwk-leipzig.de/',
      },
    ],
  },
  {
    id: 'autotool',
    header: 'Autotool',
    body: 'Kursaufgaben.',
    links: [
      {
        text: 'Webseite',
        link: 'https://autotool.imn.htwk-leipzig.de/new',
      },
    ],
  },
];

export default cs;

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
    body: 'Kursaufgaben für bestimmte Module. Wird nur von manchen Dozierenden genutzt.',
    links: [
      {
        text: 'Webseite',
        link: 'https://autotool.imn.htwk-leipzig.de/new',
      },
    ],
  },
  {
    id: 'imngitlab',
    header: 'IMN GitLab',
    body: 'GitLab Instanz der IM Fakultät. Vor allem von älteren Projekten genutzt. Neue Projekte sollten auf dem DIT GitLab (oberer Link) gehostet werden.',
    links: [
      {
        text: 'Webseite',
        link: 'https://git.imn.htwk-leipzig.de/',
      },
    ],
  },
];

export default cs;

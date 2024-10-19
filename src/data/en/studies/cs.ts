import type { Website } from '@/types/card';

const cs: Website[] = [
  {
    id: 'gitlab',
    header: 'GitLab',
    body: 'Online hosting for Git repos for collaboration and version control.',
    links: [
      {
        text: 'Website',
        link: 'https://gitlab.dit.htwk-leipzig.de/',
      },
    ],
  },
  {
    id: 'autotool',
    header: 'Autotool',
    body: 'Course assignments for specific modules. Is only used by some lecturers.',
    links: [
      {
        text: 'Website',
        link: 'https://autotool.imn.htwk-leipzig.de/new',
      },
    ],
  },
];

export default cs;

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
  {
    id: 'sonarqube',
    header: 'SonarQube',
    body: `Linter and Tool for static analysis. Primarily used for the software project, but can also be used in private projects.

    Only accessible from the university network or via VPN.`,
    links: [
      {
        text: 'Website',
        link: 'https://sqube.fsr.imn.htwk-leipzig.de/',
      },
    ],
  },
  {
    id: 'imngitlab',
    header: 'IMN GitLab',
    body: 'GitLab instance of the IM faculty. Mostly used by older projects. New projects should be hosted on the DIT GitLab (link above).',
    links: [
      {
        text: 'Website',
        link: 'https://git.imn.htwk-leipzig.de/',
      },
    ],
  },
];

export default cs;

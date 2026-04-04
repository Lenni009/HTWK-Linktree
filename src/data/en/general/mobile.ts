import type { Website } from '@/types/card';

const mobileApps: Website[] = [
  {
    id: 'htwkapp',
    header: 'HTWK Leipzig',
    body: 'Official HTWK app. Contains a person and room search, news, the canteen menu, as well as multiple services like the timetable, OPAL and the library.',
    responsible: 'Nadine Feller & Sebastian Rahtjen',
    links: [
      {
        text: 'GitHub',
        link: 'https://github.com/tuc-urz/olea',
      },
      {
        text: 'Android',
        link: 'https://play.google.com/store/apps/details?id=de.leipzig.htwk.app',
      },
      {
        text: 'iOS',
        link: 'https://apps.apple.com/us/app/htwk-leipzig/id1583718893',
      },
    ],
  },
  {
    id: 'hozapp',
    header: 'HOZ - HTWK University Sports',
    body: `HTWK university sports app. You can find news on the topics of sports, education and health here, as well as tours through the city.

    Developed by students.`,
    responsible: 'Prof. Ulf Schemmert',
    links: [
      {
        text: 'GitLab',
        link: 'https://gitlab.dit.htwk-leipzig.de/hoz/hozapp-projektmotor',
      },
      {
        text: 'Android',
        link: 'https://play.google.com/store/apps/details?id=org.htwk.hozapp',
      },
      {
        text: 'iOS',
        link: 'https://apps.apple.com/us/app/hoz-htwk-hochschulsport/id6443671869',
      },
    ],
  },
];

export default mobileApps;

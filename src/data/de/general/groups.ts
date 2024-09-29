import type { Website } from '@/types/card';

export const groups: Website[] = [
  {
    header: 'Sport',
    body: `Sportangebot der HTWK Leipzig sowie der Uni Leipzig. Sportangebote finden nicht zwingend auf dem HTWK Campus statt.

    Die angegebenen Kosten gelten pro Semester.

    Es muss sich extra registriert werden, der HTWK Login funktioniert nicht!`,
    links: [
      {
        text: 'Webseite',
        link: 'https://sport.htwk-leipzig.de/',
      },
    ],
  },
  {
    header: 'Hochschulgruppen',
    body: 'Gruppen zu verschiedenen Themen und Interessensgebieten.',
    links: [
      {
        text: 'Webseite',
        link: 'https://stura.htwk-leipzig.de/ueber-uns/hochschulgruppen',
      },
    ],
  },
];

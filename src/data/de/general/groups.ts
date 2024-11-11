import type { Website } from '@/types/card';

const groups: Website[] = [
  {
    id: 'sports',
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
    id: 'unigroups',
    header: 'Hochschulgruppen',
    body: 'Gruppen zu verschiedenen Themen und Interessengebieten.',
    links: [
      {
        text: 'Webseite',
        link: 'https://stura.htwk-leipzig.de/ueber-uns/hochschulgruppen',
      },
    ],
  },
  {
    id: 'studinitiatives',
    header: 'Studentische Initiativen',
    body: 'Gruppen ähnlich den Hochschulgruppen, allerdings nicht offiziell vom Studierendenrat anerkannt.',
    links: [
      {
        text: 'Webseite',
        link: 'https://www.htwk-leipzig.de/leben/studentische-initiativen',
      },
    ],
  },
];

export default groups;

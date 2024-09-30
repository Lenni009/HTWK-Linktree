import type { Website } from '@/types/card';

const mobileApps: Website[] = [
  {
    id: 'htwkapp',
    header: 'HTWK Leipzig',
    body: 'Offizielle App der HTWK. Sie beinhaltet eine Personen- und Raumsuche, Neuigkeiten, den Mensa Speiseplan sowie diverse Services wie den Stundenplan, OPAL oder die Bibliothek.',
    links: [
      {
        text: 'Android',
        link: 'https://play.google.com/store/apps/details?id=de.leipzig.htwk.app',
      },
      {
        text: 'iOS',
        link: 'https://apps.apple.com/de/app/htwk-leipzig/id1583718893',
      },
    ],
  },
  {
    id: 'hozapp',
    header: 'HOZ - HTWK Hochschulsport',
    body: 'Hochschulsport App der HTWK. Hier findest du Neuigkeiten aus den Bereichen Sport, Bildung und Gesundheit, sowie Touren durch die Stadt.',
    links: [
      {
        text: 'Android',
        link: 'https://play.google.com/store/apps/details?id=org.htwk.hozapp',
      },
      {
        text: 'iOS',
        link: 'https://apps.apple.com/de/app/hoz-htwk-hochschulsport/id6443671869',
      },
    ],
  },
];

export default mobileApps;

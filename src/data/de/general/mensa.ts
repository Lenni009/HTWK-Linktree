import type { Website } from '@/types/card';

const mensa: Website[] = [
  {
    id: 'mensamate',
    header: 'Mensa Mate',
    body: `App um den Speiseplan der Mensa im Lipsius-Bau einzusehen. Sie bietet außerdem ein System um den Sitzplatz mit anderen zu teilen sowie KI-generierte Bilder und Nährstoffdaten.

    Wird von Studierenden entwickelt.`,
    links: [
      {
        text: 'GitHub',
        link: 'https://github.com/LinusHe/MensaPWA',
      },
      {
        text: 'Webseite',
        link: 'https://mensa.heylinus.de/',
      },
    ],
  },
  {
    id: 'canteen',
    header: 'Mensa Speiseplan',
    body: 'Offizieller Mensa Speiseplan des Studentenwerks Leipzig.',
    links: [
      {
        text: 'Webseite',
        link: 'https://www.studentenwerk-leipzig.de/mensen-cafeterien/speiseplan/?location=118',
      },
    ],
  },
];

export default mensa;

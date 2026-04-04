import type { Website } from '@/types/card';

const library: Website[] = [
  {
    id: 'library',
    header: 'Bibliothek',
    body: 'Webseite der Hochschulbibliothek. Katalog, Raumbuchung, Medien-/Bilddatenbank.',
    links: [{ text: 'Webseite', link: 'https://bibliothek.htwk-leipzig.de/' }],
  },
  {
    id: 'biblimap',
    header: 'biblimap',
    body: `Teile deinen Sitzplatz mit anderen.

    Für die Bibliothek der HTWK Leipzig sowie der Uni-Leipzig Bibliotheken Recht I und Recht II.

    Wird von Studierenden entwickelt.`,
    responsible: 'Fabian Pohl',
    links: [
      { text: 'GitHub', link: 'https://github.com/MineErich/biblimap' },
      { text: 'Webseite', link: 'https://biblimap.foxicle.de/' },
    ],
  },
];

export default library;

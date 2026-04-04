import type { Website } from '@/types/card';

const library: Website[] = [
  {
    id: 'library',
    header: 'Library',
    body: "Website of the university's library. Catalogue, room booking, media and image database.",
    links: [{ text: 'Website', link: 'https://bibliothek.htwk-leipzig.de/en/micrositeen' }],
  },
  {
    id: 'biblimap',
    header: 'biblimap',
    body: `Share your seat with others.

    For the library of the HTWK Leipzig, as well as the Uni-Leipzig libraries Law I und Law II.

    Developed by students.`,
    responsible: 'Fabian Pohl',
    links: [
      { text: 'GitHub', link: 'https://github.com/MineErich/biblimap' },
      { text: 'Website', link: 'https://biblimap.foxicle.de/' },
    ],
  },
];

export default library;

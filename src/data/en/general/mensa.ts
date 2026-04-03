import type { Website } from '@/types/card';

const mensa: Website[] = [
  {
    id: 'canteen',
    header: 'Canteen Menu',
    body: 'Official canteen menu by the Studentenwerk Leipzig.',
    links: [
      {
        text: 'Website',
        link: 'https://www.studentenwerk-leipzig.de/en/mensas-cafeterias/mealplan/?location=118',
      },
    ],
  },
  {
    id: 'mensamate',
    header: 'Mensa Mate',
    body: `App to see the menu of the canteen in the Lipsius building. It also offers a system to share your seat with others and has AI-generated images and nutritional data.

    Developed by students.`,
    responsible: 'FSR IM',
    links: [
      {
        text: 'GitHub',
        link: 'https://github.com/LinusHe/MensaPWA',
      },
      {
        text: 'Website',
        link: 'https://mensa.fsr.imn.htwk-leipzig.de/',
      },
    ],
  },
];

export default mensa;

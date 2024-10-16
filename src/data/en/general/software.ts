import type { Website } from '@/types/card';

const software: Website[] = [
  {
    id: 'office',
    header: 'Microsoft Office',
    body: `Students can use the MS Office suite for free on up to five PCs.

Consent must be given to transfer data to Microsoft via the identity management portal prior to being able to download the apps.

Login:
<name abbreviation>@htwk-leipzig.de
HTWK Password`,
    links: [
      {
        text: 'Website',
        link: 'https://portal.office.com/account',
      },
    ],
  },
];

export default software;

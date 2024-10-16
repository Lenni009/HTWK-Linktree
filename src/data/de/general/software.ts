import type { Website } from '@/types/card';

const software: Website[] = [
  {
    id: 'office',
    header: 'Microsoft Office',
    body: `Studierende können die MS Office Suite kostenlos auf bis zu fünf PCs nutzen.

Vorher muss die Zustimmung zur Datenübertragung an Microsoft über das Identitätsmanagementportal erteilt werden.

Login:
<Namenskürzel>@htwk-leipzig.de
HTWK Passwort`,
    links: [
      {
        text: 'Webseite',
        link: 'https://portal.office.com/account',
      },
    ],
  },
];

export default software;

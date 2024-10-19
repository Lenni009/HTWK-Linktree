import type { Website } from '@/types/card';

const vpn: Website[] = [
  {
    id: 'hardwarelab',
    header: 'Hardwarelab',
    body: `Introduction, room booking and media server of the hardwarelab. Also contains documentation for some past projects.`,
    links: [
      {
        text: 'Website',
        link: 'https://hardwarelabor.imn.htwk-leipzig.de/',
      },
    ],
  },
  // TODO: research what exactly can be done on the ITSZ Service Portal and add those details
  // {
  //   id: 'itszservice',
  //   header: 'ITSZ Service Portal',
  //   body: `No data.`,
  //   links: [
  //     {
  //       text: 'Website',
  //       link: 'https://servicedesk.htwk-leipzig.de/otrs/customer.pl',
  //     },
  //   ],
  // },
  {
    id: 'forms',
    header: 'Forms',
    body: `Digital requests and management for transponders and keys.`,
    links: [
      {
        text: 'Website',
        link: 'https://formulare.htwk-leipzig.de/',
      },
    ],
  },
];

export default vpn;

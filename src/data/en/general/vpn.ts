import type { Website } from '@/types/card';

const vpn: Website[] = [
  {
    id: 'mzrental',
    header: 'MZ Rental',
    body: `Technology rental of the media centre, including cameras, microphones, tripods, etc.

    Instruction is required before anything may be borrowed.`,
    links: [{ text: 'Website', link: 'https://mz-ausleihe.htwk-leipzig.de' }],
  },
  {
    id: 'itszservice',
    header: 'ITSZ Service Portal',
    body: `IT ticket system.`,
    links: [{ text: 'Website', link: 'https://servicedesk.htwk-leipzig.de/otrs/customer.pl' }],
  },
  {
    id: 'forms',
    header: 'Forms',
    body: `Digital requests and management for transponders and keys.`,
    links: [{ text: 'Website', link: 'https://formulare.htwk-leipzig.de/' }],
  },
  {
    id: 'hardwarelab',
    header: 'Hardwarelab',
    body: `Introduction, room booking and media server of the hardwarelab. Also contains documentation for some past projects.`,
    links: [{ text: 'Website', link: 'https://hardwarelabor.imn.htwk-leipzig.de/' }],
  },
];

export default vpn;

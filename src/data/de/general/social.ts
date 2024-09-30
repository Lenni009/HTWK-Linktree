import type { Website } from '@/types/card';

const socialMedia: Website[] = [
  {
    id: 'instagram',
    header: 'Instagram',
    body: 'Offizieller Instagram Account der HTWK.',
    links: [
      {
        text: 'Webseite',
        link: 'https://www.instagram.com/htwkleipzig/',
      },
    ],
  },
  {
    id: 'tiktok',
    header: 'TikTok',
    body: 'Offizieller TikTok Account der HTWK.',
    links: [
      {
        text: 'Webseite',
        link: 'https://www.tiktok.com/@htwkleipzig',
      },
    ],
  },
  {
    id: 'facebook',
    header: 'Facebook',
    body: 'Offizieller Facebook Account der HTWK.',
    links: [
      {
        text: 'Webseite',
        link: 'https://www.facebook.com/HTWKLeipzig/',
      },
    ],
  },
  {
    id: 'youtube',
    header: 'YouTube',
    body: 'Offizieller YouTube Account der HTWK.',
    links: [
      {
        text: 'Webseite',
        link: 'https://www.youtube.com/user/DieHTWKLeipzig',
      },
    ],
  },
  {
    id: 'discord',
    header: 'Discord Bildungshub',
    body: `Zentraler Discord Hub mit allen HTWK bezogenen Discord Servern.

    Verifizierung erfolgt über die HTKW E-Mail Adresse.`,
    links: [
      {
        text: 'Einladung',
        link: 'https://discord.gg/em8phdkMsz',
      },
    ],
  },
  {
    id: 'reddit',
    header: 'Reddit',
    body: 'Subreddit für HTWK Themen.',
    links: [
      {
        text: 'Webseite',
        link: 'https://www.reddit.com/r/HTWK_Leipzig/',
      },
    ],
  },
];

export default socialMedia;

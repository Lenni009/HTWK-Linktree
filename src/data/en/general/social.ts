import type { Website } from '@/types/card';

const socialMedia: Website[] = [
  {
    id: 'instagram',
    header: 'Instagram',
    body: 'Official Instagram account of the HTWK.',
    links: [
      {
        text: 'Website',
        link: 'https://www.instagram.com/htwkleipzig/',
      },
    ],
  },
  {
    id: 'tiktok',
    header: 'TikTok',
    body: 'Official TikTok account of the HTWK.',
    links: [
      {
        text: 'Website',
        link: 'https://www.tiktok.com/@htwkleipzig',
      },
    ],
  },
  {
    id: 'facebook',
    header: 'Facebook',
    body: 'Official Facebook account of the HTWK.',
    links: [
      {
        text: 'Website',
        link: 'https://www.facebook.com/HTWKLeipzig/',
      },
    ],
  },
  {
    id: 'youtube',
    header: 'YouTube',
    body: 'Official YouTube account of the HTWK.',
    links: [
      {
        text: 'Website',
        link: 'https://www.youtube.com/user/DieHTWKLeipzig',
      },
    ],
  },
  {
    id: 'discord',
    header: 'Discord Student Hub',
    body: `Central Discord student hub with all HTWK related Discord servers.

    Verification is done with the HTWK e-mail address.`,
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
    body: 'Subreddit for HTWK topics.',
    links: [
      {
        text: 'Website',
        link: 'https://www.reddit.com/r/HTWK_Leipzig/',
      },
    ],
  },
];

export default socialMedia;

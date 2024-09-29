import type { HeadConfig } from 'vitepress';

export const sharedHead: HeadConfig[] = [
  ['meta', { name: 'description', content: 'HTWK Linktree' }],
  ['meta', { name: 'application-name', content: 'HTWK Linktree' }],
  ['meta', { name: 'apple-mobile-web-app-title', content: 'HTWK Linktree' }],
  [
    'meta',
    {
      name: 'keywords',
      content:
        'HTWK, Hochschule für Technik Wirtschaft und Kultur Leipzig, HTWK Leipzig, Leipzig, Links, HTWK Links, HTWK Linktree, Linktree, Quicklinks, HTWK Quicklinks',
    },
  ],
];

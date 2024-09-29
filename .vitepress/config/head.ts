import type { HeadConfig } from 'vitepress';

export const sharedHead: HeadConfig[] = [
  ['meta', { name: 'description', content: 'HTWK Linktree' }],
  ['meta', { name: 'application-name', content: 'HTWK Linktree' }],
  ['meta', { name: 'apple-mobile-web-app-title', content: 'HTWK Linktree' }],
  ['meta', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' }],
  ['meta', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' }],
  ['meta', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
  ['meta', { rel: 'shortcut icon', href: '/favicon.ico' }],
  [
    'meta',
    {
      name: 'keywords',
      content:
        'HTWK, Hochschule für Technik Wirtschaft und Kultur Leipzig, HTWK Leipzig, Leipzig, Links, HTWK Links, HTWK Linktree, Linktree, Quicklinks, HTWK Quicklinks',
    },
  ],
];

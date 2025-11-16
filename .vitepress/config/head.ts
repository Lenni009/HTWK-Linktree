import type { HeadConfig } from 'vitepress';

export const sharedHead: HeadConfig[] = [
  ['meta', { name: 'description', content: 'Links zu HTWK Websites' }],
  ['meta', { name: 'application-name', content: 'HTWK Linktree' }],
  ['meta', { name: 'apple-mobile-web-app-title', content: 'HTWK Linktree' }],
  ['link', { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' }],
  ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' }],
  ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' }],
  ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
  ['link', { rel: 'shortcut icon', href: '/favicon.ico' }],
  ['link', { rel: 'manifest', href: '/site.manifest' }],
  [
    'meta',
    {
      name: 'keywords',
      content:
        'HTWK, Hochschule für Technik Wirtschaft und Kultur Leipzig, HTWK Leipzig, Leipzig, Links, HTWK Links, HTWK Linktree, Linktree, Quicklinks, HTWK Quicklinks',
    },
  ],
];

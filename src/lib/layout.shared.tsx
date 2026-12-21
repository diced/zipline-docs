import { IconBook2, IconHistory, IconLayoutGrid, IconPhoto } from '@tabler/icons-react';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
      transparentMode: 'top',
    },
    githubUrl: `https://github.com/${gitConfig.user}/zipline`,
    links: [
      {
        text: 'Features',
        icon: <IconLayoutGrid aria-hidden />,
        url: '/#features',
        active: 'url',
        on: 'nav',
      },
      {
        text: 'Screenshots',
        icon: <IconPhoto aria-hidden />,
        url: '/#screenshots',
        active: 'url',
        on: 'nav',
      },
      {
        text: 'Documentation',
        icon: <IconBook2 aria-hidden />,
        url: '/docs/get-started',
        active: 'nested-url',
        on: 'nav',
      },
      {
        text: 'Releases',
        icon: <IconHistory aria-hidden />,
        url: '/releases',
        active: 'nested-url',
        on: 'nav',
      },
    ],
  };
}

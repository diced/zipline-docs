import { RootProvider } from 'fumadocs-ui/provider/next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { Metadata } from 'next';

import './global.css';
import { siteMetadata } from '@/lib/site-metadata';
import { source } from '@/lib/source';
import { Banner } from '@/components/banner';
import CustomSearchDialog from '@/components/search';
import Script from 'next/script';
import { Footer } from '@/components/footer';
import { Navbar } from '@/components/navbar';
import { SidebarProvider } from '@/components/docs-sidebar/base';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = siteMetadata;

const ANNOUNCEMENT_IDS = {
  'v4-migration': 'v4-1',
  stars: 'stars-1',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='en' className={`${inter.variable} ${jetBrainsMono.variable}`} suppressHydrationWarning>
      <Script
        async
        src='https://analytics_.diced.sh/script.js'
        data-website-id='b67b1a7b-fc2f-4fe7-b6aa-f56d4bbe9c4f'
      />
      <Script
        type='module'
        src='https://static.cloudflareinsights.com/beacon.min.js'
        data-cf-beacon='{"token": "da4958d241a54c3d9e71712c2c41a5ea"}'
      />

      <body className='flex min-h-screen flex-col font-sans antialiased [--fd-site-nav-height:4rem]'>
        <Banner
          id={ANNOUNCEMENT_IDS['stars']}
          rainbowColors={[
            'var(--color-blue-400)',
            'var(--color-blue-600)',
            'var(--color-blue-400)',
            'var(--color-blue-600)',
            'var(--color-blue-400)',
            'var(--color-blue-600)',
          ]}
          variant='rainbow'
          height='3rem'
        >
          <span className='text-balance max-sm:mx-5 max-sm:text-xs'>
            ⭐ If you find Zipline useful, please consider giving it a star on{' '}
            <a
              className='underline decoration-blue-500 hover:decoration-2'
              href='https://github.com/diced/zipline'
            >
              GitHub
            </a>
            ! ⭐
          </span>
        </Banner>
        <RootProvider
          search={{
            SearchDialog: CustomSearchDialog,
            links: source.getPages().map((page) => [page.data.title, page.url]),
          }}
        >
          <SidebarProvider>
            <Navbar />
            <div id='main-content'>{children}</div>
            <Footer />
          </SidebarProvider>
        </RootProvider>
      </body>
    </html>
  );
}

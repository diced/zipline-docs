import type { Metadata } from 'next';
import { cn } from '@/lib/cn';
import { getStars } from '@/lib/github';
import { GuideButton, HeroButtons, SupportButtons } from '@/components/home/home-buttons';
import { HomeFeatures } from '@/components/home/home-features';
import { HomeMotion } from '@/components/home/home-motion';
import { HomeScreenshots } from '@/components/home/home-screenshots';
import { FeaturedUploader, HomeUploaders } from '@/components/home/home-uploaders';
import { MacTerminal } from '@/components/home/mac';
import styles from './hero.module.css';

const description = 'Share screenshots, files, and short links from a server you control.';
const sectionTitle = 'text-center text-4xl font-bold tracking-tight sm:text-5xl';
const sectionSpacing = 'mt-[clamp(12rem,26svh,16rem)] sm:mt-[clamp(17rem,38svh,26rem)]';

export const metadata: Metadata = {
  title: { absolute: 'Zipline' },
  description,
  openGraph: {
    url: 'https://zipline.diced.sh',
    title: 'Zipline',
    description,
    images: [{ url: '/img/og-banner.png' }],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default async function HomePage() {
  const stars = await getStars();

  return (
    <HomeMotion className='mx-auto w-full max-w-(--fd-layout-width,1400px) px-6 md:px-8'>
      <section aria-labelledby='zipline' className={styles.hero}>
        <h1 id='zipline' className={styles.title}>
          Zipline
        </h1>
        <p className={styles.description}>{description}</p>
        <HeroButtons />
        <FeaturedUploader name='ShareX' className={styles.sharex} />
        <FeaturedUploader name='Flameshot' className={styles.flameshot} />
        <FeaturedUploader name='Apple Shortcuts' className={styles.shortcuts} />
      </section>

      <section
        id='features'
        className={cn(
          styles.features,
          'mt-[clamp(7rem,14svh,10rem)] scroll-mt-36 sm:mt-[clamp(11rem,21svh,16rem)]',
        )}
      >
        <h2 data-reveal className={sectionTitle}>
          Features
        </h2>
        <HomeFeatures />
      </section>

      <section id='screenshots' className={cn(sectionSpacing, 'scroll-mt-36')}>
        <h2 data-reveal className={sectionTitle}>
          Inside Zipline
        </h2>
        <HomeScreenshots />
      </section>

      <section id='uploaders' className={cn(sectionSpacing, 'scroll-mt-36')}>
        <h2 data-reveal className={sectionTitle}>
          Uploaders
        </h2>
        <HomeUploaders />
      </section>

      <section
        className={cn(
          sectionSpacing,
          'mx-auto grid max-w-[64rem] items-center gap-10 md:grid-cols-2 lg:gap-16',
        )}
      >
        <div data-reveal className='text-center md:text-left'>
          <h2 className='text-4xl font-bold tracking-tight lg:text-5xl'>Run Zipline</h2>
          <p className='mx-auto mt-4 mb-6 max-w-sm text-balance text-gray-500 sm:text-lg md:mx-0 dark:text-gray-300'>
            Set up Zipline and PostgreSQL on your server with Docker Compose.
          </p>
          <GuideButton href='/docs/get-started/docker'>Docker setup guide</GuideButton>
        </div>
        <div className='min-w-0 text-xs sm:text-sm lg:text-base'>
          <MacTerminal />
        </div>
      </section>

      <section
        data-reveal
        className={cn(
          sectionSpacing,
          'faded-divider mx-auto flex max-w-[64rem] flex-col items-center justify-between gap-6 border-t py-24 text-center',
          'md:flex-row md:gap-12 md:py-34 md:text-left',
        )}
      >
        <div>
          <h2 className='text-2xl font-semibold tracking-tight sm:text-3xl'>Support Zipline</h2>
          <p className='mt-2 max-w-lg text-pretty text-gray-500 dark:text-gray-300'>
            I build Zipline in my free time. Stars help others find the project, and sponsorships help me keep
            working on it.
          </p>
        </div>
        <SupportButtons stars={stars} />
      </section>
    </HomeMotion>
  );
}

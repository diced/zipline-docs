import type { Metadata } from 'next';
import Link from 'fumadocs-core/link';
import { IconArrowUpRight, IconChevronDown, IconRefresh } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { getReleases, type GithubRelease } from '@/lib/github';

const description = 'Browse the latest Zipline v4 releases with full changelogs from GitHub.';

export const metadata: Metadata = {
  title: 'Releases',
  description,
  openGraph: {
    url: 'https://zipline.diced.sh/releases',
    title: 'Releases · Zipline',
    description,
    images: [{ url: '/img/og-banner.png' }],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export const revalidate = 3600;

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

function formatDate(value: string | null) {
  const timestamp = Date.parse(value ?? '');
  return Number.isNaN(timestamp) ? 'Unknown date' : dateFormatter.format(timestamp);
}

function ReleaseEntry({ release, isLatest }: { release: GithubRelease; isLatest: boolean }) {
  const anchorId = release.tag_name.replace(/[^\w.-]/g, '');

  return (
    <li className='relative border-l border-fd-border/70 pl-5 md:pl-8'>
      <details id={anchorId} open={isLatest} className='group scroll-mt-32 border-b border-fd-border/60'>
        <summary
          className={cn(
            'flex cursor-pointer list-none items-start justify-between gap-3 py-5 outline-offset-4',
            'transition-colors hover:text-blue-600 dark:hover:text-blue-300 [&::-webkit-details-marker]:hidden',
          )}
        >
          <span
            aria-hidden
            className={cn(
              'absolute top-[34px] left-0 size-2.5 -translate-1/2 rounded-full ring-4 ring-fd-background',
              isLatest
                ? 'bg-blue-500 dark:bg-blue-400'
                : 'bg-gray-200 group-open:bg-blue-400 dark:bg-gray-600',
            )}
          />
          <span className='min-w-0 wrap-anywhere'>
            <span className='flex flex-wrap items-center gap-2.5'>
              <span className='font-mono text-xl font-semibold tracking-tight'>{release.tag_name}</span>
              {isLatest && (
                <span className='rounded-md bg-blue-500/10 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:bg-blue-400/15 dark:text-blue-300'>
                  Latest
                </span>
              )}
              {release.prerelease && (
                <span className='rounded-md bg-fd-muted px-2 py-0.5 text-xs font-medium text-gray-600 dark:text-gray-200'>
                  Pre-release
                </span>
              )}
            </span>
            <time
              className='mt-1 block text-sm text-gray-500 md:absolute md:top-6 md:right-full md:mt-0 md:w-44 dark:text-gray-300'
              dateTime={release.published_at ?? undefined}
            >
              {formatDate(release.published_at)}
            </time>
            {release.name && release.name !== release.tag_name && (
              <span className='mt-1 block text-sm text-gray-500 dark:text-gray-300'>{release.name}</span>
            )}
          </span>
          <IconChevronDown
            aria-hidden
            className='mt-1 mr-10 size-5 shrink-0 group-open:rotate-180 motion-safe:transition-transform md:mr-24'
          />
        </summary>
        {release.body ? (
          <div
            className={cn(
              'prose prose-sm pb-8 wrap-anywhere [&_pre]:overflow-x-auto',
              '[&_a]:text-blue-600 dark:[&_a]:text-blue-300',
            )}
            dangerouslySetInnerHTML={{ __html: release.body }}
          />
        ) : (
          <p className='pb-6 text-sm text-gray-500 dark:text-gray-300'>Release notes are unavailable.</p>
        )}
      </details>
      <a
        href={release.html_url}
        target='_blank'
        rel='noreferrer noopener'
        aria-label={`View ${release.tag_name} on GitHub`}
        className={cn(
          'absolute top-4 right-0 inline-flex h-9 items-center gap-1 rounded-md px-2 text-sm',
          'text-gray-500 transition-colors hover:bg-fd-muted hover:text-fd-foreground dark:text-gray-300',
        )}
      >
        <span className='hidden md:inline'>GitHub</span>
        <IconArrowUpRight aria-hidden className='size-4' />
      </a>
    </li>
  );
}

export default async function ReleasesPage() {
  const releases = await getReleases();
  const latestTag = releases?.find((r) => !r.prerelease)?.tag_name;

  return (
    <section className='mx-auto w-full max-w-[1004px] px-6 py-12 md:px-8 md:py-20'>
      <header
        className={cn(
          'faded-divider grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 border-b pb-6',
          'sm:grid-cols-[1fr_auto_auto] sm:gap-5 sm:pb-8',
        )}
      >
        <h1 className='text-4xl font-bold tracking-[-0.045em] sm:text-5xl'>Releases</h1>
        <span className='inline-flex items-center gap-2 text-sm text-gray-500 max-sm:row-start-2 dark:text-gray-300'>
          <IconRefresh aria-hidden className='size-3.5' />
          Updates hourly
        </span>
        <Link
          href='https://github.com/diced/zipline/releases'
          className='inline-flex items-center gap-1.5 rounded-lg border border-fd-border/80 px-3 py-2 text-sm font-medium transition-colors hover:bg-fd-muted sm:px-3.5'
        >
          <span>
            <span className='max-sm:sr-only'>All releases on </span>GitHub
          </span>
          <IconArrowUpRight aria-hidden className='size-4' />
        </Link>
      </header>

      {releases?.length ? (
        <ol className='ml-1 md:ml-44'>
          {releases.map((release) => (
            <ReleaseEntry
              key={release.tag_name}
              release={release}
              isLatest={release.tag_name === latestTag}
            />
          ))}
        </ol>
      ) : (
        <p className='py-10 text-gray-500 dark:text-gray-300'>
          {releases === null ? 'Unable to load releases from GitHub.' : 'No releases available.'}
        </p>
      )}
    </section>
  );
}

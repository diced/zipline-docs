import Link from 'fumadocs-core/link';
import { IconChevronRight } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import {
  ChunkedUpload,
  DiscordMessage,
  FileProtection,
  FileStack,
  Passkey,
  ShortLink,
  ThemeSwatches,
  Translations,
  UploadRequest,
  UsageChart,
} from './feature-previews';
import { MoreFeatures } from './more-features';
import styles from './home-features.module.css';

type HomeFeature = {
  title: string;
  description: string;
  href: string;
  className?: string;
  preview: React.ComponentType;
};

const homeFeatures: HomeFeature[] = [
  {
    title: 'File storage',
    description: 'Zipline stores uploads on disk or in an S3-compatible bucket.',
    href: '/docs/config/datasource',
    className: 'lg:col-span-7',
    preview: FileStack,
  },
  {
    title: 'Usage metrics',
    description: 'The dashboard tracks storage usage and views for files and short links.',
    href: '/docs/guides/variables#user-metrics',
    className: 'lg:col-span-5',
    preview: UsageChart,
  },
  {
    title: 'Short links',
    description: 'You can choose the path for a short URL or let Zipline generate one.',
    href: '/docs/api/api/user/urls/post',
    preview: ShortLink,
  },
  {
    title: 'Custom themes',
    description: 'Each theme is a JSON file that defines the colors and fonts.',
    href: '/docs/guides/themes',
    preview: ThemeSwatches,
  },
  {
    title: 'Translations',
    description: 'Zipline now offers 13 language options, including French and Japanese.',
    href: '/docs/translations',
    preview: Translations,
  },
  {
    title: 'Zipline API',
    description: 'A POST request to /api/upload returns a URL for each file.',
    href: '/docs/api',
    className: 'lg:col-span-5',
    preview: UploadRequest,
  },
  {
    title: 'Discord notifications',
    description: 'Zipline can post to a Discord channel when someone uploads a file or shortens a URL.',
    href: '/docs/guides/discord-webhooks',
    className: 'lg:col-span-7',
    preview: DiscordMessage,
  },
  {
    title: 'File protection',
    description: 'Files can require a password or expire after a set time or number of views.',
    href: '/docs/guides/upload-options#headers',
    preview: FileProtection,
  },
  {
    title: 'Chunked uploads',
    description: 'Zipline accepts large files in chunks and combines them on the server.',
    href: '/docs/api/chunked-uploads',
    preview: ChunkedUpload,
  },
  {
    title: 'Passkeys',
    description: 'A passkey lets you sign in with a fingerprint, face scan, or device PIN.',
    href: '/docs/guides/passkeys',
    preview: Passkey,
  },
];

function FeatureCard({ title, description, href, preview: Preview, className }: HomeFeature) {
  return (
    <Link href={href} data-reveal className={cn(styles.panel, 'lg:col-span-4', className)}>
      <div aria-hidden className={styles.preview}>
        <Preview />
      </div>
      <div className='px-2 sm:px-7'>
        <h3 className='flex items-center justify-center gap-1 text-xl font-semibold tracking-tight sm:text-2xl'>
          {title}
          <IconChevronRight aria-hidden className='size-4 shrink-0 text-fd-muted-foreground sm:size-5' />
        </h3>
        <p className='mx-auto mt-2 max-w-[40ch] text-[0.9375rem] leading-6 text-balance text-gray-500 sm:text-base dark:text-gray-300'>
          {description}
        </p>
      </div>
    </Link>
  );
}

export function HomeFeatures() {
  return (
    <div className='mx-auto mt-4 max-w-[70rem] sm:mt-6'>
      <div className='grid overflow-clip md:grid-cols-2 lg:grid-cols-12'>
        {homeFeatures.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>

      <MoreFeatures />
    </div>
  );
}

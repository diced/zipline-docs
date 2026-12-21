import Image from 'next/image';
import {
  IconCheck,
  IconEye,
  IconFingerprint,
  IconLanguage,
  IconLink,
  IconLock,
  IconMovie,
} from '@tabler/icons-react';
import dashboard from '@/../public/img/screenshot-1-dark.png';
import { cn } from '@/lib/cn';
import styles from './feature-previews.module.css';

function Thumbnail({ photo }: { photo: 'forest' | 'mountains' | 'ocean' }) {
  return (
    <span className={cn(styles.thumbnail, styles[photo])}>
      <Image src={dashboard} alt='' sizes='(max-width: 640px) 140vw, 880px' />
    </span>
  );
}

export function FileStack() {
  return (
    <div className={styles.photos}>
      <Thumbnail photo='forest' />
      <Thumbnail photo='mountains' />
      <Thumbnail photo='ocean' />
    </div>
  );
}

export function UsageChart() {
  const curve =
    'M0 134 C26 140 35 109 56 113 S85 130 111 106 S134 88 156 92 S175 69 202 88 S240 95 256 79 S282 40 301 53 S328 76 347 56 Q366 40 378 40 C395 40 409 25 420 22';

  return (
    <div className={styles.chart}>
      <svg viewBox='0 0 420 160' preserveAspectRatio='none' fill='none'>
        <defs>
          <linearGradient id='views-fill' x1='0' y1='0' x2='0' y2='1'>
            <stop stopColor='currentColor' stopOpacity='.36' />
            <stop offset='1' stopColor='currentColor' stopOpacity='0' />
          </linearGradient>
        </defs>
        <path d={`${curve} V160 H0Z`} fill='url(#views-fill)' />
        <path d='M378 40 V150' stroke='currentColor' strokeDasharray='3 4' opacity='.5' />
        <path d={curve} stroke='currentColor' strokeWidth='2.5' vectorEffect='non-scaling-stroke' />
      </svg>
      <span className={styles.views}>
        <IconEye className='size-4' /> 2,015 views
      </span>
    </div>
  );
}

export function ShortLink() {
  return (
    <div className={styles.links}>
      <span>https://zipline.local/u/uGILmB.png</span>
      <span>
        <IconLink className='size-4' /> https://zipline.local/go/photo
      </span>
    </div>
  );
}

export function ThemeSwatches() {
  return (
    <div className={styles.swatches}>
      <span className='-rotate-62 bg-[#ff5566]' />
      <span className='-rotate-31 bg-[#ffa535]' />
      <span className='bg-[#15bb96]' />
      <span className='rotate-31 bg-[#3785ff]' />
      <span className='rotate-62 bg-[#9157ec]' />
    </div>
  );
}

export function Translations() {
  return (
    <div className='relative ml-8'>
      <IconLanguage className='absolute -top-1 -left-10 size-12 -rotate-12 rounded-xl bg-blue-500 p-2 text-white shadow-md' />
      <div className={cn(styles.window, 'w-44 p-1.5 text-left text-sm font-medium *:px-3 *:py-1.5')}>
        <div lang='en'>English</div>
        <div
          lang='fr'
          className='flex items-center justify-between rounded-md bg-fd-primary/15 text-blue-600 dark:text-blue-300'
        >
          Français <IconCheck className='size-4' />
        </div>
        <div lang='ja'>日本語</div>
      </div>
    </div>
  );
}

export function FileProtection() {
  return (
    <div className={styles.protection}>
      <span>
        <IconLock className='size-5 text-teal-600 dark:text-teal-400' /> ••••••••
      </span>
    </div>
  );
}

export function UploadRequest() {
  return (
    <div className={cn(styles.window, 'w-full max-w-64 font-mono text-sm')}>
      <div className='flex gap-1.5 border-b bg-fd-muted/40 px-3 py-2'>
        <span className='size-2.5 rounded-full bg-red-500' />
        <span className='size-2.5 rounded-full bg-yellow-500' />
        <span className='size-2.5 rounded-full bg-green-500' />
      </div>
      <div className='px-5 py-3 text-left'>
        <span className='font-semibold text-blue-600 dark:text-blue-300'>POST</span> /api/upload
        <div className='mt-1 flex items-center gap-2'>
          <IconCheck className='size-4 text-emerald-600 dark:text-emerald-400' /> mountains.jpg
        </div>
      </div>
    </div>
  );
}

export function DiscordMessage() {
  return (
    <div className={cn(styles.window, 'flex items-center gap-3 p-3 text-left text-sm sm:p-4')}>
      <Image src='/img/zipline.svg' alt='' width={36} height={36} className='shrink-0' />
      <div>
        <div className='flex items-center gap-1.5 font-semibold'>
          Zipline <span className='rounded bg-[#5865f2] px-1 text-[10px] leading-4 text-white'>APP</span>
        </div>
        <div className='mt-1'>
          Uploaded <span className='text-blue-600 dark:text-blue-300'>mountains.jpg</span>
        </div>
      </div>
      <Thumbnail photo='mountains' />
    </div>
  );
}

export function ChunkedUpload() {
  return (
    <div className={cn(styles.window, 'w-full max-w-60 p-4 text-sm font-medium')}>
      <div className='flex items-center gap-2'>
        <IconMovie className='size-5 text-blue-500 dark:text-blue-300' />
        summit.mp4
        <span className='ml-auto font-mono text-blue-600 dark:text-blue-300'>75%</span>
      </div>
      <div className='mt-3 grid grid-cols-12 gap-1'>
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={cn('h-2 rounded-sm', i < 9 ? 'bg-fd-primary' : 'bg-fd-border')} />
        ))}
      </div>
    </div>
  );
}

export function Passkey() {
  return (
    <div className={styles.passkey}>
      <IconFingerprint className='size-14' stroke={1.5} />
      <IconCheck
        className='absolute -right-2 -bottom-1 size-8 rounded-full border-2 border-fd-background bg-emerald-500 p-1'
        stroke={3}
      />
    </div>
  );
}

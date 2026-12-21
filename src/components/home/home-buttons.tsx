import Link from 'fumadocs-core/link';
import { IconHeart, IconStar } from '@tabler/icons-react';
import { SearchTrigger } from '@/layouts/shared/slots/search-trigger';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/cn';

const primaryButton = cn(
  buttonVariants({ color: 'primary', size: 'cta' }),
  'group w-full max-w-sm md:w-auto',
);

export function GuideButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={primaryButton}>
      {children}
    </Link>
  );
}

export function HeroButtons() {
  return (
    <div className='mt-8 flex w-full max-w-sm flex-col justify-center gap-4 md:flex-row md:gap-6'>
      <GuideButton href='/docs/get-started'>Get started</GuideButton>
      <SearchTrigger
        hideIfDisabled
        aria-label='Search documentation'
        color='secondary'
        size='cta'
        className='w-full md:w-auto'
      >
        Search docs
      </SearchTrigger>
    </div>
  );
}

export function SupportButtons({ stars }: { stars: number }) {
  return (
    <div className='flex w-full max-w-sm flex-col gap-4 md:w-auto md:max-w-none md:shrink-0 lg:flex-row'>
      <Link href='https://github.com/diced/zipline' className={primaryButton}>
        GitHub
        <IconStar aria-hidden className='size-4 transition-colors group-hover:fill-yellow-500' />
        {stars > 0 && (
          <span className='text-sm'>
            {new Intl.NumberFormat('en', { notation: 'compact' }).format(stars)}
          </span>
        )}
      </Link>
      <Link href='https://github.com/sponsors/diced' className={primaryButton}>
        Sponsor on GitHub
        <IconHeart aria-hidden className='size-4 transition-colors group-hover:fill-red-400' />
      </Link>
    </div>
  );
}

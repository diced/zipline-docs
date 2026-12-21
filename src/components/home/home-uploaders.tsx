import Link from 'fumadocs-core/link';
import Image from 'next/image';
import { cn } from '@/lib/cn';

type HomeUploader = {
  platform: string;
  href: string;
  icon: string;
  className?: string;
  iconClassName?: string;
};

const uploaders = {
  ShareX: {
    platform: 'Windows',
    href: '/docs/guides/uploaders/windows-sharex',
    icon: 'sharex.svg',
    className: 'bg-linear-to-b from-white to-[#ced9ec]',
    iconClassName: 'size-[66%]',
  },
  Flameshot: {
    platform: 'Linux',
    href: '/docs/guides/uploaders/flameshot',
    icon: 'flameshot.svg',
    className: 'bg-[#8800aa] after:bg-linear-to-b after:from-pink-500/40 after:to-transparent',
  },
  ishare: {
    platform: 'macOS',
    href: '/docs/guides/uploaders/macos-ishare',
    icon: 'ishare.png',
    iconClassName: 'scale-125', // The macOS icon includes transparent padding.
  },
  iTake: {
    platform: 'macOS',
    href: '/docs/guides/uploaders/macos-itake',
    icon: 'itake.png',
  },
  'Apple Shortcuts': {
    platform: 'iOS / macOS',
    href: '/docs/guides/uploaders/ios-shortcuts',
    icon: 'shortcuts.png',
  },
  xshare: {
    platform: 'Android',
    href: '/docs/guides/uploaders/android-xshare',
    icon: 'xshare.png',
    className: 'bg-linear-to-b from-[#dffffc] to-[#65ded7]',
    iconClassName: 'size-[82%]',
  },
  'Shell script': {
    platform: 'Cross-platform',
    href: '/docs/guides/uploaders/shell-script',
    icon: 'terminal.svg',
    className: 'bg-linear-to-b from-[#525969] to-[#12151e]',
    iconClassName: 'size-[82%] invert',
  },
} satisfies Record<string, HomeUploader>;

function UploaderIcon({ uploader, className }: { uploader: HomeUploader; className: string }) {
  return (
    <span
      className={cn(
        'relative grid place-items-center overflow-hidden rounded-[25%] shadow-lg',
        'after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_1.5px_1px_#ffffff80,inset_0_-3px_3px_#0003,inset_0_0_0_1px_#ffffff24]',
        'motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1',
        uploader.className,
        className,
      )}
    >
      <Image
        src={`/img/uploaders/${uploader.icon}`}
        alt=''
        width={64}
        height={64}
        unoptimized
        className={cn('size-full', uploader.iconClassName)}
      />
    </span>
  );
}

export function FeaturedUploader({ name, className }: { name: keyof typeof uploaders; className: string }) {
  const uploader = uploaders[name];

  return (
    <Link
      href={uploader.href}
      aria-label={`${name} setup guide`}
      className={cn('group absolute rounded-[25%] focus-visible:outline-offset-4', className)}
    >
      <UploaderIcon uploader={uploader} className='size-full shadow-[0_14px_30px_-10px_#0616344d]' />
    </Link>
  );
}

export function HomeUploaders() {
  return (
    <ul className='mx-auto mt-10 flex max-w-lg flex-wrap gap-y-8 text-center sm:mt-14 lg:max-w-[70rem]'>
      {Object.entries(uploaders).map(([name, uploader], index) => (
        <li
          key={name}
          data-reveal
          style={{ animationDelay: `${index * 50}ms` }}
          className='w-1/4 grow lg:w-1/7'
        >
          <Link
            href={uploader.href}
            className='group inline-flex max-w-full flex-col items-center rounded-xl focus-visible:outline-offset-4'
          >
            <UploaderIcon uploader={uploader} className='mb-3 size-12 sm:mb-4 sm:size-16' />
            <span
              className={cn(
                'text-[0.6875rem] font-semibold tracking-tight min-[390px]:text-xs sm:text-sm lg:text-base',
                'transition-colors group-hover:text-fd-primary group-focus-visible:text-fd-primary',
              )}
            >
              {name}
            </span>
            <span className='mt-1 text-[0.6875rem] text-gray-500 sm:text-xs lg:text-sm dark:text-gray-300'>
              {uploader.platform}
            </span>
            <span className='sr-only'> setup guide</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

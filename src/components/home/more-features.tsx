import Link from 'fumadocs-core/link';
import {
  IconAppWindow,
  IconArrowUpRight,
  IconBrandDocker,
  IconBrandOauth,
  IconChevronDown,
  IconDeviceDesktopDown,
  IconFolderShare,
  IconPhotoCog,
  IconPhotoVideo,
  IconSettings,
  IconShieldCheck,
  IconTags,
  IconUserPlus,
  IconVideo,
  IconWebhook,
  type TablerIcon,
} from '@tabler/icons-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/cn';

type AdditionalFeature = {
  title: string;
  description: string;
  href?: string;
  icon: TablerIcon;
};

const moreFeatures: AdditionalFeature[] = [
  {
    title: 'Docker Compose',
    description: 'The Compose file starts Zipline and PostgreSQL together.',
    href: '/docs/get-started/docker',
    icon: IconBrandDocker,
  },
  {
    title: 'Server settings',
    description: 'Most settings are available in the dashboard or as environment variables.',
    href: '/docs/config/settings',
    icon: IconSettings,
  },
  {
    title: 'File previews',
    description: 'The file viewer displays images, plays videos, and highlights code.',
    href: '/docs/guides/view-routes',
    icon: IconPhotoVideo,
  },
  {
    title: 'Shared folders',
    description: 'Anyone with the link can browse the files in a public folder.',
    href: '/docs/guides/upload-options#public-folders',
    icon: IconFolderShare,
  },
  {
    title: 'Tags',
    description: 'You can search for files by tag. Each tag has a name and a color.',
    icon: IconTags,
  },
  {
    title: 'Embeds',
    description: 'Link previews in Discord and Slack can include the file name and size.',
    href: '/docs/guides/view-routes#embeds',
    icon: IconAppWindow,
  },
  {
    title: 'HTTP webhooks',
    description: 'Each upload or shortened URL can trigger a JSON POST request.',
    href: '/docs/guides/http-webhooks',
    icon: IconWebhook,
  },
  {
    title: 'OAuth2',
    description: 'Users can sign in through Discord, GitHub, Google, or an OIDC provider.',
    href: '/docs/guides/oauth',
    icon: IconBrandOauth,
  },
  {
    title: 'Two-factor authentication',
    description: 'Zipline supports six-digit codes from authenticator apps.',
    href: '/docs/guides/2fa',
    icon: IconShieldCheck,
  },
  {
    title: 'Image compression',
    description: 'You can set the compression level and output format for each upload.',
    href: '/docs/guides/upload-options#image-compression',
    icon: IconPhotoCog,
  },
  {
    title: 'Video thumbnails',
    description: 'FFmpeg generates thumbnails on a schedule or on demand.',
    href: '/docs/guides/thumbnails',
    icon: IconVideo,
  },
  {
    title: 'Progressive web app',
    description: 'You can install Zipline as an app from a supported browser.',
    icon: IconDeviceDesktopDown,
  },
  {
    title: 'Invites and quotas',
    description: 'Admins can create invite links and set storage limits for each user.',
    icon: IconUserPlus,
  },
];

export function MoreFeatures() {
  return (
    <Collapsible className='mt-3'>
      <CollapsibleTrigger
        className={cn(
          'group mx-auto flex cursor-pointer items-center gap-2 rounded-lg px-4 py-3 font-medium',
          'text-blue-600 transition-colors hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-100',
        )}
      >
        More features
        <IconChevronDown
          aria-hidden
          className='size-4 group-data-[state=open]:rotate-180 motion-safe:transition-transform motion-safe:duration-300'
        />
      </CollapsibleTrigger>
      <CollapsibleContent className='[animation-duration:300ms]! motion-reduce:animate-none!'>
        <ul className='-mx-4 mt-6 flex flex-wrap justify-center gap-y-7'>
          {moreFeatures.map(({ title, description, href, icon: Icon }) => (
            <li key={title} className='flex w-full gap-3 px-4 sm:w-1/2 lg:w-1/4'>
              <Icon aria-hidden className='mt-0.5 size-5 shrink-0 text-fd-primary' />
              <div>
                <h3 className='font-semibold'>
                  {href ? (
                    <Link href={href} className='inline-flex items-center gap-1 hover:underline'>
                      {title}
                      <IconArrowUpRight aria-hidden className='size-4 text-fd-muted-foreground' />
                    </Link>
                  ) : (
                    title
                  )}
                </h3>
                <p className='mt-1 text-sm text-gray-500 dark:text-gray-300'>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}

import { IconBrandDiscordFilled, IconBrandGithubFilled } from '@tabler/icons-react';
import Link from 'fumadocs-core/link';
import { appName } from '@/lib/shared';
import { footerColumns, type FooterLink } from '@/lib/footer-links';
import { cn } from '@/lib/cn';

const year = new Date().getFullYear();

function FooterNavLink({ item }: { item: FooterLink }) {
  // Don't prefetch off-site redirects as app routes.
  const Anchor = item.redirect ? 'a' : Link;

  return (
    <Anchor
      href={item.href}
      className='rounded-md py-1 text-sm text-fd-muted-foreground transition-colors hover:text-fd-primary'
      data-umami-event={item.event}
    >
      {item.title}
    </Anchor>
  );
}

export function Footer({
  className,
  variant = 'default',
}: {
  className?: string;
  variant?: 'default' | 'docs';
}) {
  const isDocs = variant === 'docs';

  return (
    <footer
      className={cn(
        'faded-divider border-t bg-fd-background',
        variant === 'default' && 'mt-auto',
        isDocs &&
          'site-footer-docs mt-16 w-[calc(100%+2rem)] max-w-none not-prose -mx-4 md:-mx-6 md:w-[calc(100%+3rem)] xl:-mx-8 xl:w-[calc(100%+4rem)]',
        className,
      )}
    >
      <div
        className={cn(
          'w-full py-16 md:py-20',
          isDocs ? 'px-4 md:px-6 xl:px-8' : 'mx-auto max-w-(--fd-layout-width,1400px) px-6 sm:px-8',
        )}
      >
        <div className='flex flex-col items-center justify-between gap-12 xl:flex-row xl:items-start'>
          <div className='flex flex-col items-center xl:items-start'>
            <div className='flex items-center gap-4'>
              <p className='text-3xl font-bold tracking-tight sm:text-4xl'>{appName}</p>
              <div className='flex items-center gap-3'>
                <a
                  href='/github'
                  aria-label='GitHub'
                  className='text-fd-foreground transition-colors hover:text-fd-muted-foreground'
                  data-umami-event='footer_link_github'
                >
                  <IconBrandGithubFilled aria-hidden />
                </a>
                <a
                  href='/discord'
                  aria-label='Discord'
                  className='text-[#5865F2] transition-colors hover:text-[#4750b5]'
                  data-umami-event='footer_link_discord'
                >
                  <IconBrandDiscordFilled aria-hidden />
                </a>
              </div>
            </div>

            <p className='mt-4 text-center text-sm text-fd-muted-foreground xl:text-start'>
              © {year}{' '}
              <a
                href='https://github.com/diced/'
                className='hover:text-fd-foreground hover:underline'
                data-umami-event='footer_link_github_com_diced'
              >
                diced
              </a>
              .{' '}
              <a
                href='https://github.com/diced/zipline/tree/trunk/LICENSE'
                className='hover:text-fd-foreground hover:underline'
                data-umami-event='footer_link_license'
              >
                All rights reserved.
              </a>
            </p>
          </div>

          <div
            className={cn(
              'grid w-full grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4',
              !isDocs && 'max-w-3xl xl:max-w-none',
              isDocs && 'xl:gap-x-16',
            )}
          >
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className='text-base font-medium text-fd-foreground'>{column.title}</p>
                <nav className='mt-3 flex flex-col gap-1'>
                  {column.items.map((item) => (
                    <FooterNavLink key={item.href} item={item} />
                  ))}
                </nav>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

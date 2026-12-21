'use client';

import { useSyncExternalStore } from 'react';
import { usePathname } from 'fumadocs-core/framework';
import Link from 'fumadocs-core/link';
import { useMediaQuery } from 'fumadocs-core/utils/use-media-query';
import { useIsScrollTop } from 'fumadocs-ui/utils/use-is-scroll-top';
import { IconArrowUpRight, IconLayoutSidebar, IconMenu2, IconX } from '@tabler/icons-react';
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { buttonVariants } from '@/components/ui/button';
import { isLinkItemActive, LinkItem, type LinkItemType, useLinkItems } from '@/layouts/shared';
import { SearchTrigger, FullSearchTrigger } from '@/layouts/shared/slots/search-trigger';
import { ThemeSwitch } from '@/layouts/shared/slots/theme-switch';
import { SidebarTrigger } from '@/components/docs-sidebar/base';
import { baseOptions } from '@/lib/layout.shared';
import { appName, docsRoute } from '@/lib/shared';
import { cn } from '@/lib/cn';

const options = baseOptions();
const iconSize = 'size-10 md:size-9';
const iconButton = buttonVariants({ color: 'ghost', size: 'icon', className: iconSize });

function isSecondary(item: LinkItemType) {
  if ('secondary' in item && item.secondary != null) return item.secondary;
  return item.type === 'icon';
}

function subscribeToHash(notify: () => void) {
  window.addEventListener('hashchange', notify);
  return () => window.removeEventListener('hashchange', notify);
}

function NavLink({
  item,
  current,
  mobile = false,
}: {
  item: LinkItemType;
  current: string;
  mobile?: boolean;
}) {
  if (item.type === 'custom') return item.children;
  if (item.type === 'menu') return null;

  const active = item.url.startsWith(`${docsRoute}/`)
    ? current.startsWith(`${docsRoute}/`)
    : isLinkItemActive(item, current);
  const iconOnly = item.type === 'icon' && !mobile;
  const label = item.type === 'icon' ? item.label : undefined;
  const link = (
    <LinkItem
      item={item}
      active={active}
      aria-label={label}
      aria-current={active ? 'location' : undefined}
      className={cn(
        iconOnly ? iconButton : buttonVariants({ color: item.type === 'button' ? 'secondary' : undefined }),
        !iconOnly && 'px-2.5 hover:text-blue-600 lg:px-3 dark:hover:text-blue-300',
        mobile && 'h-11 w-full justify-start gap-3 px-3 [&_svg]:size-5',
        active && 'text-blue-600 dark:text-blue-300',
      )}
    >
      {(mobile || iconOnly) && item.icon}
      {!iconOnly && (label ?? item.text)}
      {mobile && item.external && (
        <IconArrowUpRight aria-hidden className='ms-auto text-fd-muted-foreground' />
      )}
    </LinkItem>
  );

  return mobile ? <PopoverClose asChild>{link}</PopoverClose> : link;
}

function MobileMenu({ items, current }: { items: LinkItemType[]; current: string }) {
  const isDesktop = useMediaQuery('(width >= 48rem)');
  if (isDesktop) return null;

  return (
    <div className='flex items-center gap-1 md:hidden'>
      {current.startsWith(docsRoute) && (
        <SidebarTrigger type='button' className={iconButton}>
          <IconLayoutSidebar aria-hidden />
        </SidebarTrigger>
      )}
      <Popover key={current}>
        <PopoverTrigger asChild>
          <button type='button' aria-label='Toggle menu' className={cn(iconButton, 'group')}>
            <IconMenu2 aria-hidden className='group-data-[state=open]:hidden' />
            <IconX aria-hidden className='hidden group-data-[state=open]:block' />
          </button>
        </PopoverTrigger>
        <PopoverContent
          aria-label='Site menu'
          align='end'
          sideOffset={10}
          className='w-[calc(100vw-2rem)] max-w-sm bg-fd-popover/95'
        >
          {items.map((item, i) => (
            <NavLink key={i} item={item} current={current} mobile />
          ))}
        </PopoverContent>
      </Popover>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash,
    () => '',
  );
  const current = pathname === '/' ? pathname + hash : pathname;
  const { navItems, all } = useLinkItems(options);
  const primaryItems = navItems.filter((item) => !isSecondary(item));
  const transparentMode = options.nav?.transparentMode;
  const isTop = useIsScrollTop({ enabled: transparentMode === 'top' }) ?? true;
  const overHero = pathname === '/' && (transparentMode === 'top' ? isTop : transparentMode === 'always');

  return (
    <header
      id='nd-nav'
      className={cn(
        'sticky top-(--fd-banner-height,0px) z-30 shrink-0 border-b transition-colors',
        overHero ? 'border-transparent' : 'border-fd-border/60 bg-fd-background/85 backdrop-blur-xl',
      )}
    >
      <nav
        aria-label='Main'
        className='mx-auto flex h-[calc(var(--fd-site-nav-height)-1px)] max-w-(--fd-layout-width,1400px) items-center justify-between px-4 text-gray-600 md:px-6 lg:px-8 xl:grid xl:grid-cols-[1fr_auto_1fr] dark:text-gray-200'
      >
        <Link
          href={options.nav?.url ?? '/'}
          className='w-fit text-xl font-bold tracking-tight text-fd-foreground'
        >
          {appName}
        </Link>

        <div className='hidden items-center md:flex lg:gap-1'>
          {primaryItems.map((item, i) => (
            <NavLink key={i} item={item} current={current} />
          ))}
        </div>

        <div className='flex items-center justify-end gap-1'>
          <FullSearchTrigger hideIfDisabled className='me-2 hidden w-48 lg:inline-flex xl:w-52' />
          <SearchTrigger hideIfDisabled size='icon' className={cn(iconSize, 'lg:hidden')} />
          <ThemeSwitch className={iconSize} />
          <div className='hidden items-center md:flex'>
            {navItems.filter(isSecondary).map((item, i) => (
              <NavLink key={i} item={item} current={current} />
            ))}
          </div>

          <MobileMenu items={all} current={current} />
        </div>
      </nav>
    </header>
  );
}

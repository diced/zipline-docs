'use client';
import { type ButtonProps, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { IconSearch } from '@tabler/icons-react';
import type { ComponentProps } from 'react';

export interface SearchTriggerProps extends Omit<ComponentProps<'button'>, 'color'>, ButtonProps {
  hideIfDisabled?: boolean;
}

export function SearchTrigger({
  hideIfDisabled,
  children,
  className,
  size = 'icon-sm',
  color = 'ghost',
  ...props
}: SearchTriggerProps) {
  const { setOpenSearch, enabled } = useSearchContext();
  if (hideIfDisabled && !enabled) return null;

  return (
    <button
      type='button'
      data-search=''
      aria-label='Open Search'
      {...props}
      className={cn(buttonVariants({ size, color }), className)}
      onClick={() => setOpenSearch(true)}
    >
      <IconSearch aria-hidden className='size-4' />
      {children}
    </button>
  );
}

export interface FullSearchTriggerProps extends ComponentProps<'button'> {
  hideIfDisabled?: boolean;
}

export function FullSearchTrigger({ hideIfDisabled, ...props }: FullSearchTriggerProps) {
  const { enabled, hotKey, setOpenSearch } = useSearchContext();
  if (hideIfDisabled && !enabled) return null;

  return (
    <button
      type='button'
      data-search-full=''
      aria-label='Search docs'
      {...props}
      className={cn(
        'inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-fd-border/70 bg-fd-secondary/50 px-2 ps-3 text-sm whitespace-nowrap text-gray-500 transition-colors hover:border-fd-border hover:bg-fd-accent hover:text-fd-foreground dark:text-gray-300',
        props.className,
      )}
      onClick={() => setOpenSearch(true)}
    >
      <IconSearch aria-hidden className='size-4' />
      Search docs
      <kbd className='ms-auto inline-flex items-center gap-1 rounded border border-fd-border/70 bg-fd-background/70 px-1.5 py-0.5 text-xs'>
        {hotKey.map((k, i) => (
          <span key={i}>{k.display}</span>
        ))}
      </kbd>
    </button>
  );
}

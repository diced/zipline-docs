'use client';
import { cn } from '@/lib/cn';
import { buttonVariants } from '@/components/ui/button';
import { cva } from 'class-variance-authority';
import { IconDeviceDesktop, IconMoon, IconSun } from '@tabler/icons-react';
import { useTheme } from 'next-themes';
import { type ComponentProps } from 'react';
import { useIsMounted } from '@/lib/use-is-mounted';

const itemVariants = cva('size-6.5 p-1.5 text-fd-muted-foreground', {
  variants: {
    active: {
      true: 'bg-fd-accent text-fd-accent-foreground',
      false: 'text-fd-muted-foreground',
    },
  },
});

const full = [
  ['light', IconSun],
  ['dark', IconMoon],
  ['system', IconDeviceDesktop],
] as const;

export interface ThemeSwitchProps extends ComponentProps<'div'> {
  mode?: 'light-dark' | 'light-dark-system';
}

export function ThemeSwitch({ className, mode = 'light-dark', ...props }: ThemeSwitchProps) {
  const { setTheme, theme, resolvedTheme } = useTheme();
  const mounted = useIsMounted();

  if (mode === 'light-dark') {
    return (
      <button
        type='button'
        className={cn(buttonVariants({ color: 'ghost', size: 'icon' }), className)}
        aria-label='Toggle Theme'
        onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
        data-theme-toggle=''
      >
        <IconMoon aria-hidden className='dark:hidden' />
        <IconSun aria-hidden className='hidden dark:block' />
      </button>
    );
  }

  const value = mounted ? theme : null;

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border p-1 overflow-hidden *:rounded-full',
        className,
      )}
      data-theme-toggle=''
      {...props}
    >
      {full.map(([key, Icon]) => (
        <button
          key={key}
          aria-label={key}
          className={cn(itemVariants({ active: value === key }))}
          onClick={() => setTheme(key)}
        >
          <Icon className='size-full' fill='currentColor' />
        </button>
      ))}
    </div>
  );
}

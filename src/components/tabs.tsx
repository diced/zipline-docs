'use client';

import { type ComponentProps, type ReactNode, useCallback, useState } from 'react';
import { cn } from '../lib/cn';
import * as Unstyled from './ui/tabs';

export interface TabsProps extends Omit<ComponentProps<typeof Unstyled.Tabs>, 'value' | 'onValueChange'> {
  /**
   * Use simple mode instead of advanced usage as documented in https://radix-ui.com/primitives/docs/components/tabs.
   */
  items?: string[];

  /**
   * Shortcut for `defaultValue` when `items` is provided.
   *
   * @defaultValue 0
   */
  defaultIndex?: number;

  /**
   * Additional label in tabs list when `items` is provided.
   */
  label?: ReactNode;
}

export function TabsList(props: ComponentProps<typeof Unstyled.TabsList>) {
  return (
    <Unstyled.TabsList
      {...props}
      className={cn(
        'flex gap-3.5 text-fd-secondary-foreground overflow-x-auto px-4 not-prose',
        props.className,
      )}
    />
  );
}

export function TabsTrigger(props: ComponentProps<typeof Unstyled.TabsTrigger>) {
  return (
    <Unstyled.TabsTrigger
      {...props}
      className={cn(
        'inline-flex items-center gap-2 whitespace-nowrap text-fd-muted-foreground border-b border-transparent py-2 text-sm font-medium transition-colors [&_svg]:size-4 hover:text-fd-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=active]:border-fd-primary data-[state=active]:text-fd-primary',
        props.className,
      )}
    />
  );
}

export function Tabs({
  ref,
  className,
  items,
  label,
  defaultIndex = 0,
  defaultValue = items ? escapeValue(items[defaultIndex]) : undefined,
  ...props
}: TabsProps) {
  const [value, setValue] = useState(defaultValue);
  const onValueChange = useCallback(
    (next: string) => {
      if (!items || items.some((item) => escapeValue(item) === next)) setValue(next);
    },
    [items],
  );

  return (
    <Unstyled.Tabs
      ref={ref}
      className={cn('flex flex-col overflow-hidden rounded-xl border bg-fd-secondary my-4', className)}
      value={value}
      onValueChange={onValueChange}
      {...props}
    >
      {items && (
        <TabsList>
          {label && <span className='text-sm font-medium my-auto me-auto'>{label}</span>}
          {items.map((item) => (
            <TabsTrigger key={item} value={escapeValue(item)}>
              {item}
            </TabsTrigger>
          ))}
        </TabsList>
      )}
      {props.children}
    </Unstyled.Tabs>
  );
}

export type TabProps = ComponentProps<typeof Unstyled.TabsContent>;

export function Tab({ value, ...props }: TabProps) {
  return <TabsContent value={escapeValue(value)} {...props} />;
}

export function TabsContent({ value, className, ...props }: ComponentProps<typeof Unstyled.TabsContent>) {
  return (
    <Unstyled.TabsContent
      value={value}
      forceMount
      className={cn(
        'p-4 text-[0.9375rem] bg-fd-background rounded-xl outline-none prose-no-margin data-[state=inactive]:hidden [&>figure:only-child]:-m-4 [&>figure:only-child]:border-none',
        className,
      )}
      {...props}
    >
      {props.children}
    </Unstyled.TabsContent>
  );
}

function escapeValue(v: string): string {
  return v.toLowerCase().replace(/\s/, '-');
}

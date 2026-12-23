'use client';

import { IconChevronRight, IconFileText } from '@tabler/icons-react';
import { SearchDialogListItem, type SearchItemType } from 'fumadocs-ui/components/dialog/search';
import type { DocSearchResultItem } from '@/lib/docsearch';
import { SearchMethodBadge } from './method-badge';

export function SearchResultItem({ item, onClick }: { item: SearchItemType; onClick: () => void }) {
  const { method, section, snippet } = item as DocSearchResultItem;

  return (
    <SearchDialogListItem
      item={item}
      onClick={onClick}
      className='cursor-pointer py-2.5'
      renderMarkdown={(content) => (
        <span className='flex items-start gap-3 leading-5'>
          {method ? (
            <SearchMethodBadge method={method} />
          ) : (
            <IconFileText aria-hidden className='mt-0.5 size-4.5 shrink-0 text-fd-muted-foreground' />
          )}
          <span className='min-w-0 wrap-anywhere'>
            <span className={method ? 'font-mono text-[0.8125rem]' : undefined}>{content}</span>
            {section && section !== content && (
              <>
                <IconChevronRight aria-hidden className='mx-1 inline size-3.5 text-fd-muted-foreground' />{' '}
                {section}
              </>
            )}
            {snippet && (
              <span className='mt-0.5 line-clamp-2 text-xs/5 font-normal text-fd-muted-foreground'>
                {snippet}
              </span>
            )}
          </span>
        </span>
      )}
    />
  );
}

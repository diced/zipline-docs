'use client';

import { useCallback } from 'react';
import { liteClient } from 'algoliasearch/lite';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';
import { experimental_useSearch as useSearch } from 'fumadocs-core/search/client';
import type { SearchLink } from 'fumadocs-ui/contexts/search';
import { mapDocSearchHits, type DocSearchHit } from '@/lib/docsearch';
import { SearchResultItem } from '@/components/search/search-result-item';

const appId = 'BXUJSM62NY';
const apiKey = '94e0a10b58aab0c08fcb8c7d1821fbb3';
const indexName = 'zipline';

const client = liteClient(appId, apiKey);

export default function CustomSearchDialog({ links, ...props }: SharedProps & { links?: SearchLink[] }) {
  const search = useCallback(
    async (query: string) => {
      if (!query.trim()) return [];

      const result = await client.searchForHits<DocSearchHit>({
        requests: [{ indexName, query, hitsPerPage: 15 }],
      });

      return mapDocSearchHits(result.results[0]?.hits ?? [], query, links ?? []);
    },
    [links],
  );
  const state = useSearch(search);

  return (
    <SearchDialog {...props} {...state}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList Item={SearchResultItem} />
        <SearchDialogFooter className='flex items-center gap-3 text-xs text-fd-muted-foreground'>
          <span className='hidden sm:inline'>↑ ↓ Navigate</span>
          <span className='hidden sm:inline'>↵ Open</span>
          <a
            href='https://algolia.com'
            rel='noreferrer noopener'
            className='ms-auto hover:text-fd-foreground'
          >
            Search powered by Algolia
          </a>
        </SearchDialogFooter>
      </SearchDialogContent>
    </SearchDialog>
  );
}

import type { SortedResult } from 'fumadocs-core/search';
import type { SearchLink } from 'fumadocs-ui/contexts/search';
import { getMethodFromSearchUrl } from '@/lib/http-method';
import { normalize } from '@/lib/urls';

export type DocSearchHit = {
  url: string;
  anchor?: string;
  content?: string | null;
  type?: string;
  hierarchy: Record<string, string | null | undefined>;
  _snippetResult?: { content?: { value: string } };
};

export type DocSearchResultItem = SortedResult & {
  method?: string;
  section?: string;
  snippet?: string;
};

function getSnippet(hit: DocSearchHit) {
  const value = hit._snippetResult?.content?.value ?? hit.content;
  return value
    ?.replaceAll('<span class="algolia-docsearch-suggestion--highlight">', '')
    .replaceAll('</span>', '')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"');
}

export function mapDocSearchHits(
  hits: DocSearchHit[],
  query: string,
  links: SearchLink[],
): DocSearchResultItem[] {
  const term = normalize(query.trim().toLowerCase());
  if (!term) return [];

  // A page title can be missing from Algolia's first batch of section matches.
  const request = /^(\w+)\s+\/?(api\/\S*)$/.exec(term);
  const matches = links.filter(([title, url]) => {
    const name = title.toLowerCase();
    if (request) return name.startsWith('/' + request[2]) && url.endsWith('/' + request[1]);
    if (name.startsWith('/api/')) return name === term || name.endsWith('/' + term);
    return name.startsWith(term);
  });

  const results = new Map<string, DocSearchResultItem>();
  for (const [title, url] of matches.sort(([a], [b]) => a.length - b.length)) {
    results.set(url, { id: url, type: 'page', url, content: title, method: getMethodFromSearchUrl(url) });
  }

  if (request && results.size) return [...results.values()];

  for (const hit of hits) {
    const url = URL.parse(hit.url, 'https://zipline.diced.sh');
    if (!url) continue;

    const path = normalize(url.pathname);
    const title = hit.hierarchy.lvl1;
    if (!title || results.has(path)) continue;

    const method = getMethodFromSearchUrl(path);
    const anchor = hit.anchor || url.hash.slice(1);
    const tab = anchor.startsWith('radix-');
    const heading = Object.values(hit.hierarchy).filter(Boolean).at(-1);

    // The same error table is indexed under every operation.
    if (method && /^e\d{4}$/.test(term) && heading?.toLowerCase().startsWith(term + ':')) {
      return [{ id: term, type: 'page', url: '/docs/api/error-codes', content: heading }];
    }

    // Generic headings like "Request Body" also match searches like "file request".
    const boilerplate = method && (tab || hit.type === 'lvl2');
    if (matches.length && boilerplate && !title.toLowerCase().includes(term)) continue;

    const section = anchor && anchor !== 'nd-page' && !tab && !method;
    results.set(path, {
      id: path,
      type: 'page',
      url: section ? `${path}#${anchor}` : path,
      content: title,
      method,
      section: section ? (heading ?? undefined) : undefined,
      snippet: hit.type === 'content' && !tab ? getSnippet(hit) : undefined,
    });
  }

  // Keep all methods of a route together at its first match.
  const groups = Map.groupBy(results.values(), (item) => (item.method ? item.content : item.id));
  return [...groups.values()].flat();
}

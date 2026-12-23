import { cn } from '@/lib/cn';

const colors: Record<string, string> = {
  GET: 'text-green-700 dark:text-green-400',
  POST: 'text-blue-700 dark:text-blue-300',
  PATCH: 'text-orange-700 dark:text-orange-300',
  PUT: 'text-yellow-800 dark:text-yellow-300',
  DELETE: 'text-red-700 dark:text-red-400',
};

export function SearchMethodBadge({ method }: { method: string }) {
  return (
    <span
      data-highlight-ignore=''
      className={cn(
        'inline-flex w-14 shrink-0 justify-center rounded bg-current/10 font-mono text-xs/5 font-semibold',
        colors[method] ?? 'text-fd-muted-foreground',
      )}
    >
      {method}
    </span>
  );
}

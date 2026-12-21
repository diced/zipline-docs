'use client';

import { useCallback, useSyncExternalStore } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Image, { type StaticImageData } from 'next/image';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@radix-ui/react-tabs';
import { cn } from '@/lib/cn';
import { MacWindow } from './mac';

import dashboardDark from '@/../public/img/screenshot-1-dark.png';
import dashboardLight from '@/../public/img/screenshot-1-light.png';
import metricsDark from '@/../public/img/screenshot-2-dark.png';
import metricsLight from '@/../public/img/screenshot-2-light.png';
import filesDark from '@/../public/img/screenshot-3-dark.png';
import filesLight from '@/../public/img/screenshot-3-light.png';
import urlsDark from '@/../public/img/screenshot-4-dark.png';
import urlsLight from '@/../public/img/screenshot-4-light.png';
import foldersDark from '@/../public/img/screenshot-5-dark.png';
import foldersLight from '@/../public/img/screenshot-5-light.png';
import settingsDark from '@/../public/img/screenshot-6-dark.png';
import settingsLight from '@/../public/img/screenshot-6-light.png';

type Screenshot = {
  label: string;
  dark: StaticImageData;
  light: StaticImageData;
  caption: string;
};

const screenshots: Screenshot[] = [
  {
    label: 'Dashboard',
    dark: dashboardDark,
    light: dashboardLight,
    caption: 'The dashboard shows recent uploads and how much storage your account uses.',
  },
  {
    label: 'Files',
    dark: filesDark,
    light: filesLight,
    caption: 'The Files page has a grid view and a list view. Favorites appear at the top.',
  },
  {
    label: 'Metrics',
    dark: metricsDark,
    light: metricsLight,
    caption: 'The charts show how file views, link visits, and storage usage change over time.',
  },
  {
    label: 'URLs',
    dark: urlsDark,
    light: urlsLight,
    caption: 'Each row shows where a short link points, how many views it has, and whether it’s enabled.',
  },
  {
    label: 'Folders',
    dark: foldersDark,
    light: foldersLight,
    caption: 'Each folder lists its subfolders above the files it contains.',
  },
  {
    label: 'Settings',
    dark: settingsDark,
    light: settingsLight,
    caption:
      'You can change how the dashboard handles pasted files and which details appear in file previews.',
  },
];

const controlClass = cn(
  'flex cursor-pointer items-center justify-center text-gray-500 transition-colors dark:text-gray-300',
  'hover:text-blue-600 dark:hover:text-blue-300',
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fd-ring disabled:cursor-default',
);

const arrowClass = cn(
  controlClass,
  'z-10 row-start-2 size-11 self-start md:row-start-1 md:size-14 md:place-self-center',
);

function ScreenshotPreview({ label, dark, light }: Screenshot) {
  const props = {
    alt: `Zipline ${label} screen`,
    sizes: '(max-width: 960px) 100vw, 896px',
    draggable: false,
    placeholder: 'blur',
  } as const;

  return (
    <>
      <Image src={dark} {...props} className='hidden size-full object-contain dark:block' />
      <Image src={light} {...props} className='size-full object-contain dark:hidden' />
    </>
  );
}

export function HomeScreenshots() {
  const [viewportRef, carousel] = useEmblaCarousel({
    loop: true,
    breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
  });
  const subscribe = useCallback(
    (notify: () => void) => {
      carousel?.on('select', notify);
      return () => carousel?.off('select', notify);
    },
    [carousel],
  );
  const selected = useSyncExternalStore(
    subscribe,
    () => carousel?.selectedScrollSnap() ?? 0,
    () => 0,
  );

  return (
    <Tabs
      value={String(selected)}
      onValueChange={(value) => carousel?.scrollTo(Number(value))}
      role='region'
      aria-roledescription='carousel'
      aria-label='Zipline screenshots'
      className={cn(
        'mx-auto mt-8 grid max-w-[70rem] items-center sm:mt-12',
        'grid-cols-[1fr_8rem_1fr] md:grid-cols-[1fr_minmax(0,56rem)_1fr] md:gap-x-7 lg:gap-x-10',
      )}
    >
      <div className='relative isolate min-w-0 max-md:col-span-full max-md:mb-2 md:col-start-2 md:row-start-1'>
        <div
          aria-hidden
          className='pointer-events-none absolute -inset-x-5 -inset-y-[10%] -z-10 bg-[radial-gradient(ellipse_closest-side,rgba(65,128,241,0.22),transparent)]'
        />
        <MacWindow>
          <div className='relative'>
            <div
              ref={viewportRef}
              className='aspect-[8/5] cursor-grab overflow-hidden rounded-b-[11px] bg-white select-none active:cursor-grabbing dark:bg-[#0b0f1b]'
            >
              <div className='flex h-full [touch-action:pan-y_pinch-zoom]'>
                {screenshots.map((screenshot, index) => (
                  <TabsContent
                    key={screenshot.label}
                    value={String(index)}
                    forceMount
                    tabIndex={-1}
                    aria-hidden={selected !== index}
                    className='min-w-0 flex-[0_0_100%]'
                  >
                    <ScreenshotPreview {...screenshot} />
                  </TabsContent>
                ))}
              </div>
            </div>
            <TabsList
              aria-label='Choose a screenshot'
              className='absolute bottom-0 left-1/2 flex -translate-x-1/2 sm:bottom-4'
            >
              {screenshots.map(({ label }, index) => (
                <TabsTrigger
                  key={label}
                  value={String(index)}
                  aria-label={label}
                  disabled={!carousel}
                  className={cn(
                    controlClass,
                    'group size-6 rounded-full md:size-7',
                    selected === index && 'text-blue-600 dark:text-blue-300',
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      'size-1.5 rounded-full bg-current motion-safe:transition-[width,opacity]',
                      selected === index ? 'w-5' : 'opacity-75 group-hover:opacity-100',
                    )}
                  />
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        </MacWindow>
      </div>

      <button
        data-reveal
        type='button'
        aria-label='Previous screenshot'
        disabled={!carousel}
        className={cn(arrowClass, 'col-start-1 max-md:justify-self-end')}
        onClick={() => carousel?.scrollPrev()}
      >
        <IconChevronLeft aria-hidden className='size-5 md:size-8' stroke={1.5} />
      </button>
      <button
        data-reveal
        type='button'
        aria-label='Next screenshot'
        disabled={!carousel}
        className={cn(arrowClass, 'col-start-3')}
        onClick={() => carousel?.scrollNext()}
      >
        <IconChevronRight aria-hidden className='size-5 md:size-8' stroke={1.5} />
      </button>

      <div
        aria-live='polite'
        aria-atomic='true'
        className='col-span-full row-start-2 grid text-center text-sm text-balance text-gray-500 sm:text-base md:mt-10 dark:text-gray-300'
      >
        {screenshots.map(({ label, caption }, index) => (
          <p key={label} className={cn('col-start-1 row-start-1', selected !== index && 'invisible')}>
            <span className='block font-semibold text-fd-foreground max-md:leading-11 sm:text-lg md:mb-1'>
              {label}
            </span>
            {caption}
          </p>
        ))}
      </div>
    </Tabs>
  );
}

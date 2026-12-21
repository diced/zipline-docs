'use client';

import { useCallback, useRef, useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { useMediaQuery } from 'fumadocs-core/utils/use-media-query';
import { IconLock, IconRefresh } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import styles from './home-motion.module.css';

type WindowAction = 'close' | 'minimize' | 'maximize';

function MacShell({
  children,
  decoration,
  center,
}: {
  children: React.ReactNode;
  decoration: React.ReactNode;
  center?: boolean;
}) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [action, setAction] = useState<WindowAction>();
  const [percent, setPercent] = useState(0);
  const timer = useRef(0);
  const windowRef = useCallback(() => () => window.clearTimeout(timer.current), []);

  function onAction(next: WindowAction) {
    window.clearTimeout(timer.current);
    setAction(next);
    const restore = () => setAction(undefined);

    if (next !== 'close') {
      timer.current = window.setTimeout(restore, 5000);
      return;
    }

    function restart(progress: number) {
      setPercent(progress);
      timer.current =
        progress >= 100
          ? window.setTimeout(restore, 2000)
          : window.setTimeout(() => restart(progress + Math.floor(Math.random() * 10) + 1), 150);
    }

    restart(0);
  }

  return (
    <Tilt
      tiltEnable={!reducedMotion}
      scale={action === 'maximize' ? 2 : 1.05}
      tiltMaxAngleY={3}
      tiltMaxAngleX={3}
      className={cn('grid transition-opacity', action === 'minimize' && 'opacity-0')}
    >
      {action === 'close' && (
        <div className='col-start-1 row-start-1 flex flex-col justify-center rounded-xl bg-blue-600 px-6 py-4 text-white sm:px-16 sm:py-8'>
          <div className='text-5xl font-black sm:text-8xl'>{':('}</div>
          <p className='mt-4 font-semibold sm:mt-12 sm:text-xl'>
            Your PC ran into a problem and needs to restart. We&apos;re just collecting some error info, and
            then we&apos;ll restart for you.
          </p>
          <p className='mt-4 motion-safe:animate-pulse sm:mt-6 sm:text-xl'>
            {percent >= 100 ? 'Just a moment...' : `${percent}% complete`}
          </p>
        </div>
      )}

      <div
        ref={windowRef}
        data-reveal='image'
        inert={action === 'minimize' || action === 'close'}
        className={cn(
          'col-start-1 row-start-1 min-w-0 rounded-xl border border-fd-border bg-fd-card',
          action === 'close' && 'invisible',
        )}
      >
        <div className={cn('flex border-b border-fd-border', center && 'grid grid-cols-3')}>
          <div
            className={cn(
              'flex items-center gap-2 p-2 *:size-3 *:cursor-pointer *:rounded-full *:shadow-lg *:transition-colors',
              !center && 'border-r border-fd-border',
            )}
          >
            <button
              type='button'
              aria-label='Close window'
              className='bg-red-500 hover:bg-red-600'
              onClick={() => onAction('close')}
            />
            <button
              type='button'
              aria-label='Minimize window'
              className='bg-yellow-500 hover:bg-yellow-600'
              onClick={() => onAction('minimize')}
            />
            <button
              type='button'
              aria-label='Maximize window'
              className='bg-green-500 hover:bg-green-600'
              onClick={() => onAction('maximize')}
            />
          </div>

          {decoration}
        </div>

        {children}
      </div>
    </Tilt>
  );
}

export function MacWindow({ children }: { children: React.ReactNode }) {
  return (
    <MacShell
      center
      decoration={
        <div className='flex items-center justify-center'>
          <div className='flex flex-row items-center space-x-2 rounded-md bg-fd-muted/80 px-4 py-[0.01rem] text-sm max-[375px]:space-x-1 max-[375px]:px-1.5 max-[375px]:text-xs'>
            <IconLock aria-hidden className='text-teal-500' size={12} />
            <span className='text-fd-foreground'>zipline.diced.sh</span>
            <IconRefresh aria-hidden className='text-fd-muted-foreground' size={12} />
          </div>
        </div>
      }
    >
      {children}
    </MacShell>
  );
}

export function MacTerminal() {
  return (
    <MacShell
      decoration={
        <div className='flex items-center border-r border-fd-border px-4 font-mono text-sm text-fd-muted-foreground'>
          zsh
        </div>
      }
    >
      <div className='px-4 py-3 font-mono'>
        <div className='mb-2 flex gap-[1ch]'>
          <span className='text-fd-muted-foreground'>/zipline</span>
          <span className={cn(styles.command, 'overflow-hidden whitespace-nowrap')}>
            docker compose up -d
          </span>
        </div>
        <div className={styles.output}>
          <div>Creating network &quot;zipline_default&quot;</div>
          {['postgres', 'zipline'].map((service) => (
            <div key={service}>
              Creating zipline_{service}_1 ... <span className='text-green-500'>done</span>
            </div>
          ))}
          <div className='mt-4 text-fd-muted-foreground'>
            /zipline
            <span className='ml-2 bg-blue-200 px-1.5 motion-safe:animate-pulse dark:bg-blue-800' />
          </div>
        </div>
      </div>
    </MacShell>
  );
}

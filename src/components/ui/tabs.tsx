'use client';

import { type ComponentProps, useLayoutEffect, useRef, useState } from 'react';
import * as Primitive from '@radix-ui/react-tabs';
import { mergeRefs } from '../../lib/merge-refs';

type ChangeListener = (v: string) => void;
const listeners = new Map<string, Set<ChangeListener>>();

export interface TabsProps extends ComponentProps<typeof Primitive.Tabs> {
  /**
   * Identifier for Sharing value of tabs
   */
  groupId?: string;

  /**
   * Enable persistent
   */
  persist?: boolean;

  /**
   * If true, updates the URL hash based on the tab's id
   */
  updateAnchor?: boolean;
}

export const TabsList = Primitive.TabsList;

export const TabsTrigger = Primitive.TabsTrigger;

export function Tabs({
  ref,
  groupId,
  persist = false,
  updateAnchor = false,
  defaultValue,
  value: _value,
  onValueChange: _onValueChange,
  ...props
}: TabsProps) {
  const tabsRef = useRef<HTMLDivElement>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const value = _value ?? uncontrolledValue;
  const setValue = _value === undefined ? setUncontrolledValue : _onValueChange;

  useLayoutEffect(() => {
    if (!groupId || !setValue) return;
    let previous = sessionStorage.getItem(groupId);
    if (persist) previous ??= localStorage.getItem(groupId);
    if (previous) setValue(previous);

    const groupListeners = listeners.get(groupId) ?? new Set();
    groupListeners.add(setValue);
    listeners.set(groupId, groupListeners);
    return () => {
      groupListeners.delete(setValue);
      if (!groupListeners.size) listeners.delete(groupId);
    };
  }, [groupId, persist, setValue]);

  useLayoutEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash || !setValue) return;
    const panel = document.getElementById(hash);
    if (panel?.dataset.tabValue && tabsRef.current?.contains(panel)) {
      setValue(panel.dataset.tabValue);
      tabsRef.current.scrollIntoView();
    }
  }, [setValue]);

  return (
    <Primitive.Tabs
      ref={mergeRefs(ref, tabsRef)}
      value={value}
      onValueChange={(v: string) => {
        if (updateAnchor) {
          const id = tabsRef.current?.querySelector(`[data-tab-value="${CSS.escape(v)}"]`)?.id;

          if (id) {
            window.history.replaceState(null, '', `#${id}`);
          }
        }

        if (groupId) {
          const groupListeners = listeners.get(groupId);
          if (groupListeners) {
            for (const listener of groupListeners) listener(v);
          }

          sessionStorage.setItem(groupId, v);
          if (persist) localStorage.setItem(groupId, v);
        } else {
          setValue?.(v);
        }
      }}
      {...props}
    />
  );
}

export function TabsContent({ value, ...props }: ComponentProps<typeof Primitive.TabsContent>) {
  return <Primitive.TabsContent value={value} data-tab-value={props.id ? value : undefined} {...props} />;
}

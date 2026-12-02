'use client';
import { createContext, useContext, useRef } from 'react';
import type { ProgressScope } from '@/lib/progressScope';
export const ProgressSaveContext = createContext<ProgressScope | null>(null);
export function useProgressSave<T extends (...args: any[]) => Promise<any>>(save: T) {
  const scope = useContext(ProgressSaveContext);
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const revision = useRef(0);
  const pending = useRef(new Map<string, { stars: number; completed: boolean }>());
  return async (...args: Parameters<T>): Promise<any> => {
    if (!scope?.isCurrent()) return null;
    // Guest practice has no saved record and no forced account creation.
    if (!scope.actorId) return { guestPractice: true };
    const lesson = String(args[0]);
    const prior = pending.current.get(lesson);
    const aggregate = { stars: Math.max(prior?.stars ?? 0, Number(args[1]) || 0), completed: !!prior?.completed || (args[2] === undefined ? true : !!args[2]) };
    pending.current.set(lesson, aggregate);
    const payload = [args[0], aggregate.stars, aggregate.completed, args[3]];
    const request = ++revision.current;
    const current = () => scope.isCurrent() && request === revision.current;
    const run = async () => {
      if (!scope.isCurrent()) return null;
      try {
        const result = await save(...payload, scope);
        if (!current()) return null;
        window.dispatchEvent(new CustomEvent('pixa-progress-save', { detail: { ok: !!result, retry: () => { const result = queue.current.then(() => current() ? run() : null); queue.current = result; return result; }, isCurrent: current } }));
        return result;
      } catch {
        if (current()) window.dispatchEvent(new CustomEvent('pixa-progress-save', { detail: { ok: false, retry: () => { const result = queue.current.then(() => current() ? run() : null); queue.current = result; return result; }, isCurrent: current } }));
        return null;
      }
    };
    const result = queue.current.then(run, run);
    queue.current = result;
    return result;
  };
}

export function useProgressRead<T extends (...args: any[]) => Promise<any>>(read: T) {
  const scope = useContext(ProgressSaveContext);
  return async (lessonId: string) => {
    if (!scope?.isCurrent() || !scope.actorId) return null;
    const result = await read(lessonId, scope);
    return scope.isCurrent() ? result : null;
  };
}

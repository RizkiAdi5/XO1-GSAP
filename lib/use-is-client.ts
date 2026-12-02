import { useSyncExternalStore } from "react";

// Never changes after mount, so no real subscription is needed — just a
// server/client snapshot pair. React uses getServerSnapshot to match SSR
// on the first client render (no hydration mismatch), then re-renders once
// with the real client snapshot. This is the hydration-safe way to get a
// "mounted" flag without the set-state-in-effect anti-pattern.
const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export function useIsClient(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

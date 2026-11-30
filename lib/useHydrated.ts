import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * False on the server and during hydration, true once React is running in the
 * browser. Use it to hold back controls that only work with JavaScript, so a
 * visitor with it off never gets a button that does nothing.
 */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

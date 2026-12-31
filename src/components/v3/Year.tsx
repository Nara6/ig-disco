"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// The current year. Pages are built ahead of time, so the year written into the page
// at build time (`built`) is corrected in the visitor's browser once a new year starts.
export default function Year({ built }: { built: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => built,
  );
  return <>{year}</>;
}

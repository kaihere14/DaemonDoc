"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * The address that was not found, written as a failed git command. It is read
 * after mount: the 404 page is prerendered once, without knowing the URL.
 */
export default function MissingPath() {
  const path = useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => "",
  );

  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left font-mono text-xs leading-relaxed">
      <p className="truncate text-[#d0d6e0]">
        <span className="text-[#5BAFFB]">$</span> git checkout {path}
      </p>
      <p className="truncate text-[#8a8f98]">
        error: pathspec did not match any page
      </p>
    </div>
  );
}

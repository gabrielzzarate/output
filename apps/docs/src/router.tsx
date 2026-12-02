import { useEffect, useSyncExternalStore } from "react";

/**
 * The review build (`pnpm docs:review`) is hosted inside a sandboxed frame that
 * only passes a plain `#name` through, so it keeps the route in memory instead
 * of in the address bar.
 */
const memory = import.meta.env.VITE_ROUTER === "memory";
let memoryPath = "/";
let memoryHash = "";

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  window.addEventListener("popstate", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("popstate", fn);
  };
};

const currentPath = () => (memory ? memoryPath : location.pathname);

/** The `#fragment` of the current route, including the `#`, or "". */
export const currentHash = () => (memory ? memoryHash : location.hash);

const scrollToHash = (hash: string) =>
  document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "smooth" });

export function navigate(to: string) {
  const url = new URL(to, location.origin + currentPath());
  if (url.pathname === currentPath() && url.hash) {
    if (memory) memoryHash = url.hash;
    else history.pushState(null, "", url);
    scrollToHash(url.hash);
    return;
  }
  if (memory) {
    memoryPath = url.pathname;
    memoryHash = url.hash;
  } else {
    history.pushState(null, "", url);
  }
  for (const fn of listeners) fn();
}

export function usePath(): string {
  return useSyncExternalStore(subscribe, () => currentPath().replace(/\/+$/, "") || "/", () => "/");
}

/**
 * Keeps in-site links (including ones inside rendered markdown) on the client.
 */
export function useLinkInterception() {
  useEffect(() => {
    const onClick = (event: globalThis.MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const a = (event.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href) return;
      const url = new URL(href, location.origin + currentPath());
      if (url.origin !== location.origin) return;
      event.preventDefault();
      navigate(url.pathname + url.hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

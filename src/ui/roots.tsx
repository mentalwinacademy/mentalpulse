import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import { flushSync } from "react-dom";
import type { ReactNode } from "react";
import { ErrorBoundary } from "./ErrorBoundary";

/** Each entry owns its roots; neither role nor storage is shared by this helper. */
export function createRenderer() {
  const roots = new Map<Element, Root>();
  const releasing = new WeakSet<Element>();
  return {
    mount(host: Element, node: ReactNode) {
      // Unmounting a focused field can fire a legacy focusout/save callback.
      // Its data is saved by the controller; the outgoing view must not remount.
      if (releasing.has(host)) return;
      let root = roots.get(host);
      if (!root) {
        root = createRoot(host);
        roots.set(host, root);
      }
      flushSync(() => root.render(<ErrorBoundary>{node}</ErrorBoundary>));
    },
    release(container: Element) {
      for (const [host, root] of roots)
        if (host === container || container.contains(host)) {
          releasing.add(host);
          roots.delete(host);
          try {
            root.unmount();
          } finally {
            releasing.delete(host);
          }
        }
    },
  };
}

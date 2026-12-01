import type { WebContents } from "electron";

// channel -> set of renderer WebContents subscribed to change notifications
const subscribers = new Map<string, Set<WebContents>>();

/** Register a renderer's WebContents to receive change events on a channel. */
export function subscribe(channel: string, webContents: WebContents): void {
  let set = subscribers.get(channel);
  if (!set) {
    set = new Set();
    subscribers.set(channel, set);
  }
  set.add(webContents);
  webContents.on("destroyed", () => {
    set.delete(webContents);
    if (set.size === 0) subscribers.delete(channel);
  });
}

/** Remove a renderer's WebContents from a channel's subscribers. */
export function unsubscribe(channel: string, webContents: WebContents): void {
  const set = subscribers.get(channel);
  if (set) {
    set.delete(webContents);
    if (set.size === 0) subscribers.delete(channel);
  }
}

/** Send a change payload to every subscribed renderer on the channel. */
export function publish(channel: string, payload: unknown): void {
  const set = subscribers.get(channel);
  if (!set) return;
  for (const webContents of set) {
    if (!webContents.isDestroyed()) {
      webContents.send(channel, payload);
    }
  }
}

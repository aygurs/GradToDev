import type { CloudEvent, CloudSnapshot } from './cloudModel';
import { readSnapshot } from './cloudModel';

const prefix = (owner: string) => `gradtodev.cloud.v1.${owner}.`;
const eventKey = (owner: string, id: string) => prefix(owner) + 'event.' + id;

export function loadCloud(owner: string) {
  try {
    return readSnapshot(localStorage.getItem(prefix(owner) + 'snapshot'));
  } catch {
    return readSnapshot(null);
  }
}

// One key per operation avoids different tabs overwriting each other's queue.
export function loadEvents(owner: string): CloudEvent[] {
  try {
    const events: CloudEvent[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(prefix(owner) + 'event.')) continue;
      try {
        const event = JSON.parse(localStorage.getItem(key) ?? 'null');
        if (event?.id && typeof event.queuedAt === 'number' && typeof event.type === 'string')
          events.push(event);
      } catch {
        /* Ignore corrupt records. */
      }
    }
    return events.sort((a, b) => a.queuedAt - b.queuedAt || a.id.localeCompare(b.id));
  } catch {
    return [];
  }
}

export function storeEvent(owner: string, event: CloudEvent) {
  localStorage.setItem(eventKey(owner, event.id), JSON.stringify(event));
}

export function confirmEvents(owner: string, events: CloudEvent[], snapshot: CloudSnapshot) {
  // Cache the confirmed state before removing acknowledged operations.
  localStorage.setItem(prefix(owner) + 'snapshot', JSON.stringify(snapshot));
  for (const event of events) localStorage.removeItem(eventKey(owner, event.id));
}

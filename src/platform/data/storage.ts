/**
 * Synchronous browser-local persistence seam used by mock adapters.
 *
 * Implementations must throw when a read/write/remove operation fails. Returning
 * null is reserved for a genuinely absent key; adapters must not turn storage
 * failures into first-use empty state.
 *
 * This contract does not provide transactions, compare-and-swap, cross-tab locks,
 * or durable/shared storage. Concurrent writers are last-write-wins unless a
 * higher-level adapter explicitly adds conflict detection.
 */
export interface BrowserStorage {
  assertAvailable?(): void;
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
  keys(prefix?: string): string[];
  removeByPrefix(prefix: string): void;
}

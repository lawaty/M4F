export interface BrowserStorage {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
  keys(prefix?: string): string[];
  removeByPrefix(prefix: string): void;
}

/**
 * Application port for records that may be edited by more than one actor or
 * browser session. The revision is an opaque token issued by the authoritative
 * adapter (normally a server revision or HTTP ETag), not a client timestamp.
 *
 * A successful write must be conditional on expectedRevision. Passing null
 * means "create only if no current record exists". A stale revision must return
 * a conflict with the current snapshot; it must never silently overwrite it.
 *
 * Browser localStorage cannot implement this contract atomically. The existing
 * mock repositories therefore remain explicitly last-write-wins and do not
 * claim to be VersionedRepository implementations.
 */
export interface VersionedSnapshot<T> {
  value: T;
  revision: string;
}

export type VersionedWriteResult<T> =
  | { status: "saved"; snapshot: VersionedSnapshot<T> }
  | { status: "conflict"; current: VersionedSnapshot<T> | null };

export type VersionedDeleteResult<T> =
  | { status: "deleted" }
  | { status: "conflict"; current: VersionedSnapshot<T> | null };

export interface VersionedRepository<T> {
  load(): Promise<VersionedSnapshot<T> | null>;
  save(value: T, expectedRevision: string | null): Promise<VersionedWriteResult<T>>;
  delete(expectedRevision: string): Promise<VersionedDeleteResult<T>>;
}

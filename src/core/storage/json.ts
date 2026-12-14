/** Storage ports are injected: importing this module never reads any browser data. */
export interface StringStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}
export type ReadResult<T> =
  | { ok: true; value: T; exists: boolean }
  | { ok: false; reason: "unavailable" | "invalid"; error: unknown };
export function readJSON<T>(
  storage: StringStorage,
  key: string,
  valid: (value: unknown) => value is T,
  empty: () => T,
): ReadResult<T> {
  let raw: string | null;
  try {
    raw = storage.getItem(key);
  } catch (error) {
    return { ok: false, reason: "unavailable", error };
  }
  if (raw == null) return { ok: true, value: empty(), exists: false };
  try {
    const value: unknown = JSON.parse(raw);
    if (!valid(value)) throw new Error("Données incompatibles");
    return { ok: true, value, exists: true };
  } catch (error) {
    return { ok: false, reason: "invalid", error };
  }
}
export function writeJSON(
  storage: StringStorage,
  key: string,
  value: unknown,
): { ok: true } | { ok: false; error: unknown } {
  try {
    storage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (error) {
    return { ok: false, error };
  }
}
/** Stable namespaces preserve existing drafts. A role never grants a storage scope. */
export function recipientKey(box: string) {
  if (!/^[A-Za-z0-9_-]{22,64}$/.test(box)) throw new Error("Boîte invalide");
  return `adnwin_recipient_${box}`;
}
export function coachKey(name: string, scope: string) {
  if (!/^adnwin_sup_[a-z_]+$/.test(name) || !/^[a-f0-9]{64}$/.test(scope))
    throw new Error("Périmètre invalide");
  return `${name}:${scope}`;
}

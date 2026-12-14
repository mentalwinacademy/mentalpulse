import { useEffect, useState, useSyncExternalStore } from "react";

type State = "idle" | "saving" | "saved" | "error";
let state: State = "idle";
let retry: (() => void) | undefined;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };
const snapshot = () => state;
/** Called by the persistence adapter only when the corresponding write settles. */
export function storageState(next: State, recover?: () => void) {
  if (recover) retry = recover;
  if (state === next) return;
  state = next;
  listeners.forEach(listener => listener());
}
const labels: Record<State, string> = {
  idle: "Enregistrement automatique sur cet appareil",
  saving: "Enregistrement…",
  saved: "Enregistré sur cet appareil",
  error: "Enregistrement impossible sur cet appareil",
};
const shortLabels: Record<State, string> = { idle: "Sur cet appareil", saving: "Enregistrement…", saved: "Enregistré ici", error: "Échec local" };
export function LocalSaveStatus({ className = "" }: { className?: string }) {
  const current = useSyncExternalStore(subscribe, snapshot, snapshot);
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    // Wait for a quiet interval after a successful write, never announce every keystroke.
    const timer = setTimeout(() => setAnnouncement(current === "saving" ? "" : labels[current]), current === "error" ? 0 : 1200);
    return () => clearTimeout(timer);
  }, [current]);
  return <div className={"local-save " + className} data-save-state={current}>
    <span className="save-full" aria-hidden="true">{labels[current]}</span>
    <span className="save-short" aria-hidden="true">{shortLabels[current]}</span>
    <span className="sr-only" role="status" aria-live="polite">{announcement}</span>
    {current === "error" && <button type="button" className="sec" onClick={() => retry?.()}>Réessayer l’enregistrement</button>}
  </div>;
}

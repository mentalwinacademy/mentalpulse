import type { Mission, Programme, Session, Unit } from "./types";

export function foldText(value: unknown): string {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}
export function session(mission: Mission, unit: Unit): Session {
  return mission.st?.[unit.id] ?? { status: "todo" };
}
export function nextUnit(mission: Mission, programme: Programme): number {
  const live = programme.units.findIndex(
    (unit) => session(mission, unit).status === "live",
  );
  return live >= 0
    ? live
    : programme.units.findIndex(
        (unit) => session(mission, unit).status !== "done",
      );
}
export function missionStatus(mission: Mission, programme: Programme): string {
  const next = nextUnit(mission, programme),
    unit = programme.units[next];
  if (!unit) return "finished";
  const state = session(mission, unit);
  return state.status === "live"
    ? state.pausedAt
      ? "paused"
      : "live"
    : "todo";
}
export function frenchDate(date: string): string {
  return date.slice(0, 10).split("-").reverse().join("/");
}
export function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T12:00:00Z");
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === value;
}
export function elapsed(state: Session, now = Date.now()): number {
  const start = Date.parse(state.stepStart || state.start || "");
  const end = state.pausedAt ? Date.parse(state.pausedAt) : now;
  return (
    Math.max(0, state.steps?.[state.i ?? 0] ?? 0) +
    (Number.isFinite(start) && Number.isFinite(end)
      ? Math.max(0, (end - start) / 1000)
      : 0)
  );
}
export function timeLabel(seconds: number): string {
  const total = Math.abs(Math.floor(seconds));
  return `${seconds < 0 ? "-" : ""}${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}
export function visibleMissions(
  runs: readonly Mission[],
  programmes: readonly Programme[],
  query: string,
  filter: string,
): Mission[] {
  const byId = new Map(
    programmes.map((programme) => [programme.id, programme]),
  );
  return runs
    .filter((mission) => {
      const programme = byId.get(mission.parc);
      return (
        programme &&
        (!query ||
          foldText(
            [
              mission.org,
              mission.group,
              programme.t,
              mission.date,
              frenchDate(mission.date),
            ].join(" "),
          ).includes(foldText(query))) &&
        (filter === "all" || missionStatus(mission, programme) === filter)
      );
    })
    .slice()
    .sort((a, b) => b.created.localeCompare(a.created));
}

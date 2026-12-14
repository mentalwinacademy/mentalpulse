import type { Mission, Programme, Session } from "../domain/types";
import {
  elapsed,
  frenchDate,
  nextUnit,
  session,
  timeLabel,
  validDate,
} from "../domain/missions";
export interface OverviewProps {
  mission: Mission;
  programme: Programme;
  today: string;
  now: number;
}
export function plannedText(mission: Mission, id: string) {
  const p = mission.planning?.[id];
  return p && validDate(p.date)
    ? `Prévue le ${frenchDate(p.date)}${p.time ? ` à ${p.time}` : ""}${p.place ? ` · ${p.place}` : ""}`
    : "Non planifiée";
}
export function MissionOverview({
  mission,
  programme,
  today,
  now,
}: OverviewProps) {
  const next = nextUnit(mission, programme),
    unit = programme.units[next];
  const done = programme.units.filter(
    (item) => session(mission, item).status === "done",
  ).length;
  const planned = programme.units
    .map((item, index) => ({ item, index, date: mission.planning?.[item.id] }))
    .filter((row) => row.date && validDate(row.date.date))
    .sort((a, b) =>
      (a.date!.date + (a.date!.time || "")).localeCompare(
        b.date!.date + (b.date!.time || ""),
      ),
    );
  function resume(state: Session) {
    const i = Math.min(state.i || 0, unit!.steps.length - 1);
    return (
      <p className="en-resume-state">
        <strong>{state.pausedAt ? "En pause" : "En cours"}</strong> · Étape{" "}
        {i + 1} / {unit!.steps.length} : {unit!.steps[i]!.t}
        <br />
        Temps passé sur cette étape : {timeLabel(elapsed({ ...state, i }, now))}
        {state.pausedAt ? " · chrono arrêté" : " · chrono actif"}
      </p>
    );
  }
  return (
    <div data-react-enterprise="mission">
      <p className="en-mut">
        {programme.t}
        {mission.group ? ` · ${mission.group}` : ""} · début{" "}
        {frenchDate(mission.date)}
        {mission.n ? ` · ${mission.n} participants prévus` : ""}
      </p>
      <div className="en-actions">
        <button className="sm" data-act="editrun">
          Modifier les informations
        </button>
      </div>
      <p>
        {done} / {programme.units.length} séances terminées
      </p>
      <div className="en-actions">
        <button data-act="planics">Calendrier des séances (.ics)</button>
      </div>
      <details className="en-det" id="en-planning-overview">
        <summary>
          Planning des séances ({planned.length} / {programme.units.length})
        </summary>
        {planned.length ? (
          <ol>
            {planned.map((row) => (
              <li key={row.item.id}>
                <b>{plannedText(mission, row.item.id)}</b>
                <br />
                {row.item.t}
                {session(mission, row.item).status !== "done" &&
                row.date!.date < today
                  ? " — date prévue passée"
                  : ""}{" "}
                <button
                  className="sm"
                  data-act="schedule"
                  data-i={row.index}
                  aria-label={`Modifier le planning de ${row.item.t}`}
                >
                  Modifier
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p>
            Aucune séance planifiée. Utilise « Planifier » sur une séance pour
            choisir sa date.
          </p>
        )}
      </details>
      {unit ? (
        <section className="en-card en-priority">
          <b>Prochaine séance</b>
          <p>{unit.t}</p>
          <p className="en-mut">{plannedText(mission, unit.id)}</p>
          {session(mission, unit).status === "live"
            ? resume(session(mission, unit))
            : null}
          <button className="pr" data-act="continue" data-i={next}>
            {session(mission, unit).status === "live"
              ? "Reprendre"
              : "Préparer"}
          </button>
        </section>
      ) : (
        <p className="en-card" role="status">
          Parcours terminé. Tu peux consulter les bilans et préparer la
          restitution.
        </p>
      )}
      {programme.units.map((item, index) => {
        const state = session(mission, item);
        return (
          <article className="en-card" key={item.id}>
            <b>{item.t}</b>
            <span className="en-bad">
              {state.status === "done"
                ? "Terminée"
                : state.status === "live"
                  ? state.pausedAt
                    ? "En pause"
                    : "En cours"
                  : "À faire"}
            </span>
            <p className="en-mut">{item.obj}</p>
            <p className="en-mut">{plannedText(mission, item.id)}</p>
            <div className="en-actions">
              <button
                className="sm"
                data-act="schedule"
                data-i={index}
                aria-label={`Planifier ${item.t}`}
              >
                Planifier
              </button>
              {state.status === "done" ? (
                <>
                  <button className="pr sm" data-act="apres" data-i={index}>
                    Consulter le bilan
                  </button>
                  <details>
                    <summary>Autres actions</summary>
                    <div className="en-actions">
                      <button className="sm" data-act="avant" data-i={index}>
                        Revoir la préparation
                      </button>
                      <button className="sm" data-act="start" data-i={index}>
                        Relancer la séance
                      </button>
                    </div>
                  </details>
                </>
              ) : (
                <>
                  <button
                    className="pr sm"
                    data-act={state.status === "live" ? "resume" : "avant"}
                    data-i={index}
                  >
                    {state.status === "live" ? "Reprendre" : "Préparer"}
                  </button>
                  <button
                    className="sm"
                    data-act={state.status === "live" ? "avant" : "start"}
                    data-i={index}
                  >
                    {state.status === "live" ? "Préparer" : "Lancer"}
                  </button>
                  <button className="sm" data-act="apres" data-i={index}>
                    Bilan
                  </button>
                </>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

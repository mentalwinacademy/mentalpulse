import { useState } from "react";
import type { Mission, MissionState, Programme } from "../domain/types";
import {
  elapsed,
  frenchDate,
  missionStatus,
  nextUnit,
  session,
  timeLabel,
  visibleMissions,
} from "../domain/missions";

function MissionCard({
  mission,
  programme,
}: {
  mission: Mission;
  programme: Programme;
}) {
  const index = nextUnit(mission, programme),
    unit = programme.units[index];
  const state = unit ? session(mission, unit) : undefined;
  const done = programme.units.filter(
    (u) => session(mission, u).status === "done",
  ).length;
  const label = `${mission.org || "Entreprise"} — ${mission.group || programme.t} — ${frenchDate(mission.date)}`;
  const step = unit?.steps[state?.i ?? 0];
  return (
    <article className="en-run">
      <div className="en-run-identity">
        <b>{mission.org || "Entreprise"}</b>
        <span className="en-mut">{programme.t}</span>
        <p className="en-mut">
          {mission.group || "Mission"} · début {frenchDate(mission.date)}
        </p>
        <div className="en-bk" role="progressbar" aria-label="Séances terminées" aria-valuemin={0} aria-valuemax={programme.units.length} aria-valuenow={done}>
          <i
            style={{
              width: `${programme.units.length ? Math.round((done / programme.units.length) * 100) : 0}%`,
            }}
          />
        </div>
        <span className="en-mut">
          {done} / {programme.units.length} séances terminées
        </span>
      </div>
      <div className="en-run-next">
        <span className="en-run-next-label">{unit ? "Prochaine étape" : "Parcours terminé"}</span>
        <p>{unit ? <>À suivre : {unit.t}</> : "Consulter la restitution du parcours"}</p>
        {state?.status === "live" && unit ? (
          <p className="en-resume-state">
            <strong>{state.pausedAt ? "En pause" : "En cours"}</strong> · Étape{" "}
            {(state.i ?? 0) + 1} / {unit.steps.length} : {step?.t}
            <br />
            Temps passé sur cette étape : {timeLabel(elapsed(state))}
            {state.pausedAt ? " · chrono arrêté" : " · chrono actif"}
          </p>
        ) : null}
      </div>
      <div className="en-runb">
        {unit ? (
          <button
            className="pr sm"
            data-act="quickrun"
            data-r={mission.id}
            aria-label={`${state?.status === "live" ? "Reprendre" : "Préparer"} ${label}`}
          >
            {state?.status === "live"
              ? "Reprendre mon atelier"
              : "Préparer la suite"}
          </button>
        ) : null}
        <button
          className="sm"
          data-act="openrun"
          data-r={mission.id}
          aria-label={`Ouvrir ${label}`}
        >
          Ouvrir
        </button>
        <details>
          <summary>Autres actions</summary>
          <button
            className="sm"
            data-act="delrun"
            data-r={mission.id}
            aria-label={`Supprimer ${label}`}
          >
            Supprimer
          </button>
        </details>
      </div>
    </article>
  );
}

export function MissionList({
  state,
  remember,
}: {
  state: MissionState;
  remember: (query: string, filter: string) => void;
}) {
  const [query, setQuery] = useState(state.query),
    [filter, setFilter] = useState(state.filter);
  const runs = visibleMissions(state.runs, state.programmes, query, filter);
  const programmes = new Map(state.programmes.map((p) => [p.id, p]));
  const active = runs.filter(
    (r) => missionStatus(r, programmes.get(r.parc)!) !== "finished",
  );
  const finished = runs.filter(
    (r) => missionStatus(r, programmes.get(r.parc)!) === "finished",
  );
  function change(q: string, f: string) {
    setQuery(q);
    setFilter(f);
    remember(q, f);
  }
  function reset() {
    change("", "all");
    document.getElementById("en-mission-query")?.focus();
  }
  const cards = (items: Mission[]) =>
    items.map((mission) => (
      <MissionCard
        key={mission.id}
        mission={mission}
        programme={programmes.get(mission.parc)!}
      />
    ));
  return (
    <div
      data-react-enterprise="missions"
      onInput={(event) => event.stopPropagation()}
      onChange={(event) => event.stopPropagation()}
    >
      {!state.runs.length ? <section className="en-card en-first-mission" data-empty-missions>
        <h3>Ton premier accompagnement</h3>
        <p>Choisis un parcours, découvre son public et prépare ton premier atelier.</p>
        <button type="button" className="pr" data-act="new">Créer mon premier accompagnement</button>
      </section> : <>
      <div className="en-g en-mission-filters">
        <label>
          Rechercher une mission
          <input
            type="search"
            id="en-mission-query"
            value={query}
            onChange={(event) => change(event.target.value, filter)}
            placeholder="Entreprise, groupe, parcours ou date"
            aria-controls="en-mission-list"
          />
        </label>
        <label>
          État
          <select
            id="en-mission-filter"
            value={filter}
            onChange={(event) => change(query, event.target.value)}
          >
            {[
              ["all", "Tous les états"],
              ["todo", "À préparer"],
              ["live", "En cours"],
              ["paused", "En pause"],
              ["finished", "Terminés"],
            ].map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <button
          data-act="missionclear"
          onClick={(event) => {
            event.stopPropagation();
            reset();
          }}
        >
          Effacer les filtres
        </button>
      </div>
      </>}
      <div id="en-mission-list">
        <p id="en-missions-count" className="en-mut" role="status" hidden={!state.runs.length}>
          {runs.length} mission(s) sur {state.runs.length}
        </p>
        {active.length ? <div className="en-mission-group">{cards(active)}</div> : state.runs.length && !query && filter === "all" ? (
          <div className="en-card" data-empty-missions>
            <p>{state.runs.length ? "Tous les accompagnements sont terminés." : "Aucun accompagnement en cours."}</p>
            {state.runs.length ? <p className="en-mut">Consulte les accompagnements terminés ci-dessous ou prépare un nouvel atelier.</p> : <>
              <p className="en-mut">Utilise « Nouvel accompagnement » pour préparer ton premier atelier.</p>
            </>}
          </div>
        ) : null}
        {finished.length ? (
          <details
            className="en-det"
            key={`${filter}-${Boolean(query)}`}
            open={query || filter === "finished" ? true : undefined}
          >
            <summary>Accompagnements terminés ({finished.length})</summary>
            <div className="en-mission-group">{cards(finished)}</div>
          </details>
        ) : null}
        {!runs.length && (query || filter !== "all") ? (
          <p>
            Aucune mission ne correspond.{" "}
            <button
              data-act="missionclear"
              onClick={(event) => {
                event.stopPropagation();
                reset();
              }}
            >
              Effacer les filtres
            </button>
          </p>
        ) : null}
      </div>
    </div>
  );
}

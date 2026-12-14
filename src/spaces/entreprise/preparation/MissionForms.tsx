import { useState } from "react";
import { validDate } from "../domain/missions";
import type { Session, Unit } from "../domain/types";

export interface PlanningDraft {
  date?: string;
  time?: string;
  place?: string;
}
export function Planning({
  draft,
  remember,
  onSave,
}: {
  draft: PlanningDraft;
  remember: (draft: PlanningDraft) => void;
  onSave: () => void;
}) {
  const [value, setValue] = useState(draft);
  const [error, setError] = useState("");
  function update(key: keyof PlanningDraft, text: string) {
    const next = { ...value, [key]: text };
    setValue(next);
    remember(next);
  }
  return (
    <div
      data-react-enterprise="planning"
      onInput={(event) => event.stopPropagation()}
      onChange={(event) => event.stopPropagation()}
    >
      <p>
        Le planning est distinct des dates réelles, du chronomètre et du bilan.
        Aucun nom de participant.
      </p>
      <label>
        Date prévue
        <input
          type="date"
          required
          data-plan="date"
          value={value.date ?? ""}
          onChange={(e) => update("date", e.target.value)}
        />
      </label>
      <label>
        Horaire prévu (facultatif)
        <input
          type="time"
          data-plan="time"
          value={value.time ?? ""}
          onChange={(e) => update("time", e.target.value)}
        />
      </label>
      <label>
        Lieu ou visioconférence (facultatif)
        <input
          type="text"
          data-plan="place"
          value={value.place ?? ""}
          onChange={(e) => update("place", e.target.value)}
        />
      </label>
      <p id="en-plan-error" className="en-field-error" role="alert">
        {error}
      </p>
      <div className="en-actions">
        <button
          className="pr"
          data-act="plansave"
          onClick={(e) => {
            e.stopPropagation();
            if (
              !validDate(value.date || "") ||
              (value.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(value.time))
            ) {
              setError("Renseigne une date et un horaire valides.");
              return;
            }
            onSave();
          }}
        >
          Enregistrer le planning
        </button>
        <button data-v="run">Annuler</button>
        <button data-act="planremove">Retirer du planning</button>
      </div>
    </div>
  );
}
export interface EditMissionDraft {
  org?: string;
  group?: string;
  date?: string;
  n?: string | number | null;
}
export function EditMission({
  draft,
  remember,
}: {
  draft: EditMissionDraft;
  remember: (draft: EditMissionDraft) => void;
}) {
  const [value, setValue] = useState(draft);
  function update(key: keyof EditMissionDraft, text: string) {
    const next = { ...value, [key]: text };
    setValue(next);
    remember(next);
  }
  return (
    <div
      data-react-enterprise="editrun"
      onInput={(event) => event.stopPropagation()}
      onChange={(event) => event.stopPropagation()}
    >
      <p>
        Ces corrections concernent la mission. Les dates des séances, notes et
        bilans existants sont conservés.
      </p>
      <label>
        Entreprise ou mission
        <input
          type="text"
          data-editrun="org"
          value={value.org ?? ""}
          onChange={(e) => update("org", e.target.value)}
        />
      </label>
      <label>
        Groupe ou repère de mission (sans nom de participant)
        <input
          type="text"
          data-editrun="group"
          value={value.group ?? ""}
          onChange={(e) => update("group", e.target.value)}
        />
      </label>
      <label>
        Date de début
        <input
          type="date"
          required
          data-editrun="date"
          value={value.date ?? ""}
          onChange={(e) => update("date", e.target.value)}
        />
      </label>
      <label>
        Participants prévus
        <input
          type="number"
          min="1"
          max="60"
          step="1"
          data-editrun="n"
          value={value.n ?? ""}
          onChange={(e) => update("n", e.target.value)}
        />
      </label>
      <div className="en-actions">
        <button className="pr" data-act="saverun">
          Enregistrer les informations
        </button>
        <button data-v="run">Annuler</button>
      </div>
    </div>
  );
}

export function Preparation({
  unit,
  state,
  planned,
  sheets,
  remember,
}: {
  unit: Unit;
  state: Session;
  planned: string;
  sheets: { id: string; t: string }[];
  remember: (key: string, checked: boolean) => void;
}) {
  const [checked, setChecked] = useState(state.prep ?? {});
  const keys = [
    ...unit.prep.map((_, i) => `p${i}`),
    ...unit.mat.map((_, i) => `m${i}`),
  ];
  const count = keys.filter((key) => checked[key]).length;
  function items(labels: string[], prefix: string) {
    return labels.map((label, i) => {
      const key = `${prefix}${i}`;
      return (
        <label className="en-tk" key={key}>
          <input
            type="checkbox"
            data-prep={key}
            checked={Boolean(checked[key])}
            onChange={(e) => {
              const next = e.target.checked;
              setChecked((previous) => ({ ...previous, [key]: next }));
              remember(key, next);
            }}
          />
          <span>{label}</span>
        </label>
      );
    });
  }
  return (
    <div
      data-react-enterprise="preparation"
      onInput={(event) => event.stopPropagation()}
      onChange={(event) => event.stopPropagation()}
    >
      <p className="en-mut">{planned}</p>
      <p>
        <b>Objectif.</b> {unit.obj}
      </p>
      <p className="en-mut">
        {unit.dur} minutes prévues · {unit.steps.length} étapes
      </p>
      <p id="en-prep-count" role="status">
        {count} élément{count > 1 ? "s" : ""} prêt{count > 1 ? "s" : ""} sur{" "}
        {keys.length}
      </p>
      <h3>À préparer</h3>
      {items(unit.prep, "p")}
      <h3>Matériel et imprimés</h3>
      {items(unit.mat, "m")}
      <div className="en-actions">
        {unit.id === "a1" ? (
          <button data-v="quest">Imprimer le questionnaire</button>
        ) : null}
        {sheets.map((sheet) => (
          <button
            key={sheet.id}
            className="sm"
            data-act="fiche"
            data-f={sheet.id}
          >
            {sheet.t}
          </button>
        ))}
      </div>
      <details className="en-det" id="en-prep-plan">
        <summary>Déroulé prévu ({unit.steps.length} étapes)</summary>
        <table>
          <tbody>
            {unit.steps.map((step, i) => (
              <tr key={i}>
                <td>{step.min} min</td>
                <td>{step.t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

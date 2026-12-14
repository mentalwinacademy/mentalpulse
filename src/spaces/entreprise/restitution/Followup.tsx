import { useState } from "react";
import { validDate, frenchDate } from "../domain/missions";
export interface FollowupDraft {
  base: string;
  date: string;
}
export interface FollowupProps {
  draft: FollowupDraft;
  current: string;
  suggested: FollowupDraft;
  complete: boolean;
  addMonths: (date: string, months: number) => string;
  remember: (draft: FollowupDraft) => void;
  onSave: (calendar: boolean) => void;
}
export function Followup({
  draft,
  current,
  suggested,
  complete,
  addMonths,
  remember,
  onSave,
}: FollowupProps) {
  const [value, setValue] = useState(draft),
    [error, setError] = useState("");
  function update(next: FollowupDraft) {
    setValue(next);
    remember(next);
    setError("");
  }
  function save(calendar: boolean) {
    if (
      !validDate(value.base) ||
      !validDate(value.date) ||
      value.date < value.base
    ) {
      setError(
        "Renseigne deux dates valides ; le suivi doit être postérieur ou égal à la fin retenue.",
      );
      return;
    }
    onSave(calendar);
  }
  return (
    <div data-react-enterprise="followup">
      <p>Situation actuelle : {current}</p>
      <p>
        Suggestion actuelle : {frenchDate(suggested.date)} sur la base du{" "}
        {frenchDate(suggested.base)}. Une date peut être préparée avant la fin
        du parcours.
      </p>
      <label>
        Fin de parcours retenue pour le calcul
        <input
          type="date"
          required
          data-follow="base"
          value={value.base}
          onChange={(e) =>
            update({
              base: e.target.value,
              date: validDate(e.target.value)
                ? addMonths(e.target.value, 3)
                : value.date,
            })
          }
        />
      </label>
      <label>
        Date du suivi (ajustable)
        <input
          type="date"
          required
          data-follow="date"
          value={value.date}
          onChange={(e) => update({ ...value, date: e.target.value })}
        />
      </label>
      <p id="en-follow-preview" role="status">
        {validDate(value.base) && validDate(value.date)
          ? `Après confirmation : suivi le ${frenchDate(value.date)}, sur la base du ${frenchDate(value.base)}.${complete ? "" : " Programme en cours : date provisoire."}`
          : "Complète les deux dates avant de confirmer."}
      </p>
      <p id="en-follow-error" className="en-field-error" role="alert">
        {error}
      </p>
      <div className="en-actions">
        <button
          data-act="followsuggest"
          onClick={(e) => {
            e.stopPropagation();
            update(suggested);
          }}
        >
          Reprendre la suggestion actuelle
        </button>
        <button
          className="pr"
          data-act="followsave"
          onClick={(e) => {
            e.stopPropagation();
            save(false);
          }}
        >
          Confirmer la date
        </button>
        <button
          data-act="followics"
          onClick={(e) => {
            e.stopPropagation();
            save(true);
          }}
        >
          Confirmer et télécharger le rappel (.ics)
        </button>
        <button data-v="run">Annuler</button>
      </div>
    </div>
  );
}

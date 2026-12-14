import { useState } from "react";
import type { Category, Programme } from "../domain/types";
import { foldText } from "../domain/missions";

export interface NewMissionDraft {
  org?: string;
  query?: string;
  cat?: string;
  parc?: string;
  date?: string;
  n?: string;
}
export function NewMission({
  programmes,
  categories,
  draft,
  today,
  remember,
}: {
  programmes: Programme[];
  categories: Category[];
  draft: NewMissionDraft;
  today: string;
  remember: (draft: NewMissionDraft) => void;
}) {
  const [value, setValue] = useState(draft);
  const catOf = (id: string) =>
    categories.find((c) => c[2].includes(id))?.[0] ?? "aut";
  const ordered = [...categories, ["aut", "Autres", []] as const].flatMap((c) =>
    programmes.filter((p) => catOf(p.id) === c[0]),
  );
  const options = ordered.filter(
    (p) =>
      (!value.cat || catOf(p.id) === value.cat) &&
      (!value.query ||
        foldText(
          [p.t, p.pub, p.desc, ...p.units.map((u) => u.obj)].join(" "),
        ).includes(foldText(value.query))),
  );
  const programme = options.find((p) => p.id === value.parc);
  function update(key: keyof NewMissionDraft, text: string) {
    const next = { ...value, [key]: text };
    setValue(next);
    remember(next);
  }
  const missing = !programme ? "Choisis un parcours." : !value.org?.trim() ? "Renseigne l’entreprise ou le service." : !/^\d+$/.test(value.n || "") || Number(value.n) < 1 || Number(value.n) > 60 ? "Prévois de 1 à 60 participants (nombre entier)." : "";
  const minutes = programme?.units.reduce((n, unit) => n + unit.dur, 0) ?? 0;
  const materials = [
    ...new Set(programme?.units.flatMap((unit) => unit.mat) ?? []),
  ];
  const art =
    programme?.id === "sm-dirigeant"
      ? "leadership-mental-coaching-v2"
      : programme?.id === "sm-ponctuel"
        ? "business-talk"
        : "team-workshop";
  return (
    <div
      className="en-card en-new-mission"
      data-react-enterprise="new"
      onInput={(event) => event.stopPropagation()}
      onChange={(event) => event.stopPropagation()}
    >
      <div className="en-new-fields">
        <label>
          Rechercher un parcours
          <input
            type="search"
            id="en-parc-query"
            value={value.query ?? ""}
            onChange={(e) => update("query", e.target.value)}
            placeholder="Public, objectif ou mot-clé"
          />
        </label>
        <label>
          Catégorie
          <select
            id="en-parc-cat"
            value={value.cat ?? ""}
            onChange={(e) => update("cat", e.target.value)}
          >
            <option value="">Toutes les catégories</option>
            {categories.map((c) => (
              <option key={c[0]} value={c[0]}>
                {c[1]}
              </option>
            ))}
          </select>
        </label>
        <p className="en-mut" id="en-parc-count" role="status">
          {options.length} parcours disponible{options.length > 1 ? "s" : ""}
        </p>
        <label>
          Parcours
          <select
            id="en-parc"
            aria-describedby="en-parc-count"
            value={programme?.id ?? ""}
            onChange={(e) => update("parc", e.target.value)}
          >
            <option value="">Choisir un parcours…</option>
            {options.map((p) => (
              <option key={p.id} value={p.id}>
                {p.t}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="en-card" id="en-parc-preview">
        {programme ? (
          <>
            <img
              className="en-parc-art en-noprint"
              src={`images/${art}.webp`}
              width="1280"
              height="853"
              alt=""
              loading="lazy"
              decoding="async"
            />
            <h3>{programme.t}</h3>
            <p>{programme.desc}</p>
            <p className="en-mut">
              {programme.pub} · {programme.units.length} séance
              {programme.units.length > 1 ? "s" : ""} ·{" "}
              {Math.floor(minutes / 60)} h{" "}
              {minutes % 60 ? `${minutes % 60} min` : ""} au total
            </p>
            <details>
              <summary>Voir les séances et le matériel</summary>
              <ol>
                {programme.units.map((u) => (
                  <li key={u.id}>
                    {u.t} ({u.dur} min)
                  </li>
                ))}
              </ol>
              <b>Matériel à prévoir</b>
              <ul>
                {materials.map((material) => (
                  <li key={material}>{material}</li>
                ))}
              </ul>
            </details>
          </>
        ) : (
          <p>
            {options.length ? "Choisis un parcours pour découvrir son public, sa durée et ses séances." : "Aucun parcours ne correspond. Efface la recherche ou change de catégorie."}
          </p>
        )}
      </div>
      <div className="en-new-logistics">
        <h3>Ton accompagnement</h3>
        <label>
          Entreprise ou service
          <input
            type="text"
            id="en-org"
            value={value.org ?? ""}
            onChange={(e) => update("org", e.target.value)}
            placeholder="Nom de l’entreprise"
          />
        </label>
        <div className="en-short-fields">
        <label>
          Date de début
          <input
            type="date"
            id="en-date"
            value={value.date || today}
            onChange={(e) => update("date", e.target.value)}
          />
        </label>
        <label>
          Nombre de participants prévus
          <input
            type="number"
            id="en-n"
            min="1"
            max="60"
            value={value.n ?? ""}
            onChange={(e) => update("n", e.target.value)}
            placeholder="ex. 8"
          />
        </label>
        </div>
      </div>
      <p className="en-mut en-new-privacy">
        N’enregistre aucun nom de participant : les prénoms ne servent pas et ne
        doivent pas figurer dans ces données.
      </p>
      <div className="en-new-submit">
        <button className="pr" data-act="create" disabled={!!missing} aria-describedby="en-create-reason">
          Créer
        </button>
        <p id="en-create-reason" className="en-disabled-reason" role="status">{missing}</p>
      </div>
    </div>
  );
}

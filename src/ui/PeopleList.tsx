import { useEffect, useRef, useState } from "react";
import type { PersonKind, PersonSummary } from "../core/people";
import { initials, safePhoto } from "../core/people";

export interface PeopleListProps {
  people: PersonSummary[];
  current: string;
  kind: PersonKind;
  searched: boolean;
  sports: Record<string, { label: string }>;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onMerge?: (id: string) => void;
}
export function PeopleList({
  people,
  current,
  kind,
  searched,
  sports,
  onSelect,
  onDelete,
  onMerge,
}: PeopleListProps) {
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!(e.target instanceof Element) || !root.current?.querySelector(".person-actions[open]")?.contains(e.target)) setOpen(null);
    };
    const route = () => setOpen(null);
    document.addEventListener("pointerdown", outside);
    window.addEventListener("hashchange", route);
    return () => { document.removeEventListener("pointerdown", outside); window.removeEventListener("hashchange", route); };
  }, []);
  useEffect(() => setOpen(null), [people]);
  if (!people.length) {
    if (kind === "all")
      return (
        <div className="empty">
          {searched ? "Aucun dossier pour cette recherche." : "Aucun dossier pour l’instant. Crée le premier avec « + Nouveau dossier »."}
        </div>
      );
    const noun =
      kind === "cab"
        ? "client"
        : kind === "coach"
          ? "coach"
          : kind === "parent"
            ? "parent"
            : "athlète";
    return (
      <div className="empty">
        Aucun {noun}
        {searched
          ? " pour cette recherche."
          : ` pour l’instant. Crée le premier avec « + ${kind === "ath" ? "Nouvel athlète" : `Nouveau ${noun}`} ».`}
      </div>
    );
  }
  return (
    <div className="people-cards" ref={root}>
      {people.map((person) => {
        const photo = safePhoto(person.photo);
        const sport = sports[person.sport]?.label;
        const subtitle =
          person.sport === "coach"
            ? "Coach"
            : person.sport === "cabinet"
              ? "Client"
              : person.role === "parent"
                ? `Parent${person.enfant ? ` de ${person.enfant}` : ""}${sport ? ` · ${sport}` : ""}`
                : sport || "Sport à choisir";
        const prof = kind === "all" ? person.sport !== "coach" && person.sport !== "cabinet" : kind === "ath" || kind === "parent";
        const count = prof ? person.seances : person.tests;
        return (
          <div className="pwrap" key={person.id}>
            <button
              type="button"
              className={`pcard${person.id === current ? " cur" : ""}`}
              data-pid={person.id}
              onClick={() => onSelect(person.id)}
            >
              <span className="av">
                {photo ? <img alt="" src={photo} /> : initials(person.name)}
              </span>
              <span>
                <b>{person.name}</b>
                <span>
                  {subtitle}
                  {prof && person.date
                    ? ` · bilan du ${new Date(person.date + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}`
                    : ""}
                </span>
                <span>
                  {count
                    ? `${count} ${prof ? "séance" : "passation"}${count > 1 ? "s" : ""} · `
                    : ""}
                  modifié le{" "}
                  {new Date(person.updated || Date.now()).toLocaleDateString(
                    "fr-FR",
                  )}
                </span>
              </span>
            </button>
            <details className="person-actions" open={open === person.id}
              onKeyDown={e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setOpen(null); e.currentTarget.querySelector("summary")?.focus(); } }}>
              <summary aria-label={"Actions pour " + person.name} aria-expanded={open === person.id}
                onClick={e => { e.preventDefault(); setOpen(open === person.id ? null : person.id); }}>Actions</summary>
              {onMerge && (
                <button type="button" className="pdel pmerge" data-merge={person.id} aria-label={"Fusionner " + person.name + " dans un autre dossier"}
                  onClick={() => { setOpen(null); onMerge(person.id); }}>Fusionner dans un autre dossier</button>
              )}
              <button type="button" className="pdel" data-del={person.id} aria-label={"Supprimer " + person.name}
                onClick={() => { setOpen(null); onDelete(person.id); }}>Supprimer</button>
            </details>
          </div>
        );
      })}
    </div>
  );
}

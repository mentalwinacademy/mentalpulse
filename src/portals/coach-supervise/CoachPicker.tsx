import { useState } from "react";
export interface CoachRow {
  id: string;
  rep: string;
  sport: string;
  label: string;
  n: number;
  last: number;
}
export interface SendRow {
  id: string;
  test: string;
  rep: string;
  date: string;
  state: string;
  late: boolean;
  href?: string;
}
export interface PickerProps {
  coachs: CoachRow[];
  current: string;
  sports: { id: string; label: string }[];
  onChange: (key: string, value: string) => void;
}
/* Athlètes du coach accompagné : un repère (initiales ou numéro, jamais le nom) et un sport. Tout reste sur l'appareil. */
export function CoachPicker({
  coachs,
  current,
  sports,
  onChange,
}: PickerProps) {
  const [q, setQ] = useState(""),
    [adding, setAdding] = useState(!coachs.length),
    [rep, setRep] = useState(""),
    [sport, setSport] = useState("");
  const cur = coachs.find((c) => c.id === current),
    needle = q.trim().toLowerCase(),
    LIMIT = 6,
    recent = [...coachs]
      .sort((a, b) => (b.last || 0) - (a.last || 0))
      .filter((c) => c.id !== current)
      .slice(0, LIMIT - 1),
    shown = needle
      ? coachs.filter((c) =>
          (c.rep + " " + c.label).toLowerCase().includes(needle),
        )
      : coachs.length <= LIMIT
        ? coachs
        : [...(cur ? [cur] : []), ...recent].slice(0, LIMIT),
    hidden = needle ? 0 : coachs.length - shown.length;
  const add = () => {
    if (!rep.trim() || !sport) return;
    onChange("coach-add", JSON.stringify({ rep: rep.trim(), sport }));
    setRep("");
    setSport("");
    setAdding(false);
  };
  return (
    <div className="card sup-sport sup-ath" style={{ marginBottom: 12 }}>
      <div className="sup-ath-head">
        <b>Mon athlète</b>
        {!adding && (
          <button
            type="button"
            className="sup-ath-add"
            onClick={() => setAdding(true)}
          >
            + Nouvel athlète
          </button>
        )}
      </div>
      {!coachs.length && !adding
        ? null
        : coachs.length > 0 && (
            <>
              {coachs.length > 6 && (
                <input
                  type="search"
                  id="sp-cq"
                  aria-label="Chercher un athlète"
                  placeholder="Chercher un athlète"
                  autoComplete="off"
                  value={q}
                  onChange={(e) => {
                    e.stopPropagation();
                    setQ(e.target.value);
                  }}
                />
              )}
              <div className="sup-coachs" role="list">
                {shown.map((c) => (
                  <button
                    type="button"
                    role="listitem"
                    key={c.id}
                    className={"sup-coach" + (c.id === current ? " on" : "")}
                    aria-pressed={c.id === current}
                    onClick={() => onChange("coach-select", c.id)}
                  >
                    <b>{c.rep}</b>
                    <span>
                      {c.label}
                      {c.n ? " · " + c.n : ""}
                    </span>
                  </button>
                ))}
                {!shown.length && (
                  <p className="tm-mut">Aucun athlète ne correspond.</p>
                )}
              </div>
              {hidden > 0 && (
                <p className="sup-ath-note" style={{ margin: "0 0 4px" }}>
                  + {hidden} autre{hidden > 1 ? "s" : ""} : utilise la
                  recherche.
                </p>
              )}
            </>
          )}
      <p className="sup-ath-note">
        Un repère, jamais le nom. Données sur cet appareil seulement.
        {cur && !adding && (
          <>
            {" "}
            <button
              type="button"
              className="sup-ath-del"
              onClick={() => onChange("coach-del", cur.id)}
            >
              Supprimer {cur.rep}
            </button>
          </>
        )}
      </p>
      {cur && !adding && (
        <p className="sup-ath-note">
          <label htmlFor="sp-cchg">Sport de {cur.rep} : </label>
          <select
            id="sp-cchg"
            value={cur.sport}
            onChange={(e) => {
              e.stopPropagation();
              onChange("coach-sport", JSON.stringify({ id: cur.id, sport: e.target.value }));
            }}
          >
            {sports.map((s) => (
              <option value={s.id} key={s.id}>
                {s.label}
              </option>
            ))}
          </select>{" "}
          Ses tests déjà faits gardent leur sport.
        </p>
      )}
      {adding ? (
        <div className="grid g2" style={{ marginTop: 12 }}>
          <div>
            <label className="q" htmlFor="sp-crep">
              Repère de l’athlète
            </label>
            <input
              type="text"
              id="sp-crep"
              maxLength={40}
              autoComplete="off"
              placeholder="initiales ou numéro, jamais le nom"
              value={rep}
              onChange={(e) => {
                e.stopPropagation();
                setRep(e.target.value);
              }}
            />
          </div>
          <div>
            <label className="q" htmlFor="sp-csport">
              Sport
            </label>
            <select
              id="sp-csport"
              value={sport}
              onChange={(e) => {
                e.stopPropagation();
                setSport(e.target.value);
              }}
            >
              <option value="">Choisir…</option>
              {sports.map((s) => (
                <option value={s.id} key={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div className="actions" style={{ gridColumn: "1 / -1" }}>
            <button
              type="button"
              className="act"
              disabled={!rep.trim() || !sport}
              onClick={add}
            >
              Ajouter l’athlète
            </button>
            {coachs.length > 0 && (
              <button
                type="button"
                className="sec"
                onClick={() => setAdding(false)}
              >
                Annuler
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
/* Envois en cours : liens créés par le coach accompagné, réponses relevées depuis cette page. */
export function Sends({
  sends,
  received,
  onChange,
}: {
  sends: SendRow[];
  received: string;
  onChange: (key: string, value: string) => void;
}) {
  const [all, setAll] = useState(false);
  if (!sends.length) return null;
  const waiting = sends.some((s) => s.state === "En attente");
  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <b>Tests envoyés à mes athlètes</b>
      <p className="tm-mut" style={{ margin: "4px 0 8px" }}>
        Les réponses arrivent chiffrées et sont relevées toutes seules quand tu
        ouvres ton espace : elles deviennent des passations dans la fiche de
        l’athlète.
      </p>
      {(all
        ? sends
        : [
            ...sends.filter((x) => x.state === "En attente"),
            ...sends.filter((x) => x.state !== "En attente").slice(0, 5),
          ]
      ).map((s) => (
        <div className="tm-row" key={s.id}>
          <span>
            <b>{s.test}</b> · {s.rep} · {s.date}
            <br />
            <span className="in-s">{s.state}</span>
          </span>
          <span className="tm-side">
            {s.href && (
              <a className="act tm-mini" href={s.href}>
                Voir la passation
              </a>
            )}
            {s.state === "En attente" && (
              <button
                type="button"
                className="sec tm-mini"
                onClick={() => onChange("send-copy", s.id)}
              >
                Copier le lien
              </button>
            )}
            <button
              type="button"
              className="sec danger tm-mini"
              onClick={() =>
                onChange(
                  s.state === "En attente" ? "send-cancel" : "send-rm",
                  s.id,
                )
              }
            >
              {s.state === "En attente" ? "Annuler" : "Retirer"}
            </button>
          </span>
        </div>
      ))}
      {sends.length > 5 &&
        sends.filter((x) => x.state !== "En attente").length > 5 && (
          <button
            type="button"
            className="sup-ath-del"
            style={{ color: "inherit", marginTop: 8 }}
            onClick={() => setAll(!all)}
          >
            {all ? "Voir moins" : "Voir tout (" + sends.length + ")"}
          </button>
        )}
      {waiting && (
        <div className="actions" style={{ marginTop: 10 }}>
          <button
            type="button"
            className="act"
            onClick={() => onChange("send-check", "")}
          >
            Relever les réponses
          </button>
        </div>
      )}
      {received && (
        <p className="tm-hint" role="status" style={{ margin: "8px 0 0" }}>
          {received}
        </p>
      )}
    </div>
  );
}

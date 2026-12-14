import { Fragment } from "react";
import type { CSSProperties } from "react";
type Option = [string, string];
function Choice({
  id,
  options,
  empty = "-",
  style,
  label,
}: {
  id: string;
  options: Option[];
  empty?: string;
  style?: CSSProperties;
  label?: string;
}) {
  return (
    <select data-save="" id={id} defaultValue="" style={style} aria-label={label}>
      <option value="">{empty}</option>
      {options.map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
export function SportsOptions({
  families,
  sports,
}: {
  families: { id: string; label: string }[];
  sports: { id: string; label: string; fam: string }[];
}) {
  return (
    <>
      <option value="">Choisir</option>
      {families.map((f) => (
        <optgroup key={f.id} label={f.label}>
          {sports
            .filter((s) => s.fam === f.id)
            .map((s) => (
              <option
                key={s.id}
                value={s.id}
                hidden={s.id === "coach" || s.id === "cabinet"}
              >
                {s.label}
              </option>
            ))}
        </optgroup>
      ))}
    </>
  );
}
export function EyeTrials({ tests }: { tests: Option[] }) {
  return (
    <>
      {tests.map(([id, title]) => (
        <tr key={id}>
          <td>
            <b>{title}</b>
          </td>
          {[1, 2, 3].map((i) => (
            <td className="trial" key={i}>
              <Choice
                id={`t-${id}-${i}`}
                label={`${title} — essai ${i}`}
                options={["D", "G", "Q"].map((v) => [v, v === "Q" ? "?" : v])}
              />
            </td>
          ))}
          <td id={`s-${id}`}>-</td>
        </tr>
      ))}
    </>
  );
}
export function Handedness({ items }: { items: Option[] }) {
  return (
    <>
      {items.map(([id, title]) => (
        <tr key={id}>
          <td>{title}</td>
          <td>
            <Choice
              id={`ehi-${id}`}
              label={title}
              options={[
                ["10", "Toujours droite"],
                ["5", "Plutôt droite"],
                ["0", "Les deux"],
                ["-5", "Plutôt gauche"],
                ["-10", "Toujours gauche"],
              ]}
            />
          </td>
        </tr>
      ))}
    </>
  );
}
export function PhysicalScreen({
  items,
  prefix,
}: {
  items: { id: string; n: string; o: string; how: string }[];
  prefix: string;
}) {
  return (
    <>
      {items.map((s) => (
        <tr key={s.id}>
          <td>
            <b>{s.n}</b>
          </td>
          <td>{s.o}</td>
          <td>{s.how}</td>
          <td className="ev" data-ev={s.id} />
          <td>
            <Choice
              id={prefix + s.id}
              options={[
                ["ok", "Réussi"],
                ["fail", "Échec"],
                ["douleur", "Douleur"],
              ]}
            />
          </td>
        </tr>
      ))}
    </>
  );
}
type PhysicalTest = {
  id: string;
  n: string;
  badge: { label: string; className: string };
  type: string;
  unit?: string;
  opts?: Option[];
  how: string;
  ev: string;
};
export function PhysicalTests({ items }: { items: PhysicalTest[] }) {
  return (
    <>
      {items.map((t) => (
        <div key={t.id} className="card t3" data-t3={t.id}>
          <h3>
            {t.n}
            <span className={t.badge.className}>{t.badge.label}</span>
          </h3>
          <p style={{ fontSize: 13 }}>{t.how}</p>
          <div className="ins">
            {t.type.startsWith("lr-") ? (
              ["G", "D"].map((side) => (
                <Fragment key={side}>
                  <label htmlFor={`t3-${t.id}-${side}`}>{side}</label>
                  {t.type === "lr-num" ? (
                    <input
                      type="number"
                      step="0.5"
                      data-save=""
                      id={`t3-${t.id}-${side}`}
                    />
                  ) : (
                    <Choice id={`t3-${t.id}-${side}`} options={t.opts || []} />
                  )}
                </Fragment>
              ))
            ) : t.type === "num" ? (
              <input type="number" step="1" data-save="" id={`t3-${t.id}`} />
            ) : t.type === "sel" ? (
              <Choice id={`t3-${t.id}`} options={t.opts || []} />
            ) : (
              <>
                <label htmlFor="t3-ybal-leg">Longueur de jambe (cm)</label>
                <input type="number" data-save="" id="t3-ybal-leg" />
              </>
            )}
            {t.unit && <label>{t.unit}</label>}
          </div>
          {t.type === "ybal" && (
            <div className="tw" style={{ marginTop: 6 }}>
              <table>
                <thead>
                  <tr>
                    <th />
                    <th>Antérieure</th>
                    <th>Postéro-médiale</th>
                    <th>Postéro-latérale</th>
                  </tr>
                </thead>
                <tbody>
                  {["G", "D"].map((side) => (
                    <tr key={side}>
                      <td>
                        <b>{side}</b>
                      </td>
                      {["ant", "pm", "pl"].map((dir) => (
                        <td key={dir}>
                          <input
                            type="number"
                            data-save=""
                            id={`t3-ybal-${side}-${dir}`}
                            style={{ width: 70 }}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 6 }}>
            {t.ev}
          </p>
          <div className="res" id={`t3r-${t.id}`} />
        </div>
      ))}
    </>
  );
}
export function FeelQuestions({
  items,
}: {
  items: { id: string; q: string; opts: Option[] }[];
}) {
  return (
    <>
      {items.map((f) => (
        <div key={f.id} data-feel={f.id}>
          <label className="q" htmlFor={f.id}>
            {f.q}
          </label>
          <Choice id={f.id} empty="?" options={f.opts} style={{width:"100%",marginTop:4}} />
        </div>
      ))}
    </>
  );
}
export function EnduranceBlocks() {
  return (
    <>
      {[
        ["ref", "Référence, sans consigne"],
        ["tech", "A. Focus technique (foulée, pédalage, nage)"],
        ["sens", "B. Sensations globales du corps"],
        ["ext", "C. Repère externe"],
      ].map(([id, label]) => (
        <tr key={id}>
          <td>{label}</td>
          <td>
            <input
              type="number"
              min="0"
              max="10"
              step="0.5"
              data-save=""
              id={`end-rpe-${id}`}
              style={{ width: 80 }}
            />
          </td>
          <td>
            <input
              type="number"
              min="40"
              max="220"
              data-save=""
              id={`end-fc-${id}`}
              style={{ width: 80 }}
            />
          </td>
          <td>
            <Choice
              id={`end-tt-${id}`}
              options={[
                ["aise", "Je parle à l'aise"],
                ["incertain", "Incertain"],
                ["non", "Non"],
              ]}
            />
          </td>
        </tr>
      ))}
    </>
  );
}
type Exercise = {
  id: string;
  name: string;
  badge?: { label: string; className: string };
  cat: string;
  goal: string;
  mat: string;
  how: string;
  dose: string;
  prog: string;
  care?: string;
};
export function PhysicalExercises({ items }: { items: Exercise[] }) {
  return (
    <>
      {items.map((e) => (
        <div key={e.id} className="card ex" data-ex={e.id}>
          <h3>
            <span>
              {e.name}
              {e.badge && (
                <span className={e.badge.className}>{e.badge.label}</span>
              )}
            </span>
          </h3>
          <div className="meta">
            {e.cat} - {e.goal}
          </div>
          <p>
            <b>Matériel :</b> {e.mat}
          </p>
          <p>
            <b>Consigne :</b> {e.how}
          </p>
          <p>
            <b>Dosage :</b> {e.dose}
          </p>
          <p>
            <b>Progression :</b> {e.prog}
          </p>
          {e.care && (
            <p style={{ color: "var(--bad)" }}>
              <b>Prudence :</b> {e.care}
            </p>
          )}
          <label className="add no-print">
            <input type="checkbox" data-save="" id={`ex-${e.id}`} /> Ajouter à
            la fiche
          </label>
        </div>
      ))}
    </>
  );
}
export function WeeklyTracking() {
  return (
    <>
      {Array.from({ length: 7 }, (_, i) => (
        <tr key={i}>
          <td>S{i}</td>
          <td className="wk-t" />
          <td>
            <input
              type="number"
              min="0"
              max="10"
              data-save=""
              id={`tq${i}`}
              style={{ width: 70 }}
            />
          </td>
          <td>
            <input
              type="number"
              min="0"
              max="10"
              data-save=""
              id={`tr${i}`}
              style={{ width: 70 }}
            />
          </td>
          <td>
            <div className="bar">
              <i id={`bq${i}`} style={{ width: 0 }} />
            </div>
            <div className="bar g" style={{ marginTop: 3 }}>
              <i id={`br${i}`} style={{ width: 0 }} />
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}
export function AssessmentPlan({
  pages,
}: {
  pages: { id: string; t: string; opt?: boolean; min: number }[];
}) {
  return (
    <>
      {pages.map((p) => (
        <tr key={p.id} data-row={p.id}>
          <td style={{ textAlign: "center" }}>
            <input
              type="checkbox"
              data-save=""
              data-sel=""
              id={`sel-${p.id}`}
            />
          </td>
          <td>
            <a href={`#/p/${p.id}`}>{p.t}</a>
            {p.opt && (
              <span style={{ color: "var(--muted)", fontSize: 12 }}>
                {" "}
                (optionnel)
              </span>
            )}
          </td>
          <td>{p.min} min</td>
          <td>
            <input
              type="number"
              min="0"
              max="200"
              data-save=""
              id={`ct-${p.id}`}
              style={{ width: 80 }}
            />
          </td>
          <td style={{ textAlign: "center" }}>
            <input type="checkbox" data-save="" id={`cf-${p.id}`} />
          </td>
          <td id={`ce-${p.id}`}>-</td>
        </tr>
      ))}
    </>
  );
}
export function FilterButtons({
  items,
  active,
  onSelect,
}: {
  items: string[];
  active: string;
  onSelect: (value: string) => void;
}) {
  return (
    <>
      {items.map((item) => (
        <button
          key={item}
          type="button"
          className={active === item ? "on" : undefined}
          onClick={() => onSelect(item)}
        >
          {item}
        </button>
      ))}
    </>
  );
}

import { Fragment } from "react";
import type { ReactNode } from "react";
import type { CommercialState, Fields, Update, Reference } from "./types";
export const euros = (v: number) =>
  `${Math.round(v).toLocaleString("fr-FR")} €`;
const date = (v?: string) =>
  v ? v.slice(0, 10).split("-").reverse().join("/") : "";
const value = (fields: Fields, key: string) => String(fields[key] ?? "");
function Action({
  act,
  k,
  children,
  disabled = false,
  primary = false,
}: {
  act: string;
  k?: number | string;
  children: ReactNode;
  disabled?: boolean;
  primary?: boolean;
}) {
  return (
    <button
      className={primary ? "sm pr" : "sm"}
      data-act={act}
      data-k={k}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
export function Field({
  section,
  name,
  label,
  fields,
  update,
  type = "text",
  min,
  step,
  max,
  required = false,
}: {
  section: string;
  name: string;
  label: string;
  fields: Fields;
  update: Update;
  type?: string;
  min?: number;
  step?: number | string;
  max?: number;
  required?: boolean;
}) {
  const attrs = { [`data-${section}`]: name };
  return (
    <label>
      {label}
      {type === "textarea" ? (
        <textarea
          {...attrs}
          rows={3}
          value={value(fields, name)}
          onChange={(e) => update(section, name, e.target.value)}
        />
      ) : (
        <input
          {...attrs}
          type={type}
          min={min}
          max={max}
          step={step}
          required={required}
          value={value(fields, name)}
          onChange={(e) => update(section, name, e.target.value)}
        />
      )}
    </label>
  );
}
function MoneyTable({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return (
    <table className="en-grid">
      <tbody>
        {rows.map(([label, amount], i) => (
          <tr key={i}>
            <td>{label}</td>
            <td style={{ textAlign: "right" }}>{amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function ReferenceLine({ reference: r }: { reference: Reference }) {
  return (
    <>
      version {r.version} du {date(r.date)} · {r.title} · {euros(r.amount)} HT
    </>
  );
}
function OfferReference({ s }: { s: CommercialState }) {
  const c = s.client;
  return (
    <div id="en-offer-reference" className="en-card">
      <b>
        Version {c.quoteVersion || 1} · {date(c.quoteDate || s.today)}
      </b>
      {c.accepted ? (
        <>
          <p>
            Référence acceptée : <ReferenceLine reference={c.accepted} />.
          </p>
          {c.accepted.reconstructed && (
            <p className="en-mut">
              Référence reconstituée depuis les données locales et la grille
              disponible : vérifie-la avec le devis accepté.
            </p>
          )}
        </>
      ) : (
        <p>Aucune offre acceptée historisée.</p>
      )}
      {c.accepted && c.offerEditing && (
        <p className="en-al">
          Nouvelle version en brouillon. La référence acceptée et les échéances
          préparées restent conservées.
        </p>
      )}
      <div className="en-actions">
        {c.accepted && !c.offerEditing ? (
          <Action act="crmversion">Préparer une nouvelle version</Action>
        ) : (
          <Action act="crmaccept" disabled={!s.amount.valid}>
            Enregistrer cette version comme acceptée
          </Action>
        )}
      </div>
      {!!c.offerHistory?.length && (
        <details>
          <summary>Références antérieures ({c.offerHistory.length})</summary>
          <ul>
            {c.offerHistory.map((r, i) => (
              <li key={i}>
                <ReferenceLine reference={r} />
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
function Messages({ s }: { s: CommercialState }) {
  return (
    <>
      <details className="en-det" id="en-message-fields">
        <summary>Personnaliser les informations pratiques</summary>
        <p>
          Les informations renseignées remplissent les modèles. Un message déjà
          modifié reste conservé ; utilise « Reprendre le modèle actualisé »
          pour le régénérer.
        </p>
        {[
          ["date", "Date de la première séance", "date"],
          ["time", "Horaire", "time"],
          ["place", "Lieu ou visioconférence", "text"],
          [
            "link",
            "Lien de questionnaire chiffré créé dans l’application",
            "text",
          ],
        ].map(([key, label, type]) => (
          <Field
            key={key}
            section="message-field"
            name={key!}
            label={label!}
            type={type}
            fields={s.client.messageFields || {}}
            update={s.onUpdate}
          />
        ))}
        <p className="en-mut">
          Copie le lien existant depuis la mission ; aucun questionnaire ni lien
          n’est créé ici.
        </p>
      </details>
      {s.messages.map((m) => (
        <details className="en-det en-message" key={m.key}>
          <summary>{m.label}</summary>
          <label>
            <span className="sr-only">{m.label}</span>
            <textarea
              rows={8}
              data-message={m.key}
              id={"en-crm-" + m.key}
              aria-describedby={"en-message-state-" + m.key}
              value={m.text}
              onChange={(e) => s.onUpdate("message", m.key, e.target.value)}
            />
          </label>
          <p id={"en-message-state-" + m.key} className="en-mut" role="status">
            {m.status}
          </p>
          <div className="en-actions">
            <Action primary act="crmcopy" k={m.key} disabled={!m.valid}>
              Copier le message prêt
            </Action>
            <Action act="crmcopy-model" k={m.key}>
              Copier le modèle
            </Action>
            <Action act="messagereset" k={m.key}>
              Reprendre le modèle actualisé
            </Action>
          </div>
        </details>
      ))}
    </>
  );
}
function Finance({ s }: { s: CommercialState }) {
  const c = s.client,
    a = s.amount,
    facts = c.fact || [],
    T = s.installments,
    prepared = facts.reduce((n, f) => n + f.amt, 0),
    paid = facts.reduce((n, f) => n + (f.paid ? f.amt : 0), 0),
    schedule = T
      ? [0, 1, 2].reduce(
          (n, k) => n + (facts.find((f) => f.k === k)?.amt ?? T[k]!),
          0,
        )
      : null;
  return (
    <>
      <section className="en-card" id="en-finance-summary">
        <h4>Récapitulatif financier</h4>
        <p>
          {c.accepted ? (
            <>
              Référence acceptée v{c.accepted.version} :{" "}
              {euros(c.accepted.amount)} HT.
            </>
          ) : (
            <>Aucune référence acceptée historisée.</>
          )}
          <br />
          Offre courante{c.offerEditing ? " (brouillon)" : ""} :{" "}
          {a.valid ? euros(a.net!) : "à corriger"} HT.
          <br />
          Préparé : {euros(prepared)} · payé : {euros(paid)}.<br />
          Reste sur la référence :{" "}
          {c.accepted ? euros(c.accepted.amount - paid) : "à confirmer"}.
        </p>
        {T ? (
          <p>
            Cumul préparé + à préparer : {euros(schedule!)}. Écart avec l’offre
            courante : {euros(schedule! - Math.round(a.net!))}.
          </p>
        ) : (
          <p>
            Échéances à préparer indisponibles tant que l’offre est invalide.
          </p>
        )}
        {((c.accepted &&
          a.valid &&
          Math.round(c.accepted.amount) !== Math.round(a.net!)) ||
          (T && schedule !== Math.round(a.net!))) && (
          <p className="en-al">
            Les montants préparés restent figés. Réconcilie les écarts avec la
            référence acceptée et ton logiciel de facturation avant de
            poursuivre.
          </p>
        )}
      </section>
      <div className="en-installments">
        {[0, 1, 2].map((k) => {
          const f = facts.find((f) => f.k === k);
          return (
            <article className="en-installment" key={k}>
              <h4>{s.installmentLabels[k]}</h4>
              <b className="en-money">
                {f ? euros(f.amt) : T ? euros(T[k]!) : "À corriger"}
              </b>
              {f ? (
                <>
                  <p>
                    Préparée le {date(f.date)}
                    <br />
                    Échéance : {date(f.due)}
                    <br />
                    <strong>
                      {f.paid
                        ? "Payée le " + date(f.paid)
                        : f.due < s.today
                          ? "En retard"
                          : "À payer"}
                    </strong>
                  </p>
                  <label>
                    N° dans ton logiciel de facturation
                    <input
                      type="text"
                      data-fn={k}
                      value={f.n || ""}
                      onChange={(e) =>
                        s.onUpdate("fn", String(k), e.target.value)
                      }
                      placeholder="à saisir une fois émise"
                    />
                  </label>
                  <p
                    className="en-invoice-number"
                    data-fac-number={k}
                    hidden={!f.n}
                  >
                    Numéro : {f.n}
                  </p>
                  <div className="en-actions">
                    <Action act="facview" k={k}>
                      Brouillon
                    </Action>
                    <Action act="facdates" k={k}>
                      Corriger les dates
                    </Action>
                    <Action act="facpaid" k={k}>
                      {f.paid ? "Corriger le paiement" : "Marquer comme payée"}
                    </Action>
                    <Action act="facdel" k={k}>
                      Supprimer le brouillon
                    </Action>
                  </div>
                  {s.dateEdit === k && (
                    <section className="en-payment">
                      <h4>Corriger les dates du brouillon</h4>
                      <Field
                        section="facdate"
                        name="date"
                        label="Préparée le"
                        type="date"
                        required
                        fields={s.dateDraft}
                        update={s.onUpdate}
                      />
                      <Field
                        section="facdate"
                        name="due"
                        label="Échéance"
                        type="date"
                        required
                        fields={s.dateDraft}
                        update={s.onUpdate}
                      />
                      <p
                        id="en-facdate-error"
                        role="alert"
                        className="en-field-error"
                      >
                        {s.dateError}
                      </p>
                      <div className="en-actions">
                        <Action primary act="facdatesave" k={k}>
                          Enregistrer les dates
                        </Action>
                        <Action act="facdatecancel">Annuler</Action>
                      </div>
                    </section>
                  )}
                  {s.paymentEdit === k && (
                    <section className="en-payment">
                      <h4>
                        {f.paid
                          ? "Corriger le paiement"
                          : "Confirmer le paiement reçu"}
                      </h4>
                      <label>
                        Date du paiement
                        <input
                          id="en-paid-date"
                          type="date"
                          required
                          value={s.paymentDate}
                          onChange={(e) =>
                            s.onUpdate("payment", "date", e.target.value)
                          }
                        />
                      </label>
                      <div className="en-actions">
                        <Action primary act="facsave" k={k}>
                          Enregistrer le paiement
                        </Action>
                        <Action act="faccancel">Annuler</Action>
                        {f.paid && (
                          <Action act="facunpay" k={k}>
                            Annuler le marquage
                          </Action>
                        )}
                      </div>
                    </section>
                  )}
                </>
              ) : (
                <>
                  <p>Échéance non préparée</p>
                  <Action primary act="facnew" k={k} disabled={!T}>
                    Préparer
                  </Action>
                </>
              )}
            </article>
          );
        })}
      </div>
      <p className="en-mut">
        Suivi local et brouillons : émets la facture dans ton logiciel, puis
        saisis son numéro ici. Le montant reste figé à la préparation. Supprimer
        le brouillon ne modifie pas la facture de ton logiciel.
      </p>
    </>
  );
}
function ProspectEditor({ s }: { s: CommercialState }) {
  const c = s.client,
    a = s.amount,
    locked = !!c.accepted && !c.offerEditing;
  const fields: Fields = {
    org: c.org,
    contact: c.contact,
    rdv: c.rdv,
    notes: c.notes,
    prop: c.prop,
    relance: c.relance,
    sign: c.sign,
  };
  const field = (key: string, label: string, type = "text") => (
    <Field
      section="crm"
      name={key}
      label={label}
      type={type}
      fields={fields}
      update={s.onUpdate}
    />
  );
  const panel = (key: string, title: string, children: ReactNode) => (
    <section className="en-card" data-crm-panel={key} hidden={s.pane !== key}>
      <h3 tabIndex={-1}>{title}</h3>
      {children}
    </section>
  );
  return (
    <>
      <p className="en-mut" data-en-save role="status">
        {s.saveState}
      </p>
      <div className="en-actions" id="en-crm-main">
        {s.linked.length ? (
          <Action primary act="crmrun">
            {s.linked.length > 1
              ? "Ouvrir les accompagnements (" + s.linked.length + ")"
              : "Ouvrir l’accompagnement"}
          </Action>
        ) : s.canCreate && ["signe", "encours"].includes(c.st) ? (
          <Action primary act="crmrun">
            Créer l’accompagnement
          </Action>
        ) : s.pane !== "prop" ? (
          <Action primary act="crmdevis" disabled={!a.valid}>
            Devis imprimable
          </Action>
        ) : null}
      </div>
      {!a.valid && s.pane !== "prop" && <p className="en-disabled-reason" role="status">Choisis une offre dans Proposition pour préparer le devis.</p>}
      <nav className="en-actions en-crm-nav" aria-label="Rubriques du prospect">
        {[
          ["info", "Informations"],
          ["prop", "Proposition"],
          ["orga", "Organisation"],
          ["fac", "Facturation"],
        ].map(([key, label]) => (
          <button
            className="sm"
            data-act="crmpane"
            data-p={key}
            aria-pressed={s.pane === key}
            key={key}
          >
            {label}
          </button>
        ))}
      </nav>
      {panel(
        "info",
        "Informations",
        <>
          {field("org", "Entreprise")}
          {field("contact", "Contact (prénom, nom)")}
          <label>
            Statut
            <select
              data-crm="st"
              value={c.st}
              onChange={(e) => s.onUpdate("crm", "st", e.target.value)}
            >
              {s.statuses.map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          {field("rdv", "Premier rendez-vous", "date")}
          {field("notes", "Notes (pas de nom de participant)", "textarea")}
          <details>
            <summary>Cinq questions au premier rendez-vous</summary>
            <p>
              1. Qu’est-ce qui pèse le plus aujourd’hui : charge, tensions,
              départs, climat ? 2. Quelle échéance ou période de pression arrive
              dans les six prochains mois ? 3. Qu’avez-vous déjà essayé et qu’en
              est-il ressorti ? 4. À quoi verriez-vous, dans six mois, que cela
              a servi ? 5. Qui doit être dans la boucle (direction, RH,
              représentants du personnel) et quelle confidentialité est
              nécessaire ?
            </p>
          </details>
        </>,
      )}
      {panel(
        "prop",
        "Proposition",
        <>
          <fieldset className="en-offer-fields" disabled={locked}>
            <legend>
              Paramètres de l’offre
              {locked
                ? " acceptée (nouvelle version pour modifier)"
                : " en préparation"}
            </legend>
            <label>
              Offre
              <select
                data-crm="off"
                aria-invalid={!!a.errors.off}
                aria-describedby="en-crm-error-off"
                value={c.off}
                onChange={(e) => s.onUpdate("crm", "off", e.target.value)}
              >
                <option value="">Choisir une offre…</option>
                {s.offers.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.t}
                  </option>
                ))}
              </select>
            </label>
            <p id="en-crm-error-off" className="en-field-error" role="status">{a.errors.off || ""}</p>
            {c.off && <p className="en-offer-preview"><b>{a.o.t}</b><br />{a.o.f}</p>}
            {(["q", "rem"] as const).map((key) => (
              <label key={key}>
                {key === "q"
                  ? "Quantité (groupes, dirigeants ou séances)"
                  : "Remise, %"}
                <input
                  type="number"
                  min={key === "q" ? 1 : 0}
                  max={key === "rem" ? 100 : undefined}
                  step={key === "q" ? 1 : "any"}
                  data-crm={key}
                  aria-describedby={"en-crm-error-" + key}
                  aria-invalid={!!a.errors[key]}
                  value={c[key] ?? (key === "q" ? 1 : 0)}
                  onChange={(e) => s.onUpdate("crm", key, e.target.value)}
                />
                <span
                  id={"en-crm-error-" + key}
                  className="en-field-error"
                  aria-live="polite"
                >
                  {a.errors[key] || ""}
                </span>
              </label>
            ))}
            <label className="en-tk">
              <input
                type="checkbox"
                data-crm="opt"
                checked={!!c.opt}
                onChange={(e) => s.onUpdate("crm", "opt", e.target.checked)}
              />
              <span>Ajouter le diagnostic initial</span>
            </label>
          </fieldset>
          <div className="en-offer-summary">
          <p id="en-crm-amount" role="status">
            <b>
              {a.valid
                ? "Montant : " + euros(a.net!) + " HT"
                : a.errors.off || "Montant indisponible : corrige la quantité ou la remise."}
            </b>
          </p>
          <p className="en-mut">Quantité : {String(c.q ?? 1)} · Remise : {String(c.rem ?? 0)} %</p>
          <Action primary act="crmquote" disabled={!a.valid}>Ouvrir le devis</Action>
          </div>
          <OfferReference s={s} />
          <div className="en-short-fields">
          {field("prop", "Proposition envoyée le", "date")}
          {field("relance", "Relance prévue le", "date")}
          </div>
          <label>
            Preuve à joindre à la proposition
            <select
              data-crm="preuve"
              value={c.preuve || ""}
              onChange={(e) => s.onUpdate("crm", "preuve", e.target.value)}
            >
              <option value="">Aucune</option>
              {s.proofs
                .filter((p) => p.ready)
                .map((p) => (
                  <option key={p.data.id} value={p.data.id}>
                    {p.data.prog || "Programme"} · {p.data.secteur}
                  </option>
                ))}
            </select>
          </label>
          <div id="en-crm-out">
            <Messages s={s} />
          </div>
        </>,
      )}
      {panel(
        "orga",
        "Organisation",
        <>
          {field("sign", "Signé le", "date")}
          {s.canCreate && (
            <p>
              <Action act="crmrun">
                {s.linked.length
                  ? "Ouvrir les accompagnements"
                  : "Créer l’accompagnement"}
              </Action>
            </p>
          )}
          <h3>Avant la première séance</h3>
          <table className="en-grid">
            <tbody>
              {s.checklist.map(([label, when]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>{when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>,
      )}
      {panel("fac", "Facturation", <Finance s={s} />)}
      <details className="en-det">
        <summary>Autres actions</summary>
        <Action act="crmdel">Supprimer</Action>
      </details>
    </>
  );
}
function Prospects({ s }: { s: CommercialState }) {
  if (!s.clients.length)
    return (
      <>
        <h2>Ton premier prospect</h2>
        <p>
          Renseigne l’entreprise et son besoin pour préparer une proposition.
        </p>
        <div className="en-actions">
          <Action primary act="crmnew">
            Nouveau prospect
          </Action>
          <Action act="crmpro">Mes coordonnées pour le devis</Action>
        </div>
        <p className="en-mut">
          Montants HT. Données locales, aucun nom de participant.
        </p>
      </>
    );
  return (
    <>
      <div className="en-card">
        <b>En un coup d’œil</b>
        <table className="en-grid">
          <tbody>
            {s.statuses.map(([key, label]) => {
              const list = s.clients.filter((c) => c.data.st === key);
              return (
                <tr key={key}>
                  <td>{label}</td>
                  <td style={{ textAlign: "right" }}>{list.length}</td>
                  <td style={{ textAlign: "right" }}>
                    {list.length
                      ? euros(list.reduce((n, c) => n + (c.amount.net || 0), 0))
                      : ""}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p>
          Factures à encaisser : <b>{euros(s.unpaid)}</b>
          {!!s.late.length && (
            <span className="en-bad">
              dont {s.late.length} en retard : {s.late.join(", ")}
            </span>
          )}
        </p>
        {s.due.length ? (
          <p className="en-bad">
            {s.due.length} relance{s.due.length > 1 ? "s" : ""} à faire :{" "}
            {s.due.join(", ")}
          </p>
        ) : (
          <p className="en-mut">Aucune relance due.</p>
        )}
        <p className="en-mut">
          Montants HT. Données locales : prospects et dates seulement, jamais de
          nom de participant.
        </p>
      </div>
      <p>
        <Action primary act="crmnew">
          Nouveau prospect
        </Action>{" "}
        <Action act="crmpro">Mes coordonnées pour le devis</Action>{" "}
        <button data-v="preuves">Bibliothèque de preuves</button>{" "}
        <Action act="journal">Journal des recettes (CSV)</Action>
      </p>
      {s.clients.map(({ data: c, amount: a }) => (
        <div className="en-card" key={c.id}>
          <b>{c.org || "Sans nom"}</b>{" "}
          <span className="en-bad">
            {s.statuses.find(([key]) => key === c.st)?.[1]}
          </span>
          <br />
          <span className="en-mut">
            {a.o.t} · {a.valid ? euros(a.net!) : "Montant à corriger"}
            {c.relance ? " · relance " + date(c.relance) : ""}
          </span>
          <p>
            <button className="pr sm" data-act="crmopen" data-r={c.id}>
              Ouvrir
            </button>
          </p>
        </div>
      ))}
    </>
  );
}
const proFields = [
  ["nom", "Nom et prénom"],
  ["marque", "Marque"],
  ["adresse", "Adresse"],
  ["siret", "SIRET"],
  ["mail", "E-mail"],
  ["tel", "Téléphone"],
] as const;
function Provider({ pro }: { pro: Fields }) {
  const v = (key: string, label: string) => (
    <>
      {pro[key] ? (
        String(pro[key])
      ) : (
        <span className="en-mut">[{label} à compléter]</span>
      )}
    </>
  );
  return (
    <p>
      <b>{String(pro.marque || "Mental Win")}</b>
      <br />
      {v("nom", "Nom")}
      <br />
      {v("adresse", "Adresse")}
      <br />
      SIRET : {v("siret", "SIRET")}
      <br />
      {v("mail", "E-mail")} · {v("tel", "Téléphone")}
    </p>
  );
}
function Document({ s }: { s: CommercialState }) {
  const c = s.client,
    a = s.amount,
    f = s.view === "facture" ? s.invoice : null;
  const lines: [ReactNode, ReactNode][] = f
    ? [
        [
          <>
            {s.installmentLabels[f.k]} :{" "}
            {f.offer?.title || "Offre d’origine non historisée"}
            {f.offer ? " (version " + f.offer.version + ")" : ""}
          </>,
          euros(f.amt),
        ],
      ]
    : [
        [
          a.o.t +
            " : " +
            a.o.f +
            (a.q > 1 ? " (" + a.q + " × " + a.o.u + ")" : ""),
          euros(a.o.p * a.q),
        ],
      ];
  if (!f) {
    if (c.opt && c.off !== "diag")
      lines.push(["Diagnostic initial (0,5 jour)", euros(a.diag)]);
    if (a.rem)
      lines.push(["Remise " + a.rem + " %", euros((-a.tot * a.rem) / 100)]);
    lines.push([<b>Total HT</b>, <b>{euros(a.net!)}</b>]);
  }
  lines.push(
    ["TVA", "non applicable, art. 293 B du CGI"],
    [<b>Total à payer</b>, <b>{euros(f ? f.amt : a.net!)}</b>],
  );
  return (
    <>
      {!f &&
        (s.missing.length ? (
          <section className="en-card">
            <h2>Brouillon : informations à compléter</h2>
            <p>{s.missing.join(", ")}.</p>
            <p className="en-noprint">
              <Action act="crmpro-devis">Compléter mes coordonnées</Action>
              <button data-v="crmone">Compléter le client</button>
            </p>
          </section>
        ) : (
          <p className="en-ok">Coordonnées renseignées.</p>
        ))}
      <p className="en-noprint">
        <Action primary act="print">
          {!f && s.missing.length ? "Imprimer le brouillon" : "Imprimer"}
        </Action>{" "}
        <span className="en-mut">
          {f
            ? "Brouillon : à reprendre dans ton logiciel de facturation, qui attribue le numéro."
            : "Les conditions de vente sont une trame : à faire valider par un juriste avant le premier envoi."}
        </span>
      </p>
      <h2>
        {f
          ? "Brouillon de facture" +
            (f.n ? " (n° " + f.n + " dans ton logiciel)" : "")
          : "Devis"}
      </h2>
      <Provider pro={s.pro} />
      <p>
        <b>Client :</b> {c.org || "[entreprise]"}
        {c.contact && (
          <>
            <br />À l’attention de {c.contact}
          </>
        )}
        <br />
        {f ? (
          <>
            Date prévue : {date(f.date)}
            <br />
            Échéance : {date(f.due)}
          </>
        ) : (
          <>
            Date : {date(c.quoteDate)} · version {c.quoteVersion || 1} · valable
            30 jours
          </>
        )}
      </p>
      <MoneyTable rows={lines} />
      {f ? (
        <p>
          Échéance de paiement : {date(f.due)} (délai renseigné :{" "}
          {Math.round(
            (Date.parse(f.due + "T12:00:00Z") -
              Date.parse(f.date + "T12:00:00Z")) /
              86400000,
          )}{" "}
          jours, à confirmer selon les conditions de vente).
        </p>
      ) : (
        <>
          <h3>Échéancier</h3>
          <MoneyTable
            rows={s.installmentLabels.map((label, k) => [
              label,
              euros(s.installments![k]!),
            ])}
          />
          <h3>Conditions de vente</h3>
          <ol>
            {s.clauses.map((clause) => (
              <li key={clause}>{clause}</li>
            ))}
          </ol>
          <p>Bon pour accord, date et signature du client :</p>
          <div className="en-ln" />
          <div className="en-ln" />
        </>
      )}
    </>
  );
}
function Conversion({ s }: { s: CommercialState }) {
  return (
    <>
      <p>
        <b>{s.client.org || "Entreprise"}</b> · {s.amount.o.t} · {s.amount.q}{" "}
        unité(s), {s.amount.o.u}.
      </p>
      <p>
        Confirme l’organisation, les effectifs et les dates. Chaque mission aura
        ses séances et son suivi indépendants. Aucun nom de participant.
      </p>
      <label>
        Organisation des unités
        <select
          data-convert-mode
          value={s.conversion.mode}
          onChange={(e) => s.onUpdate("convert-mode", "mode", e.target.value)}
        >
          <option value="separate">Une mission par unité ({s.amount.q})</option>
          <option value="common">
            Une mission commune pour les {s.amount.q} unité(s)
          </option>
        </select>
      </label>
      {s.amount.q > 60 && (
        <p className="en-al">
          Au-delà de 60 unités, choisis une mission commune ou répartis l’offre
          avant conversion.
        </p>
      )}
      <div id="en-conversion-rows">
        {s.conversion.groups.slice(0, s.conversionCount).map((g, i) => (
          <fieldset className="en-card" key={i}>
            <legend>Mission {i + 1}</legend>
            {(["group", "n", "date"] as const).map((key) => (
              <label key={key}>
                {key === "group"
                  ? "Libellé de groupe ou repère de mission (sans nom de participant)"
                  : key === "n"
                    ? "Participants prévus"
                    : "Date de début à confirmer"}
                <input
                  type={
                    key === "group" ? "text" : key === "n" ? "number" : "date"
                  }
                  required
                  min={key === "n" ? 1 : undefined}
                  max={key === "n" ? 60 : undefined}
                  step={key === "n" ? 1 : undefined}
                  data-convert={key}
                  data-index={i}
                  value={g[key]}
                  onChange={(e) =>
                    s.onUpdate("convert", key, e.target.value, i)
                  }
                />
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <p id="en-conversion-error" className="en-field-error" role="alert">
        {s.conversionError}
      </p>
      <div className="en-actions">
        <Action primary act="convertconfirm">
          Confirmer et créer les missions
        </Action>
        <button data-v="crmone">Annuler</button>
      </div>
    </>
  );
}
function Proofs({ s }: { s: CommercialState }) {
  if (s.view === "preuves")
    return (
      <>
        <div className="en-card">
          <b>Règles</b>
          <p className="en-mut">
            Aucun nom de participant. Au moins 6 répondants confirmés. Le nom de
            l’entreprise et le verbatim nécessitent chacun leur accord écrit.
            Les observations qualitatives n’exigent pas de mesure avant / après.
          </p>
          <Action primary act="prnew">
            Ajouter une preuve
          </Action>
        </div>
        {s.proofs.map((p) => (
          <div className="en-card" key={p.data.id}>
            <b>{p.data.prog || "Programme"}</b>
            <span className="en-bad">{p.label}</span>
            <p>{p.text}</p>
            <button className="sm pr" data-act="propen" data-r={p.data.id}>
              Modifier
            </button>
          </div>
        ))}
        {!s.proofs.length && <p>Aucune preuve enregistrée.</p>}
      </>
    );
  const p = s.proof;
  return (
    <>
      <p className="en-mut" data-en-save role="status">
        {s.saveState}
      </p>
      <div className="en-card">
        <label>
          Format de preuve
          <select
            data-pr="format"
            value={p.format}
            onChange={(e) => s.onUpdate("pr", "format", e.target.value)}
          >
            <option value="qual">Observation qualitative</option>
            <option value="quant">Comparaison avant / après</option>
          </select>
        </label>
        {s.proofFields
          .filter(
            ([key]) =>
              p.format === "quant" ||
              !["mesure", "avant", "apres", "delai"].includes(key),
          )
          .map(([key, label]) => (
            <Field
              key={key}
              section="pr"
              name={key}
              label={label}
              fields={p.data}
              update={s.onUpdate}
              type={
                key === "verb"
                  ? "textarea"
                  : ["n", "avant", "apres"].includes(key)
                    ? "number"
                    : "text"
              }
              min={key === "n" ? 6 : undefined}
              step={key === "n" ? 1 : "any"}
            />
          ))}
        {p.format === "qual" && (
          <Field
            section="pr"
            name="constat"
            label="Observation collective (sans nom ni propos individuel)"
            type="textarea"
            fields={p.data}
            update={s.onUpdate}
          />
        )}
        <label className="en-tk">
          <input
            type="checkbox"
            data-pr="nomok"
            checked={!!p.data.nomok}
            onChange={(e) => s.onUpdate("pr", "nomok", e.target.checked)}
          />
          <span>Accord écrit de l’entreprise pour la nommer</span>
        </label>
        <Field
          section="pr"
          name="org"
          label="Nom de l’entreprise (utilisé seulement si l’accord est coché)"
          fields={p.data}
          update={s.onUpdate}
        />
        <label className="en-tk">
          <input
            type="checkbox"
            data-pr="vok"
            checked={!!p.data.vok}
            onChange={(e) => s.onUpdate("pr", "vok", e.target.checked)}
          />
          <span>Accord écrit de la personne pour le verbatim</span>
        </label>
      </div>
      <div className="en-card">
        <p id="en-proof-state" role="status">
          {p.label} —{" "}
          {p.ready
            ? "relis le texte avant partage."
            : "à renseigner : " + p.missing.join(", ")}
        </p>
        <label>
          Texte pour une proposition
          <textarea id="en-crm-pr" rows={6} readOnly value={p.text} />
        </label>
        <div className="en-actions">
          <Action primary act="crmcopy" k="pr" disabled={!p.ready}>
            Copier
          </Action>
          <Action act="prdel">Supprimer</Action>
        </div>
      </div>
    </>
  );
}
const gridFields = [
  ["sd", "Séance dirigeant 1 h 30"],
  ["bil", "Séance de rappel dirigeant 1 h"],
  ["cer", "Atelier de cercle 2 h, par dirigeant"],
  ["jm", "Journée managers 7 h 30"],
  ["cod", "Suivi en visio de 1 h 30 (managers)"],
  ["ate", "Atelier employés 2 h"],
  ["diag", "Diagnostic initial"],
  ["cad", "Journée de cadrage"],
  ["spr", "Sprint 40 jours"],
  ["ent", "Entretien individuel 45 min"],
  ["pon", "Atelier ponctuel 2 h"],
  ["suv", "Suivi à 3 mois, groupe"],
] as const;
function Tariffs({ s }: { s: CommercialState }) {
  const g = s.grid,
    t = s.tariff,
    o = s.offers.find((o) => o.id === g.off) || s.offers[0]!,
    q = Math.max(1, Number(g.q) || 1),
    tot = o.p * q + (g.opt ? Number(g.diag) : 0),
    rem = Number(g.pil) || 0,
    net = tot * (1 - rem / 100),
    ne = Math.max(0, Number(g.packEmp) || 0),
    pk = s.offers[0]!.p + s.offers[3]!.p + ne * s.offers[4]!.p,
    pr = Number(g.packRem) || 0,
    n = Number(t.n) || 1,
    discount = Number(t.pil) || 0;
  const field = (
    section: string,
    key: string,
    label: string,
    step: number,
    min = 0,
  ) => (
    <Field
      section={section}
      name={key}
      label={label}
      type="number"
      min={min}
      step={step}
      fields={section === "gr" ? g : t}
      update={s.onUpdate}
    />
  );
  const grRows: [ReactNode, ReactNode][] = [[o.t + " × " + q, euros(o.p * q)]];
  if (g.opt) grRows.push(["Diagnostic initial", euros(Number(g.diag))]);
  if (rem)
    grRows.push(["Remise " + rem + " %", "- " + euros((tot * rem) / 100)]);
  grRows.push([<b>Total HT</b>, <b>{euros(net)}</b>]);
  if (o.pers && o.pers[0] !== o.pers[1])
    grRows.push([
      "Par participant",
      euros((o.p * q * (1 - rem / 100)) / (o.pers[1] * q)) +
        " à " +
        euros((o.p * q * (1 - rem / 100)) / (o.pers[0] * q)),
    ]);
  grRows.push(
    ["Acompte 30 % à la commande", euros(net * 0.3)],
    ["40 % à mi-parcours", euros(net * 0.4)],
    ["Solde 30 % à la dernière séance", euros(net * 0.3)],
  );
  const tariffRows: [ReactNode, ReactNode][] = s.estimate.L.map(
    ([label, amount]) => [label, euros(amount)],
  );
  tariffRows.push([<b>Total avant remise</b>, <b>{euros(s.estimate.tot)}</b>]);
  if (discount)
    tariffRows.push([
      "Remise pilote " + discount + " %",
      "- " + euros((s.estimate.tot * discount) / 100),
    ]);
  tariffRows.push(
    [<b>Total HT</b>, <b>{euros(s.estimate.tot * (1 - discount / 100))}</b>],
    ["Par participant", euros((s.estimate.tot * (1 - discount / 100)) / n)],
  );
  return (
    <>
      <div className="en-card">
        <b>Ma grille (€ HT)</b>
        <p className="en-mut">
          Grille validée le 05/10/2026, positionnée dans la moitié basse des
          repères de marché trouvés en ligne (ordres de grandeur, pas des tarifs
          vérifiés).
        </p>
        {gridFields.map(([key, label]) => (
          <Fragment key={key}>{field("gr", key, label, 10)}</Fragment>
        ))}
      </div>
      <div className="en-card">
        <b>Mes offres</b>
        <MoneyTable
          rows={s.offers.map((o) => [
            <>
              <b>{o.t}</b>
              <br />
              <span className="en-mut">{o.f}</span>
            </>,
            <>
              {euros(o.p)}
              <br />
              <span className="en-mut">{o.u}</span>
            </>,
          ])}
        />
      </div>
      <div className="en-card">
        <b>Devis</b>
        <label>
          Offre
          <select
            data-gr="off"
            value={value(g, "off")}
            onChange={(e) => s.onUpdate("gr", "off", e.target.value)}
          >
            {s.offers.map((o) => (
              <option value={o.id} key={o.id}>
                {o.t}
              </option>
            ))}
          </select>
        </label>
        {field("gr", "q", "Quantité (groupes, dirigeants ou séances)", 1, 1)}
        <label className="en-tk">
          <input
            type="checkbox"
            data-gro="opt"
            checked={!!g.opt}
            onChange={(e) => s.onUpdate("gro", "opt", e.target.checked)}
          />
          <span>Ajouter le diagnostic initial</span>
        </label>
        {field("gr", "pil", "Remise (pilote ou engagement), %", 1)}
        {field("gr", "packEmp", "Groupes d’employés dans le pack", 1)}
        {field("gr", "packRem", "Remise de pack, %", 1)}
        <div id="en-gres">
          <MoneyTable rows={grRows} />
          <p className="en-mut">
            TVA non applicable (franchise en base). Déplacements hors métropole
            bordelaise facturés à part.
          </p>
          <h3>Pack entreprise</h3>
          <MoneyTable
            rows={[
              [
                `1 dirigeant + 1 groupe de managers + ${ne} groupe(s) d’employés`,
                euros(pk),
              ],
              ["Remise de pack " + pr + " %", "- " + euros((pk * pr) / 100)],
              [<b>Total HT</b>, <b>{euros(pk * (1 - pr / 100))}</b>],
            ]}
          />
        </div>
      </div>
      <h3>Parcours conflits (calcul au prorata)</h3>
      <div className="en-card">
        <b>Mes tarifs</b>
        <p className="en-mut">
          Un seul jeu de prix : la grille ci-dessus. Les parcours conflits sont
          calculés au prorata de la journée managers ({euros(Number(t.jour))}),
          de la séance dirigeant ramenée à l’heure ({euros(Number(t.heure))}) et
          du bilan ({euros(Number(t.resto))}).
        </p>
        {field("tar", "grp", "Taille maximale d’un groupe", 1)}
        {field("tar", "pil", "Remise pilote, %", 5)}
      </div>
      <div className="en-card">
        <b>Devis</b>
        <label>
          Parcours
          <select
            data-tar="parc"
            value={value(t, "parc")}
            onChange={(e) => s.onUpdate("tar", "parc", e.target.value)}
          >
            {s.programmes.map((p) => (
              <option value={p.id} key={p.id}>
                {p.t}
              </option>
            ))}
          </select>
        </label>
        {field("tar", "n", "Nombre de participants", 1)}
        <div id="en-tres">
          <MoneyTable rows={tariffRows} />
          <p className="en-mut">TVA non applicable (franchise en base).</p>
          <h3>Selon le nombre de participants</h3>
          <table className="en-grid">
            <thead>
              <tr>
                <th>Participants</th>
                <th>Total HT</th>
                <th>Par personne</th>
              </tr>
            </thead>
            <tbody>
              {s.comparisons.map((row) => (
                <tr
                  key={row.n}
                  style={row.n === n ? { fontWeight: 700 } : undefined}
                >
                  <td>{row.n}</td>
                  <td>{euros(row.net)}</td>
                  <td>{euros(row.net / row.n)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="en-noprint">
        <Action act="print">Imprimer</Action>{" "}
        <Action act="tarreset">Remettre ma grille de départ</Action>
      </p>
    </>
  );
}
export function Commercial({ state: s }: { state: CommercialState }) {
  let content: ReactNode;
  switch (s.view) {
    case "crm":
      content = <Prospects s={s} />;
      break;
    case "crmone":
      content = <ProspectEditor s={s} />;
      break;
    case "crmpro":
      content = (
        <div className="en-card">
          {proFields.map(([key, label]) => (
            <Field
              key={key}
              section="pro"
              name={key}
              label={label}
              fields={s.pro}
              update={s.onUpdate}
            />
          ))}
          <p className="en-mut">
            Enregistré sur cet appareil seulement. Rien n’est inventé : les
            champs vides restent à compléter sur le devis.
          </p>
        </div>
      );
      break;
    case "devis":
    case "facture":
      content = <Document s={s} />;
      break;
    case "conversion":
      content = <Conversion s={s} />;
      break;
    case "crmmissions":
      content = (
        <>
          <p>
            {s.linked.length} mission(s) liée(s) à cette offre. Chacune conserve
            son planning, ses notes et ses bilans.
          </p>
          {s.linked.map((r) => (
            <article className="en-card" key={r.id}>
              <h3>{r.group || "Mission"}</h3>
              <p>
                {r.title} · {date(r.date)} · {r.n || ""} participants prévus
              </p>
              <button
                className="pr"
                data-act="openrun"
                data-r={r.id}
                aria-label={
                  "Ouvrir " +
                  r.org +
                  " — " +
                  (r.group || "Mission") +
                  " — " +
                  date(r.date)
                }
              >
                Ouvrir
              </button>
            </article>
          ))}
        </>
      );
      break;
    case "preuve":
    case "preuves":
      content = <Proofs s={s} />;
      break;
    case "tarif":
      content = <Tariffs s={s} />;
      break;
  }
  return <div data-react-enterprise="commercial">{content}</div>;
}

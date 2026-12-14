import { Fragment, useState, type ChangeEvent } from "react";
type InputEvent = ChangeEvent<
  HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
>;
interface Access {
  hasLink?: boolean;
  toolIds: string[];
  k: string;
  nom: string;
  photo?: string;
  offre: string;
  niveau: string;
  actif: boolean;
  state: string;
  subtitle: string;
  encrypted: boolean;
  trial: boolean;
  hadTrial: boolean;
  groups: boolean;
  athl: number;
  identOk: boolean;
  certN?: number;
  certV?: number;
  certX?: number;
  auto: boolean;
  csp?: boolean;
  todo?: { id: string; m: string; at: number; done?: number } | null;
  todoOpts?: { id: string; label: string }[];
  todoQ?: string;
  todoGroups?: { title: string; tools: { id: string; label: string }[] }[];
  todoM?: string;
  oldPath?: boolean;
  skSent?: boolean;
  minor: boolean;
  fiche: string;
  fiches: { id: string; titre: string }[];
  subscriptionActive: boolean;
  paymentFailed?: boolean;
  toolsLabel: string;
  expires: string;
  opens: number;
  hasExpiry: boolean;
  mail: string;
  follow: { bilan: string; note: string; dirty: boolean };
}
interface ReturnRecord {
  pid: string;
  id: string;
  name: string;
  label: string;
  who: string;
  date: string;
  seen: boolean;
  direct: boolean;
  tid: string;
  sid: string;
  analyzable: boolean;
  text: string;
}
interface Picker {
  k: string;
  query: string;
  only: boolean;
  groups: {
    title: string;
    tools: { id: string; label: string; selected: boolean }[];
  }[];
}
export interface AccessState {
  note: string;
  vault?: string;
  fresh: { name: string; url: string; payment: boolean; mailable?: boolean; resend?: boolean } | null;
  returns: ReturnRecord[];
  returnOpen: string;
  docs: {
    ouvrir?: {
      from: string;
      done: boolean;
      todo: { id: string; name: string; opt: boolean }[];
      open: { id: string; name: string; opt: boolean }[];
      unknown: { id: string; name: string; why: string }[];
    } | null;
    tdb: { title: string; date: string } | null;
    ready: boolean;
    busy: boolean;
    err: string;
    items: { s: string; title: string; date: string }[];
  };
  items: Access[] | null;
  compareTools: { id: string; label: string; theme: string }[];
  open: string;
  form: boolean;
  draft: Record<string, string>;
  errors: Record<string, string>;
  busy: boolean;
  secret: string;
  picker: Picker | null;
  followStatus: string;
  onInput: (e: InputEvent) => void;
}
const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
function Button({
  action,
  label,
  id,
  primary = false,
}: {
  action: string;
  label: string;
  id?: string;
  primary?: boolean;
}) {
  return (
    <button
      className={primary ? "act" : "sec"}
      type="button"
      data-ac={action}
      data-k={id}
      {...(action === "del" ? { style: { background: "#d32f2f", borderColor: "#d32f2f", color: "#fff" } } : {})}
    >
      {label}
    </button>
  );
}
function NewForm({ s }: { s: AccessState }) {
  const d = s.draft,
    off = d.off || "super",
    level = d.niv || "complet";
  const input = (key: string, label: string, type: string) => (
    <div className="ac-field">
      <label className="q" htmlFor={"ac-" + key}>
        {label}
      </label>
      <input
        type={type}
        id={"ac-" + key}
        value={d[key] || ""}
        min={key === "jours" ? 1 : undefined}
        max={key === "jours" ? 3650 : undefined}
        maxLength={key === "jours" ? undefined : key === "mail" ? 120 : 80}
        aria-describedby={"ac-err-" + key}
        aria-invalid={s.errors[key] ? true : undefined}
        onChange={s.onInput}
      />
      <p className="ac-error" id={"ac-err-" + key}>
        {s.errors[key] || ""}
      </p>
    </div>
  );
  const select = (
    key: string,
    label: string,
    value: string,
    options: string[][],
  ) => (
    <div className="ac-field">
      <label className="q" htmlFor={"ac-" + key}>
        {label}
      </label>
      <select id={"ac-" + key} value={value} onChange={s.onInput}>
        {options.map(([id, text]) => (
          <option key={id} value={id}>
            {text}
          </option>
        ))}
      </select>
      {key === "niv" && (
        <p id="ac-off-help" className="tm-mut">
          {off === "athlete"
            ? "Pour un athlète que tu suis (adulte, ou mineur avec l’accord d’un parent) : bilan mensuel et outils ouverts au fil du suivi."
            : off === "coachsport"
              ? "Le coach suit son propre parcours et utilise sa boîte à outils."
              : "Le coach utilise les outils pour accompagner ses coachés."}{" "}
          {level === "complet"
            ? off === "super"
              ? "Saisie, synthèse et documents en plus des fiches."
              : "Fonctions complètes du parcours. L’offre prévoit un abonnement ; un lien de paiement distinct permet d’activer l’abonnement."
            : level === "essai"
              ? "Fiche avec 7 jours de fonctions complètes en essai."
              : off === "super"
                ? "Fiches vierges à imprimer pour ses coachés."
                : "Fiches vierges ; fonctions complètes non ouvertes."}
        </p>
      )}
    </div>
  );
  return (
    <section className="card ac-form">
      <h3>Nouvel accès</h3>
      <div className="actions" style={{ margin: "0 0 8px" }}>
        <Button action="pickdos" label="Choisir dans mes dossiers" />
      </div>
      <p className="tm-mut" style={{ margin: "0 0 8px" }}>
        Nom, e-mail et offre se remplissent depuis le dossier (Athlètes, Cabinet ou Mentorat).
      </p>
      <div className="ac-fields">
        {input("nom", "Nom de la personne", "text")}
        {input("mail", "E-mail de la personne", "email")}
        {select("off", "Offre", off, [
          ["super", "Outils d'accompagnement"],
          ["coachsport", "Parcours coach sportif"],
          ["athlete", "Athlète suivi"],
        ])}
        {off === "athlete" &&
          select("pub", "Public", d.pub || "adulte", [
            ["adulte", "Adulte (il accepte lui-même)"],
            ["mineur", "Mineur (un parent accepte, contrat avec les parents)"],
          ])}
        {select("niv", "Niveau", level, [
          ["complet", "Complet"],
          ["fiche", "Fiche"],
          ["essai", "Essai complet de 7 jours, puis fiche"],
        ])}
        {select("tst", "Outils autorisés", d.tst || "choisir", [
          ["choisir", "Je les choisis après création"],
          ["tous", "Tous les outils de cette offre"],
        ])}
        {input("jours", "Durée en jours (vide = sans limite)", "number")}
      </div>
      <div className="card">
        <b>Récapitulatif avant création</b>
        <p id="ac-summary">
          {off === "athlete"
            ? "Athlète suivi"
            : off === "coachsport"
              ? "Parcours coach sportif"
              : "Outils d'accompagnement"}{" "}
          ·{" "}
          {level === "essai"
            ? "Essai 7 jours"
            : level === "fiche"
              ? "Fiche"
              : "Complet"}{" "}
          ·{" "}
          {d.tst === "tous"
            ? "Tous les outils de cette offre"
            : "Outils à choisir après création"}{" "}
          · {d.jours ? d.jours + " jours" : "Sans limite de durée"}. La création
          ne débite aucun paiement.
        </p>
      </div>
      <div className="actions">
        <Button primary action="create" label="Créer le lien" />
      </div>
    </section>
  );
}
function ToolPicker({ p, r, s }: { p: Picker; r: Access; s: AccessState }) {
  const groups = p.groups.map((g) => ({
      ...g,
      tools: g.tools.map((t) => ({
        ...t,
        visible:
          (!p.only || t.selected) &&
          (!fold(p.query) || fold(t.label).includes(fold(p.query))),
      })),
    })),
    shown = groups.reduce(
      (n, g) => n + g.tools.filter((t) => t.visible).length,
      0,
    ),
    selected = p.groups.reduce(
      (n, g) => n + g.tools.filter((t) => t.selected).length,
      0,
    );
  return (
    <section className="ac-picker" aria-label="Choisir les outils">
      <h3>
        {r.offre === "coachsport" ? "Outils débloqués" : "Tests autorisés"} pour{" "}
        {r.nom}
      </h3>
      <label className="q" htmlFor="ac-pquery">
        Rechercher un outil
      </label>
      <input
        id="ac-pquery"
        type="search"
        value={p.query}
        placeholder="Nom du test"
        onChange={s.onInput}
      />
      <div className="actions">
        <button
          className="sec"
          type="button"
          data-ac="psel"
          aria-pressed={p.only}
        >
          Sélectionnés seulement
        </button>
        <Button action="pall" label="Tout cocher" />
        <Button action="pnone" label="Tout décocher" />
      </div>
      {groups.map((g, i) => (
        <section
          data-pick-group=""
          key={i}
          hidden={!g.tools.some((t) => t.visible)}
        >
          <h4>{g.title}</h4>
          {g.tools.map((t) => (
            <label
              className="ac-pick-row"
              data-pick-name={fold(t.label)}
              key={t.id}
              hidden={!t.visible}
            >
              <input
                type="checkbox"
                data-pk={t.id}
                checked={t.selected}
                onChange={s.onInput}
              />
              <span>{t.label}</span>
            </label>
          ))}
        </section>
      ))}
      <p id="ac-pempty" hidden={shown > 0}>
        Aucun outil pour cette recherche. Essaie un autre mot.
      </p>
      <div className="ac-pick-footer">
        <p id="ac-pcount" role="status">
          {selected} sélectionné{selected > 1 ? "s" : ""} · {shown} affiché
          {shown > 1 ? "s" : ""} — choix non enregistrés
        </p>
        <div className="actions">
          <Button primary action="psave" id={r.k} label="Enregistrer" />
          <Button action="pcancel" label="Annuler" />
        </div>
      </div>
    </section>
  );
}
function DocRow({
  s,
  r,
  name,
  item,
  busy,
  movable = false,
}: {
  movable?: boolean;
  s: string;
  r: Access;
  name: string;
  item?: { s: string; title: string; date: string };
  busy: boolean;
}) {
  return (
    <div
      data-dslot={movable && item ? s : undefined}
      draggable={movable && item && !busy ? true : undefined}
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 8,
        margin: "6px 0",
        padding: "4px 6px",
        borderRadius: 8,
        cursor: movable && item ? "grab" : undefined,
      }}
    >
      {movable && item && (
        <span aria-hidden="true" title="Glisser pour changer l’ordre" style={{ color: "var(--muted)", userSelect: "none" }}>
          ⠿
        </span>
      )}
      <div style={{ flex: "1 1 200px", minWidth: 0 }}>
        <strong>{name}</strong>
        <div style={{ fontSize: 12, color: "var(--muted)" }}>
          {item ? item.title + " · déposé le " + item.date : "Rien de déposé"}
        </div>
      </div>
      <button
        className="sec"
        type="button"
        data-ac="dpick"
        data-s={s}
        disabled={busy}
      >
        {item ? "Remplacer" : "Déposer"}
      </button>
      <input
        type="file"
        accept=".html,.htm,text/html"
        data-docf={s}
        disabled={busy}
        style={{ display: "none" }}
      />
      {item && (
        <button className="sec" type="button" data-ac="dopen" data-s={s}>
          Ouvrir
        </button>
      )}
      {item && (
        <button
          className="sec"
          type="button"
          data-ac="ddel"
          style={{ background: "#d32f2f", borderColor: "#d32f2f", color: "#fff" }}
          data-k={r.k}
          data-s={s}
        >
          Supprimer
        </button>
      )}
    </div>
  );
}
function OuvrirCard({
  o,
  busy,
}: {
  o: NonNullable<AccessState["docs"]["ouvrir"]>;
  busy: boolean;
}) {
  const n = o.todo.length;
  return (
    <div className="card" style={{ margin: "10px 0", padding: 12, borderLeft: "4px solid var(--accent, #5b2a86)" }} role="status">
      <div style={{ fontWeight: 600 }}>Outils demandés par « {o.from} »</div>
      {n > 0 ? (
        <>
          <div style={{ fontSize: 14, margin: "6px 0" }}>
            {n} outil{n > 1 ? "s" : ""} à ouvrir{o.open.length ? ", " + o.open.length + " déjà ouvert" + (o.open.length > 1 ? "s" : "") : ""} :
          </div>
          <ul style={{ margin: "0 0 8px 18px", fontSize: 14 }}>
            {o.todo.map((x) => (
              <li key={x.id}>
                {x.name}
                {x.opt ? " (en option, pour enrichir sa boîte à outils)" : ""}
              </li>
            ))}
          </ul>
          <button className="act" type="button" data-ac="ouvgo" disabled={busy}>
            Ouvrir {n > 1 ? "les " + n + " outils" : "cet outil"}
          </button>{" "}
        </>
      ) : (
        <div style={{ fontSize: 14, margin: "6px 0" }}>
          {o.done ? "C’est fait : tous les outils demandés sont ouverts." : "Tous les outils demandés sont déjà ouverts."}
        </div>
      )}
      {o.unknown.length > 0 && (
        <div style={{ fontSize: 13, color: "var(--muted)", margin: "6px 0" }}>
          Non ouverts :{" "}
          {o.unknown.map((x) => x.name + " (" + x.why + ")").join(", ")}.
        </div>
      )}
      <button className="sec" type="button" data-ac="ouvclose">
        Fermer
      </button>
    </div>
  );
}

function Documents({ r, s }: { r: Access; s: AccessState }) {
  const d = s.docs;
  const by: Record<string, { s: string; title: string; date: string }> = {};
  d.items.forEach((x) => (by[x.s] = x));
  const retours = d.items.filter(
    (x) => x.s !== "trame" && x.s !== "bilan" && x.s !== "exemple",
  );
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ fontSize: 13, color: "var(--muted)", margin: "10px 0 2px" }}>
        Documents du coach accompagné
      </div>
      <div style={{ fontSize: 12, color: "var(--muted)" }}>
        Fichiers HTML (500 Ko maximum), chiffrés ici avant l’envoi : le serveur
        ne les lit pas. Glisse un retour pour changer l’ordre. Le coach accompagné les consulte à tout moment dans « Mes
        documents ».
      </div>
      {d.ouvrir && <OuvrirCard o={d.ouvrir} busy={s.busy} />}
      <details style={{ margin: "6px 0" }}>
        <summary style={{ fontSize: 13 }}>Ouvrir les outils d’une analyse (coller la liste)</summary>
        <div style={{ fontSize: 12, color: "var(--muted)", margin: "4px 0" }}>
          Les fiches et tableaux de bord des skills sont lus au dépôt. Sinon, colle ici la ligne « ADNWIN-OUTILS : … » du tableau de bord.
        </div>
        <textarea id="ac-ouvtxt" rows={2} style={{ width: "100%" }} placeholder="ADNWIN-OUTILS : checkup, habiletesbase, outilroutine" />
        <button className="sec" type="button" data-ac="ouvread">
          Lire la liste
        </button>
      </details>
      <div style={{ margin: "10px 0 6px" }}>
        <div style={{ fontWeight: 600 }}>Tableau de bord praticien</div>
        <div style={{ fontSize: 12, color: "var(--muted)" }}>
          Visible de toi seul : gardé dans son dossier sur cet appareil, jamais
          envoyé en ligne ni au coach accompagné (300 Ko maximum).
        </div>
        <div style={{ fontSize: 12, color: "var(--muted)" }}>
          {d.tdb ? d.tdb.title + " · déposé le " + d.tdb.date : "Rien de déposé"}
        </div>
        <button className="sec" type="button" data-ac="tpick">
          {d.tdb ? "Remplacer" : "Déposer"}
        </button>
        {d.tdb && (
          <>
            <button className="sec" type="button" data-ac="topen">
              Ouvrir
            </button>
            <button
              className="sec"
              type="button"
              data-ac="tdel"
              style={{ background: "#d32f2f", borderColor: "#d32f2f", color: "#fff" }}
            >
              Supprimer
            </button>
          </>
        )}
        <input
          type="file"
          accept=".html,.htm,text/html"
          data-tdbf=""
          style={{ display: "none" }}
        />
      </div>
      {!r.encrypted && (
        <div style={{ fontSize: 13, margin: "6px 0" }}>
          Dépôt impossible : clique d’abord sur « Nouveau lien » pour activer le
          chiffrement sur cet appareil.
        </div>
      )}
      {r.encrypted && (
        <div>
          {s.docs.err && (
            <div role="alert" style={{ fontSize: 13, margin: "6px 0" }}>
              {s.docs.err}
            </div>
          )}
          {!d.ready && <div style={{ fontSize: 13 }}>Chargement…</div>}
          {d.ready && (
            <div>
              <DocRow
                s="trame"
                r={r}
                name="Trame d’accompagnement"
                item={by.trame}
                busy={d.busy}
              />
              <DocRow
                s="bilan"
                r={r}
                name="Bilan du coach accompagné"
                item={by.bilan}
                busy={d.busy}
              />
              <DocRow
                s="exemple"
                r={r}
                name="Exemple travaillé"
                item={by.exemple}
                busy={d.busy}
              />
              <div style={{ fontWeight: 600, margin: "10px 0 2px" }}>
                Retours de problématique ({retours.length}/20)
              </div>
              {retours.map((x, i) => (
                <DocRow
                  movable
                  key={x.s}
                  s={x.s}
                  r={r}
                  name={"Retour " + (i + 1)}
                  item={x}
                  busy={d.busy}
                />
              ))}
              {retours.length < 20 && (
                <>
                  <button
                    className="act"
                    type="button"
                    data-ac="dpick"
                    data-s="auto"
                    disabled={d.busy}
                  >
                    Ajouter un retour
                  </button>
                  <input
                    type="file"
                    accept=".html,.htm,text/html"
                    data-docf="auto"
                    disabled={d.busy}
                    style={{ display: "none" }}
                  />
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
/* part : « account » = page Accès et abonnements (le compte), « follow » = dossier de la personne (le suivi), 5.12.76 */
function AccessDetails({ r, s, part }: { r: Access; s: AccessState; part: "account" | "follow" }) {
  const acc = part === "account",
    fol = part === "follow";
  const b = (action: string, label: string) => (
    <Button action={action} label={label} id={r.k} />
  );
  const label = (text: string) => (
    <div style={{ fontSize: 13, color: "var(--muted)", margin: "10px 0 2px" }}>
      {text}
    </div>
  );
  return (
    <div
      style={{
        marginTop: 10,
        borderTop: "1px solid var(--line,#ccc)",
        paddingTop: 8,
      }}
    >
      {acc && r.photo && (
        <img
          alt=""
          src={r.photo}
          style={{
            width: 160,
            height: 160,
            borderRadius: 16,
            objectFit: "cover",
            display: "block",
            marginBottom: 8,
          }}
        />
      )}
      {acc && (
      <>
      <div className="actions">{b("dos", "Ouvrir son dossier")}</div>
      <div style={{ fontSize: 13, color: "var(--muted)", margin: "2px 0 8px" }}>
        Le suivi (retours, outils ouverts, documents, fiche du moment) se fait
        dans son dossier.
      </div>
      <div style={{ fontSize: 13, color: "var(--muted)", margin: "2px 0" }}>
        Lien · retours chiffrés{" "}
        {r.encrypted
          ? "activés sur cet appareil"
          : "non activés (clique sur « Nouveau lien » pour les activer)"}
      </div>
      <div className="actions">
        {r.hasLink
          ? b("relink", "Renvoyer son lien")
          : b("savelink", "Enregistrer son lien actuel")}
        {b("renew", "Nouveau lien (annule l’ancien)")}
      </div>
      <div style={{ fontSize: 12, color: "var(--muted)" }}>
        {r.hasLink
          ? "Son lien est gardé sur tes appareils (jamais en ligne) : tu peux le renvoyer tel quel, il continue de fonctionner. « Nouveau lien » le remplace et l’ancien cesse de fonctionner."
          : "Son lien n’a pas été gardé (accès créé avant la version 5.12.79). Colle-le depuis le mail que tu lui as envoyé pour pouvoir le renvoyer, sans rien annuler. « Nouveau lien » le remplace et l’ancien cesse de fonctionner."}
      </div>
      </>
      )}
      {fol && <Documents r={r} s={s} />}
      {acc && (
      <>
      {label("Niveau")}
      <div className="actions">
        {b(
          "niv",
          r.niveau === "complet" ? "Passer en fiche" : "Passer en complet",
        )}
        {r.niveau !== "complet" &&
          (r.trial
            ? b("essaino", "Terminer l’essai")
            : b(
                "essai",
                r.hadTrial
                  ? "Offrir 7 jours de plus"
                  : "Offrir 7 jours de complet",
              ))}
      </div>
      </>
      )}
      {fol && r.fiches.length > 0 && (
        <>
          {label("Fiche du moment (reste affichée tant que tu n’en changes pas)")}
          <select
            id={"ac-fiche-" + r.k.slice(0, 8)}
            value={r.fiche}
            onChange={s.onInput}
          >
            <option value="">Aucune</option>
            {r.fiches.map((f) => (
              <option key={f.id} value={f.id}>
                {f.titre}
              </option>
            ))}
          </select>
        </>
      )}
      {acc && r.offre === "athlete" && (
        <>
          {label("Public de l’accès")}
          <div className="actions">
            {b(
              "min",
              r.minor
                ? "Mineur : passer en adulte"
                : "Adulte : passer en mineur (parent)",
            )}
          </div>
        </>
      )}
      {fol && r.offre === "super" && (
        <>
          {label(
            "Parcours actuel : " +
              (r.oldPath
                ? "ancien (trame complète en consultation, problématiques une à une)"
                : "nouveau (trame de départ, puis problématiques une à une)"),
          )}
          <div className="actions">
            {b(
              "parc",
              r.oldPath
                ? "Passer au nouveau parcours"
                : "Passer à l’ancien parcours (coach déjà analysé)",
            )}
            {r.skSent && !r.oldPath && b("skreset", "Autoriser un nouvel envoi de la trame")}
          </div>
          {label("Parcours coach sportif")}
          <div className="actions">
            {b("csp", r.csp ? "Retirer « Parcours coach sportif »" : "Ouvrir « Parcours coach sportif » (ses tests propres, en plus du suivi)")}
          </div>
          {label("Autonomie du coach")}
          <div className="actions">
            {b(
              "aut",
              r.auto
                ? "Retirer « Ma pratique de coach »"
                : "Ouvrir « Ma pratique de coach »",
            )}
          </div>
        </>
      )}
      {fol && (r.offre === "super" || r.offre === "coachsport") && (
        <>
          {label("Offre")}
          <div className="actions">
            {b(
              "offre",
              r.offre === "coachsport"
                ? "Coach sportif : passer en coach accompagné (athlètes, espace en ligne, messages)"
                : "Coach accompagné : passer en coach sportif (parcours sportif)",
            )}
          </div>
          {label("Ses propres athlètes")}
          <div className="actions">
            {b("athl", r.athl ? "Suivi de ses athlètes : jusqu’à " + r.athl + " (changer)" : "Lui ouvrir le suivi de ses propres athlètes")}
            {b(
              "certs",
              "Certificats du coach : " +
                (r.certN
                  ? r.certN + " déposé" + (r.certN > 1 ? "s" : "") + " · " + (r.certV || 0) + " vérifié" + ((r.certV || 0) > 1 ? "s" : "") + " · " + (r.certX || 0) + " non vérifié" + ((r.certX || 0) > 1 ? "s" : "")
                  : "aucun déposé"),
            )}
            {b("ident", r.identOk ? "Coordonnées du coach : nom, e-mail, téléphone (modifier)" : "Coordonnées du coach : nom, e-mail, téléphone (à saisir avant tout athlète)")}
          </div>
          {label("Groupes d’athlètes")}
          <div className="actions">
            {b(
              "grp",
              r.groups
                ? "Retirer les groupes d’athlètes"
                : "Rouvrir les groupes d’athlètes",
            )}
          </div>
        </>
      )}
      {acc && (
      <>
      {label(
        "Abonnement" + (r.offre === "athlete" ? "" : " (14,99 € par mois)"),
      )}
      <div className="actions">
        {r.subscriptionActive ? (
          <span style={{ fontSize: 13 }}>
            Actif : pour résilier, annule l’abonnement dans Stripe (Clients,
            Abonnements) ; l’accès repasse en fiche automatiquement.
          </span>
        ) : (
          b("pay", "Lien de paiement")
        )}
      </div>
      <div style={{ fontSize: 12, color: "var(--muted)" }}>
        Crée une page de paiement Stripe pour {r.nom} (à lui envoyer par e-mail,
        valable 24 h). Le niveau complet s’active seul au paiement.
      </div>
      </>
      )}
      {fol && label(
        (r.offre === "coachsport" ? "Outils débloqués" : "Tests autorisés") +
          " (" +
          r.toolsLabel +
          ")",
      )}
      {!fol ? null : s.picker?.k === r.k ? (
        <ToolPicker p={s.picker} r={r} s={s} />
      ) : (
        <div className="actions">
          {b(
            "tests",
            r.offre === "coachsport"
              ? "Débloquer des outils"
              : r.offre === "athlete"
                ? "Débloquer pour ce mois"
                : "Choisir les tests",
          )}
        </div>
      )}
      {fol && r.offre !== "athlete" && (r.todoOpts || []).length > 0 && (
        <>
          {label("Test à faire maintenant")}
          {r.todo && (
            <p>
              {(r.todoOpts || []).find((o) => o.id === r.todo?.id)?.label ||
                r.todo.id}
              {r.todo.m ? " — « " + r.todo.m + " »" : ""}
              {" · demandé le " +
                new Date(r.todo.at).toLocaleDateString("fr-FR") +
                (r.todo.done
                  ? " · fait le " +
                    new Date(r.todo.done).toLocaleDateString("fr-FR")
                  : " · pas encore fait")}
            </p>
          )}
          <label className="q" htmlFor={"ac-todo-" + r.k.slice(0, 8)}>
            Test à demander
          </label>
          <input
            type="search"
            id={"ac-todo-" + r.k.slice(0, 8)}
            autoComplete="off"
            placeholder="Taper pour rechercher un test…"
            value={r.todoQ ?? ""}
            onChange={s.onInput}
          />
          {(r.todoGroups || []).map((g) => (
            <details key={g.title} open={!!r.todoQ?.trim()}>
              <summary>
                {g.title} ({g.tools.length})
              </summary>
              <div className="actions" style={{ flexWrap: "wrap" }}>
                {g.tools.map((o) => (
                  <Button
                    key={o.id}
                    action={"todopick:" + o.id}
                    label={o.label}
                    id={r.k}
                  />
                ))}
              </div>
            </details>
          ))}
          <label className="q" htmlFor={"ac-todom-" + r.k.slice(0, 8)}>
            Ton mot pour lui (facultatif)
          </label>
          <input
            type="text"
            id={"ac-todom-" + r.k.slice(0, 8)}
            maxLength={300}
            placeholder="ex. fais-le avant jeudi"
            value={r.todoM ?? ""}
            onChange={s.onInput}
          />
          <div className="actions">
            {b("todo", r.todo && !r.todo.done ? "Changer de test" : "Demander ce test")}
            {r.todo && b("todoclr", "Retirer la demande")}
          </div>
        </>
      )}
      {fol && r.offre === "athlete" && (
        <>
          {label("Suivi mensuel")}
          <label className="q" htmlFor={"ac-bil-" + r.k.slice(0, 8)}>
            Prochain bilan (date)
          </label>
          <input
            type="date"
            id={"ac-bil-" + r.k.slice(0, 8)}
            value={r.follow.bilan}
            style={{ width: 170 }}
            onChange={s.onInput}
          />
          <label className="q" htmlFor={"ac-not-" + r.k.slice(0, 8)}>
            Message du mois (vu par l’athlète, sans donnée de santé)
          </label>
          <textarea
            id={"ac-not-" + r.k.slice(0, 8)}
            maxLength={600}
            rows={3}
            style={{ width: "100%" }}
            value={r.follow.note}
            onChange={s.onInput}
          />
          <div className="actions">
            {b("suivi", "Enregistrer le suivi")}
            {r.follow.dirty && b("discardfollow", "Supprimer le brouillon")}
          </div>
          <p id="ac-follow-state" role="status">
            {s.followStatus ||
              (r.follow.dirty
                ? "Brouillon conservé sur cet appareil · non enregistré pour la personne."
                : "Suivi enregistré pour la personne.")}
          </p>
        </>
      )}
      {acc && (
      <>
      {label(
        "Durée : valable jusqu’au " +
          (r.expires || "illimité") +
          " · " +
          r.opens +
          " ouvertures",
      )}
      <div className="actions">
        {b("plus", "+ 30 jours")}
        {r.hasExpiry && b("noexp", "Sans limite")}
      </div>
      {label("Accès")}
      <div className="actions">
        {b("toggle", r.actif ? "Suspendre" : "Réactiver")}
        {b("mail", r.mail ? "Changer l’e-mail" : "Ajouter l’e-mail")}
        {b("del", "Supprimer")}
      </div>
      </>
      )}
    </div>
  );
}
// Etat d'affichage des listes (conservé quand l'écran est reconstruit)
const view = { q: "", f: "all", max: 20, rmax: 5 };
type ReturnRow = AccessState["returns"][number];
const mineOf = (s: AccessState, nom: string): ReturnRow[] =>
  s.returns.filter((x) => fold(x.name) === fold(nom));

function Returns({
  s,
  list,
  title,
}: {
  s: AccessState;
  list?: ReturnRow[];
  title?: string;
}) {
  const [, tick] = useState(0);
  const all = list ?? s.returns;
  const one = s.returns.find((r) => r.id === s.returnOpen),
    ordered = all
      .map((r, i) => ({ r, i }))
      .sort((a, b) => Number(a.r.seen) - Number(b.r.seen) || a.i - b.i)
      .map((x) => x.r),
    rows = one ? [one] : ordered.slice(0, view.rmax);
  if (!rows.length && (list || !s.secret)) return null;
  return (
    <div className="card" style={{ margin: "10px 0" }}>
      {one ? (
        <div className="actions" style={{ margin: "0 0 8px" }}>
          <button
            className="sec"
            type="button"
            data-ac="rread"
            data-pid={one.pid}
            data-rid={one.id}
          >
            ‹ Retour à la liste
          </button>
        </div>
      ) : (
        <h3 style={{ marginTop: 0 }}>{title ?? "Retours des coachs accompagnés"}</h3>
      )}
      {!rows.length && (
        <p style={{ fontSize: 14, color: "var(--muted)" }}>
          Rien de reçu pour l’instant. Ce que tes coachs accompagnés envoient (trame,
          passations) arrive ici, chiffré, et se range dans leur dossier.
        </p>
      )}
      {rows.map((r) => (
        <div
          key={r.id}
          style={{ borderTop: "1px solid var(--line,#ccc)", padding: "8px 0" }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 8,
              alignItems: "center",
            }}
          >
            <span>
              <b>{r.name}</b> · {r.label || "Retour"}
              {r.who && (
                <span style={{ color: "var(--muted)" }}> (repère {r.who})</span>
              )}
              <br />
              <span style={{ fontSize: 12, color: "var(--muted)" }}>
                {r.date}
                {!r.seen && (
                  <>
                    {" "}
                    · <b style={{ color: "var(--accent,#2f9e6b)" }}>nouveau</b>
                  </>
                )}
              </span>
            </span>
          </div>
          <div className="actions" style={{ marginTop: 6 }}>
            {(r.direct ? [["rop", "Ouvrir le résultat", "act"]] : [])
              .concat(
                [
                  ["rread", one ? "Masquer" : "Lire", r.direct ? "sec" : "act"],
                  ["rcopy", "Copier", "sec"],
                ],
                r.analyzable
                  ? [
                      ["rana", "Copier pour mes skills (Claude, Gemini)", "act"],
                      ["ria2", "Copier pour une autre IA", "sec"],
                    ]
                  : [],
                [["rdel2", "Supprimer", "sec"]],
              )
              .map(([id, label, style]) => (
                <button
                  key={id}
                  className={style}
                  type="button"
                  data-ac={id}
                  {...(id === "rdel2" ? { style: { background: "#d32f2f", borderColor: "#d32f2f", color: "#fff" } } : {})}
                  data-pid={r.pid}
                  data-rid={r.id}
                  data-tid={r.tid}
                  data-sid={r.sid}
                >
                  {label}
                </button>
              ))}
          </div>
          {one && (
            <pre
              style={{
                whiteSpace: "pre-wrap",
                font: "13px/1.45 system-ui",
                margin: "8px 0 0",
                maxHeight: 360,
                overflow: "auto",
              }}
            >
              {r.text}
            </pre>
          )}
        </div>
      ))}
      {!!s.secret && !one && (
        <div className="actions" style={{ marginTop: 8 }}>
          <Button action="rnow" label="Relever maintenant" />
        </div>
      )}
      {!one && all.length > view.rmax && (
        <div className="actions" style={{ marginTop: 8 }}>
          <button
            className="sec"
            type="button"
            onClick={() => {
              view.rmax += 20;
              tick((n) => n + 1);
            }}
          >
            {"Afficher plus (" + (all.length - view.rmax) + " autres)"}
          </button>
        </div>
      )}
      {!one && view.rmax > 5 && all.length <= view.rmax && (
        <div className="actions" style={{ marginTop: 8 }}>
          <button
            className="sec"
            type="button"
            onClick={() => {
              view.rmax = 5;
              tick((n) => n + 1);
            }}
          >
            Réduire
          </button>
        </div>
      )}
    </div>
  );
}
const OFFRE_LABEL: Record<string, string> = {
  super: "Coach accompagné",
  coachsport: "Coach sportif",
  athlete: "Athlète suivi",
};
function Compare({ s }: { s: AccessState }) {
  const items = s.items || [];
  const [only, setOnly] = useState<"all" | "common" | "diff">("all");
  const sets = items.map((r) => new Set(r.toolIds));
  const rows = s.compareTools.map((t) => {
    const n = sets.filter((z) => z.has(t.id)).length;
    return { ...t, n, common: n === items.length, marks: sets.map((z) => z.has(t.id)) };
  });
  const shown = rows.filter((r) =>
    only === "common" ? r.common : only === "diff" ? !r.common : true,
  );
  const themes = Array.from(new Set(shown.map((r) => r.theme)));
  const flag = (b: boolean) => (b ? "oui" : "non");
  const cell = { padding: "4px 6px", borderBottom: "1px solid var(--line, #ddd)", textAlign: "center" as const, fontSize: 13 };
  return (
    <div className="card" style={{ margin: "10px 0", overflowX: "auto" }}>
      <h3 style={{ marginTop: 0 }}>Comparer les accès</h3>
      <p className="tm-mut" style={{ fontSize: 13 }}>
        Ce que chaque accès peut ouvrir. « tous » = outil commun à tous les accès affichés.
      </p>
      <div className="actions" style={{ margin: "6px 0" }}>
        {(["all", "common", "diff"] as const).map((m) => (
          <button
            key={m}
            type="button"
            className={only === m ? "act" : "sec"}
            onClick={() => setOnly(m)}
          >
            {m === "all" ? "Tout" : m === "common" ? "Points communs" : "Différences"}
          </button>
        ))}
      </div>
      <table style={{ borderCollapse: "collapse", minWidth: "100%" }}>
        <thead>
          <tr>
            <th style={{ ...cell, textAlign: "left" }}>Accès</th>
            {items.map((r) => (
              <th key={r.k} style={cell} scope="col">
                {r.nom}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ["Offre", (r: Access) => OFFRE_LABEL[r.offre] || r.offre],
            ["Niveau", (r: Access) => (r.niveau === "complet" ? "Complet" : "Fiche")],
            ["Actif", (r: Access) => flag(r.actif)],
            ["Groupes d’athlètes", (r: Access) => flag(r.groups)],
            ["Autonomie", (r: Access) => flag(r.auto)],
            ["Mineur", (r: Access) => flag(r.minor)],
            ["Nombre d’outils", (r: Access) => String(r.toolIds.length)],
          ].map(([label, fn]) => {
            const vals = items.map((r) => (fn as (r: Access) => string)(r));
            const same = vals.every((v) => v === vals[0]);
            return (
              <tr key={label as string} style={same ? undefined : { background: "var(--accent-bg, #fff6dd)" }}>
                <th scope="row" style={{ ...cell, textAlign: "left" }}>
                  {label as string}
                </th>
                {vals.map((v, i) => (
                  <td key={i} style={cell}>
                    {v}
                  </td>
                ))}
              </tr>
            );
          })}
          {themes.map((th) => (
            <Fragment key={th}>
              <tr>
                <th colSpan={items.length + 1} style={{ ...cell, textAlign: "left", paddingTop: 12 }}>
                  {th}
                </th>
              </tr>
              {shown
                .filter((r) => r.theme === th)
                .map((r) => (
                  <tr key={r.id} style={r.common ? undefined : { background: "var(--accent-bg, #fff6dd)" }}>
                    <th scope="row" style={{ ...cell, textAlign: "left", fontWeight: 400 }}>
                      {r.label}
                      {r.common && <span className="tm-mut"> · tous</span>}
                    </th>
                    {r.marks.map((m, i) => (
                      <td key={i} style={cell} aria-label={m ? "ouvert" : "fermé"}>
                        {m ? "●" : "–"}
                      </td>
                    ))}
                  </tr>
                ))}
            </Fragment>
          ))}
        </tbody>
      </table>
      {!shown.length && <p className="tm-mut">Rien à afficher pour ce filtre.</p>}
    </div>
  );
}
export function AccessManagement({ state: s }: { state: AccessState }) {
  const [, tick] = useState(0);
  const [cmp, setCmp] = useState(false);
  const detailReturn = s.returns.some((r) => r.id === s.returnOpen),
    detail = detailReturn || !!s.items?.some((r) => r.k === s.open);
  return (
    <fieldset
      disabled={s.busy}
      style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}
      data-react-portal="practitioner-access"
    >
      {s.note && (
        <p role="status" style={{ fontSize: 14, margin: "8px 0" }}>
          {s.note}
        </p>
      )}
      {(s.vault === "create" || s.vault === "enter") && (
        <div className="card" style={{ margin: "10px 0" }}>
          <b>Clés de tes coachs accompagnés</b>
          <p style={{ fontSize: 13 }}>
            {s.vault === "create"
              ? "Choisis un mot de passe de synchronisation pour retrouver les clés sur tes autres appareils (ordinateur, téléphone, tablette). Il ne peut pas être récupéré : ne le perds pas."
              : "Saisis ton mot de passe de synchronisation pour retrouver les clés de tes coachs accompagnés sur cet appareil."}
          </p>
          <input id="ac-vpw" type="password" autoComplete="new-password" placeholder="Mot de passe de synchronisation" />
          {s.vault === "create" && (
            <input id="ac-vpw2" type="password" autoComplete="new-password" placeholder="Retape le mot de passe" />
          )}
          <button type="button" className="act" data-ac="vgo">
            {s.vault === "create" ? "Activer la synchronisation" : "Retrouver mes clés"}
          </button>
        </div>
      )}
      {s.fresh && (
        <div className="card" style={{ margin: "10px 0" }}>
          <b>
            Lien {s.fresh.payment ? "de paiement " : ""}de {s.fresh.name}
          </b>
          <p
            style={{ fontSize: 13, wordBreak: "break-all", userSelect: "all" }}
          >
            {s.fresh.url}
          </p>
          <p style={{ fontSize: 13, color: "var(--muted)" }}>
            {s.fresh.payment
              ? "À envoyer à la personne par e-mail (valable 24 h). Ce n’est pas son lien d’accès."
              : s.fresh.resend
              ? "C’est son lien actuel, gardé sur tes appareils : il fonctionne toujours, rien n’est annulé."
              : "Ce lien ne sera plus affichable : copie-le maintenant (sinon, « Nouveau lien »). Il contient la clé qui chiffre les retours du coach accompagné : garde-le entier. Dis au coach de garder ce lien : c’est son seul accès."}
          </p>
          <div className="actions">
            <Button primary action="copy" label="Copier le lien" />
            {s.fresh.mailable && (
              <Button action="sendmail" label="Envoyer par mail" />
            )}
            {s.fresh.mailable && (
              <Button action="copymail" label="Copier le mail" />
            )}
            {typeof navigator !== "undefined" &&
              typeof navigator.share === "function" && (
                <Button action="share" label="Partager" />
              )}
            <Button action="closefresh" label="Fermer" />
          </div>
        </div>
      )}
      {detail && !detailReturn ? (
        <div className="actions" style={{ margin: "10px 0" }}>
          <Button action="open" id={s.open} label="‹ Retour à la liste" />
        </div>
      ) : detailReturn ? (
        <Returns s={s} />
      ) : (
        <Returns
          s={s}
          list={s.returns.filter(
            (x) => !s.items?.some((i) => fold(i.nom) === fold(x.name)),
          )}
          title="Retours sans accès correspondant"
        />
      )}{" "}
      {s.items && !detailReturn && (
        <>
          {!detail && (
            <div className="actions" style={{ margin: "10px 0" }}>
              <Button
                primary
                action="newf"
                label={s.form ? "Annuler" : "+ Nouvel accès (coach ou athlète suivi)"}
              />
              {s.items.length > 1 && (
                <button type="button" className="sec" onClick={() => setCmp(!cmp)}>
                  {cmp ? "Masquer la comparaison" : "Comparer les accès"}
                </button>
              )}
            </div>
          )}
          {s.form && !detail && <NewForm s={s} />}{" "}
          {cmp && !detail && s.items.length > 1 && <Compare s={s} />}
          {!detail && s.items.length > 5 && (
            <div style={{ margin: "10px 0" }}>
              <input
                type="search"
                aria-label="Rechercher un coach accompagné"
                placeholder="Rechercher par nom ou e-mail"
                defaultValue={view.q}
                style={{ width: "100%", marginBottom: 6 }}
                onChange={(e) => {
                  view.q = e.target.value;
                  view.max = 20;
                  tick((n) => n + 1);
                }}
              />
              <select
                aria-label="Filtrer la liste"
                defaultValue={view.f}
                style={{ width: "100%" }}
                onChange={(e) => {
                  view.f = e.target.value;
                  view.max = 20;
                  tick((n) => n + 1);
                }}
              >
                <option value="all">Tous</option>
                <option value="Actif">Actifs</option>
                <option value="off">Suspendus ou expirés</option>
                <option value="complet">Niveau complet</option>
                <option value="fiche">Niveau fiche</option>
                <option value="essai">En essai</option>
                <option value="abo">Abonnement actif</option>
                <option value="impaye">Paiement refusé</option>
                <option value="new">Retours non lus</option>
              </select>
            </div>
          )}
          {!s.items.length ? (
            <p style={{ fontSize: 14 }}>Aucun coach accompagné pour l’instant.</p>
          ) : (
            (() => {
              const q = fold(view.q.trim());
              const matched = s.items.filter((r) => {
                if (detail) return r.k === s.open;
                if (q && !fold(r.nom + " " + r.mail).includes(q)) return false;
                switch (view.f) {
                  case "Actif":
                    return r.state === "Actif";
                  case "off":
                    return r.state !== "Actif";
                  case "complet":
                  case "fiche":
                    return r.niveau === view.f;
                  case "essai":
                    return r.trial;
                  case "abo":
                    return r.subscriptionActive;
                  case "impaye":
                    return !!r.paymentFailed;
                  case "new":
                    return mineOf(s, r.nom).some((x) => !x.seen);
                  default:
                    return true;
                }
              });
              const shown = detail ? matched : matched.slice(0, view.max);
              return (
                <>
                  {!detail && s.items.length > 5 && (
                    <p style={{ fontSize: 13, color: "var(--muted)" }}>
                      {matched.length} sur {s.items.length}
                    </p>
                  )}
                  {!detail && !matched.length && (
                    <p style={{ fontSize: 14 }}>Aucun résultat.</p>
                  )}
                  {shown.map((r) => (
                    <div
                      className="card ac-entry"
                      style={{ marginBottom: 8 }}
                      key={r.k}
                    >
                      <button
                        type="button"
                        className="sec"
                        data-ac="open"
                        data-k={r.k}
                        aria-expanded={s.open === r.k}
                        style={{
                          width: "100%",
                          textAlign: "left",
                          display: "block",
                          padding: 10,
                        }}
                      >
                        <span
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 8,
                            alignItems: "center",
                          }}
                        >
                          <b>{r.nom}</b>
                          {r.paymentFailed && (
                            <span
                              style={{
                                fontSize: 12,
                                fontWeight: 700,
                                color: "var(--bad,#d32f2f)",
                              }}
                            >
                              paiement refusé
                            </span>
                          )}
                          {s.open !== r.k &&
                            mineOf(s, r.nom).some((x) => !x.seen) && (
                              <span
                                style={{
                                  fontSize: 12,
                                  fontWeight: 700,
                                  color: "var(--accent,#2f9e6b)",
                                }}
                              >
                                {mineOf(s, r.nom).filter((x) => !x.seen)
                                  .length + " nouveau"}
                              </span>
                            )}
                          <span
                            style={{
                              display: "inline-block",
                              padding: "1px 9px",
                              borderRadius: 99,
                              fontSize: 12,
                              border: "1px solid currentColor",
                              color:
                                r.state === "Actif"
                                  ? "#2f9e6b"
                                  : r.state === "Suspendu"
                                    ? "#c77d12"
                                    : "#c0392b",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {r.state}
                          </span>
                        </span>
                        <span
                          style={{
                            display: "block",
                            fontSize: 13,
                            color: "var(--muted)",
                            marginTop: 3,
                            fontWeight: 400,
                          }}
                        >
                          {s.open === r.k
                            ? r.subtitle
                            : r.subtitle.split(" · ").slice(0, 3).join(" · ")}
                        </span>
                      </button>
                      {s.open === r.k && <AccessDetails r={r} s={s} part="account" />}
                    </div>
                  ))}
                  {!detail && matched.length > view.max && (
                    <div className="actions" style={{ margin: "8px 0" }}>
                      <button
                        className="sec"
                        type="button"
                        onClick={() => {
                          view.max += 20;
                          tick((n) => n + 1);
                        }}
                      >
                        {"Afficher plus (" +
                          (matched.length - view.max) +
                          " autres)"}
                      </button>
                    </div>
                  )}
                </>
              );
            })()
          )}
        </>
      )}
      {!detail && (
        <details style={{ marginTop: 14 }} open={!s.items || undefined}>
          <summary>
            <b>Connexion au suivi</b>
          </summary>
          <p>
            Utilise ton secret administrateur pour charger les comptes. Il sert
            aussi à relever les retours, qui se rangent dans le dossier de
            chaque personne. Il reste sur cet appareil, hors des
            sauvegardes, jusqu’à « Oublier le secret ». Dans l’administration
            ouverte dans l’autre onglet, la connexion reste seulement en mémoire
            pour la session.
          </p>
          <label className="q" htmlFor="ac-sec">
            Secret d’administrateur
          </label>
          <input
            key={s.secret}
            type="password"
            id="ac-sec"
            autoComplete="off"
            style={{ width: "100%" }}
            defaultValue={s.secret}
            placeholder="Saisir le secret administrateur"
          />
          <div className="actions">
            <Button primary action="save" label="Se connecter au suivi" />
            {s.secret && <Button action="forget" label="Oublier le secret" />}
          </div>
          <details className="access-setup">
            <summary>Configurer le service · aide technique</summary>
            <p>
              Uniquement lors de la mise en place du service : dans Cloudflare,
              projet « adn-win », ajoute le secret <b>SUP_ADMIN</b> dans les
              variables et secrets, puis relance un déploiement. Pour la
              connexion habituelle, utilise le secret déjà configuré. Ne le
              partage pas dans les liens des personnes accompagnées.
            </p>
          </details>
        </details>
      )}
    </fieldset>
  );
}

/* Suivi d'un coach accompagné ou d'un coach sportif dans son dossier (espace Mentorat, 5.12.76) : mêmes données et mêmes actions
   (attributs data-ac) que la carte de la page Accès et abonnements, gérées par practitioner-access.js sur l'hôte du dossier. */
export function AccessFollow({ state: s }: { state: AccessState & { followK: string } }) {
  const r = s.items?.find((x) => x.k === s.followK);
  if (!r) return null;
  return (
    <fieldset
      disabled={s.busy}
      className="card"
      style={{ margin: "0 0 12px", minWidth: 0 }}
      data-react-portal="practitioner-access-follow"
    >
      <h3 style={{ marginTop: 0 }}>Suivi à distance</h3>
      <p style={{ margin: "0 0 6px" }}>
        <b>{r.subtitle}</b>
      </p>
      {s.note && (
        <p role="status" style={{ fontSize: 14, margin: "6px 0" }}>
          {s.note}
        </p>
      )}
      <AccessDetails r={r} s={s} part="follow" />
      <div className="actions" style={{ marginTop: 10 }}>
        {r.hasLink ? (
          <>
            <button type="button" className="sec" data-af-link="view" title="Ouvre son espace tel qu’il le voit, dans un nouvel onglet, sans rien enregistrer ni envoyer">
              Voir son espace
            </button>
            {(r.offre === "super" || r.offre === "coachsport") && (
              <button type="button" className="sec" data-af-link="act" title="Ouvre son espace avec ses données et agit à sa place : création d’athlètes, envois, réglages. Elle voit la date de ton intervention.">
                Agir à sa place
              </button>
            )}
            <button type="button" className="sec" data-af-link="copy">
              Copier son lien
            </button>
            <button type="button" className="sec" data-af-link="mail">
              Envoyer son lien par mail
            </button>
          </>
        ) : (
          <button type="button" className="sec" data-af-link="save">
            Enregistrer son lien actuel
          </button>
        )}
        <button type="button" className="sec" data-sd="acces">
          Gérer le compte (lien, paiement, durée)
        </button>
      </div>
    </fieldset>
  );
}

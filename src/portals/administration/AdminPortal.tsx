import { useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Offer } from "../../core/access/policy";

interface AccessRecord {
  k: string;
  nom: string;
  mail: string;
  niveau: "fiche" | "complet";
  offre: Offer;
  actif: boolean;
  exp: number | null;
  tests?: string[] | null;
}
interface CatalogueItem {
  id: string;
  title: string;
  offres: Offer[];
}
interface AdminResponse {
  ok?: number;
  e?: string;
  items?: AccessRecord[];
  catalogue?: CatalogueItem[];
  code?: string;
  k?: string;
  url?: string;
}
function toRecord(value: unknown): AccessRecord | null {
  /* un ancien accès peut n'avoir ni e-mail, ni offre : on le complète au lieu de refuser toute la liste */
  if (!value || typeof value !== "object") return null;
  const x = value as Partial<AccessRecord>;
  if (typeof x.k !== "string" || !/^[a-f0-9]{64}$/.test(x.k)) return null;
  return {
    ...x,
    k: x.k,
    nom: typeof x.nom === "string" ? x.nom : "",
    mail: typeof x.mail === "string" ? x.mail : "",
    niveau: x.niveau === "complet" ? "complet" : "fiche",
    offre: (["super", "athlete", "coachsport"] as string[]).includes(x.offre ?? "")
      ? (x.offre as Offer)
      : "super",
    actif: x.actif !== false,
    exp: typeof x.exp === "number" ? x.exp : null,
  } as AccessRecord;
}
function dateLabel(value: number | null) {
  return value
    ? new Date(value).toLocaleDateString("fr-FR")
    : "Sans date limite";
}

export function AdminPortal() {
  const credential = useRef("");
  const pending = useRef(false);
  const generation = useRef(0);
  const [secret, setSecret] = useState("");
  const [records, setRecords] = useState<AccessRecord[] | null>(null);
  const [catalogue, setCatalogue] = useState<CatalogueItem[]>([]);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState<AccessRecord | "new" | null>(null);
  const [link, setLink] = useState("");
  async function api(body: Record<string, unknown>): Promise<AdminResponse> {
    const abort = new AbortController(),
      timeout = setTimeout(() => abort.abort(), 12000);
    try {
      const response = await fetch("/api/sup/admin", {
        method: "POST",
        cache: "no-store",
        signal: abort.signal,
        headers: {
          "Content-Type": "application/json",
          "X-Admin": credential.current,
        },
        body: JSON.stringify(body),
      });
      const json = (await response.json()) as AdminResponse;
      if (!response.ok || json.ok !== 1)
        throw new Error(
          response.status === 401
            ? "Secret refusé."
            : response.status === 429
              ? "Trop de demandes. Réessaie dans quelques minutes."
              : `La demande a échoué (${json.e || response.status}).`,
        );
      return json;
    } finally {
      clearTimeout(timeout);
    }
  }
  async function refresh() {
    const current = generation.current;
    const result = await api({ act: "list" });
    if (!Array.isArray(result.items))
      throw new Error("Liste des accès invalide.");
    if (current !== generation.current) return;
    setRecords(
      result.items
        .map(toRecord)
        .filter((item): item is AccessRecord => item !== null),
    );
    setCatalogue(
      (result.catalogue || []).filter(
        (item) =>
          typeof item.id === "string" &&
          typeof item.title === "string" &&
          Array.isArray(item.offres),
      ),
    );
  }
  async function perform(action: () => Promise<void>) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setMessage("");
    try {
      await action();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "La demande a échoué.",
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  function logout() {
    generation.current++;
    credential.current = "";
    setSecret("");
    setRecords(null);
    setCatalogue([]);
    setEditing(null);
    setLink("");
    setMessage("Déconnecté.");
  }
  async function login(event: FormEvent) {
    event.preventDefault();
    credential.current = secret;
    await perform(async () => {
      await refresh();
      setSecret("");
    });
  }
  async function save(form: HTMLFormElement, row: AccessRecord | "new") {
    const data = new FormData(form);
    const body: Record<string, unknown> = {
      act: row === "new" ? "create" : "set",
      nom: data.get("nom"),
      mail: data.get("mail"),
      offre: data.get("offre"),
      niveau: data.get("niveau"),
      tests: data.get("allTools") ? null : data.getAll("tests"),
    };
    if (row !== "new") body.k = row.k;
    const days = data.get("jours");
    if (days) body.jours = Number(days);
    else if (row === "new" || data.get("unlimited")) body.exp = null;
    await perform(async () => {
      // Generate and persist return keys before presenting a new personal link.
      const key =
        row === "new"
          ? btoa(
              String.fromCharCode(
                ...crypto.getRandomValues(new Uint8Array(32)),
              ),
            )
              .replace(/\+/g, "-")
              .replace(/\//g, "_")
              .replace(/=+$/, "")
          : "";
      const result = await api(body);
      if (row === "new") {
        if (!result.code || !result.k)
          throw new Error(
            "Accès créé mais lien absent de la réponse. Recharge la liste pour vérifier.",
          );
        try {
          const keys = JSON.parse(
            localStorage.getItem("adnwin_supkeys") || "{}",
          ) as Record<string, string>;
          keys[result.k] = key;
          localStorage.setItem("adnwin_supkeys", JSON.stringify(keys));
        } catch {
          throw new Error(
            "Accès créé, mais clé de retour non enregistrée. Libère du stockage avant de renouveler ce lien depuis les accès praticien.",
          );
        }
        setLink(`${location.origin}/superv/#${result.code}~${key}`);
      }
      setEditing(null);
      await refresh();
      setMessage("Accès enregistré et liste actualisée.");
    });
  }
  const visible =
    records?.filter((row) =>
      `${row.nom} ${row.mail}`
        .toLocaleLowerCase("fr")
        .includes(query.toLocaleLowerCase("fr")),
    ) ?? [];
  return (
    <main className="admin-shell" data-react-portal="administration">
      <header>
        <h1>Administration des accès</h1>
        <p>Clients et coachs accompagnés · Mental Win</p>
        {records ? (
          <button disabled={busy} onClick={logout}>
            Se déconnecter
          </button>
        ) : null}
      </header>
      <p role="status" aria-live="polite">
        {busy ? "Demande en cours…" : message}
      </p>
      {!records ? (
        <form onSubmit={login}>
          <label>
            Secret administrateur
            <input
              type="password"
              autoComplete="current-password"
              required
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
            />
          </label>
          <button type="submit" disabled={busy}>Ouvrir l’administration</button>
          <p>
            Utilise le secret configuré pour la gestion des accès. Il reste en
            mémoire pendant cette session.
          </p>
        </form>
      ) : (
        <>
          <div className="actions">
            <button
              disabled={busy}
              onClick={() => {
                setEditing("new");
                setLink("");
              }}
            >
              Créer un accès
            </button>
            <button disabled={busy} onClick={() => void perform(refresh)}>
              Actualiser
            </button>
          </div>
          {link ? (
            <section>
              <h2>Lien personnel créé</h2>
              <p>
                Copie ce lien et remets-le à la personne. Il contient sa clé de
                retour chiffré.
              </p>
              <textarea
                aria-label="Lien personnel"
                readOnly
                value={link}
                onFocus={(e) => e.target.select()}
              />
              <button onClick={() => setLink("")}>Masquer le lien</button>
            </section>
          ) : null}
          {editing ? (
            <AccessForm
              key={editing === "new" ? "new" : editing.k}
              row={editing}
              catalogue={catalogue}
              busy={busy}
              onSave={(form) => void save(form, editing)}
              onCancel={() => setEditing(null)}
            />
          ) : null}
          <label>
            Rechercher un accès
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <p>{visible.length} accès</p>
          {visible.map((row) => (
            <article key={row.k}>
              <h2>{row.nom}</h2>
              <p>{row.mail}</p>
              <p>
                {row.offre === "athlete"
                  ? "Client — athlète suivi"
                  : row.offre === "coachsport"
                    ? "Coach sportif"
                    : "Coach accompagné"}{" "}
                ·{" "}
                {row.niveau === "complet" ? "Accès complet" : "Fiches vierges"}
              </p>
              <p>
                {!row.actif
                  ? "Suspendu"
                  : row.exp && row.exp <= Date.now()
                    ? "Expiré"
                    : "Actif"}{" "}
                · {dateLabel(row.exp)}
              </p>
              <div className="actions">
                <button disabled={busy} onClick={() => setEditing(row)}>
                  Modifier {row.nom}
                </button>
                <button
                  disabled={busy}
                  onClick={() =>
                    void perform(async () => {
                      await api({ act: "set", k: row.k, actif: !row.actif });
                      await refresh();
                    })
                  }
                >
                  {row.actif ? "Suspendre" : "Réactiver"}
                </button>
                <button
                  disabled={busy}
                  onClick={() => {
                    if (confirm(`Supprimer l’accès de ${row.nom} ?`))
                      void perform(async () => {
                        await api({ act: "del", k: row.k });
                        await refresh();
                      });
                  }}
                >
                  Supprimer
                </button>
              </div>
            </article>
          ))}
        </>
      )}
      <footer>
        <p>
          Cette interface gère les accès et les outils attribués. Les dossiers
          et notes de pratique sont conservés dans l’espace praticien.
        </p>
      </footer>
    </main>
  );
}
function AccessForm({
  row,
  catalogue,
  busy,
  onSave,
  onCancel,
}: {
  row: AccessRecord | "new";
  catalogue: CatalogueItem[];
  busy: boolean;
  onSave: (form: HTMLFormElement) => void;
  onCancel: () => void;
}) {
  const value = row === "new" ? null : row;
  const [all, setAll] = useState(value?.tests == null);
  const [offer, setOffer] = useState<Offer>(value?.offre ?? "super");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSave(event.currentTarget);
      }}
    >
      <h2>{value ? `Modifier ${value.nom}` : "Nouvel accès"}</h2>
      <fieldset disabled={busy}>
        <label>
          Nom
          <input
            name="nom"
            required
            maxLength={80}
            defaultValue={value?.nom ?? ""}
          />
        </label>
        <label>
          E-mail
          <input
            name="mail"
            type="email"
            required
            maxLength={120}
            defaultValue={value?.mail ?? ""}
          />
        </label>
        <label>
          Offre
          <select
            name="offre"
            aria-label="Offre"
            value={offer}
            onChange={(e) => setOffer(e.target.value as Offer)}
          >
            <option value="super">Coach accompagné</option>
            <option value="coachsport">Coach sportif</option>
            <option value="athlete">Client — athlète suivi</option>
          </select>
        </label>
        <label>
          Niveau
          <select
            name="niveau"
            aria-label="Niveau d’accès"
            defaultValue={value?.niveau ?? "fiche"}
          >
            <option value="fiche">Fiches vierges</option>
            <option value="complet">Complet</option>
          </select>
        </label>
        <label>
          Durée en jours (facultatif)
          <input name="jours" type="number" min="1" max="3650" step="1" />
        </label>
        {value ? (
          <label>
            <input type="checkbox" name="unlimited" />
            Retirer la date limite
          </label>
        ) : null}
        <label>
          <input
            type="checkbox"
            name="allTools"
            checked={all}
            onChange={(e) => setAll(e.target.checked)}
          />
          Tous les outils prévus par l’offre
        </label>
        {!all ? (
          <fieldset>
            <legend>Outils attribués</legend>
            {catalogue
              .filter((item) => item.offres.includes(offer))
              .map((item) => (
                <label key={item.id}>
                  <input
                    type="checkbox"
                    name="tests"
                    value={item.id}
                    defaultChecked={Boolean(value?.tests?.includes(item.id))}
                  />
                  {item.title}
                </label>
              ))}
          </fieldset>
        ) : null}
        <div className="actions">
          <button>Enregistrer</button>
          <button type="button" onClick={onCancel}>
            Annuler
          </button>
        </div>
      </fieldset>
    </form>
  );
}

import { useState } from "react";
export interface LinkOptions {
  major: boolean | null;
  team: boolean;
  count: number;
  group: string;
  mode: string;
  choice: string;
  consent: boolean;
}
export function CreateQuestionnaireLink({
  title,
  subject,
  days,
  group,
  modes,
  choice,
  solo,
  named,
  carnet,
  onSubmit,
  onClose,
}: {
  title: string;
  subject: "parent" | "coach" | "cabinet" | "athlete" | "coache" | "groupe";
  days: number;
  group: string;
  modes: { id: string; label: string }[];
  choice: { label: string; options: string[][] } | null;
  solo?: boolean;
  named?: boolean;
  carnet?: boolean;
  onSubmit: (options: LinkOptions) => Promise<void>;
  onClose: () => void;
}) {
  const [s, set] = useState<LinkOptions>({
      major: subject === "parent" || subject === "coach" ? true : null,
      team: subject === "groupe",
      count: subject === "groupe" ? (solo ? 2 : 10) : 20,
      group,
      mode: modes[0]?.id || "",
      choice: "",
      consent: false,
    }),
    [status, message] = useState(""),
    [busy, working] = useState(false),
    update = <K extends keyof LinkOptions>(k: K, v: LinkOptions[K]) =>
      set((old) => ({ ...old, [k]: v }));
  const submit = async () => {
    working(true);
    message("Création du lien…");
    try {
      await onSubmit(s);
    } catch (e) {
      message(e instanceof Error ? e.message : String(e));
      working(false);
    }
  };
  return (
    <div className="modal-box" style={{ maxHeight: "90vh", overflow: "auto" }}>
      <h3>Envoyer « {title} » par lien</h3>
      <p className="tm-hint">
        Le lien contient la clé de chiffrement.{" "}
        {subject === "groupe"
          ? "Chaque athlète"
          : subject === "parent"
            ? "Le parent"
            : subject === "coach"
              ? "Le coach"
              : subject === "cabinet"
                ? "Le client"
                : subject === "coache"
                  ? "L’athlète"
                  : "L’athlète"}{" "}
        {carnet
          ? `remplit le carnet sur son téléphone ; ses notes restent sur son appareil, il les envoie quand il veut, chiffrées avant l’envoi et stockées chiffrées au maximum ${days} jours ; seul cet appareil peut les lire. Il répond à ce qu’il veut. Aucun nom n’est transmis. Le lien reste ouvert ${days} jours : renouvelle-le chaque mois pour un suivi long.`
          : `remplit le test sur son téléphone ; ses réponses sont chiffrées avant l’envoi, stockées chiffrées au maximum ${days} jours, et seul cet appareil peut les lire. ${named || subject !== "groupe" || s.team ? "Le nom est transmis chiffré avec les réponses." : "Aucun nom n’est transmis."}`}
      </p>
      {subject === "groupe" && solo && (
        <p className="tm-hint">
          Lien pour un seul athlète : tu sais de qui viennent les réponses, il
          ne donne pas son nom. Elles restent sur cet appareil et ne sont
          transmises à personne.
        </p>
      )}
      {subject === "groupe" && named && (
        <p className="tm-hint">
          Lien d’équipe avec noms : chaque athlète indique son prénom et son
          nom, puis répond. Tu vois les réponses athlète par athlète ; elles
          restent sur cet appareil et ne sont transmises à personne.
        </p>
      )}
      {subject === "groupe" && !solo && !named && (
        <p className="tm-hint">
          Lien anonyme pour tout le groupe : les athlètes ne donnent pas leur
          nom et tu ne vois jamais les réponses une par une. Les moyennes
          s’affichent à partir de 3 réponses.
        </p>
      )}
      {subject === "parent" || subject === "coach" ? (
        <p className="tm-mut" style={{ margin: "6px 0 0" }}>
          {subject === "parent"
            ? "Le résultat reste réservé à toi : rien n’est affiché ni remis au parent."
            : "Le coach est majeur : il remplit lui-même, tu relèves ses réponses dans ton espace."}
        </p>
      ) : (
        <>
          <span className="q">
            {subject === "cabinet"
              ? "Le client"
              : subject === "groupe"
                ? solo
                  ? "L’athlète est-il majeur ? "
                  : named
                  ? "Tous les athlètes sont-ils majeurs ? Non, s’il y a au moins un mineur. "
                  : "Tous les athlètes sont-ils majeurs ? Non, s’il y a au moins un mineur. "
                : "L’athlète"}{" "}
            {subject === "groupe" ? "" : "est-il majeur ?"}
          </span>
          <div className="segc" role="group" aria-label="Majeur">
            {[true, false].map((v, i) => (
              <button
                type="button"
                key={i}
                data-m={v ? "1" : "0"}
                className={s.major === v ? "on" : ""}
                aria-pressed={s.major === v}
                onClick={() => update("major", v)}
              >
                {v ? "Oui" : "Non"}
              </button>
            ))}
          </div>
          <p className="tm-mut" style={{ margin: "6px 0 0" }}>
            Pour un mineur, envoie le lien à un parent ou à son représentant
            légal.
          </p>
        </>
      )}
      {subject === "groupe" && !solo && (
        <>
          <label className="q" htmlFor="env-n" style={{ marginTop: 12 }}>
            Nombre d’athlètes du groupe ({named ? "2" : "3"} à 60)
          </label>
          <input
            type="number"
            id="env-n"
            min={3}
            max={60}
            value={s.count}
            onChange={(e) => update("count", +e.target.value)}
          />
        </>
      )}
      {subject === "athlete" && (
        <>
          <label className="chk" style={{ marginTop: 12 }}>
            <input
              type="checkbox"
              id="env-team"
              checked={s.team}
              onChange={(e) => update("team", e.target.checked)}
            />{" "}
            <span>Lien d’équipe : un seul lien pour plusieurs athlètes</span>
          </label>
          <div id="env-teamf" hidden={!s.team}>
            <p className="tm-hint">
              Chaque athlète saisit son prénom et son nom, puis remplit le test
              : tu relèves tout d’un coup et chaque réponse va dans son dossier
              (créé s’il n’existe pas). Le nom est chiffré avec les réponses ;
              le serveur ne le voit pas.
            </p>
            <label className="q" htmlFor="env-eq">
              Équipe ou groupe
            </label>
            <input
              type="text"
              id="env-eq"
              value={s.group}
              placeholder="ex. U18 G1"
              onChange={(e) => update("group", e.target.value)}
            />
            <label className="q" htmlFor="env-n">
              Nombre maximum de réponses
            </label>
            <input
              type="number"
              id="env-n"
              min={2}
              max={60}
              value={s.count}
              onChange={(e) => update("count", +e.target.value)}
            />
          </div>
        </>
      )}
      {!!modes.length && (
        <>
          <label className="q" htmlFor="env-o" style={{ marginTop: 12 }}>
            Version du test
          </label>
          <select
            id="env-o"
            value={s.mode}
            onChange={(e) => update("mode", e.target.value)}
          >
            {modes.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </>
      )}
      {choice && (
        <>
          <label className="q" htmlFor="env-c" style={{ marginTop: 12 }}>
            {choice.label}
          </label>
          <select
            id="env-c"
            value={s.choice}
            onChange={(e) => update("choice", e.target.value)}
          >
            <option value="">Choisir</option>
            {choice.options.map(([id, label]) => (
              <option value={id} key={id}>
                {label}
              </option>
            ))}
          </select>
        </>
      )}
      <label className="chk" style={{ marginTop: 12 }}>
        <input
          type="checkbox"
          id="env-ok"
          checked={s.consent}
          onChange={(e) => update("consent", e.target.checked)}
        />{" "}
        <span>
          {subject === "groupe" && named
            ? "J’ai informé les athlètes (et les parents des mineurs) que je verrai leurs réponses avec leur nom, qu’elles restent sur mon appareil, et j’ai leur accord (ou celui de leur représentant légal) pour cet envoi."
            : subject === "groupe" && solo
            ? "J’ai informé l’athlète (et ses parents s’il est mineur) que ses réponses me sont destinées et restent sur mon appareil, et j’ai son accord (ou celui de son représentant légal) pour cet envoi."
            : subject === "groupe"
            ? "J’ai informé les athlètes (et les parents des mineurs) que leurs réponses sont anonymes et que je ne vois que des moyennes, et j’ai leur accord (ou celui de leur représentant légal) pour cet envoi."
            : subject === "parent"
              ? "J’ai l’accord du parent pour cet envoi, et celui de l’athlète (ou de son représentant légal) pour classer ses réponses dans son dossier."
              : subject === "coach"
                ? "J’ai l’accord du coach pour cet envoi et pour classer ses réponses dans son dossier."
                : subject === "cabinet"
                  ? "J’ai l’accord du client (ou de son représentant légal) pour cet envoi."
                  : subject === "coache"
                    ? "J’ai l’accord de l’athlète (ou de son représentant légal s’il est mineur) pour cet envoi, et je suis responsable de ses réponses."
                    : "J’ai l’accord de l’athlète (ou de son représentant légal) pour cet envoi."}
        </span>
      </label>
      <p id="env-st" className="tm-hint" role="status">
        {status}
      </p>
      <div className="actions" style={{ margin: "12px 0 0" }}>
        <button
          type="button"
          className="act"
          id="env-go"
          disabled={busy}
          onClick={submit}
        >
          Créer le lien
        </button>
        <button
          type="button"
          className="sec"
          id="env-no"
          disabled={busy}
          onClick={onClose}
        >
          Annuler
        </button>
      </div>
    </div>
  );
}
export function ShareQuestionnaireLink({
  url,
  message,
  team,
  count,
  days,
  carnet,
  onClose,
}: {
  url: string;
  message: string;
  team: boolean;
  count: number;
  carnet?: boolean;
  days: number;
  phone: string;
  mail: string;
  onClose: () => void;
}) {
  const [status, setStatus] = useState("");
  const [manual, setManual] = useState(false);
  /* Copier le lien est toujours proposé ; le lien Mail reste sur ordinateur (le menu de partage du système y est limité aux applis installées). */
  const desktop = !window.matchMedia("(pointer: coarse)").matches;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Lien copié.");
    } catch {
      setManual(true);
      setStatus("Copie manuelle : le lien est sélectionné.");
      setTimeout(() => {
        const input = document.getElementById(
          "env-url",
        ) as HTMLInputElement | null;
        input?.focus();
        input?.select();
      }, 0);
    }
  };
  /* Un seul bouton : le partage du système ; sans partage système (ordinateur), le lien est copié. */
  const share = () => {
    if (typeof navigator.share === "function") {
      navigator
        .share({ title: "Test mental", text: message + "\n" + url })
        .catch(() => {});
    } else {
      void copy();
    }
  };
  return (
    <div className="modal-box" style={{ maxHeight: "90vh", overflow: "auto" }}>
      <h3>Lien à envoyer</h3>
      <p className="tm-hint">
        Envoie-le par message ou par mail.{" "}
        {carnet
          ? "Quiconque a ce lien peut remplir ce carnet et t’envoyer ses notes, autant de fois qu’il veut (maximum 60 envois)"
          : team
          ? "Chaque athlète qui a ce lien remplit le test une fois (maximum " +
            count +
            " réponses)"
          : "Quiconque a ce lien peut remplir le test une seule fois"}{" "}
        ; il expire dans {days} jours.
      </p>
      {manual && (
        <input
          type="text"
          readOnly
          id="env-url"
          value={url}
          aria-label="Lien d’envoi"
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
      <p id="env-st" className="tm-hint" role="status">
        {status}
      </p>
      <div className="actions" style={{ margin: "12px 0 0" }}>
        <button type="button" className="act" id="env-sh" onClick={share}>
          Partager
        </button>
        <button type="button" className="sec" id="env-cp" onClick={copy}>
          Copier le lien
        </button>
        {desktop && (
          <a
            className="sec"
            id="env-ml"
            href={
              "mailto:?subject=" +
              encodeURIComponent("Test mental") +
              "&body=" +
              encodeURIComponent(message + "\n\n" + url)
            }
          >
            Mail
          </a>
        )}
        <button type="button" className="sec" id="env-x" onClick={onClose}>
          Fermer
        </button>
      </div>
    </div>
  );
}

import { useState } from "react";
export function TerrainForm({
  contexts,
  date,
}: {
  contexts: { id: string; label: string }[];
  date: string;
}) {
  const [mode, setMode] = useState("athlete");
  return (
    <>
      <p className="tm-mut no-ia-only">
        L’observation vidéo de terrain passe par Gemini : elle apparaît ici une
        fois une clé Gemini ajoutée dans Réglages. Les observations déjà
        enregistrées restent ci-dessous.
      </p>
      <div className="card ia-only">
        <h3>Nouvelle observation</h3>
        <div className="grid g2">
          <div>
            <label className="q" htmlFor="tr-ctx">
              Contexte
            </label>
            <select id="tr-ctx">
              {contexts.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="q" htmlFor="tr-mode">
              Vue
            </label>
            <select
              id="tr-mode"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              <option value="athlete">Athlète ciblé</option>
              <option value="equipe">Lecture d’équipe</option>
            </select>
          </div>
          <div>
            <label className="q" htmlFor="tr-date">
              Date
            </label>
            <input type="date" id="tr-date" defaultValue={date} />
          </div>
          <div>
            <label className="q" htmlFor="tr-lib">
              Libellé (facultatif)
            </label>
            <input
              type="text"
              id="tr-lib"
              placeholder="ex. match de championnat, 2e mi-temps"
            />
          </div>
        </div>
        <div id="tr-repw" hidden={mode === "equipe"}>
          <label className="q" htmlFor="tr-rep" style={{ marginTop: 8 }}>
            Repère de l’athlète dans l’image
          </label>
          <input
            type="text"
            id="tr-rep"
            placeholder="ex. maillot 7, ailier gauche, kimono bleu"
          />
        </div>
        <label className="q" htmlFor="tr-focus" style={{ marginTop: 8 }}>
          Ce que je veux regarder (facultatif)
        </label>
        <textarea
          id="tr-focus"
          rows={3}
          placeholder="ex. sa réaction après une erreur, sa communication avec le meneur"
        />
        <label className="chk" style={{ marginTop: 8 }}>
          <input type="checkbox" id="tr-pm" /> Observer aussi la préférence
          motrice et la biomécanique (hypothèses)
        </label>
        <p className="tm-mut" style={{ marginTop: 8 }}>
          Avec l’accord de l’athlète (ou de son représentant légal) coché sur
          son profil. Cadre le plus serré possible : les autres personnes
          filmées n’ont pas donné leur accord, surtout si elles sont mineures.
          Pour un match entier, préfère des extraits.
        </p>
        <input
          type="file"
          id="tr-files"
          accept="video/*"
          multiple
          style={{ margin: "6px 0", maxWidth: "100%" }}
        />
        <p>
          <button type="button" className="act" id="tr-go">
            Analyser avec Gemini
          </button>{" "}
          <span className="tm-mut" id="tr-st" role="status" />
        </p>
        <label className="q" htmlFor="tr-res">
          Retour de l’IA (à relire et corriger)
        </label>
        <textarea id="tr-res" rows={14} />
        <label className="q" htmlFor="tr-ret" style={{ marginTop: 8 }}>
          Ce que je retiens
        </label>
        <textarea id="tr-ret" rows={4} />
        <p>
          <button type="button" className="sec" id="tr-save">
            Enregistrer l’observation
          </button>
        </p>
      </div>
      <h3 style={{ marginTop: 14 }}>Observations enregistrées</h3>
      <div id="tr-list" />
    </>
  );
}

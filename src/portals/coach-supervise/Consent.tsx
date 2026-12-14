import { useState } from "react";
import type { Offer } from "../../core/access/policy";
export interface ConsentProps {
  name: string;
  offer: Offer;
  disclosure: string;
  sections: [string, string][];
  minor?: boolean;
  parent?: boolean;
  onAccept: () => void;
}
/** Legal HTML is generated from src/legal.py on the server, never from a user field. */
export function Consent({
  name,
  offer,
  disclosure,
  sections,
  minor,
  parent,
  onAccept,
}: ConsentProps) {
  const [agreed, setAgreed] = useState(false),
    [adult, setAdult] = useState(false);
  const athlete = offer === "athlete";
  return (
    <div data-react-portal={athlete ? "client" : "coach-supervise"}>
      <div className="card">
        <h1>Bienvenue {name}</h1>
        <p>
          {parent
            ? "Votre espace parent : les documents et questionnaires que Darius vous adresse, et votre carnet d’observation."
            : athlete
            ? "Ton parcours personnel : questionnaires, compte rendu et exercices."
            : offer === "coachsport"
              ? "Ton parcours de coach sportif : questionnaires et boîte à outils."
              : "Ton espace d'accompagnement : trame, fiches et passations."}
        </p>
        <p>{disclosure}</p>
        <p>
          Lis les conditions ci-dessous, puis confirme ton accord pour accéder à
          ton espace.
        </p>
      </div>
      <div className="tm-card" style={{ maxWidth: 760, margin: "0 auto" }}>
        <h2 style={{ marginTop: 0 }}>
          {parent
            ? "Conditions d’utilisation : espace parent"
            : athlete
            ? minor
              ? "Conditions d’utilisation et d’abonnement : offre athlète (mineur)"
              : "Conditions d’utilisation et d’abonnement : offre athlète"
            : "Conditions générales d’utilisation et d’abonnement"}
        </h2>
        <p className="tm-mut">
          À lire et accepter avant la première utilisation.
        </p>
        <details className="tm-more">
          <summary>Lire les conditions complètes</summary>
          {sections.map(([title, html], i) => (
            <section key={i}>
              <h3 style={{ margin: "14px 0 4px", fontSize: "1rem" }}>
                {title}
              </h3>
              <p
                style={{ margin: 0 }}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </section>
          ))}
        </details>
        {athlete ? (
          <p style={{ margin: "14px 0 0" }}>
            <a href={parent ? "/cgu-parent/" : minor ? "/cgu-mineur/" : "/cgu-athlete/"} target="_blank" rel="noopener">
              Version à imprimer
            </a>{" "}
            (nouvelle fenêtre)
          </p>
        ) : null}
        <p style={{ margin: "14px 0 0" }}>
          <a href="/confidentialite/" target="_blank" rel="noopener">
            Politique de confidentialité
          </a>{" "}
          (s’ouvre dans une nouvelle fenêtre)
        </p>
        {athlete ? (
          <label
            style={{
              display: "flex",
              gap: 8,
              alignItems: "flex-start",
              margin: "18px 0 0",
            }}
          >
            <input
              type="checkbox"
              id="sup-maj"
              style={{ marginTop: 3 }}
              checked={adult}
              onChange={(e) => setAdult(e.target.checked)}
            />
            <span>
              {parent ? (
                <>
                  Je confirme être <b>majeur</b> et parent ou représentant légal de l’athlète accompagné.
                </>
              ) : minor ? (
                <>
                  Je confirme être le <b>représentant légal</b> (majeur, titulaire
                  de l’autorité parentale) de {name} et accepter ces conditions en
                  son nom.
                </>
              ) : (
                <>
                  Je confirme avoir <b>18 ans ou plus</b> et utiliser ce service à
                  titre personnel.
                </>
              )}
            </span>
          </label>
        ) : null}
        <label
          style={{
            display: "flex",
            gap: 8,
            alignItems: "flex-start",
            margin: "18px 0 10px",
          }}
        >
          <input
            type="checkbox"
            id="sup-cgu-ok"
            style={{ marginTop: 3 }}
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <span>
            J’ai lu et j’accepte les conditions générales d’utilisation et
            d’abonnement et la politique de confidentialité.
          </span>
        </label>
        <button
          type="button"
          id="sup-cgu-go"
          className="act"
          disabled={!agreed || (athlete && !adult)}
          onClick={() => {
            if (agreed && (!athlete || adult)) onAccept();
          }}
        >
          Continuer
        </button>
      </div>
    </div>
  );
}

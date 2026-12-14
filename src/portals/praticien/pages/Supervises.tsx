export function PageVSupervises() {
  return (
    <section className="mod view" id="v-supervises" hidden>
      <div className="page-head">
        <h1>{"Accès et abonnements"}</h1>
        <p>
          {
            "Comptes des coachs accompagnés, des athlètes et des clients suivis : création, lien personnel, offre, niveau, paiement, durée, suspension. Le suivi (retours, outils ouverts, documents, fiche du moment, bilan du mois) se fait dans le dossier de chaque personne."
          }
        </p>
      </div>
      <p>
        <a className="sec" href="/admin/" target="_blank" rel="noopener">
          {"Gestion des accès · nouvel onglet"}
        </a>
      </p>
      <p className="lead">Crée les accès dans l’administration ou ci-dessous. Pour gérer les comptes, connecte-toi ci-dessous : la même connexion relève les retours, qui se rangent dans les dossiers.</p>
      <h2>Comptes</h2>
      <div id="sup-adm"></div>
    </section>
  );
}

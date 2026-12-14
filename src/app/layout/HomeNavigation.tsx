/** 5.12.162 (décision de Darius) : les mêmes menus que dans la barre latérale des autres pages. */
export function HomeNavigation() {
  return <aside className="studio-home-nav no-print" aria-label="Menus">
    <a className="studio-nav-brand" href="#/accueil"><img className="studio-nav-logo" src="logo-mental-win.png" alt="Mental Win Academy" width={124} height={80} /><span>ADN Win</span></a>
    <p className="studio-nav-label">Menus</p>
    <nav aria-label="Menus de l’appli">
      <a href="#/accueil" aria-current="page">Accueil</a>
      <a href="#/dossiers">Dossiers</a>
      <a href="#" data-seance="1">Séance</a>
      <a href="#/tests">Tests</a>
      <a href="#/suivi">Suivi</a>
      <a href="#/outils">Outils</a>
      <a href="#/entreprise/accompagnements">Entreprise</a>
      <a href="#/reglages">Réglages</a>
    </nav>
    <p className="studio-nav-note">Tes données restent sur cet appareil.</p>
  </aside>;
}

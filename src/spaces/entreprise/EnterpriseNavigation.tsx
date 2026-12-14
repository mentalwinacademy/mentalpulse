export const enterpriseSections = [
  { view: 'home', label: 'Accompagnements', icon: 'M4 5h16v15H4zM8 2v6M16 2v6M4 11h16', views: ['home', 'new', 'run', 'editrun', 'planning', 'avant', 'live', 'apres', 'resto', 'm3', 'followup'] },
  { view: 'crm', label: 'Suivi commercial', icon: 'M4 20V10h4v10M10 20V4h4v16M16 20v-8h4v8', views: ['crm', 'crmone', 'crmpro', 'devis', 'facture', 'conversion', 'crmmissions'] },
  { view: 'tarif', label: 'Tarifs', icon: 'M19 6H9l-5 6 5 6h10M7 10h9M7 14h9', views: ['tarif'] },
  { view: 'resources', label: 'Ressources', icon: 'M4 4h6l2 2h8v14H4zM8 11h8M8 15h6', views: ['resources', 'fiche', 'quest'] },
  { view: 'preuves', label: 'Preuves', icon: 'M8 3h8v4H8zM8 5H5v16h14V5h-3M8 13l3 3 5-6', views: ['preuves', 'preuve'] },
  { view: 'backups', label: 'Sauvegarde', icon: 'M5 3h12l3 3v15H4V3zM8 3v6h8V3M8 21v-7h8v7', views: ['backups'] },
];

export function EnterpriseNavigation({ view, mobile, open, close, mission, commercialBadge }: {
  view: string; mobile: boolean; open: boolean; close: () => void; mission?: string; commercialBadge?: string;
}) {
  return <div className="en-navigation-layer" hidden={!open}
    role={mobile && open ? 'dialog' : undefined} aria-modal={mobile && open ? true : undefined}
    aria-label="Navigation Entreprise"
    onKeyDown={e => { if (e.key === 'Escape' && mobile) { e.preventDefault(); e.stopPropagation(); close(); } }}>
    {mobile && open && <div className="en-nav-shade" onClick={close} aria-hidden="true" />}
    <aside id="en-navigation" className="en-navigation" hidden={!open}
      aria-label="Navigation Entreprise">
      <div className="en-nav-heading"><div><span className="studio-nav-brand"><img className="studio-nav-logo" src="logo-mental-win.png" alt="Mental Win Academy" width={124} height={80} /><span>ADN Win</span></span><b className="en-nav-section">Animation en entreprise</b></div>
        <button type="button" className="en-nav-close" aria-label="Fermer la navigation" onClick={close}>{mobile ? "×" : "‹"}</button>
      </div>
      <nav aria-label="Rubriques Entreprise">
        {enterpriseSections.map(item => <button key={item.view} type="button" data-en-nav={item.view}
          aria-current={item.views.includes(view) ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={item.icon} /></svg>
          <span>{item.label}{item.view === "crm" && commercialBadge && <small className="en-nav-badge">{commercialBadge}</small>}</span>
        </button>)}
      </nav>
      {mission && <div className="en-nav-context"><span>Accompagnement sélectionné</span><b>{mission}</b>
        <button type="button" data-en-nav="run">Vue d’ensemble</button>
        <button type="button" data-en-nav="resto">Restitution</button>
      </div>}
      <p className="en-nav-note">Les données restent sur cet appareil.</p>
    </aside>
  </div>;
}

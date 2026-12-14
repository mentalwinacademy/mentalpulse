export function PagePScope() {
  return (
    <section className="mod view" hidden data-page="scope" id="p-scope">
      <h2>
        <span className="n"></span>
        {"Champ de compétence"}
      </h2>
      <p className="lead">
        {
          "Certification en biomécanique et Action Type, pas un diplôme médical ni une qualification d'entraîneur technique."
        }
      </p>
      <div className="grid g2">
        <div className="card">
          <h3>
            {"Dans ton champ "}
            <span className="badge b-ok">{"Toi"}</span>
          </h3>
          <ul>
            <li>{"Repérage de la latéralité et de ses croisements."}</li>
            <li>
              {
                "Écran de mobilité et de stabilité, tests de terrain : relever une tendance, pas l'expliquer médicalement."
              }
            </li>
            <li>
              {
                "Traduire une limitation en tendance de geste documentée, pour que l'entraîneur adapte ses attentes."
              }
            </li>
            <li>
              {
                "Regard, routine, focus attentionnel, discours interne : habiletés attentionnelles et mentales."
              }
            </li>
            <li>
              {
                "Travail complémentaire (mobilité, stabilité, gainage) hors séance technique."
              }
            </li>
            <li>{"Dépistage d'alerte : reconnaître un signe à orienter."}</li>
          </ul>
        </div>
        <div className="card">
          <h3>
            {"Hors de ton champ "}
            <span className="badge b-warn">{"À orienter"}</span>
          </h3>
          <ul>
            <li>
              {"Corriger la technique du geste : métier de l'entraîneur."}
            </li>
            <li>{"Tout diagnostic médical, visuel ou neurologique."}</li>
            <li>
              {
                "Mesures au goniomètre, dyskinésie de l'omoplate, force des rotateurs, rétraction musculaire : kinésithérapeute."
              }
            </li>
            <li>
              {
                "Prescription de dispositif correcteur visuel : orthoptiste ou ophtalmologue."
              }
            </li>
            <li>
              {
                "Suivi d'une commotion (King-Devick = repère, jamais diagnostic)."
              }
            </li>
            <li>{"Toute douleur déclenchée pendant un test."}</li>
          </ul>
        </div>
      </div>
      <div className="box">
        <div className="t">{"La ligne pratique"}</div>
        {
          "Tu mesures, tu relies au geste, tu entraînes l'attention et tu orientes. L'entraîneur corrige la technique avec cette information en plus."
        }
      </div>
    </section>
  );
}

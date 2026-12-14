export function PagePPosture() {
  return (
    <section className="mod view" hidden data-page="posture" id="p-posture">
      <h2>
        <span className="n"></span>
        {"Tendance posturale : aérien ou terrien "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Lecture pratique de terrain (profil terrien/aérien, Toulza), pas un test validé par des études contrôlées. "
        }
        <span className="badge b-vio">{"À tester"}</span>
        {
          " Elle sert à éviter d'imposer une technique pensée pour le profil opposé."
        }
      </p>
      <div className="card">
        <h3>{"Test du lever de chaise"}</h3>
        <p>
          {
            "Assis, genoux à 90°, mains sur les cuisses. Se lever naturellement, sans les mains. Observer où passe la tête par rapport à la ligne des pieds."
          }
        </p>
        <div className="grid g2" style={{ marginTop: "8px" }}>
          <div className="box">
            {
              "La tête part en avant de la ligne des pieds, buste incliné : tendance "
            }
            <b>{"aérien"}</b>
            {"."}
          </div>
          <div className="box">
            {
              "La tête reste au-dessus ou en arrière, buste peu incliné : tendance "
            }
            <b>{"terrien"}</b>
            {"."}
          </div>
        </div>
        <select
          data-save=""
          id="tend-ae"
          style={{ width: "100%", marginTop: "10px" }}
        >
          <option value="">{"?"}</option>
          <option value="aerien">{"Aérien"}</option>
          <option value="terrien">{"Terrien"}</option>
          <option value="mixte">{"Non tranché / mixte"}</option>
        </select>
      </div>
      <div className="adj" data-only="golf">
        <h3>{"Traduction au golf"}</h3>
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th style={{ width: "16%" }}></th>
                <th>{"Terrien"}</th>
                <th>{"Aérien"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <b>{"Appui"}</b>
                </td>
                <td>{"Poids plutôt sur les talons, stance plus large"}</td>
                <td>{"Poids sur l'avant du pied, stance resserrée"}</td>
              </tr>
              <tr>
                <td>
                  <b>{"Rotation"}</b>
                </td>
                <td>{"Dissociation haut/bas du corps"}</td>
                <td>{"Rotation plus associée"}</td>
              </tr>
              <tr>
                <td>
                  <b>{"Chemin de club"}</b>
                </td>
                <td>{"Pivot plus haut, extension vers le haut à l'impact"}</td>
                <td>{"Pivot plus bas, mouvement enchaîné"}</td>
              </tr>
              <tr>
                <td>
                  <b>{"Putting"}</b>
                </td>
                <td>{"Stance large et ancrée"}</td>
                <td>{"Stance resserrée et mobile"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="box">
        {
          "Le principe utile : éviter un correctif qui va contre la tendance naturelle de l'athlète ; il installe souvent une compensation ou une gêne ailleurs. La traduction dans les autres sports reste à construire avec l'entraîneur."
        }
      </div>
    </section>
  );
}

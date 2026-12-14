export function AccessExpired() {
  return (
    <section className="card" data-react-portal="access-expired">
      <h1>Accès à vérifier</h1>
      <p>
        La période de validité de cet accès est terminée. Tes brouillons restent
        conservés sur cet appareil.
      </p>
      <p>
        Reconnecte-toi pour vérifier un éventuel renouvellement, ou contacte ton
        accompagnant.
      </p>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          location.reload();
        }}
      >
        Vérifier mon accès
      </button>
    </section>
  );
}

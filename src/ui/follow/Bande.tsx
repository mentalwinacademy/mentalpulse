/* Bande de régularité des 28 derniers jours — composant partagé (5.12.175).
   Utilisé par AthleteFollow.tsx (athlètes suivis) et QuestionnaireCatalogue.tsx (onglet Suivi du dossier). */

const BANDE_COLOR: Record<string, string> = { f: "#2e7d32", m: "#d9a441", n: "#d5d9de", x: "transparent" };
const BANDE_NAME: Record<string, string> = { f: "fait", m: "prévu, pas fait", n: "rien d'attendu", x: "avant l'envoi" };
export function Bande({ band, text }: { band: string; text: string }) {
  return (
    <div role="img" aria-label={"28 derniers jours : " + text} style={{ margin: "2px 0 8px", display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>
      <span style={{ display: "inline-flex", gap: 2 }}>
        {band.split("").map((c, i) => (
          <span key={i} title={BANDE_NAME[c]} style={{ width: 8, height: 14, borderRadius: 2, background: BANDE_COLOR[c], border: c === "x" ? "1px dashed #d5d9de" : "none" }} />
        ))}
      </span>
      <span className="tm-mut" style={{ fontSize: ".85rem", marginLeft: 6 }}>{text}</span>
    </div>
  );
}

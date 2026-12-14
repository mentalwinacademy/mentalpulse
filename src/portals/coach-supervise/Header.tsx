export interface CoachHeaderProps {
  name: string;
  offer: "super" | "coachsport" | "athlete";
  full: boolean;
  expires?: number | null;
  photo?: string;
  parent?: boolean;
  cabinet?: boolean;
  nav?: boolean;
}
export function CoachHeader({ name, offer, full, expires, photo, parent, cabinet, nav }: CoachHeaderProps) {
  const title =
    parent
      ? "Mon espace parent"
      : cabinet
      ? "Mon espace"
      : offer === "athlete"
      ? "My Mental Training"
      : offer === "coachsport"
        ? "Parcours coach sportif"
        : "Outils d'accompagnement";
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
  const round = {
    borderRadius: "50%",
    flex: "none",
    objectFit: "cover" as const,
  };
  return (
    <header
      className={"sup-head no-print" + (cabinet ? " sup-head-plain" : "") + (nav ? " sup-head-nav" : "")}
      data-react-portal={offer === "athlete" ? "client" : "coach-supervise"}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 12, flex: "none" }}>
        {photo ? (
          <img src={photo} alt="" width={64} height={64} style={round} />
        ) : initials ? (
          <span
            aria-hidden="true"
            style={{
              ...round,
              width: 48,
              height: 48,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--accent, #1f3a5f)",
              color: "#fff",
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            {initials}
          </span>
        ) : (
          null
        )}
        <img className="sup-logo" src="/logo-mental-win.png" alt="Mental Win Academy" width={62} height={40} />
        </span>
        <div>
          <b>{title}</b>
          <span className="sup-sub">
            {name} · {full ? "accès complet" : "fiches vierges"}
            {expires
              ? ` · valable jusqu’au ${new Date(expires).toLocaleDateString("fr-FR")}`
              : ""}
          </span>
        </div>
      </div>
      {nav ? null : (
        <a className="sec" href="#/tests">
          Accueil
        </a>
      )}
    </header>
  );
}

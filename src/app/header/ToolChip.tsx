export function ToolChip({
  kind,
  elapsed,
}: {
  kind: "search" | "breathing" | "session";
  elapsed?: string;
}) {
  if (elapsed) return <>Reprendre la séance · {elapsed}</>;
  return (
    <>
      <svg
        className="chip-i"
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth={kind === "search" ? 2.2 : 2}
        strokeLinecap="round"
        aria-hidden="true"
      >
        {kind === "search" ? (
          <>
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </>
        ) : kind === "breathing" ? (
          <path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7" />
        ) : (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </>
        )}
      </svg>
      <span className="chip-t">
        {kind === "search"
          ? "Rechercher"
          : kind === "breathing"
            ? "Respirer"
            : "Séance"}
      </span>
    </>
  );
}
export function BackToList() {
  return (
    <button type="button" className="sec">
      ‹ Retour à la liste
    </button>
  );
}

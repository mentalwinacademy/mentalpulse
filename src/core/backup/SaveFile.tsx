import { useState } from "react";
export function SaveFile({
  name,
  share,
  download,
  cancel,
}: {
  name: string;
  share: () => Promise<{ error: string; retry: boolean } | null>;
  download: () => void;
  cancel: () => void;
}) {
  const [result, setResult] = useState<{
    error: string;
    retry: boolean;
  } | null>(null);
  const [busy, setBusy] = useState(false);
  const style = {
    display: "block",
    width: "100%",
    margin: "8px 0 0",
    padding: 12,
    borderRadius: 10,
    border: "1px solid #5b6b80",
    font: "inherit",
    background: "transparent",
    color: "#fff",
  };
  return (
    <>
      <p style={{ margin: "0 0 4px" }}>
        <b>Fichier prêt</b>
        <br />
        <span style={{ opacity: 0.8, wordBreak: "break-all" }}>{name}</span>
      </p>
      <p
        className="sv-err"
        role="status"
        style={{ margin: "6px 0 0", color: "#ffb870" }}
      >
        {result?.error}
      </p>
      <button
        type="button"
        disabled={busy || !!(result && !result.retry)}
        style={{
          ...style,
          background: "#ffb870",
          color: "#1b1b1b",
          borderColor: "#ffb870",
          fontWeight: 600,
        }}
        onClick={async () => {
          setBusy(true);
          try {
            setResult(await share());
          } finally {
            setBusy(false);
          }
        }}
      >
        {result?.retry
          ? "Réessayer en texte"
          : "Choisir où enregistrer (Drive, Fichiers…)"}
      </button>
      <button type="button" disabled={busy} style={style} onClick={download}>
        Télécharger directement
      </button>
      <button type="button" disabled={busy} style={style} onClick={cancel}>
        Annuler
      </button>
    </>
  );
}

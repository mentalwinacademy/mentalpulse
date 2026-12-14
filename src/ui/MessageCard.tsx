export function MessageCard({
  title,
  message,
  status,
}: {
  title?: string;
  message: string;
  status?: boolean;
}) {
  return (
    <div className="card">
      {title && <h2>{title}</h2>}
      <p role={status ? "status" : undefined}>{message}</p>
    </div>
  );
}

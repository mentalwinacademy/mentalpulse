interface SearchSession {
  who: string;
  date: string;
  state: string;
  sentAt: string;
  sport: string;
}
export function matchesCatalogue(
  test: { title: string; description: string; sessions: SearchSession[] },
  query: string,
  sports: readonly { id: string; label: string }[],
): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [
    test.title,
    test.description,
    ...test.sessions.flatMap((row) => [
      row.who,
      row.date,
      row.state,
      row.sentAt,
      sports.find((sport) => sport.id === row.sport)?.label || "",
    ]),
  ]
    .join(" ")
    .toLowerCase()
    .includes(needle);
}

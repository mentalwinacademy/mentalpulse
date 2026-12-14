export interface PersonSummary {
  id: string;
  name: string;
  sport: string;
  role?: string;
  enfant?: string;
  photo?: string;
  empty?: boolean;
  date?: string;
  updated?: number;
  tests?: number;
  seances?: number;
}
export type PersonKind = "ath" | "cab" | "coach" | "parent" | "all";
export function initials(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") || "?"
  );
}
export function safePhoto(photo: string | undefined): string | undefined {
  return photo &&
    photo.length <= 200000 &&
    /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(photo)
    ? photo
    : undefined;
}

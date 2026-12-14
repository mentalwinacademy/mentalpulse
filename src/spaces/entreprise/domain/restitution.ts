import type { Mission, Session, Unit } from "./types";
export interface Review {
  n?: number | null;
  temp?: number | null;
  themes?: string[];
  ok?: string;
  adj?: string;
  inc?: string;
  exit?: boolean;
  rec?: string;
}
export function filled(value: unknown) {
  return value !== null && value !== undefined && String(value).trim() !== "";
}
export function validCount(value: unknown) {
  return (
    filled(value) &&
    Number.isFinite(Number(value)) &&
    Number.isInteger(Number(value)) &&
    Number(value) >= 0
  );
}
export function reviewErrors(review: Review): Record<string, string> {
  const errors: Record<string, string> = {};
  if (filled(review.n) && !validCount(review.n))
    errors.n =
      "Saisis un nombre entier de participants, supérieur ou égal à 0.";
  if (
    filled(review.temp) &&
    (!Number.isFinite(Number(review.temp)) ||
      Number(review.temp) < 0 ||
      Number(review.temp) > 10)
  )
    errors.temp = "Saisis une ambiance entre 0 et 10.";
  return errors;
}
export function individual(unit: Unit) {
  return unit.kind === "entretien" && unit.per === 1;
}
export function shareSession(mission: Mission, unit: Unit, state: Session) {
  const review = state.bilan || {},
    errors = reviewErrors(review);
  let reason = "";
  if (individual(unit))
    reason =
      "Entretien individuel : détails conservés dans l’espace praticien, exclus du partage collectif.";
  else if (Object.keys(errors).length)
    reason =
      "Données chiffrées à corriger : les détails de cette séance sont exclus du partage.";
  else if (
    /^sm-/.test(mission.parc) &&
    (!validCount(review.n) || Number(review.n) < 6)
  )
    reason =
      "Détails non restitués : au moins 6 participants présents confirmés sont nécessaires pour préserver l’anonymat.";
  return { u: unit, s: state, b: review, errors, reason, allowed: !reason };
}

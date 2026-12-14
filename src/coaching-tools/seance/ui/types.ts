import type { ChangeEvent } from "react";
export type FieldEvent = ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
>;
export interface Document {
  title: string;
  key: string;
  name: string;
  when: string;
  actions?: { id: string; label: string }[];
}
export interface Task {
  id: string;
  x: string;
  done?: boolean;
}
export interface Session {
  id: string;
  date: string;
  start: string;
  status: string;
  n?: number | string;
  dur?: number;
  in?: number;
  out?: number;
  tags?: string[];
  marks?: { k: string; x: string; t: number }[];
  tasks?: Task[];
  audio?: { sec?: number; size?: number; rec?: boolean };
  audioConsent?: boolean;
  d?: string;
  a?: string;
  p?: string;
  next?: string;
  cr?: string;
  prepa?: string;
  plaud?: string;
  retiens?: string;
  decide?: string;
  rdv?: string;
  purged?: string;
}
export interface SessionState {
  view: string;
  name: string;
  kind: string;
  hasPerson: boolean;
  dossierId: string;
  session: Session | null;
  date: string;
  duration: number;
  label: string;
  back: string;
  keep: number;
  alert: number;
  timer: string;
  timerWarning: string;
  recording: boolean;
  audioTimer: string;
  saveStatus: string;
  audioStatus: string;
  message: string;
  aiStatus: string;
  aiBusy: boolean;
  ai: { d: string; a: string; p: string } | null;
  aiNames: string;
  kinds: Record<string, [string, number]>;
  emotions: string[];
  tags: string[];
  question: string | null;
  open: { did: string; name: string; id: string; time: string } | null;
  last: {
    session: Session;
    date: string;
    duration: number;
    document: Document | null;
  } | null;
  preparation: {
    text: string;
    updated: string;
    editing: boolean;
    document: Document | null;
  };
  avant?: { date: string; txt: string }[];
  proto?: {
    title: string;
    step: string;
    sessions: number;
    min: number;
    objective: string;
    between: string;
  }[];
  pending: { id: string; session: string; text: string; date: string }[];
  tests: { title: string; date: string; url: string }[];
  plan: string[];
  questions: string[];
  guide?: { id: string; title: string; qs: string[]; note: string }[];
  documents: { preparation: Document | null; report: Document | null };
  history: {
    session: Session;
    date: string;
    time: string;
    duration: number;
    label: string;
  }[];
  onInput: (e: FieldEvent) => void;
}

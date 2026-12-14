import type { Review } from "./restitution";
export interface Step {
  t: string;
  min: number;
  k: string;
  dire: string;
  faire: string[];
  tips: string[];
  pj?: string[];
}
export interface Unit {
  id: string;
  t: string;
  obj: string;
  dur: number;
  prep: string[];
  mat: string[];
  steps: Step[];
  kind?: string;
  per?: number;
}
export interface Programme {
  id: string;
  t: string;
  pub: string;
  desc: string;
  units: Unit[];
}
export interface Session {
  status: "todo" | "live" | "done";
  pausedAt?: string;
  start?: string;
  stepStart?: string;
  end?: string;
  date?: string;
  i?: number;
  steps?: number[];
  prep?: Record<string, boolean>;
  pjt?: Record<string, string>;
  notes?: Record<string, string>;
  bilan?: Review;
}
export interface Mission {
  id: string;
  org: string;
  group?: string;
  parc: string;
  date: string;
  n: number | null;
  created: string;
  st: Record<string, Session>;
  planning?: Record<string, { date: string; time?: string; place?: string }>;
}
export type Category = readonly [string, string, readonly string[]];
export interface MissionState {
  runs: Mission[];
  programmes: Programme[];
  categories: Category[];
  query: string;
  filter: string;
}

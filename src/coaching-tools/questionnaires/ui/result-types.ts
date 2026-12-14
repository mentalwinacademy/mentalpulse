import type { PairedResultModel } from "./PairedResult";
import type { RunState, Answer } from "./QuestionnaireRun";
export interface Score {
  id: string;
  label: string;
  short?: string;
  code?: string;
  norm: number | null;
  level?: string;
  inverted?: boolean;
  raw?: number | null;
  rawLabel?: string;
  effLabel?: string;
}
export interface WrittenAnswer extends Score {
  prompt: string;
  text: string;
  sectionId: string;
  hasText?: boolean;
  unscored?: boolean;
}
export interface CoachNotes {
  observations: string;
  strengths: string;
  weaknesses: string;
  plan: string[];
}
export interface ResultState {
  paired?: PairedResultModel | null;
  testId: string;
  sessionId: string;
  title: string;
  date: string;
  sport: string;
  practitioner: string;
  personal: boolean;
  self: boolean;
  textOnly: boolean;
  noGlobal: boolean;
  scoreNote?: string;
  entry: {
    empty: boolean;
    complete: boolean;
    missing: unknown[];
    thermo: boolean;
  };
  completion: { done: number; total: number };
  alerts: { text: string; tone: string }[];
  insights: { text: string; tone: string }[];
  sessionQuestions: { code: string; label: string; q: string }[];
  missing: { code: string; msg: string }[];
  units: Score[];
  radar: Score[];
  neutral?: boolean;
  strengths: Score[];
  weaknesses: Score[];
  mids: Score[];
  hideVerdict: boolean;
  noRank: boolean;
  generic: boolean;
  dimensions: boolean;
  sections: {
    id: string;
    title: string;
    mean: number | null;
    few?: boolean;
    level: string;
    items: WrittenAnswer[];
  }[];
  items: WrittenAnswer[];
  writtenSections: { id: string; title: string }[];
  categories: { title: string; mean: number; level: string }[];
  globalMean: number | null;
  thermo: number | null;
  thermometerMax?: number;
  thresholds: { strong: number; weak: number };
  evolution: {
    date: string;
    globalDelta: number | null;
    items: {
      id: string;
      prev: number;
      cur: number;
      delta: number | null;
      sure: boolean;
    }[];
  } | null;
  card: {
    value: number;
    max: number;
    unit: string;
    label: string;
    tone: string;
    note?: string;
    rows: {
      lo: number;
      hi: number;
      label: string;
      tone: string;
      cur: boolean;
    }[];
  } | null;
  bicycle?: RunState["bicycle"];
  answers: Record<string, Answer>;
  guide: { lire?: string; signaux?: string; suivi?: string } | null;
  hasReport: boolean;
  hasRecit?: boolean;
  back: string;
  tab: string;
  tabs: [string, string][];
  modeMd?: string;
  hasMode?: boolean;
  notes: CoachNotes;
  autoMd: string;
  aiBlank: boolean;
  hasDraft: boolean;
  aiAvailable: boolean;
  provider: string;
  otherProvider: string;
  ai: { text: string; at: string; provider: string } | null;
  aiStatus: string;
  coachStatus: string;
  aiBusy: boolean;
  coachBusy: boolean;
  rawNotes: string;
  preview: CoachNotes | null;
  comparison: { text: string; provider: string } | null;
  onAction: (id: string) => void;
  onTab: (tab: string) => void;
  onUpdate: (section: string, key: string, value: string) => void;
}

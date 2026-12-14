export type FieldValue = string | number | boolean;
export type Fields = Record<string, FieldValue | undefined>;
export interface Offer {
  id: string;
  t: string;
  f: string;
  p: number;
  u: string;
  pers: [number, number] | null;
}
export interface Reference {
  version: number;
  date: string;
  issued: string;
  title: string;
  format: string;
  amount: number;
  unitPrice: number;
  reconstructed?: boolean;
}
export interface Invoice {
  k: number;
  n?: string;
  date: string;
  due: string;
  paid?: string;
  amt: number;
  offer?: Reference;
}
export interface Prospect {
  id: string;
  org?: string;
  contact?: string;
  st: string;
  off: string;
  q?: number | "";
  rem?: number | "";
  opt?: number;
  rdv?: string;
  relance?: string;
  prop?: string;
  sign?: string;
  notes?: string;
  preuve?: string;
  quoteVersion?: number;
  quoteDate?: string;
  accepted?: Reference;
  offerEditing?: boolean;
  offerHistory?: Reference[];
  messageFields?: Record<string, string>;
  fact?: Invoice[];
}
export interface Amount {
  o: Offer;
  q: number;
  rem: number;
  net: number | null;
  tot: number;
  diag: number;
  valid: boolean;
  errors: Record<string, string>;
}
export interface Proof extends Fields {
  id: string;
  prog?: string;
  secteur?: string;
  format?: string;
}
export interface ProofView {
  data: Proof;
  format: string;
  ready: boolean;
  missing: string[];
  label: string;
  text: string;
}
export interface Mission {
  id: string;
  org: string;
  group?: string;
  title: string;
  date: string;
  n?: number;
}
export type Update = (
  section: string,
  key: string,
  value: FieldValue,
  index?: number,
) => void;
export interface CommercialState {
  view: string;
  today: string;
  saveState: string;
  pane: string;
  client: Prospect;
  amount: Amount;
  offers: Offer[];
  statuses: [string, string][];
  checklist: [string, string][];
  pro: Fields;
  clients: { data: Prospect; amount: Amount }[];
  due: string[];
  unpaid: number;
  late: string[];
  linked: Mission[];
  canCreate: boolean;
  proofs: ProofView[];
  proof: ProofView;
  proofFields: [string, string][];
  messages: {
    key: string;
    label: string;
    text: string;
    status: string;
    valid: boolean;
  }[];
  installments: [number, number, number] | null;
  installmentLabels: string[];
  paymentEdit: number | null;
  paymentDate: string;
  dateEdit: number | null;
  dateDraft: { date: string; due: string };
  dateError: string;
  conversionError: string;
  conversion: {
    mode: string;
    groups: { group: string; n: number | string; date: string }[];
  };
  conversionCount: number;
  missing: string[];
  clauses: string[];
  invoice: Invoice | null;
  grid: Fields;
  tariff: Fields;
  programmes: { id: string; t: string }[];
  estimate: { L: [string, number][]; tot: number };
  comparisons: { n: number; net: number }[];
  onUpdate: Update;
}

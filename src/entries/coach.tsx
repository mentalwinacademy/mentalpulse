import { Catalogue } from "../portals/coach-supervise/Catalogue";
import type { CatalogueProps } from "../portals/coach-supervise/Catalogue";
import { AccessExpired } from "../portals/coach-supervise/AccessExpired";
export { supervisedAllowed as allowed } from "../core/access/supervised";
import { Consent } from "../portals/coach-supervise/Consent";
import type { ConsentProps } from "../portals/coach-supervise/Consent";
import { createRenderer } from "../ui/roots";
import { CoachHeader } from "../portals/coach-supervise/Header";
import type { CoachHeaderProps } from "../portals/coach-supervise/Header";

const renderer = createRenderer();
export const release = renderer.release;
export function header(host: Element, props: CoachHeaderProps) {
  renderer.mount(host, <CoachHeader {...props} />);
}

export function consent(host: Element, props: ConsentProps) {
  renderer.mount(host, <Consent {...props} />);
}

export function expired(host: Element) {
  renderer.mount(host, <AccessExpired />);
}

export function catalogue(host: Element, props: CatalogueProps) {
  renderer.mount(host, <Catalogue {...props} />);
}

import { QuestionnaireRun } from "../coaching-tools/questionnaires/ui/QuestionnaireRun";
import type { ComponentProps } from "react";
export function questionnaireRun(
  host: Element,
  props: ComponentProps<typeof QuestionnaireRun>,
) {
  renderer.mount(host, <QuestionnaireRun {...props} />);
}
import {
  CoachingPlan,
  CoachTools,
  ProblemForm,
} from "../portals/coach-supervise/CoachingPlan";
export function coachingPlan(
  host: Element,
  props: ComponentProps<typeof CoachingPlan>,
) {
  renderer.mount(host, <CoachingPlan {...props} />);
}
export function problemForm(
  host: Element,
  props: ComponentProps<typeof ProblemForm>,
) {
  renderer.mount(host, <ProblemForm {...props} />);
}
export function coachTools(
  host: Element,
  props: ComponentProps<typeof CoachTools>,
) {
  renderer.mount(host, <CoachTools {...props} />);
}

import { QuestionnaireResult } from "../coaching-tools/questionnaires/ui/QuestionnaireResult";
export function questionnaireResult(
  host: Element,
  props: ComponentProps<typeof QuestionnaireResult>,
) {
  renderer.mount(host, <QuestionnaireResult {...props} />);
}

import {
  ExerciseLibrary,
  QuestionnaireReport,
} from "../coaching-tools/questionnaires/ui/ExerciseLibrary";
export function exerciseLibrary(
  host: Element,
  props: ComponentProps<typeof ExerciseLibrary>,
) {
  renderer.mount(host, <ExerciseLibrary {...props} />);
}
export function questionnaireReport(
  host: Element,
  props: ComponentProps<typeof QuestionnaireReport>,
) {
  renderer.mount(host, <QuestionnaireReport {...props} />);
}
import { CoachLanding } from "../portals/coach-supervise/CoachLanding";
export function coachLanding(
  host: Element,
  props: ComponentProps<typeof CoachLanding>,
) {
  renderer.mount(host, <CoachLanding {...props} />);
}
import {
  CoachShell,
  DeliveryStatus,
} from "../portals/coach-supervise/CoachShell";
import { CoachResultTools } from "../portals/coach-supervise/CoachResultTools";
export function coachShell(
  host: Element,
  props: ComponentProps<typeof CoachShell>,
) {
  renderer.mount(host, <CoachShell {...props} />);
}
export function deliveryStatus(
  host: Element,
  props: ComponentProps<typeof DeliveryStatus>,
) {
  renderer.mount(host, <DeliveryStatus {...props} />);
}
export function coachResultTools(
  host: Element,
  props: ComponentProps<typeof CoachResultTools>,
) {
  renderer.mount(host, <CoachResultTools {...props} />);
}

import { SaveFile } from "../core/backup/SaveFile";
export function saveFile(
  host: Element,
  props: ComponentProps<typeof SaveFile>,
) {
  renderer.mount(host, <SaveFile {...props} />);
}

import {
  CreateQuestionnaireLink,
  ShareQuestionnaireLink,
} from "../core/messaging/ui/QuestionnaireLinks";
export function createLink(
  host: Element,
  props: ComponentProps<typeof CreateQuestionnaireLink>,
) {
  renderer.mount(host, <CreateQuestionnaireLink {...props} />);
}
export function shareLink(
  host: Element,
  props: ComponentProps<typeof ShareQuestionnaireLink>,
) {
  renderer.mount(host, <ShareQuestionnaireLink {...props} />);
}

import { AthleteFollow } from "../ui/follow/AthleteFollow";
export function athleteFollow(
  host: Element,
  props: ComponentProps<typeof AthleteFollow>,
) {
  renderer.mount(host, <AthleteFollow {...props} />);
}

import { createRenderer } from "../ui/roots";
import { Welcome, Receipt } from "../portals/client/Welcome";
import type { WelcomeProps, ReceiptActions } from "../portals/client/Welcome";

const renderer = createRenderer();
export const release = renderer.release;
export function welcome(host: Element, props: WelcomeProps) {
  renderer.mount(host, <Welcome {...props} />);
}
export function receipt(
  host: Element,
  title: string,
  text: string,
  actions: ReceiptActions = {},
) {
  renderer.mount(host, <Receipt title={title} text={text} {...actions} />);
  host.querySelector("h1")?.focus();
}

import { QuestionnaireRun } from "../coaching-tools/questionnaires/ui/QuestionnaireRun";
import type { ComponentProps } from "react";
export function questionnaireRun(
  host: Element,
  props: ComponentProps<typeof QuestionnaireRun>,
) {
  renderer.mount(host, <QuestionnaireRun {...props} />);
}

import { AnonymousQuestionnaire } from "../portals/client/AnonymousQuestionnaire";
export function anonymousQuestionnaire(
  host: Element,
  props: ComponentProps<typeof AnonymousQuestionnaire>,
) {
  renderer.mount(host, <AnonymousQuestionnaire {...props} />);
}

import { MessageCard } from "../ui/MessageCard";
export function messageCard(
  host: Element,
  props: ComponentProps<typeof MessageCard>,
) {
  renderer.mount(host, <MessageCard {...props} />);
}

import { SaveFile } from "../core/backup/SaveFile";
export function saveFile(
  host: Element,
  props: ComponentProps<typeof SaveFile>,
) {
  renderer.mount(host, <SaveFile {...props} />);
}

export { storageState } from "../core/storage/LocalSaveStatus";
import { Followup } from "../spaces/entreprise/restitution/Followup";
import { Measures } from "../spaces/entreprise/mesures/Measures";
import { HeaderTitle, SpaceSelector } from "../app/header/HeaderContext";
import { SessionReview } from "../spaces/entreprise/restitution/SessionReview";
import { Report } from "../spaces/entreprise/restitution/Report";
import { MissionOverview } from "../spaces/entreprise/missions/MissionOverview";
import { createRenderer } from "../ui/roots";
import {
  LiveSession,
  Projection,
} from "../spaces/entreprise/animation/LiveSession";
import { CoachingTools } from "../portals/praticien/CoachingTools";
import { MissionList } from "../spaces/entreprise/missions/MissionList";
import { NewMission } from "../spaces/entreprise/preparation/NewMission";
import {
  Planning,
  EditMission,
  Preparation,
} from "../spaces/entreprise/preparation/MissionForms";
import { PeopleList } from "../ui/PeopleList";
import type { ComponentProps } from "react";
import type { NewMissionDraft } from "../spaces/entreprise/preparation/NewMission";
import type { MissionState } from "../spaces/entreprise/domain/types";
import type { Space } from "../core/access/policy";
export { can, spaceForPerson } from "../core/access/policy";
export { startEnterprise } from "../spaces/entreprise/legacy/controller.js";

const { mount, release } = createRenderer();
export { release };
export function live(host: Element, props: ComponentProps<typeof LiveSession>) {
  mount(host, <LiveSession {...props} />);
}
export function projection(
  host: Element,
  props: ComponentProps<typeof Projection>,
) {
  mount(host, <Projection {...props} />);
}
export function missions(
  host: Element,
  state: MissionState,
  remember: (query: string, filter: string) => void,
) {
  mount(host, <MissionList state={state} remember={remember} />);
}
export function newMission(
  host: Element,
  state: MissionState,
  draft: NewMissionDraft,
  today: string,
  remember: (draft: NewMissionDraft) => void,
) {
  mount(
    host,
    <NewMission
      programmes={state.programmes}
      categories={state.categories}
      draft={draft}
      today={today}
      remember={remember}
    />,
  );
}
export function coachingTools(
  host: Element,
  space: Space,
  onOpen: (action: string) => void,
) {
  mount(host, <CoachingTools space={space} onOpen={onOpen} />);
}
export function planning(
  host: Element,
  props: ComponentProps<typeof Planning>,
) {
  mount(host, <Planning {...props} />);
}
export function editMission(
  host: Element,
  props: ComponentProps<typeof EditMission>,
) {
  mount(host, <EditMission {...props} />);
}
export function preparation(
  host: Element,
  props: ComponentProps<typeof Preparation>,
) {
  mount(host, <Preparation {...props} />);
}
export function people(
  host: Element,
  props: ComponentProps<typeof PeopleList>,
) {
  mount(host, <PeopleList {...props} />);
}

export function missionOverview(
  host: Element,
  props: ComponentProps<typeof MissionOverview>,
) {
  mount(host, <MissionOverview {...props} />);
}

export { spaceByRoute, spaces } from "../spaces/registry";

export function sessionReview(
  host: Element,
  props: ComponentProps<typeof SessionReview>,
) {
  mount(host, <SessionReview {...props} />);
}
export function report(host: Element, props: ComponentProps<typeof Report>) {
  mount(host, <Report {...props} />);
}

export function headerTitle(host: Element, title: string, subtitle: string) {
  mount(host, <HeaderTitle title={title} subtitle={subtitle} />);
}
export function spaceSelector(
  host: Element,
  props: ComponentProps<typeof SpaceSelector>,
) {
  mount(host, <SpaceSelector {...props} />);
}

export function measures(
  host: Element,
  props: ComponentProps<typeof Measures>,
) {
  mount(host, <Measures {...props} />);
}

export function followup(
  host: Element,
  props: ComponentProps<typeof Followup>,
) {
  mount(host, <Followup {...props} />);
}

import { Commercial } from "../spaces/entreprise/commercial/Commercial";
export function commercial(
  host: Element,
  props: ComponentProps<typeof Commercial>,
) {
  mount(host, <Commercial {...props} />);
}

import {
  Resources,
  PrintableSheet,
  ConflictQuestionnaire,
  Analysis,
} from "../spaces/entreprise/Resources";
export function resources(
  host: Element,
  props: ComponentProps<typeof Resources>,
) {
  mount(host, <Resources {...props} />);
}
export function printableSheet(
  host: Element,
  props: ComponentProps<typeof PrintableSheet>,
) {
  mount(host, <PrintableSheet {...props} />);
}
export function conflictQuestionnaire(
  host: Element,
  props: ComponentProps<typeof ConflictQuestionnaire>,
) {
  mount(host, <ConflictQuestionnaire {...props} />);
}
export function enterpriseAnalysis(
  host: Element,
  props: ComponentProps<typeof Analysis>,
) {
  mount(host, <Analysis {...props} />);
}
import { EnterpriseShell } from "../spaces/entreprise/EnterpriseShell";
export function enterpriseShell(
  host: Element,
  props: ComponentProps<typeof EnterpriseShell>,
) {
  mount(host, <EnterpriseShell {...props} />);
}

import { QuestionnaireRun } from "../coaching-tools/questionnaires/ui/QuestionnaireRun";
export function questionnaireRun(
  host: Element,
  props: ComponentProps<typeof QuestionnaireRun>,
) {
  mount(host, <QuestionnaireRun {...props} />);
}

import { AnonymousQuestionnaire } from "../portals/client/AnonymousQuestionnaire";
export function anonymousQuestionnaire(
  host: Element,
  props: ComponentProps<typeof AnonymousQuestionnaire>,
) {
  mount(host, <AnonymousQuestionnaire {...props} />);
}

import { QuestionnaireResult } from "../coaching-tools/questionnaires/ui/QuestionnaireResult";
export function questionnaireResult(
  host: Element,
  props: ComponentProps<typeof QuestionnaireResult>,
) {
  mount(host, <QuestionnaireResult {...props} />);
}

import {
  ExerciseLibrary,
  QuestionnaireReport,
} from "../coaching-tools/questionnaires/ui/ExerciseLibrary";
export function exerciseLibrary(
  host: Element,
  props: ComponentProps<typeof ExerciseLibrary>,
) {
  mount(host, <ExerciseLibrary {...props} />);
}
export function questionnaireReport(
  host: Element,
  props: ComponentProps<typeof QuestionnaireReport>,
) {
  mount(host, <QuestionnaireReport {...props} />);
}
import { QuestionnaireCatalogue } from "../portals/praticien/QuestionnaireCatalogue";
export function questionnaireCatalogue(
  host: Element,
  props: ComponentProps<typeof QuestionnaireCatalogue>,
) {
  mount(host, <QuestionnaireCatalogue {...props} />);
}
import {
  SupervisedRecord,
  QuestionnaireRecord,
  TeamResults,
} from "../portals/praticien/Records";
export function supervisedRecord(
  host: Element,
  props: ComponentProps<typeof SupervisedRecord>,
) {
  mount(host, <SupervisedRecord {...props} />);
}
import { AthleteFollow } from "../ui/follow/AthleteFollow";
import { AccessFollow } from "../portals/administration/AccessManagement";
export function accessFollow(
  host: Element,
  props: ComponentProps<typeof AccessFollow>,
) {
  mount(host, <AccessFollow {...props} />);
}
export function athleteFollow(
  host: Element,
  props: ComponentProps<typeof AthleteFollow>,
) {
  mount(host, <AthleteFollow {...props} />);
}
export function questionnaireRecord(
  host: Element,
  props: ComponentProps<typeof QuestionnaireRecord>,
) {
  mount(host, <QuestionnaireRecord {...props} />);
}
export function teamResults(
  host: Element,
  props: ComponentProps<typeof TeamResults>,
) {
  mount(host, <TeamResults {...props} />);
}
import { Breathing } from "../coaching-tools/respiration/ui/Breathing";
export function breathing(
  host: Element,
  props: ComponentProps<typeof Breathing>,
) {
  mount(host, <Breathing {...props} />);
}
import {
  StimulationPanel,
  StimulationStage,
} from "../coaching-tools/emdr/ui/Stimulation";
export function stimulationStage(host: Element) {
  mount(host, <StimulationStage />);
}
export function stimulationPanel(
  host: Element,
  props: ComponentProps<typeof StimulationPanel>,
) {
  mount(host, <StimulationPanel {...props} />);
}
import { ImageryPanel } from "../coaching-tools/imagerie/ui/Imagery";
export function imageryPanel(
  host: Element,
  props: ComponentProps<typeof ImageryPanel>,
) {
  mount(host, <ImageryPanel {...props} />);
}
import {
  SessionCentre,
  SessionDocument,
} from "../coaching-tools/seance/ui/SessionCentre";
export function sessionCentre(
  host: Element,
  props: ComponentProps<typeof SessionCentre>,
) {
  mount(host, <SessionCentre {...props} />);
}
export function sessionDocument(
  host: Element,
  props: ComponentProps<typeof SessionDocument>,
) {
  mount(host, <SessionDocument {...props} />);
}
import {
  Rail,
  Tabs,
  Breadcrumb,
  HomeInbox,
  Followups,
  SearchResults,
  SearchDialog,
  BackupBanner,
} from "../portals/praticien/Navigation";
export function rail(host: Element, props: ComponentProps<typeof Rail>) {
  mount(host, <Rail {...props} />);
}
export function tabs(host: Element, props: ComponentProps<typeof Tabs>) {
  mount(host, <Tabs {...props} />);
}
export function breadcrumb(
  host: Element,
  props: ComponentProps<typeof Breadcrumb>,
) {
  mount(host, <Breadcrumb {...props} />);
}
export function homeInbox(
  host: Element,
  props: ComponentProps<typeof HomeInbox>,
) {
  mount(host, <HomeInbox {...props} />);
}
export function followups(
  host: Element,
  props: ComponentProps<typeof Followups>,
) {
  mount(host, <Followups {...props} />);
}
export function searchResults(
  host: Element,
  props: ComponentProps<typeof SearchResults>,
) {
  mount(host, <SearchResults {...props} />);
}
export function searchDialog(host: Element) {
  mount(host, <SearchDialog />);
}
export function backupBanner(
  host: Element,
  props: ComponentProps<typeof BackupBanner>,
) {
  mount(host, <BackupBanner {...props} />);
}
import { AccessManagement } from "../portals/administration/AccessManagement";
export function accessManagement(
  host: Element,
  props: ComponentProps<typeof AccessManagement>,
) {
  mount(host, <AccessManagement {...props} />);
}

import {
  ProfileSummary,
  ProfileFollowup,
  ProfileArchives,
  MentalProfile,
  ProfileNotes,
  TerrainHistory,
} from "../spaces/athletes/ui/Profile";
export function profileSummary(
  host: Element,
  props: ComponentProps<typeof ProfileSummary>,
) {
  mount(host, <ProfileSummary {...props} />);
}
export function profileFollowup(
  host: Element,
  props: ComponentProps<typeof ProfileFollowup>,
) {
  mount(host, <ProfileFollowup {...props} />);
}
export function profileArchives(
  host: Element,
  props: ComponentProps<typeof ProfileArchives>,
) {
  mount(host, <ProfileArchives {...props} />);
}
export function mentalProfile(
  host: Element,
  props: ComponentProps<typeof MentalProfile>,
) {
  mount(host, <MentalProfile {...props} />);
}
export function profileNotes(
  host: Element,
  props: ComponentProps<typeof ProfileNotes>,
) {
  mount(host, <ProfileNotes {...props} />);
}
export function terrainHistory(
  host: Element,
  props: ComponentProps<typeof TerrainHistory>,
) {
  mount(host, <TerrainHistory {...props} />);
}
import { TerrainForm } from "../spaces/athletes/ui/TerrainForm";
export function terrainForm(
  host: Element,
  props: ComponentProps<typeof TerrainForm>,
) {
  mount(host, <TerrainForm {...props} />);
}
import {
  CreateQuestionnaireLink,
  ShareQuestionnaireLink,
} from "../core/messaging/ui/QuestionnaireLinks";
export function createQuestionnaireLink(
  host: Element,
  props: ComponentProps<typeof CreateQuestionnaireLink>,
) {
  mount(host, <CreateQuestionnaireLink {...props} />);
}
export function shareQuestionnaireLink(
  host: Element,
  props: ComponentProps<typeof ShareQuestionnaireLink>,
) {
  mount(host, <ShareQuestionnaireLink {...props} />);
}

import {
  LockPrompt,
  FinishDialog,
  LockSettings,
  UsageSettings,
  AISettings,
  AIConsent,
  AIVideo,
  AIReport,
  AIComparison,
  RestoreCopies,
} from "../portals/praticien/settings/Settings";
export function finishDialog(host: Element, _props: Record<string, never>) {
  mount(host, <FinishDialog />);
}
export function lockPrompt(host: Element, _props: Record<string, never>) {
  mount(host, <LockPrompt />);
}
export function lockSettings(
  host: Element,
  props: ComponentProps<typeof LockSettings>,
) {
  mount(host, <LockSettings {...props} />);
}
export function usageSettings(
  host: Element,
  props: ComponentProps<typeof UsageSettings>,
) {
  mount(host, <UsageSettings {...props} />);
}
export function aISettings(
  host: Element,
  props: ComponentProps<typeof AISettings>,
) {
  mount(host, <AISettings {...props} />);
}
export function aIConsent(host: Element, _props: Record<string, never>) {
  mount(host, <AIConsent />);
}
export function aIVideo(host: Element, _props: Record<string, never>) {
  mount(host, <AIVideo />);
}
export function aIReport(host: Element, _props: Record<string, never>) {
  mount(host, <AIReport />);
}
export function aIComparison(
  host: Element,
  props: ComponentProps<typeof AIComparison>,
) {
  mount(host, <AIComparison {...props} />);
}
export function restoreCopies(
  host: Element,
  props: ComponentProps<typeof RestoreCopies>,
) {
  mount(host, <RestoreCopies {...props} />);
}

import { MessageCard } from "../ui/MessageCard";
export function messageCard(
  host: Element,
  props: ComponentProps<typeof MessageCard>,
) {
  mount(host, <MessageCard {...props} />);
}

import {
  SportsOptions,
  EyeTrials,
  Handedness,
  PhysicalScreen,
  PhysicalTests,
  FeelQuestions,
  EnduranceBlocks,
  PhysicalExercises,
  WeeklyTracking,
  AssessmentPlan,
  FilterButtons,
} from "../spaces/athletes/ui/AssessmentFields";
export function sportsOptions(
  host: Element,
  props: ComponentProps<typeof SportsOptions>,
) {
  mount(host, <SportsOptions {...props} />);
}
export function eyeTrials(
  host: Element,
  props: ComponentProps<typeof EyeTrials>,
) {
  mount(host, <EyeTrials {...props} />);
}
export function handedness(
  host: Element,
  props: ComponentProps<typeof Handedness>,
) {
  mount(host, <Handedness {...props} />);
}
export function physicalScreen(
  host: Element,
  props: ComponentProps<typeof PhysicalScreen>,
) {
  mount(host, <PhysicalScreen {...props} />);
}
export function physicalTests(
  host: Element,
  props: ComponentProps<typeof PhysicalTests>,
) {
  mount(host, <PhysicalTests {...props} />);
}
export function feelQuestions(
  host: Element,
  props: ComponentProps<typeof FeelQuestions>,
) {
  mount(host, <FeelQuestions {...props} />);
}
export function enduranceBlocks(host: Element) {
  mount(host, <EnduranceBlocks />);
}
export function physicalExercises(
  host: Element,
  props: ComponentProps<typeof PhysicalExercises>,
) {
  mount(host, <PhysicalExercises {...props} />);
}
export function weeklyTracking(host: Element) {
  mount(host, <WeeklyTracking />);
}
export function assessmentPlan(
  host: Element,
  props: ComponentProps<typeof AssessmentPlan>,
) {
  mount(host, <AssessmentPlan {...props} />);
}
export function filterButtons(
  host: Element,
  props: ComponentProps<typeof FilterButtons>,
) {
  mount(host, <FilterButtons {...props} />);
}

import {
  AssessmentProgress,
  SessionHistory,
  NoticeIndex,
} from "../portals/praticien/Dashboard";
export function assessmentProgress(
  host: Element,
  props: ComponentProps<typeof AssessmentProgress>,
) {
  mount(host, <AssessmentProgress {...props} />);
}
export function sessionHistory(
  host: Element,
  props: ComponentProps<typeof SessionHistory>,
) {
  mount(host, <SessionHistory {...props} />);
}
export function noticeIndex(
  host: Element,
  props: ComponentProps<typeof NoticeIndex>,
) {
  mount(host, <NoticeIndex {...props} />);
}

import {
  ReadingContent,
  ReadingBoxes,
  GolfSynthesis,
} from "../spaces/athletes/ui/AssessmentReadings";
export function readingContent(
  host: Element,
  props: ComponentProps<typeof ReadingContent>,
) {
  mount(host, <ReadingContent {...props} />);
}
export function readingBoxes(
  host: Element,
  props: ComponentProps<typeof ReadingBoxes>,
) {
  mount(host, <ReadingBoxes {...props} />);
}
export function golfSynthesis(
  host: Element,
  props: ComponentProps<typeof GolfSynthesis>,
) {
  mount(host, <GolfSynthesis {...props} />);
}

import {
  GolfRadar,
  GolfReadings,
  GolfCrosscheck,
} from "../spaces/athletes/ui/GolfRadar";
export function golfRadar(
  host: Element,
  props: ComponentProps<typeof GolfRadar> & { revision: number },
) {
  mount(host, <GolfRadar key={props.revision} {...props} />);
}
export function golfReadings(
  host: Element,
  props: ComponentProps<typeof GolfReadings>,
) {
  mount(host, <GolfReadings {...props} />);
}
export function golfCrosscheck(
  host: Element,
  props: ComponentProps<typeof GolfCrosscheck>,
) {
  mount(host, <GolfCrosscheck {...props} />);
}

import {
  BackupConfirmation,
  BackupPassphrase,
  StorageFailure,
  ConcurrentEdit,
} from "../core/backup/Dialogs";
export function backupConfirmation(
  host: Element,
  props: ComponentProps<typeof BackupConfirmation>,
) {
  mount(host, <BackupConfirmation {...props} />);
}
export function backupPassphrase(
  host: Element,
  props: ComponentProps<typeof BackupPassphrase>,
) {
  mount(host, <BackupPassphrase {...props} />);
}
export function storageFailure(host: Element) {
  mount(host, <StorageFailure />);
}
export function concurrentEdit(host: Element) {
  mount(host, <ConcurrentEdit />);
}

import { AutomaticBackup } from "../core/backup/AutomaticBackup";
export function automaticBackup(
  host: Element,
  props: ComponentProps<typeof AutomaticBackup>,
) {
  mount(host, <AutomaticBackup {...props} />);
}

import { ToolChip, BackToList } from "../app/header/ToolChip";
export function toolChip(
  host: Element,
  props: ComponentProps<typeof ToolChip>,
) {
  mount(host, <ToolChip {...props} />);
}
export function backToList(host: Element) {
  mount(host, <BackToList />);
}
import { SaveFile } from "../core/backup/SaveFile";
export function saveFile(
  host: Element,
  props: ComponentProps<typeof SaveFile>,
) {
  mount(host, <SaveFile {...props} />);
}

import { AssessmentDocument } from "../core/documents/AssessmentDocument";
export function assessmentDocument(
  host: Element,
  props: ComponentProps<typeof AssessmentDocument>,
) {
  mount(host, <AssessmentDocument {...props} />);
}

import { PractitionerShell } from "../app/layout/PractitionerShell";
export function mountApplication(host: Element) {
  mount(host, <PractitionerShell />);
}

import { SegmentedChoice } from '../ui/SegmentedChoice';
export function segmentedChoice(host:Element,props:ComponentProps<typeof SegmentedChoice>){mount(host,<SegmentedChoice {...props}/>)}

import { ReportReadiness } from "../ui/ReportReadiness";
export function reportReadiness(host:Element,props:ComponentProps<typeof ReportReadiness>){mount(host,<ReportReadiness {...props}/>)}

import test from "node:test";
import assert from "node:assert/strict";
import {
  can,
  spaceForPerson,
  practitionerContext,
} from "../src/core/access/policy";
import type { AccessContext, Capability } from "../src/core/access/policy";
import { toolsFor } from "../src/coaching-tools/catalogue";
import {
  elapsed,
  missionStatus,
  validDate,
  visibleMissions,
} from "../src/spaces/entreprise/domain/missions";
import type { Mission, Programme } from "../src/spaces/entreprise/domain/types";
import { createContent } from "../src/spaces/entreprise/data/programmes.js";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const capabilities: Capability[] = [
  "access.manage",
  "tools.catalog.edit",
  "tools.use",
  "questionnaires.answer",
  "results.readShared",
  "records.readPrivate",
  "enterprise.manage",
  "backup.export",
  "returns.send",
];
test("les portails externes refusent les droits privés même ajoutés à leur contexte", () => {
  for (const portal of [
    "client",
    "coach-supervise",
    "administration",
  ] as const) {
    const context: AccessContext = {
      portal,
      scope: "a",
      active: true,
      capabilities,
    };
    for (const action of [
      "records.readPrivate",
      "enterprise.manage",
      "backup.export",
    ] as const)
      assert.equal(
        can(context, action, { scope: "a" }),
        false,
        `${portal}:${action}`,
      );
  }
});
test("permissions : périmètre, état, expiration et partage explicite", () => {
  const context: AccessContext = {
    portal: "client",
    scope: "a",
    active: true,
    capabilities,
    expiresAt: 2000,
    allowedTools: ["checkup"],
    level: "complet",
  };
  assert.equal(
    can(
      context,
      "questionnaires.answer",
      { scope: "a", toolId: "checkup" },
      1000,
    ),
    true,
  );
  for (const resource of [
    { scope: "b", toolId: "checkup" },
    { scope: "a", toolId: "stress" },
  ])
    assert.equal(can(context, "questionnaires.answer", resource, 1000), false);
  assert.equal(
    can(context, "questionnaires.answer", { scope: "a" }, 2000),
    false,
  );
  assert.equal(
    can(
      { ...context, active: false },
      "questionnaires.answer",
      { scope: "a" },
      1000,
    ),
    false,
  );
  assert.equal(
    can(
      { ...context, level: "fiche" },
      "questionnaires.answer",
      { scope: "a" },
      1000,
    ),
    false,
  );
  assert.equal(can(context, "results.readShared", { scope: "a" }, 1000), false);
  assert.equal(
    can(context, "results.readShared", { scope: "a", shared: true }, 1000),
    true,
  );
  assert.equal(can(context, "access.manage", { scope: "a" }, 1000), false);
});
test("le catalogue suit espace, capacités et attribution", () => {
  assert.ok(
    toolsFor(practitionerContext, "cabinet").some((tool) => tool.id === "emdr"),
  );
  assert.ok(
    !toolsFor(practitionerContext, "athletes").some(
      (tool) => tool.id === "emdr",
    ),
  );
  const client: AccessContext = {
    portal: "client",
    scope: "a",
    active: true,
    capabilities: ["tools.use"],
    allowedTools: ["respiration"],
  };
  assert.deepEqual(
    toolsFor(client, "athletes").map((tool) => tool.id),
    ["respiration"],
  );
  assert.equal(spaceForPerson("cabinet"), "cabinet");
  assert.equal(spaceForPerson("coach"), "supervision");
  assert.equal(spaceForPerson("basket", "parent"), "athletes");
});
test("données des programmes et fiches inchangées après extraction", () => {
  const expected = JSON.parse(
    readFileSync("tools/fixtures/enterprise-content-2.63.json", "utf8"),
  ) as Record<string, string>;
  for (const [key, value] of Object.entries(createContent())) {
    assert.equal(
      createHash("sha256").update(JSON.stringify(value)).digest("hex"),
      expected[key],
      key,
    );
  }
});
test("recherche et état des missions sans mutation des données", () => {
  const programmes = createContent().PARC as Programme[];
  const programme = programmes[0]!;
  const mission: Mission = {
    id: "m1",
    parc: programme.id,
    org: "Société Démo",
    created: "2026-10-23",
    date: "2026-11-04",
    n: 8,
    st: {},
  };
  const initial = JSON.stringify(mission);
  assert.equal(
    visibleMissions([mission], programmes, "societe demo", "todo").length,
    1,
  );
  assert.equal(
    visibleMissions([mission], programmes, "04/11/2026", "todo").length,
    1,
  );
  assert.equal(
    visibleMissions([mission], programmes, "absent", "all").length,
    0,
  );
  assert.equal(missionStatus(mission, programme), "todo");
  assert.equal(JSON.stringify(mission), initial);
  mission.st[programme.units[0]!.id] = {
    status: "live",
    pausedAt: "2026-10-23T10:00:00Z",
  };
  assert.equal(missionStatus(mission, programme), "paused");
});
test("dates et minuteries : pause et reprise sans dérive", () => {
  assert.equal(validDate("2026-02-29"), false);
  assert.equal(validDate("2028-02-29"), true);
  assert.equal(validDate("2026-13-01"), false);
  const state = {
    status: "live" as const,
    start: "2026-10-23T10:00:00Z",
    stepStart: "2026-10-23T10:01:00Z",
    pausedAt: "2026-10-23T10:02:00Z",
    i: 0,
    steps: [20],
  };
  assert.equal(elapsed(state, Date.parse("2026-10-23T16:00:00Z")), 80);
  assert.equal(
    elapsed(
      { ...state, pausedAt: undefined },
      Date.parse("2026-10-23T10:03:00Z"),
    ),
    140,
  );
});

import {
  writeJSON,
  recipientKey,
  coachKey,
} from "../src/core/storage/json";
import { enterpriseRepository } from "../src/spaces/entreprise/storage/missions";
import { timeLabel } from "../src/spaces/entreprise/domain/missions";
test("stockage : corruption/quota explicites et namespaces sans mélange", () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (k: string) => values.get(k) ?? null,
    setItem: (k: string, v: string) => {
      values.set(k, v);
    },
    removeItem: (k: string) => {
      values.delete(k);
    },
  };
  const repo = enterpriseRepository(storage);
  assert.deepEqual(repo.read(), {
    ok: true,
    exists: false,
    value: { runs: [] },
  });
  storage.setItem("adnwin_ent", JSON.stringify({ crm: [{ id: "c1" }] }));
  assert.deepEqual(repo.read(), {
    ok: true,
    exists: true,
    value: { runs: [], crm: [{ id: "c1" }] },
  });
  storage.setItem("adnwin_ent", "{invalid");
  assert.equal(repo.read().ok, false);
  assert.equal(storage.getItem("adnwin_ent"), "{invalid");
  assert.equal(
    writeJSON(
      {
        ...storage,
        setItem() {
          throw new Error("quota");
        },
      },
      "x",
      { a: 1 },
    ).ok,
    false,
  );
  assert.notEqual(recipientKey("a".repeat(24)), recipientKey("b".repeat(24)));
  assert.notEqual(
    coachKey("adnwin_sup_store", "a".repeat(64)),
    coachKey("adnwin_sup_store", "b".repeat(64)),
  );
  assert.throws(() => coachKey("adnwin_db_v2", "a".repeat(64)));
  assert.throws(() => recipientKey(""));
  assert.equal(timeLabel(-61), "-1:01");
  assert.equal(timeLabel(61), "1:01");
});

import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
test("graphe des entrées : les portails externes ne dépendent pas des espaces praticien", () => {
  function walk(file: string, seen = new Set<string>()): Set<string> {
    file = resolve(file);
    if (seen.has(file)) return seen;
    seen.add(file);
    for (const match of readFileSync(file, "utf8").matchAll(
      /(?:from\s*|import\s*)['"]([^'"]+)['"]/g,
    )) {
      const name = match[1]!;
      if (!name.startsWith(".")) continue;
      const base = resolve(dirname(file), name),
        child = [base, base + ".ts", base + ".tsx", base + ".js"].find(
          existsSync,
        );
      assert.ok(child, `import ${name} résolu depuis ${file}`);
      walk(child, seen);
    }
    return seen;
  }
  for (const portal of ["client", "coach", "administration"]) {
    const files = walk(`src/entries/${portal}.tsx`);
    assert.ok(
      [...files].every(
        (file) =>
          !file.includes("/spaces/") &&
          !file.includes("/portals/praticien/") &&
          !file.includes("/core/people"),
      ),
    );
    for (const file of files)
      assert.doesNotMatch(
        readFileSync(file, "utf8"),
        /adnwin_db_v2|adnwin_ent|ADNIDB\.get/,
      );
  }
});

import { shareSession } from "../src/spaces/entreprise/domain/restitution";
test("restitution : le contenu individuel et les groupes trop petits restent privés", () => {
  const programme = (createContent().PARC as Programme[]).find(
    (row) => row.id === "sm-manager",
  )!;
  const mission: Mission = {
    id: "groupe",
    org: "Démo",
    parc: programme.id,
    date: "2026-10-23",
    created: "2026-10-23",
    n: 8,
    st: {},
  };
  const unit = programme.units[0]!;
  assert.equal(
    shareSession(mission, unit, { status: "done", bilan: { n: 5, temp: 7 } })
      .allowed,
    false,
  );
  assert.equal(
    shareSession(mission, unit, { status: "done", bilan: { n: 6, temp: 7 } })
      .allowed,
    true,
  );
  assert.equal(
    shareSession(mission, unit, { status: "done", bilan: { n: 6, temp: 11 } })
      .allowed,
    false,
  );
  assert.equal(
    shareSession(mission, unit, { status: "done", bilan: { n: 6.5, temp: 7 } })
      .allowed,
    false,
  );
  assert.equal(
    shareSession(
      mission,
      { ...unit, kind: "entretien", per: 1 },
      { status: "done", bilan: { n: 8, temp: 7 } },
    ).allowed,
    false,
  );
});

import { supervisedAllowed } from "../src/core/access/supervised";
test("contexte coach accompagné : liste attribuée, scope absent et expiration", () => {
  const grant = {
    scope: "a".repeat(64),
    niveau: "complet" as const,
    offre: "super" as const,
    tests: ["checkup"],
  };
  assert.equal(supervisedAllowed(grant, "checkup"), true);
  assert.equal(supervisedAllowed(grant, "stress"), false);
  assert.equal(supervisedAllowed({ ...grant, scope: "" }, "checkup"), false);
  assert.equal(
    supervisedAllowed({ ...grant, exp: Date.now() - 1 }, "checkup"),
    false,
  );
  assert.equal(
    supervisedAllowed({ ...grant, niveau: "fiche" }, "checkup"),
    true,
  );
});

import { matchesCatalogue } from "../src/portals/coach-supervise/catalogue-filter";
test("recherche coach accompagnée : sport, repère et état des passations restent accessibles", () => {
  const row = {
    title: "Check-up",
    description: "État du moment",
    sessions: [
      {
        who: "AB",
        date: "23/10/2026",
        state: "À retransmettre",
        sentAt: "",
        sport: "basket",
      },
    ],
  };
  for (const query of ["check", "AB", "23/10", "retransmettre", "Basket-ball"])
    assert.equal(
      matchesCatalogue(row, query, [{ id: "basket", label: "Basket-ball" }]),
      true,
      query,
    );
  assert.equal(matchesCatalogue(row, "absent", []), false);
});

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { QuestionnaireAlert } from "../src/coaching-tools/questionnaires/ui/QuestionnaireResult";
test("alertes React : détail praticien, orientation personnelle et texte échappé", () => {
  const alerts = [{ tone: "warn", text: "Alerte privée <script>nom</script>" }];
  const privateHTML = renderToStaticMarkup(
    createElement(QuestionnaireAlert, { s: { alerts, self: false } }),
  );
  assert.match(privateHTML, /role="alert"/);
  assert.match(privateHTML, /Alerte privée/);
  assert.ok(!privateHTML.includes("<script>"));
  const personalHTML = renderToStaticMarkup(
    createElement(QuestionnaireAlert, { s: { alerts, self: true } }),
  );
  assert.match(personalHTML, /3114/);
  assert.ok(!personalHTML.includes("Alerte privée"));
  assert.equal(
    renderToStaticMarkup(
      createElement(QuestionnaireAlert, { s: { alerts: [], self: true } }),
    ),
    "",
  );
});

// Exclusive empty states: no data is different from filters returning no matches.
import { MissionList } from "../src/spaces/entreprise/missions/MissionList";
import type { MissionState } from "../src/spaces/entreprise/domain/types";
const tabletProgramme: Programme = { id: "demo", t: "Atelier", pub: "Équipe", desc: "Fictif", units: [{ id: "unit", t: "Séance", obj: "Préparer", dur: 60, prep: [], mat: [], steps: [] }] };
const tabletMission: Mission = { id: "mission", org: "Démo", parc: "demo", date: "2026-10-24", n: 8, created: "2026-10-24", st: {} };
const missionHtml = (patch: Partial<MissionState>) => renderToStaticMarkup(createElement(MissionList, { state: { runs: [], programmes: [tabletProgramme], categories: [], query: "", filter: "all", ...patch }, remember() {} }));
test("premier accompagnement : état vide sans faux résultat de filtre", () => {
  const html = missionHtml({});
  assert.match(html, /Créer mon premier accompagnement/);
  assert.doesNotMatch(html, /en-mission-query|en-mission-filter/);
  assert.doesNotMatch(html, /Aucune mission ne correspond|Tous les accompagnements sont terminés/);
});
test("liste de missions : recherche vide et filtre vide distincts du premier atelier", () => {
  for (const patch of [{ query: "inconnu" }, { filter: "live" }]) {
    const html = missionHtml({ runs: [tabletMission], ...patch });
    assert.match(html, /Aucune mission ne correspond/);
    assert.doesNotMatch(html, /Aucun accompagnement en cours|Tous les accompagnements sont terminés/);
  }
});
test("missions terminées : archives accessibles, aucune invitation trompeuse au premier atelier", () => {
  const html = missionHtml({ runs: [{ ...tabletMission, st: { unit: { status: "done" } } }] });
  assert.match(html, /Tous les accompagnements sont terminés/);
  assert.match(html, /Accompagnements terminés/);
  assert.doesNotMatch(html, /premier atelier|Aucune mission ne correspond/);
});
test("mission active : aucune formulation d’état vide", () => {
  const html = missionHtml({ runs: [tabletMission] });
  assert.match(html, /Préparer la suite/);
  assert.doesNotMatch(html, /Aucun accompagnement en cours|Aucune mission ne correspond|Tous les accompagnements sont terminés/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { onRequest } from "../functions/api/sup/[op].js";

function harness(extraEnv: Record<string, string> = {}) {
  const values = new Map<string, string>();
  const BOX = {
    async get(key: string, type?: string) {
      const value = values.get(key);
      return value == null ? null : type === "json" ? JSON.parse(value) : value;
    },
    async put(key: string, value: string) {
      values.set(key, value);
    },
    async delete(key: string) {
      values.delete(key);
    },
    async list({ prefix, limit = 1000 }: { prefix: string; limit?: number }) {
      return {
        keys: [...values.keys()]
          .filter((key) => key.startsWith(prefix))
          .slice(0, limit)
          .map((name) => ({ name })),
        list_complete: true,
      };
    },
  };
  let sequence = 0;
  async function call(
    op: string,
    body: unknown,
    admin = "",
    origin = "https://app.test",
  ) {
    const request = new Request("https://app.test/api/sup/" + op, {
      method: "POST",
      headers: {
        Origin: origin,
        "Content-Type": "application/json",
        "X-Admin": admin,
        "CF-Connecting-IP": "test-" + Math.random() + "-" + sequence++,
      },
      body: JSON.stringify(body),
    });
    const response = await onRequest({
      request,
      params: { op },
      env: { BOX, SUP_ADMIN: "test-secret-only", ...extraEnv },
    });
    return {
      status: response.status,
      body: (await response.json()) as Record<string, any>,
      headers: response.headers,
    };
  }
  return { values, call };
}
test("API réelle : administration refusée sans preuve, liste sans données de pratique", async () => {
  const { call } = harness();
  for (const action of [
    "list",
    "create",
    "set",
    "del",
    "inbox",
    "rdel",
    "renew",
    "pay",
  ])
    assert.equal(
      (
        await call(
          "admin",
          { act: action, role: "administration", k: "a".repeat(64) },
          "incorrect",
        )
      ).status,
      401,
    );
  assert.equal(
    (
      await call(
        "admin",
        { act: "list" },
        "test-secret-only",
        "https://other.test",
      )
    ).status,
    403,
  );
  const list = await call("admin", { act: "list" }, "test-secret-only");
  assert.equal(list.status, 200);
  assert.deepEqual(list.body.items, []);
  assert.ok(list.body.catalogue.length > 0);
  assert.deepEqual(
    list.body.catalogue.find((item: any) => item.id === "checkup").offres,
    ["super", "athlete"],
  );
  assert.ok(
    list.body.catalogue.filter(
      (item: any) =>
        item.id.startsWith("outil") && item.offres.includes("coachsport"),
    ).length === 26,
  );
  for (const id of ["conflit", "mitemps", "confiancegroupe", "motivation", "avantmatch", "reunionparents", "parentconteste"])
    assert.deepEqual(
      list.body.catalogue.find((item: any) => item.id === "outil" + id)?.offres,
      ["coachsport"],
    );
  for (const id of [
    "routine",
    "recentrage",
    "debrief",
    "entretien",
    "ancre",
    "sialors",
    "blesse",
    "colere",
    "statut",
    "communication",
    "echangeparents",
  ])
    assert.deepEqual(
      list.body.catalogue.find((item: any) => item.id === "outil" + id)?.offres,
      ["coachsport", "super"],
    );
  assert.ok(
    list.body.catalogue
      .filter((item: any) => item.offres.includes("athlete"))
      .every(
        (item: any) =>
          !item.id.startsWith("coach") && !item.id.startsWith("outil"),
      ),
  );
  assert.ok(
    list.body.catalogue.every(
      (item: object) =>
        Object.keys(item).sort().join(",") === "id,offres,title",
    ),
  );
  assert.equal(list.headers.get("Cache-Control"), "no-store");
});
test("API réelle : création, catalogue attribué, fiche, expiration, suspension et révocation", async () => {
  const { call, values } = harness();
  const made = await call(
    "admin",
    {
      act: "create",
      nom: "Coach Démo",
      mail: "demo@example.test",
      niveau: "complet",
      offre: "super",
      tests: ["checkup"],
      jours: 30,
    },
    "test-secret-only",
  );
  assert.equal(made.status, 201);
  const { code, k } = made.body;
  assert.equal(k, createHash("sha256").update(code).digest("hex"));
  assert.ok(![...values.values()].join("").includes(code));
  let app = await call("app", { c: code });
  assert.equal(app.status, 200);
  assert.deepEqual(app.body.tests, ["checkup"]);
  assert.match(app.body.js, /test-checkup\.js/);
  assert.doesNotMatch(
    app.body.js,
    /\/\* test-stress\.js|adnwin_db_v2|startEnterprise|SUP_ADMIN/,
  );
  await call("admin", { act: "set", k, niveau: "fiche" }, "test-secret-only");
  app = await call("app", { c: code });
  assert.equal(app.body.niveau, "fiche");
  assert.doesNotMatch(app.body.js, /var TM_GUIDES=\{\};|var TM_EXO_DEF=\{\};/);
  await call("admin", { act: "set", k, actif: false }, "test-secret-only");
  for (const op of ["app", "open", "dep", "cgu"])
    assert.equal((await call(op, { c: code })).body.e, "suspendu");
  const record = JSON.parse(values.get("sup:a:" + k)!);
  record.actif = true;
  record.exp = Date.now() - 1;
  values.set("sup:a:" + k, JSON.stringify(record));
  assert.equal((await call("app", { c: code })).body.e, "expire");
  record.exp = null;
  values.set("sup:a:" + k, JSON.stringify(record));
  await call("admin", { act: "del", k }, "test-secret-only");
  assert.equal((await call("app", { c: code })).status, 403);
});
test("API réelle : deux accès ne peuvent lire ou supprimer les retours chiffrés de l’autre", async () => {
  const { call, values } = harness();
  const create = async (nom: string) =>
    (
      await call(
        "admin",
        { act: "create", nom, mail: "test@example.test", niveau: "complet" },
        "test-secret-only",
      )
    ).body;
  const a = await create("A"),
    b = await create("B");
  const encrypted = { iv: "a".repeat(16), ct: "b".repeat(64) };
  assert.equal(
    (
      await call("dep", {
        c: a.code,
        id: "retour-a",
        d: encrypted,
        k: b.k,
        h: b.k,
      })
    ).status,
    200,
  );
  assert.ok(values.has("sup:r:" + a.k + ":retour-a"));
  assert.ok(!values.has("sup:r:" + b.k + ":retour-a"));
  assert.equal(
    (await call("admin", { act: "inbox", c: b.code }, b.code)).status,
    401,
  );
  assert.equal(
    (
      await call(
        "admin",
        { act: "rdel", h: a.k, id: "retour-a", c: b.code },
        b.code,
      )
    ).status,
    401,
  );
  assert.ok(values.has("sup:r:" + a.k + ":retour-a"));
  for (const act of ["records", "notes", "enterprise"])
    assert.equal((await call(act, { c: b.code })).status, 404);
});
test("API réelle : offre athlète et coach sportif excluent les outils des autres offres", async () => {
  const { call } = harness();
  for (const offre of ["athlete", "coachsport"]) {
    const made = (
      await call(
        "admin",
        {
          act: "create",
          nom: "Démo",
          mail: "test@example.test",
          niveau: "complet",
          offre,
          tests: null,
        },
        "test-secret-only",
      )
    ).body;
    const app = await call("app", { c: made.code });
    assert.match(app.body.js, /\/\* respiration\.js \*\//);
    assert.doesNotMatch(
      app.body.js,
      /\/\* test-cliniques\.js|\/\* test-parents\.js/,
    );
    if (offre === "athlete")
      assert.doesNotMatch(app.body.js, /\/\* test-coachsport-cs/);
    else assert.doesNotMatch(app.body.js, /\/\* test-checkup\.js/);
  }
});

test("API réelle : documents déposés pour un coach accompagné (trame et emplacements)", async () => {
  const { call, values } = harness();
  const S = "test-secret-only";
  const created = await call(
    "admin",
    { act: "create", nom: "Coach Test", mail: "a@b.fr", niveau: "fiche" },
    S,
  );
  assert.equal(created.status, 201);
  const { code, k } = created.body;
  const blob = (n: number) => ({ iv: "A".repeat(16), ct: "B".repeat(n) });
  // refusé sans secret, emplacement inconnu, document trop gros ou mal formé
  assert.equal((await call("admin", { act: "dput", k, s: "trame", m: blob(40), d: blob(100) }, "faux")).status, 401);
  for (const s of ["p00", "p21", "x", "../trame", "trame2"])
    assert.equal((await call("admin", { act: "dput", k, s, m: blob(40), d: blob(100) }, S)).status, 400, s);
  assert.equal((await call("admin", { act: "dput", k, s: "trame", m: blob(40), d: blob(900001) }, S)).status, 400);
  assert.equal((await call("admin", { act: "dput", k, s: "trame", m: { iv: "court", ct: "x" }, d: blob(10) }, S)).status, 400);
  assert.equal((await call("admin", { act: "dput", k, s: "trame", m: blob(40), d: { iv: "A".repeat(16), ct: "pas valide!" } }, S)).status, 400);
  // dépôt de la trame et de deux retours
  const put1 = await call("admin", { act: "dput", k, s: "trame", m: blob(40), d: blob(5000) }, S);
  assert.equal(put1.status, 200);
  await call("admin", { act: "dput", k, s: "p01", m: blob(40), d: blob(300) }, S);
  await call("admin", { act: "dput", k, s: "p20", m: blob(40), d: blob(300) }, S);
  const list = await call("admin", { act: "dlist", k }, S);
  assert.deepEqual(list.body.items.map((x: any) => x.s).sort(), ["p01", "p20", "trame"]);
  // le coach accompagné voit la liste (titres chiffrés, sans les contenus) puis lit un document
  const seen = await call("docs", { c: code });
  assert.equal(seen.status, 200);
  assert.equal(seen.body.items.length, 3);
  assert.ok(seen.body.items.every((x: any) => x.m && !("d" in x)));
  const one = await call("doc", { c: code, s: "trame" });
  assert.equal(one.status, 200);
  assert.equal(one.body.d.ct.length, 5000);
  assert.equal((await call("doc", { c: code, s: "p05" })).status, 404);
  assert.equal((await call("doc", { c: code, s: "zz" })).status, 400);
  assert.equal((await call("docs", { c: "x".repeat(30) })).status, 403);
  // remplacement dans un emplacement : un seul document par emplacement
  await call("admin", { act: "dput", k, s: "p01", m: blob(41), d: blob(777) }, S);
  assert.equal((await call("doc", { c: code, s: "p01" })).body.d.ct.length, 777);
  assert.equal((await call("admin", { act: "dlist", k }, S)).body.items.length, 3);
  // ordre : dmeta ne change que le titre chiffré, pas le contenu
  const dm = await call("admin", { act: "dmeta", k, s: "p01", m: blob(44) }, S);
  assert.equal(dm.status, 200);
  assert.equal((await call("doc", { c: code, s: "p01" })).body.d.ct.length, 777);
  assert.equal((await call("admin", { act: "dmeta", k, s: "p07", m: blob(44) }, S)).status, 404);
  assert.equal((await call("admin", { act: "dmeta", k, s: "p01", m: { iv: "x", ct: "y" } }, S)).status, 400);
  // suspendu : plus de lecture
  await call("admin", { act: "set", k, actif: false }, S);
  assert.equal((await call("docs", { c: code })).status, 403);
  await call("admin", { act: "set", k, actif: true }, S);
  // nouveau lien : les documents suivent
  const renewed = await call("admin", { act: "renew", k }, S);
  assert.equal(renewed.status, 200);
  assert.equal((await call("docs", { c: code })).status, 403);
  const after = await call("docs", { c: renewed.body.code });
  assert.equal(after.body.items.length, 3);
  assert.equal([...values.keys()].filter((x) => x.startsWith("sup:d:" + k)).length, 0);
  // suppression d'un emplacement, puis de l'accès : plus rien ne reste
  const del = await call("admin", { act: "ddel", k: renewed.body.k, s: "p20" }, S);
  assert.equal(del.body.items.length, 2);
  await call("admin", { act: "del", k: renewed.body.k }, S);
  assert.equal([...values.keys()].filter((x) => x.startsWith("sup:d:")).length, 0);
});

test("API réelle : un paiement refusé est signalé au coach accompagné sans couper l'accès", async () => {
  const { call, values } = harness();
  const S = "test-secret-only";
  const created = await call("admin", { act: "create", nom: "Coach Pay", mail: "p@b.fr", niveau: "complet" }, S);
  const { code, k } = created.body;
  assert.equal((await call("open", { c: code })).body.impaye, false);
  const key = "sup:a:" + k;
  const rec = JSON.parse(values.get(key) as string);
  rec.abo = { st: "impayé", sub: "sub_1" };
  values.set(key, JSON.stringify(rec));
  const o = await call("open", { c: code });
  assert.equal(o.body.impaye, true);
  assert.equal(o.body.niveau, "complet");
  rec.abo.st = "actif";
  values.set(key, JSON.stringify(rec));
  assert.equal((await call("open", { c: code })).body.impaye, false);
});

test("API réelle : la respiration guidée n'est servie qu'au niveau complet", async () => {
  const { call } = harness();
  const S = "test-secret-only";
  const made = (
    await call("admin", { act: "create", nom: "Fiche", mail: "f@b.fr", niveau: "fiche" }, S)
  ).body;
  const app = await call("app", { c: made.code });
  assert.equal(app.body.niveau, "fiche");
  assert.doesNotMatch(app.body.js, /\/\* respiration\.js \*\//);
});

test("API réelle : le paiement en libre-service exige Stripe et les conditions acceptées", async () => {
  const { call } = harness();
  const S = "test-secret-only";
  const made = (
    await call("admin", { act: "create", nom: "Libre", mail: "l@b.fr", niveau: "fiche" }, S)
  ).body;
  const o = await call("open", { c: made.code });
  assert.equal(o.body.payable, false);
  const r = await call("pay", { c: made.code });
  assert.equal(r.status, 503);
  assert.equal(r.body.e, "stripe");
  const bad = await call("pay", { c: "x" });
  assert.equal(bad.status, 403);
});

test("API réelle : paiement en libre-service avec Stripe simulé", async () => {
  const { call, values } = harness({ STRIPE_KEY: "sk_test", STRIPE_PRICE: "price_1" });
  const S = "test-secret-only";
  const made = (
    await call("admin", { act: "create", nom: "Libre", mail: "l@b.fr", niveau: "fiche" }, S)
  ).body;
  assert.equal((await call("open", { c: made.code })).body.payable, true);
  assert.equal((await call("pay", { c: made.code })).body.e, "cgu");
  await call("cgu", { c: made.code, v: "v1" });
  const real = globalThis.fetch;
  let sent = "";
  globalThis.fetch = (async (_u: any, init: any) => {
    sent = String(init.body);
    return new Response(JSON.stringify({ url: "https://checkout.stripe.test/s" }), { status: 200 });
  }) as any;
  try {
    const r = await call("pay", { c: made.code });
    assert.equal(r.body.url, "https://checkout.stripe.test/s");
    assert.match(sent, /client_reference_id=[a-f0-9]{64}/);
    const key = [...values.keys()].find((x) => x.startsWith("sup:a:")) as string;
    const rec = JSON.parse(values.get(key) as string);
    rec.abo = { st: "actif", sub: "sub_1" };
    values.set(key, JSON.stringify(rec));
    assert.equal((await call("pay", { c: made.code })).status, 409);
    assert.equal((await call("open", { c: made.code })).body.payable, false);
  } finally {
    globalThis.fetch = real;
  }
});

test("API réelle : la trame de départ ne se transmet qu'une fois, même depuis un autre appareil", async () => {
  const { call } = harness();
  const admin = "test-secret-only";
  const access = (
    await call("admin", { act: "create", nom: "Coach", mail: "test@example.test", niveau: "complet" }, admin)
  ).body;
  const encrypted = { iv: "a".repeat(16), ct: "b".repeat(64) };
  assert.equal((await call("app", { c: access.code })).body.sk, null);
  assert.equal((await call("dep", { c: access.code, id: "squelette", d: encrypted })).status, 200);
  const again = await call("dep", { c: access.code, id: "squelette", d: encrypted });
  assert.equal(again.status, 409);
  assert.equal(again.body.e, "deja");
  assert.ok((await call("app", { c: access.code })).body.sk > 0);
  assert.equal((await call("dep", { c: access.code, id: "pb-1", d: encrypted })).status, 200);
  await call("admin", { act: "set", k: access.k, skReset: true }, admin);
  assert.equal((await call("app", { c: access.code })).body.sk, null);
  assert.equal((await call("dep", { c: access.code, id: "squelette", d: encrypted })).status, 200);
  await call("admin", { act: "set", k: access.k, skReset: true, parc: "ancien" }, admin);
  assert.equal((await call("dep", { c: access.code, id: "squelette", d: encrypted })).status, 200);
  assert.equal((await call("dep", { c: access.code, id: "squelette", d: encrypted })).status, 200);
});

test("API réelle : copie automatique chiffrée du coach (une copie, pas d'écrasement d'une copie plus récente, isolée par accès)", async () => {
  const { call } = harness();
  const admin = "test-secret-only";
  const a = (await call("admin", { act: "create", nom: "Coach A", mail: "a@example.test", niveau: "complet" }, admin)).body;
  const b = (await call("admin", { act: "create", nom: "Coach B", mail: "b@example.test", niveau: "complet" }, admin)).body;
  const d1 = { iv: "a".repeat(16), ct: "b".repeat(64) }, d2 = { iv: "c".repeat(16), ct: "d".repeat(64) };
  assert.equal((await call("sget", { c: a.code })).status, 404);
  const p1 = await call("sput", { c: a.code, base: 0, d: d1 });
  assert.equal(p1.status, 200);
  const g = await call("sget", { c: a.code });
  assert.equal(g.body.at, p1.body.at);
  assert.deepEqual(g.body.d, d1);
  assert.equal((await call("sput", { c: a.code, base: 0, d: d2 })).status, 409);
  const p2 = await call("sput", { c: a.code, base: p1.body.at, d: d2 });
  assert.equal(p2.status, 200);
  assert.ok(p2.body.at > p1.body.at);
  assert.deepEqual((await call("sget", { c: a.code })).body.d, d2);
  assert.equal((await call("sget", { c: b.code })).status, 404);
  assert.equal((await call("sput", { c: a.code, base: p2.body.at, d: { iv: "x", ct: "!!" } })).status, 400);
  const renewed = (await call("admin", { act: "renew", k: a.k }, admin)).body;
  assert.equal((await call("sget", { c: renewed.code })).status, 404);
  assert.equal((await call("sget", { c: a.code })).status, 403);
});

test("API réelle : coffre des clés du praticien (admin seul, un blob, pas d'écrasement d'une version plus récente)", async () => {
  const { call } = harness();
  const admin = "test-secret-only";
  assert.equal((await call("admin", { act: "vget" }, "mauvais")).status, 401);
  assert.equal((await call("admin", { act: "vget" }, admin)).body.none, 1);
  const d1 = { salt: "a".repeat(22), iv: "b".repeat(16), ct: "c".repeat(80) };
  const p1 = await call("admin", { act: "vput", base: 0, d: d1 }, admin);
  assert.equal(p1.status, 200);
  const g = (await call("admin", { act: "vget" }, admin)).body;
  assert.equal(g.at, p1.body.at);
  assert.deepEqual(g.d, d1);
  assert.equal((await call("admin", { act: "vput", base: 0, d: d1 }, admin)).status, 409);
  assert.equal((await call("admin", { act: "vput", base: p1.body.at, d: { salt: "!", iv: "x", ct: "y" } }, admin)).status, 400);
  assert.equal((await call("admin", { act: "vput", base: p1.body.at, d: d1 }, admin)).status, 200);
});
test("API réelle : protocole en autonomie (étapes automatiques, attente du retour, pause sur alerte)", async () => {
  const { call } = harness();
  const S = "test-secret-only";
  const made = await call("admin", { act: "create", nom: "Etudiant Test", mail: "e@x.fr", niveau: "complet", offre: "athlete" }, S);
  assert.equal(made.status, 201);
  const { code, k } = made.body;
  const dep = (tid: string, al?: number) => call("dep", { c: code, id: "t" + tid + Math.random().toString(36).slice(2, 8), tid, al, d: { iv: "AAAAAAAAAAAAAAAA", ct: "abcd" } });
  const pq = { id: "etudiant", titre: "Étudiant", steps: [
    { n: "S1", t: "procrastination", c: ["demarrage"], m: "Bienvenue", d: 0, g: "auto" },
    { n: "S2", t: "organisation", c: [], d: 0, g: "retour" },
    { n: "S3", t: "sommeil", d: 0, g: "auto" },
    { n: "S4", t: "perfectionnisme", d: 3, g: "auto" },
  ] };
  let set = await call("admin", { act: "set", k, pq }, S);
  assert.equal(set.status, 200, JSON.stringify(set.body));
  assert.equal(set.body.item.af.t.id, "procrastination");
  assert.deepEqual(set.body.item.af.c.map((c: any) => c.id), ["demarrage"]);
  let app = await call("open", { c: code });
  assert.equal(app.body.pq.i, 0);
  assert.equal(app.body.af.m, "Bienvenue");
  // dépôt d'un autre test : rien ne bouge
  await dep("checkup");
  app = await call("open", { c: code });
  assert.equal(app.body.pq.i, 0);
  // étape automatique sans délai : passe à S2
  let r = await dep("procrastination");
  assert.equal(r.body.pq.i, 1);
  app = await call("open", { c: code });
  assert.equal(app.body.af.t.id, "organisation");
  // étape « retour » : attend Darius
  r = await dep("organisation");
  assert.equal(r.body.pq.st, "wait");
  app = await call("open", { c: code });
  assert.equal(app.body.pq.i, 1);
  set = await call("admin", { act: "set", k, pqAct: "go" }, S);
  assert.equal(set.body.item.pq.i, 2);
  assert.equal(set.body.item.af.t.id, "sommeil");
  // alerte : pause, rien n'avance
  r = await dep("sommeil", 1);
  assert.equal(r.body.pq.st, "pause");
  assert.equal(r.body.pq.al, 1);
  app = await call("open", { c: code });
  assert.equal(app.body.pq.i, 2);
  set = await call("admin", { act: "set", k, pqAct: "go" }, S);
  assert.equal(set.body.item.pq.i, 3);
  assert.equal(set.body.item.pq.al, 0);
  // délai de 3 jours : l'étape terminée attend
  r = await dep("perfectionnisme");
  assert.equal(r.body.pq.st, "next");
  assert.ok(r.body.pq.next > Date.now());
  // test inconnu refusé
  const bad = await call("admin", { act: "set", k, pq: { steps: [{ t: "inconnu" }] } }, S);
  assert.equal(bad.status, 400);
  // le bundle sert le test de l'étape
  set = await call("admin", { act: "set", k, pq }, S);
  app = await call("app", { c: code });
  assert.match(app.body.js, /test-procrastination\.js/);
  set = await call("admin", { act: "set", k, pqAct: "stop" }, S);
  assert.equal(set.body.item.pq, undefined);
});

test("Espace de suivi préparé depuis le dossier : sans mail, payé hors appli, envoi marqué", async () => {
  const { call } = harness();
  const refus = await call("admin", { act: "create", nom: "Sans Mail", niveau: "complet", offre: "athlete" }, "test-secret-only");
  assert.equal(refus.status, 400);
  const made = await call("admin", { act: "create", nom: "Prépa Athlète", mail: "", niveau: "complet", offre: "athlete", hors: true }, "test-secret-only");
  assert.equal(made.status, 201);
  const { code, k } = made.body;
  let list = await call("admin", { act: "list" }, "test-secret-only");
  let it = list.body.items.find((x: { k: string }) => x.k === k);
  assert.equal(it.hors, true);
  assert.equal(it.mail, "");
  assert.equal(it.exp, null);
  const app = await call("app", { c: code });
  assert.equal(app.status, 200);
  assert.equal(app.body.niveau, "complet");
  const set = await call("admin", { act: "set", k, mail: "a@example.test", envoi: true }, "test-secret-only");
  assert.equal(set.status, 200);
  assert.equal(set.body.item.mail, "a@example.test");
  assert.ok(set.body.item.envoi > 0);
  const nonAth = await call("admin", { act: "create", nom: "Coach", mail: "", niveau: "complet", offre: "super", hors: true }, "test-secret-only");
  assert.equal(nonAth.status, 400);
});

test("Espace parent : code exigé, blocage après 8 essais, réinitialisation, pas de copie, aperçu admin", async () => {
  const { call, values } = harness();
  const made = await call("admin", { act: "create", nom: "Parent Test", mail: "", niveau: "complet", offre: "athlete", hors: true, par: true, s: "basket" }, "test-secret-only");
  assert.equal(made.status, 201);
  const { code, k } = made.body;
  let r = await call("app", { c: code });
  assert.equal(r.status, 403); assert.equal(r.body.e, "pin"); assert.equal(r.body.setup, 1);
  r = await call("pin", { c: code, pin: "12" });
  assert.equal(r.status, 400);
  r = await call("pin", { c: code, pin: "4821" });
  assert.equal(r.status, 200);
  assert.ok(![...values.values()].join("").includes('"4821"'));
  r = await call("pin", { c: code, pin: "1111" });
  assert.equal(r.status, 409);
  r = await call("app", { c: code, pin: "4821" });
  assert.equal(r.status, 200); assert.equal(r.body.par, true); assert.equal(r.body.af.t, null); assert.equal(r.body.af.s, "basket");
  r = await call("sget", { c: code, pin: "4821" });
  assert.equal(r.status, 403);
  r = await call("app", { c: code, pin: "0000", apercu: 1 });
  assert.equal(r.status, 403);
  r = await call("app", { c: code, apercu: 1 }, "test-secret-only");
  assert.equal(r.status, 200);
  for (let i = 0; i < 7; i++) { r = await call("docs", { c: code, pin: "9999" }); assert.equal(r.status, 403); }
  assert.equal(r.body.e, "pinbloque");
  r = await call("app", { c: code, pin: "4821" });
  assert.equal(r.body.e, "pinbloque");
  const list = await call("admin", { act: "list" }, "test-secret-only");
  const it = list.body.items.find((x: { k: string }) => x.k === k);
  assert.equal(it.pin, true); assert.equal(it.pinH, undefined); assert.equal(it.pinS, undefined);
  await call("admin", { act: "set", k, pinReset: true }, "test-secret-only");
  r = await call("app", { c: code, pin: "4821" });
  assert.equal(r.body.setup, 1);
  const set = await call("admin", { act: "set", k, af: { t: { id: "parentvecu" } } }, "test-secret-only");
  assert.equal(set.status, 200);
  assert.deepEqual(set.body.item.tests, ["parentvecu"]);
  const nonPar = await call("admin", { act: "create", nom: "Ath", mail: "", niveau: "complet", offre: "athlete", hors: true }, "test-secret-only");
  r = await call("pin", { c: nonPar.body.code, pin: "1234" });
  assert.equal(r.status, 404);
});

test("Point du jour : réglage gardé, conservé quand on modifie le reste, arrêté par null, rien de lisible côté serveur", async () => {
  const { call } = harness();
  const made = await call("admin", { act: "create", nom: "Point Jour", mail: "", niveau: "complet", offre: "athlete", hors: true }, "test-secret-only");
  const { code, k } = made.body;
  let set = await call("admin", { act: "set", k, af: { t: null, c: [], x: [], pj: { q: ["energie", "sommeil"], f: "j", s: ["sommeil"] } } }, "test-secret-only");
  assert.equal(set.status, 200);
  const at = set.body.item.af.pj.at;
  assert.deepEqual(set.body.item.af.pj.q, ["energie", "sommeil"]); assert.equal(set.body.item.af.pj.f, "j"); assert.ok(at > 0);
  set = await call("admin", { act: "set", k, af: { t: null, c: [{ id: "journal" }], x: [] } }, "test-secret-only");
  assert.equal(set.body.item.af.pj.f, "j");
  set = await call("admin", { act: "set", k, af: { t: null, c: [], x: [], pj: { q: ["energie"], f: "3" } } }, "test-secret-only");
  assert.equal(set.body.item.af.pj.f, "3"); assert.equal(set.body.item.af.pj.at, at);
  const app = await call("app", { c: code });
  assert.equal(app.body.af.pj.f, "3");
  const bad = await call("admin", { act: "set", k, af: { t: null, c: [], x: [], pj: { q: ["Énergie<script>"], f: "j" } } }, "test-secret-only");
  assert.equal(bad.status, 400);
  const many = await call("admin", { act: "set", k, af: { t: null, c: [], x: [], pj: { q: ["a1", "b2", "cc", "dd", "ee", "ff", "gg"], f: "j" } } }, "test-secret-only");
  assert.equal(many.status, 400);
  set = await call("admin", { act: "set", k, af: { t: null, c: [], x: [], pj: null } }, "test-secret-only");
  assert.equal(set.body.item.af.pj, undefined);
});

test("Chiffres d'usage du point du jour d'un coach : nombres seuls, refusés pour un athlète suivi", async () => {
  const { call } = harness();
  const made = await call("admin", { act: "create", nom: "Coach Stat", mail: "c@example.test", niveau: "complet", offre: "super" }, "test-secret-only");
  const { code, k } = made.body;
  let r = await call("stat", { c: code, s: { n: 3, r: 72, o: 2, t: 5 } });
  assert.equal(r.status, 200);
  const list = await call("admin", { act: "list" }, "test-secret-only");
  const it = list.body.items.find((x: { k: string }) => x.k === k);
  assert.equal(it.pjs.n, 3); assert.equal(it.pjs.r, 72); assert.ok(it.pjs.at > 0);
  r = await call("stat", { c: code, s: { n: 3, r: 72, o: 2, t: 5, rep: "AB" } });
  assert.equal(r.status, 200);
  const l2 = await call("admin", { act: "list" }, "test-secret-only");
  assert.equal(l2.body.items.find((x: { k: string }) => x.k === k).pjs.rep, undefined);
  r = await call("stat", { c: code, s: { n: 3, r: 150, o: 2, t: 5 } });
  assert.equal(r.status, 400);
  const ath = await call("admin", { act: "create", nom: "Ath Stat", mail: "", niveau: "complet", offre: "athlete", hors: true }, "test-secret-only");
  r = await call("stat", { c: ath.body.code, s: { n: 1, r: 1, o: 0, t: 0 } });
  assert.equal(r.status, 403);
});

test("API réelle : prochains rendez-vous (bilan avec heure, téléconsultation) fixés par l'accompagnant et lus par l'athlète", async () => {
  const { call } = harness();
  const made = (
    await call("admin", { act: "create", nom: "Démo", mail: "test@example.test", niveau: "complet", offre: "athlete", tests: null }, "test-secret-only")
  ).body;
  const set = (extra: Record<string, unknown>) => call("admin", { act: "set", k: made.k, ...extra }, "test-secret-only");
  assert.equal((await set({ bilan: "2026-12-20", bilanH: "18:30", tele: "2026-12-16T09:15" })).status, 200);
  const mois = (await call("app", { c: made.code })).body.mois;
  assert.equal(mois.bilan, "2026-12-20");
  assert.equal(mois.bilanH, "18:30");
  assert.equal(mois.tele, "2026-12-16T09:15");
  assert.equal((await set({ bilanH: "25:00" })).status, 400);
  assert.equal((await set({ tele: "demain" })).status, 400);
  assert.equal((await set({ tele: null, bilanH: null })).status, 200);
  const apres = (await call("app", { c: made.code })).body.mois;
  assert.equal(apres.tele, null);
  assert.equal(apres.bilanH, null);
});

test("API réelle : un coach gère SES athlètes (op coach), étanchéité entre coachs et avec Darius, limite, champs interdits", async () => {
  const { call } = harness();
  const A = "test-secret-only";
  const mk = async (nom: string) => (await call("admin", { act: "create", nom, mail: nom.toLowerCase().replace(/ /g, "") + "@example.test", niveau: "complet", offre: "super" }, A)).body;
  const c1 = await mk("Coach Un"), c2 = await mk("Coach Deux");
  // sans réglage de Darius : refusé
  assert.equal((await call("coach", { c: c1.code, act: "list" })).status, 403);
  assert.equal((await call("admin", { act: "set", k: c1.k, athl: 2 }, A)).status, 200);
  assert.equal((await call("admin", { act: "set", k: c2.k, athl: 5 }, A)).status, 200);
  assert.equal((await call("admin", { act: "set", k: c2.k, athl: 999 }, A)).status, 400);
  // identité du coach : exigée avant toute création, réglée par Darius seul, refusée si incomplète
  assert.equal((await call("coach", { c: c1.code, act: "create", nom: "Sans identité" })).body.e, "ident");
  const ID = { nom: "Coach Un EI", mail: "coach@example.test", tel: "06 12 34 56 78" };
  const IND = { adr: "1 rue Test, 33000 Bordeaux", siret: "123 456 789 00012", med: "CM2C, https://cm2c.net" };
  assert.equal((await call("admin", { act: "set", k: c1.k, ident: { ...ID, mail: "pas-un-mail" } }, A)).status, 400);
  assert.equal((await call("admin", { act: "set", k: c1.k, ident: { ...ID, tel: "" } }, A)).status, 400);
  assert.equal((await call("admin", { act: "set", k: c1.k, ident: { nom: ID.nom, mail: ID.mail } }, A)).status, 400); /* le téléphone est obligatoire (5.12.196) */
  assert.equal((await call("admin", { act: "set", k: c1.k, ident: ID }, A)).status, 200);
  assert.equal((await call("admin", { act: "set", k: c2.k, ident: { nom: "Coach Deux EI", mail: ID.mail, tel: ID.tel } }, A)).status, 200); /* adresse, SIRET et médiateur : indicatifs, remplis par le coach (5.12.196) */
  assert.equal((await call("coach", { c: c1.code, act: "idset", ...IND })).status, 200);
  assert.equal((await call("coach", { c: c1.code, act: "idset", adr: "x".repeat(301) })).status, 400);
  assert.equal((await call("app", { c: c1.code })).body.identCo.siret, IND.siret);
  assert.equal((await call("app", { c: c1.code })).body.identOk, true);
  // code faux, athlète qui appelle l'op coach, acte hors liste
  assert.equal((await call("coach", { c: "x".repeat(30), act: "list" })).status, 403);
  // un coach sans suivi ouvert (athl = 0) peut déjà déposer ses certificats, mais rien d'autre
  const c0 = await mk("Coach Zero");
  assert.equal((await call("coach", { c: c0.code, act: "gput", n: 1, t: "T", o: "O", d: "2025-01-01", mime: "image/png", f: "iVBOR" })).status, 200);
  assert.equal((await call("coach", { c: c0.code, act: "list" })).status, 403);
  // 5.12.189 : certificats déposés par le coach, vérifiés par Darius (5.12.196 : plus exigés pour créer un athlète, Darius coupe l'accès s'il le décide)
  const PDF = Buffer.from("%PDF-1.4 certificat test").toString("base64");
  const CERT = { n: 1, t: "Coach professionnel RNCP", o: "École Test", d: "2025-06-30", mime: "application/pdf", f: PDF };
  assert.equal((await call("coach", { c: c1.code, act: "gput", ...CERT, mime: "text/html" })).status, 400);
  assert.equal((await call("coach", { c: c1.code, act: "gput", ...CERT, f: "<script>" })).status, 400);
  assert.equal((await call("coach", { c: c1.code, act: "gput", ...CERT, n: 9 })).status, 400);
  assert.equal((await call("admin", { act: "gput", k: c1.k, ...CERT }, A)).status, 403);
  assert.equal((await call("coach", { c: c1.code, act: "gput", ...CERT })).status, 200);
  const gl = (await call("admin", { act: "glist", k: c1.k }, A)).body.items;
  assert.equal(gl.length, 1); assert.equal(gl[0].vu, 0); assert.equal(gl[0].f, undefined);
  assert.equal((await call("admin", { act: "gget", k: c1.k, n: 1 }, A)).body.f, PDF);
  assert.equal((await call("coach", { c: c1.code, act: "gget", n: 1, k: c2.k })).body.f, PDF); /* le coach lit toujours les siens, jamais ceux d'un autre */
  assert.equal((await call("coach", { c: c1.code, act: "gvu", n: 1 })).status, 403); /* le coach ne se vérifie pas lui-même */
  assert.equal((await call("admin", { act: "gvu", k: c1.k, n: 1, rn: "RNCP 12345" }, A)).status, 200);
  assert.ok((await call("admin", { act: "list" }, A)).body.items.find((x: { k: string }) => x.k === c1.k).certV === 1);
  // « non vérifié » (formation non reconnue) : l'athlète le voit avec ce statut
  assert.equal((await call("admin", { act: "gvu", k: c1.k, n: 1, st: 2 }, A)).status, 200);
  assert.equal((await call("admin", { act: "glist", k: c1.k }, A)).body.items[0].st, 2);
  assert.equal((await call("admin", { act: "gvu", k: c1.k, n: 1 }, A)).body.items[0].st, 1);
  const a1 = await call("coach", { c: c1.code, act: "create", nom: "Athlète Un", niveau: "fiche", offre: "super", tests: ["checkup"], hors: false });
  assert.equal(a1.status, 201);
  // l'athlète lit les certificats vérifiés de SON coach, pas ceux d'un autre ; un nouveau dépôt annule la vérification
  const op1 = (await call("open", { c: a1.body.code })).body;
  assert.equal(op1.coach.certs.length, 1); assert.equal(op1.coach.certs[0].t, CERT.t); assert.equal(op1.coach.certs[0].f, undefined);
  assert.equal((await call("cert", { c: a1.body.code, n: 1 })).body.f, PDF);
  assert.equal((await call("cert", { c: a1.body.code, n: 2 })).status, 404);
  assert.equal((await call("coach", { c: c1.code, act: "gput", ...CERT, t: "Modifié" })).status, 200);
  assert.equal((await call("cert", { c: a1.body.code, n: 1 })).status, 404);
  assert.equal((await call("open", { c: a1.body.code })).body.coach.certs.length, 0);
  assert.equal((await call("admin", { act: "gvu", k: c1.k, n: 1 }, A)).status, 200);
  assert.equal((await call("admin", { act: "gvu", k: c1.k, n: 1, vu: false }, A)).status, 200);
  assert.equal((await call("admin", { act: "gvu", k: c1.k, n: 1 }, A)).status, 200);
  assert.equal((await call("coach", { c: c1.code, act: "gdel", n: 1 })).body.items.length, 0);
  assert.equal((await call("coach", { c: c1.code, act: "gput", ...CERT })).status, 200);
  assert.equal((await call("admin", { act: "gvu", k: c1.k, n: 1 }, A)).status, 200);
  assert.equal((await call("coach", { c: c2.code, act: "gput", ...CERT })).status, 200);
  assert.equal((await call("admin", { act: "gvu", k: c2.k, n: 1 }, A)).status, 200);
  // la création est forcée : athlète, niveau complet, hors appli, rattaché au coach, sans mail
  const rec = (await call("admin", { act: "list" }, A)).body.items.find((x: { k: string }) => x.k === a1.body.k);
  assert.equal(rec.offre, "athlete"); assert.equal(rec.niveau, "complet"); assert.equal(rec.hors, true); assert.equal(rec.mail, "");
  assert.equal((await call("coach", { c: a1.body.code, act: "list" })).status, 403);
  assert.equal((await call("coach", { c: c1.code, act: "vget" })).status, 403);
  assert.equal((await call("coach", { c: c1.code, act: "pay", k: a1.body.k })).status, 403);
  // l'athlète reçoit l'identité de SON coach (conditions d'utilisation), pas celle d'un autre ; un coach ne peut pas régler `ident`
  const op = await call("open", { c: a1.body.code });
  assert.equal(op.status, 200); assert.equal(op.body.coach.nom, "Coach Un EI"); assert.equal(op.body.coach.med, IND.med); assert.equal(op.body.coach.tel, undefined); /* jamais le téléphone du coach à son athlète */
  await call("coach", { c: c1.code, act: "set", k: a1.body.k, ident: { ...ID, nom: "Usurpé" } });
  assert.equal((await call("open", { c: a1.body.code })).body.coach.nom, "Coach Un EI");
  // mineur : permis à la création par un coach (conditions du représentant légal)
  const mi = await call("coach", { c: c2.code, act: "create", nom: "Jeune", mineur: true });
  assert.equal(mi.status, 201); assert.equal((await call("open", { c: mi.body.code })).body.mineur, true);
  assert.equal((await call("open", { c: mi.body.code })).body.coach.med, "");
  assert.equal((await call("open", { c: mi.body.code })).body.coach.nom, "Coach Deux EI");
  // limite
  assert.equal((await call("coach", { c: c1.code, act: "create", nom: "Athlète Deux" })).status, 201);
  const lim = await call("coach", { c: c1.code, act: "create", nom: "Athlète Trois" });
  assert.equal(lim.status, 409); assert.equal(lim.body.e, "limite");
  // étanchéité : chacun ne voit que les siens, Darius voit tout
  const dar = (await call("admin", { act: "create", nom: "Athlète de Darius", mail: "", niveau: "complet", offre: "athlete", hors: true }, A)).body;
  const l1 = (await call("coach", { c: c1.code, act: "list" })).body.items.map((x: { nom: string }) => x.nom).sort();
  assert.deepEqual(l1, ["Athlète Deux", "Athlète Un"]);
  assert.deepEqual((await call("coach", { c: c2.code, act: "list" })).body.items.map((x: { nom: string }) => x.nom), ["Jeune"]);
  assert.ok((await call("admin", { act: "list" }, A)).body.items.some((x: { nom: string }) => x.nom === "Athlète de Darius"));
  for (const target of [dar.k, c2.k]) {
    for (const act of ["set", "del", "dlist", "renew", "dget"]) assert.equal((await call("coach", { c: c1.code, act, k: target, actif: false, s: "a01" })).status, 404, act + " sur un accès qui n'est pas à lui");
  }
  assert.equal((await call("coach", { c: c2.code, act: "set", k: a1.body.k, note: "intrus" })).status, 404);
  // 5.12.183 : carnets et fiches d'un coach = sélection sportive ; carnets cliniques et fiches d'école refusés (400), carnet sportif accepté ; Darius garde tout
  const fx = (id: string) => ({ k: "fiche", id, t: "Fiche", b: ["a"] });
  assert.equal((await call("coach", { c: c1.code, act: "set", k: a1.body.k, af: { t: null, c: [{ id: "deuil" }], x: [] } })).status, 400);
  assert.equal((await call("coach", { c: c1.code, act: "set", k: a1.body.k, af: { t: null, c: [], x: [fx("planretour")] } })).status, 400);
  assert.equal((await call("coach", { c: c1.code, act: "set", k: a1.body.k, af: { t: null, c: [{ id: "confiance" }], x: [fx("souffle")] } })).status, 200);
  assert.equal((await call("admin", { act: "set", k: a1.body.k, af: { t: null, c: [{ id: "deuil" }], x: [fx("planretour")] } }, A)).status, 200);
  // set : champs permis (suivi, rendez-vous), champs interdits ignorés
  const set = await call("coach", { c: c1.code, act: "set", k: a1.body.k, note: "Bravo", bilan: "2026-12-20", niveau: "fiche", offre: "super", tests: ["checkup"], hors: false, athl: 50, af: { t: null, c: [{ id: "journal" }], x: [] } });
  assert.equal(set.status, 200);
  const after = (await call("admin", { act: "list" }, A)).body.items.find((x: { k: string }) => x.k === a1.body.k);
  assert.equal(after.note, "Bravo"); assert.equal(after.niveau, "complet"); assert.equal(after.offre, "athlete"); assert.equal(after.hors, true); assert.equal(after.athl, undefined);
  // documents chiffrés et dépôt de l'athlète relevé par son coach seulement
  const doc = { iv: "A".repeat(16), ct: "B".repeat(40) };
  assert.equal((await call("coach", { c: c1.code, act: "dput", k: a1.body.k, s: "a01", d: doc, m: doc })).status, 200);
  assert.equal((await call("coach", { c: c1.code, act: "dlist", k: a1.body.k })).body.items.length, 1);
  assert.equal((await call("dep", { c: a1.body.code, id: "dep0001", d: doc })).status, 200);
  assert.equal((await call("coach", { c: c1.code, act: "inbox" })).body.items.length, 1);
  assert.equal((await call("coach", { c: c2.code, act: "inbox" })).body.items.length, 0);
  // suspension du coach = ses athlètes ne sont plus gérables, mais restent accessibles à Darius
  await call("admin", { act: "set", k: c1.k, actif: false }, A);
  assert.equal((await call("coach", { c: c1.code, act: "list" })).status, 403);
  // suppression
  assert.equal((await call("coach", { c: c2.code, act: "create", nom: "Autre" })).status, 201);
});

test("API réelle : fil de messages (texte seul chiffré), auteur fixé par le serveur, parent rattaché, étanchéité", async () => {
  const { call, values } = harness();
  const A = "test-secret-only";
  const iv = "AAAAAAAAAAAAAAAA";
  const D = (t: string) => ({ iv, ct: Buffer.from(t).toString("base64url") });
  const ath = (await call("admin", { act: "create", nom: "Enfant Fil", mail: "", niveau: "complet", offre: "athlete", hors: true, mineur: true, s: "basket" }, A)).body;
  const aut = (await call("admin", { act: "create", nom: "Autre Fil", mail: "", niveau: "complet", offre: "athlete", hors: true, s: "basket" }, A)).body;
  const par = (await call("admin", { act: "create", nom: "Parent Fil", mail: "", niveau: "complet", offre: "athlete", hors: true, par: true, s: "basket" }, A)).body;
  assert.equal((await call("pin", { c: par.code, pin: "4821" })).status, 200);
  // pas de fil : liste vide, écriture refusée
  assert.equal((await call("msg", { c: ath.code, act: "list" })).body.none, 1);
  assert.equal((await call("msg", { c: ath.code, act: "put", d: D("x") })).body.none, 1); /* écrire sans fil ouvert ne crée rien */
  // Darius ouvre le fil et écrit
  const op = await call("admin", { act: "mlist", k: ath.k, open: true }, A);
  assert.equal(op.status, 200); assert.ok(op.body.fil);
  const m1 = await call("admin", { act: "mput", k: ath.k, d: D("Bonjour") }, A);
  assert.equal(m1.status, 200);
  assert.equal((await call("app", { c: ath.code })).body.fil, true);
  // l'athlète lit, écrit : auteur fixé par le serveur
  let l = await call("msg", { c: ath.code, act: "list" });
  assert.equal(l.body.items.length, 1); assert.equal(l.body.items[0].f, "o"); assert.equal(l.body.me, "a");
  const m2 = await call("msg", { c: ath.code, act: "put", d: D("Salut") });
  assert.equal(m2.status, 200);
  // texte jamais en clair côté serveur
  assert.ok(![...values.values()].join("").includes("Bonjour"));
  // le parent non rattaché ne voit rien ; rattaché, il lit et écrit sous « p »
  assert.equal((await call("msg", { c: par.code, pin: "4821", act: "list" })).body.none, 1);
  assert.equal((await call("admin", { act: "mlink", k: ath.k, p: par.k }, A)).status, 200);
  l = await call("msg", { c: par.code, pin: "4821", act: "list" });
  assert.equal(l.body.items.length, 2); assert.equal(l.body.me, "p");
  assert.equal((await call("msg", { c: par.code, pin: "4821", act: "put", d: D("Merci") })).status, 200);
  assert.equal((await call("msg", { c: par.code, act: "list" })).status, 403); /* sans code, le parent est refusé */
  // un autre athlète ne voit jamais ce fil
  assert.equal((await call("msg", { c: aut.code, act: "list" })).body.none, 1);
  // chacun ne supprime que ses propres messages
  const all = (await call("admin", { act: "mlist", k: ath.k }, A)).body.items;
  const ofP = all.find((x: any) => x.f === "p"), ofO = all.find((x: any) => x.f === "o");
  assert.equal((await call("msg", { c: ath.code, act: "del", id: ofP.id })).status, 400);
  assert.equal((await call("msg", { c: ath.code, act: "del", id: ofO.id })).status, 400);
  assert.equal((await call("msg", { c: par.code, pin: "4821", act: "del", id: ofP.id })).status, 200);
  // message trop long, accès à un accès qui n'est pas le sien
  assert.equal((await call("msg", { c: ath.code, act: "put", d: { iv, ct: "A".repeat(6001) } })).status, 400);
  assert.equal((await call("admin", { act: "mput", k: par.k, d: D("x") }, A)).status, 400);
  // statut des fils : derniers messages sans contenu
  const st = (await call("admin", { act: "mstat", fils: [op.body.fil] }, A)).body.st;
  assert.equal(st[op.body.fil].n, 2);
  // détacher le parent : il ne lit plus
  assert.equal((await call("admin", { act: "mlink", k: ath.k, p: par.k, off: true }, A)).status, 200);
  assert.equal((await call("msg", { c: par.code, pin: "4821", act: "list" })).body.none, 1);
  // suppression de l'accès : les messages disparaissent
  assert.equal((await call("admin", { act: "del", k: ath.k }, A)).status, 200);
  assert.ok(![...values.keys()].some((k) => k.startsWith("sup:m:")));
});

test("API réelle : un coach a un fil avec SES athlètes seulement", async () => {
  const { call } = harness();
  const A = "test-secret-only";
  const iv = "AAAAAAAAAAAAAAAA", D = (t: string) => ({ iv, ct: Buffer.from(t).toString("base64url") });
  const mk = async (nom: string) => (await call("admin", { act: "create", nom, mail: nom.toLowerCase().replace(/ /g, "") + "@example.test", niveau: "complet", offre: "super" }, A)).body;
  const c1 = await mk("Coach Fil Un"), c2 = await mk("Coach Fil Deux");
  for (const c of [c1, c2]) {
    assert.equal((await call("admin", { act: "set", k: c.k, athl: 3, ident: { nom: "EI " + c.k.slice(0, 4), mail: "coach@example.test", tel: "0612345678" } }, A)).status, 200);
  }
  const a1 = (await call("coach", { c: c1.code, act: "create", nom: "Athlète Un" })).body;
  assert.equal((await call("coach", { c: c1.code, act: "mput", k: a1.k, d: D("Courage") })).status, 200);
  assert.equal((await call("coach", { c: c2.code, act: "mput", k: a1.k, d: D("Intrus") })).status, 404); /* étanche entre coachs */
  assert.equal((await call("coach", { c: c2.code, act: "mlist", k: a1.k })).status, 404);
  assert.equal((await call("coach", { c: c1.code, act: "mlink", k: a1.k, p: a1.k })).status, 403); /* le rattachement d'un parent est réservé à Darius */
  const l = await call("msg", { c: a1.code, act: "list" });
  assert.equal(l.body.items.length, 1); assert.equal(l.body.items[0].f, "o");
});

test("API réelle : « Agir comme » le coach : intervention datée vue du coach, refusée sans le secret administrateur", async () => {
  const { call } = harness();
  const A = "test-secret-only";
  const c = (await call("admin", { act: "create", nom: "Coach Agir", mail: "coachagir@example.test", niveau: "complet", offre: "super" }, A)).body;
  assert.equal((await call("app", { c: c.code }, undefined)).body.interv, undefined);
  // sans le secret : aucune trace
  await call("app", { c: c.code, apercu: 1, assist: 1 }, "mauvais");
  assert.equal((await call("app", { c: c.code }, undefined)).body.interv, undefined);
  // avec le secret : une intervention datée, visible du coach, pas de la session d'assistance
  const as = await call("app", { c: c.code, apercu: 1, assist: 1 }, A);
  assert.equal(as.status, 200);
  assert.equal(as.body.interv, undefined);
  const v = (await call("app", { c: c.code }, undefined)).body;
  assert.equal(Array.isArray(v.interv) && v.interv.length, 1);
  assert.ok(Math.abs(v.interv[0] - Date.now()) < 60000);
});

test("API réelle : « Parcours coach sportif » ouvert à un coach accompagné : tests sportifs servis seulement avec l'interrupteur, refusé au coach lui-même", async () => {
  const { call } = harness();
  const A = "test-secret-only";
  const c = (await call("admin", { act: "create", nom: "Coach Csp", mail: "coachcsp@example.test", niveau: "complet", offre: "super" }, A)).body;
  const before = (await call("app", { c: c.code })).body;
  assert.equal(before.csp, false);
  assert.ok(!String(before.js).includes("test-coachsport-emotionssport.js"));
  assert.equal((await call("admin", { act: "set", k: c.k, csp: true }, A)).status, 200);
  const after = (await call("app", { c: c.code })).body;
  assert.equal(after.csp, true);
  assert.ok(String(after.js).includes("test-coachsport-emotionssport.js"), "les tests du parcours coach sportif sont servis");
  // le coach ne peut pas se l'ouvrir lui-même
  assert.equal((await call("admin", { act: "set", k: c.k, athl: 2, ident: { nom: "X Y", mail: "c@example.test", tel: "0612345678" } }, A)).status, 200);
  await call("coach", { c: c.code, act: "set", k: c.k, csp: false });
  assert.equal((await call("app", { c: c.code })).body.csp, true);
});

test("API réelle : test demandé à un coach accompagné (todo) : posé par Darius, refusé au coach, marqué fait au dépôt", async () => {
  const { call } = harness();
  const A = "test-secret-only";
  const c = (await call("admin", { act: "create", nom: "Coach Todo", mail: "coachtodo@example.test", niveau: "complet", offre: "super" }, A)).body;
  assert.equal((await call("app", { c: c.code })).body.todo, null);
  assert.equal((await call("admin", { act: "set", k: c.k, todo: { id: "bad id" } }, A)).status, 400);
  assert.equal((await call("admin", { act: "set", k: c.k, todo: { id: "identitecoach", m: "avant jeudi" } }, A)).status, 200);
  const t = (await call("app", { c: c.code })).body.todo;
  assert.equal(t.id, "identitecoach");
  assert.equal(t.m, "avant jeudi");
  assert.ok(!t.done);
  // un dépôt d'un autre test ne la marque pas
  await call("dep", { c: c.code, id: "tabc", tid: "checkup", d: { iv: "a".repeat(16), ct: "b".repeat(64) } });
  assert.ok(!(await call("app", { c: c.code })).body.todo.done);
  // le dépôt du test demandé la marque faite
  await call("dep", { c: c.code, id: "tabd", tid: "identitecoach", d: { iv: "a".repeat(16), ct: "b".repeat(64) } });
  assert.ok((await call("app", { c: c.code })).body.todo.done);
  // un test du parcours coach sportif demandé est servi sans l'interrupteur, et lui seul
  assert.ok(!String((await call("app", { c: c.code })).body.js).includes("test-coachsport-emotionssport.js"));
  assert.equal((await call("admin", { act: "set", k: c.k, todo: { id: "emotionssport", m: "" } }, A)).status, 200);
  const cs = String((await call("app", { c: c.code })).body.js);
  assert.ok(cs.includes("test-coachsport-emotionssport.js"), "le test demandé est servi");
  assert.ok(!cs.includes("test-coachsport-savoiretresport.js"), "les autres tests du parcours restent fermés");
  // le coach ne peut pas poser de demande lui-même
  await call("coach", { c: c.code, act: "set", k: c.k, todo: null });
  assert.ok((await call("app", { c: c.code })).body.todo);
  assert.equal((await call("admin", { act: "set", k: c.k, todo: null }, A)).status, 200);
  assert.equal((await call("app", { c: c.code })).body.todo, null);
});

/* Final native interfaces: saved physical fields, report, R10, preparation, EMDR,
   and the private parent/athlete mirror. Local fictitious data only. */
const fs = require("node:fs"),
  path = require("node:path"),
  http = require("node:http"),
  os = require("node:os"),
  assert = require("node:assert/strict");
let pw;
try {
  pw = require("playwright");
} catch {
  pw = require(
    path.join(path.dirname(process.execPath), "../node_modules/playwright"),
  );
}
const ROOT = path.resolve(__dirname, ".."),
  OUT =
    process.env.ADN_UX_OUT ||
    fs.mkdtempSync(path.join(os.tmpdir(), "adn-native-parity-"));
let server,
  browser,
  count = 0;
const errors = [];
function check(ok, label) {
  assert.ok(ok, label);
  console.log("OK " + label);
  count++;
}
const parentRegistry = {
  tests: {},
  register(t) {
    this.tests[t.id] = t;
  },
};
require("node:vm").runInNewContext(
  fs.readFileSync(
    path.join(ROOT, "src/coaching-tools/questionnaires/test-parents.js"),
    "utf8",
  ),
  { TM: parentRegistry },
);
function parentSession(id) {
  const se = {
    id: "mirror-" + id,
    date: "2026-10-23",
    answers: {},
    majeur: true,
  };
  for (const section of parentRegistry.tests[id].sections)
    for (const item of section.items)
      se.answers[item.id] = item.noScale
        ? { text: "Réponse de démonstration" }
        : { score: 4 };
  return se;
}
const parentSessions = {
  parent: parentSession("parent"),
  parentmiroir: parentSession("parentmiroir"),
};
const fixture = {
  cur: "golf",
  players: {
    golf: {
      updated: 1,
      data: {
        "f-nom": "Élodie Démo",
        "f-sport": "golf",
        "f-majeur": "1",
        "ia-consent": true,
      },
    },
  },
  alias: {},
  meta: {},
};
async function tap(locator) {
  await locator.evaluate((e) =>
    e.scrollIntoView({ block: "center", inline: "nearest" }),
  );
  await locator.click();
}
async function route(p, value) {
  await p.evaluate((v) => (location.hash = "#/" + v), value);
  await p.waitForTimeout(180);
}
(async () => {
  server = http.createServer((req, res) => {
    let f = path.join(
      ROOT,
      "public",
      new URL(req.url, "http://localhost").pathname,
    );
    if (fs.existsSync(f) && fs.statSync(f).isDirectory())
      f = path.join(f, "index.html");
    if (!fs.existsSync(f)) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.setHeader(
      "Content-Type",
      f.endsWith(".html")
        ? "text/html; charset=utf-8"
        : f.endsWith(".js")
          ? "text/javascript"
          : f.endsWith(".webp")
            ? "image/webp"
            : "application/octet-stream",
    );
    res.end(fs.readFileSync(f));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const origin = "http://127.0.0.1:" + server.address().port;
  browser = await pw.chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}),
  });
  for (const viewport of [
    { width: 768, height: 1024 },
    { width: 1024, height: 768 },
  ]) {
    let context = await browser.newContext({
      viewport,
      serviceWorkers: "block",
    });
    await context.addInitScript((f) => {
      if (!localStorage.getItem("native-seed")) {
        localStorage.setItem("native-seed", "1");
        localStorage.setItem("adnwin_db_v2", JSON.stringify(f));
        localStorage.setItem("adnwin_welcome", "1");
      }
    }, fixture);
    let p = await context.newPage();
    p.setDefaultTimeout(8000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("dialog", (d) => d.accept());
    await p.goto(origin);
    await p.waitForFunction(() => window.scOpen && window.emdrOpen);
    await route(p, "p/lat");
    for (const id of ["dolman", "miles", "pointage", "longue"])
      for (let i = 1; i <= 3; i++)
        await tap(p.locator("#t-" + id + "-" + i + " + .segc [data-v=D]"));
    for (let i = 1; i <= 10; i++)
      await tap(p.locator("#ehi-e" + i + ' + .segc [data-v="10"]'));
    check(
      (await p.locator("#ehi-result").innerText()) === "Droitier",
      "EHI complet calcule la latéralité " + viewport.width,
    );
    await route(p, "p/rapport");
    check(
      (await p.locator("#rapport").innerText()).includes("Latéralité homogène"),
      "rapport natif reprend les mesures",
    );
    check(
      (await p.locator("#rapport h4").count()) >= 10,
      "sections du rapport conservées",
    );
    await p.screenshot({
      path: path.join(OUT, "rapport-" + viewport.width + ".png"),
    });
    await route(p, "p/r10");
    await p.locator("#r10-add").click();
    const club = p.locator("#r10-clubs [data-k=club]").first();
    await club.fill("Fer 7 <script>");
    await p.locator("#r10-clubs [data-k=carry]").first().fill("142");
    check(
      (await p.locator("#r10-lecture").innerText()).includes("142"),
      "saisie R10 et lecture",
    );
    check(
      (await p.locator("#r10-lecture").textContent()).includes("<script>") &&
        (await p.locator("#r10-lecture script").count()) === 0,
      "nom de club rendu comme texte",
    );
    await p.evaluate(() => window.scOpen("avant"));
    const prep = p.locator("#seance [data-pp]");
    await prep.fill("");
    await prep.pressSequentially("Préparation conservée", { delay: 15 });
    check(
      (await prep.inputValue()) === "Préparation conservée",
      "préparation reste éditable dès le premier caractère",
    );
    await p.locator("#seance [data-act=close]").click();
    await p.waitForTimeout(450);
    await p.reload();
    await p.waitForFunction(() => window.scOpen);
    await route(p, "p/lat");
    check(
      (await p.locator("#ehi-e1").inputValue()) === "10",
      "réouverture conserve les champs du bilan",
    );
    await p.evaluate(() => window.scOpen("avant"));
    check(
      (await p.locator("#seance").innerText()).includes(
        "Préparation conservée",
      ),
      "préparation restaurée après rechargement",
    );
    await p.locator("#seance [data-act=close]").click();
    await p.evaluate(() => window.emdrOpen());
    await p.locator("#emdr [data-mode=free]").click();
    await p.locator("#emdr #em-gt").click();
    await p.waitForTimeout(180);
    await p.locator("#emdr #em-stage").click({ position: { x: 20, y: 20 } });
    check(
      (await p.locator("#emdr #em-gt").innerText()).includes("Reprendre"),
      "stimulation pause et reprise",
    );
    await p.screenshot({
      path: path.join(OUT, "stimulation-" + viewport.width + ".png"),
    });
    await p.locator("#emdr #em-quit").click();
    await context.close();
    context = await browser.newContext({ viewport, serviceWorkers: "block" });
    const paired = {
      cur: "parent",
      players: {
        golf: {
          updated: 1,
          data: {
            "f-nom": "Élodie Démo",
            "f-sport": "golf",
            __tests: { parentmiroir: [parentSessions.parentmiroir] },
          },
        },
        parent: {
          updated: 1,
          data: {
            "f-nom": "Parent Démo",
            "f-enfant": "Élodie Démo",
            "f-sport": "golf",
            "f-majeur": "1",
            __role: "parent",
            __athleteId: "golf",
            __tests: { parent: [parentSessions.parent] },
          },
        },
      },
      alias: {},
      meta: {},
    };
    await context.addInitScript((f) => {
      localStorage.setItem("adnwin_db_v2", JSON.stringify(f));
      localStorage.setItem("adnwin_welcome", "1");
    }, paired);
    p = await context.newPage();
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(origin);
    await p.waitForFunction(() => window.scOpen);
    await route(p, "t/parent/mirror-parent/resultat");
    check(
      (await p
        .locator('svg[aria-label="Deux regards : parent et athlète"]')
        .count()) === 1,
      "radar parent et athlète disponible",
    );
    check(
      (await p.locator("#pr-canevas").count()) === 1,
      "canevas privé d’entretien conservé",
    );
    check(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      "aucun débordement tablette",
    );
    await p.screenshot({
      path: path.join(OUT, "parent-" + viewport.width + ".png"),
    });
    await context.close();
  }
  check(
    errors.length === 0,
    "aucune erreur JavaScript " + JSON.stringify(errors),
  );
  fs.writeFileSync(
    path.join(OUT, "resultats.json"),
    JSON.stringify({ count, errors }, null, 2),
  );
  console.log(count + " contrôles de parité native réussis. Captures : " + OUT);
})()
  .catch(async (e) => {
    console.error(e);
    if (browser)
      for (const context of browser.contexts())
        for (const p of context.pages()) {
          console.error((await p.locator("body").innerText()).slice(-1800));
          await p.screenshot({ path: path.join(OUT, "echec.png") });
        }
    process.exitCode = 1;
  })
  .finally(async () => {
    if (browser) await browser.close();
    if (server) await new Promise((r) => server.close(r));
  });

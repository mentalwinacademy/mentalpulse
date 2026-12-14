import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import { HEAD, FILES } from "../functions/_lib/sup-bundle.js";
function deep(): unknown {
  const fn = () => proxy;
  const proxy: unknown = new Proxy(fn, {
    get(_target, key) {
      if (key === Symbol.toPrimitive) return () => "";
      if (key === "length") return 0;
      if (key === "then") return undefined;
      return deep();
    },
    set() {
      return true;
    },
    apply() {
      return deep();
    },
  });
  return proxy;
}
test("chaque paquet distant n’enregistre que son questionnaire et ses calculs restent exécutables", () => {
  for (const file of FILES) {
    assert.ok(file.ids.length <= 1, file.f + " doit être granulaire");
    if (file.ids.length !== 1 || file.f.startsWith("test-coachsport-outil-"))
      continue;
    const sb: Record<string, unknown> = {
      console,
      document: deep(),
      navigator: {},
      location: { hash: "", origin: "https://test.invalid" },
      localStorage: { getItem: () => null, setItem() {} },
      setTimeout: () => 0,
      clearTimeout() {},
      addEventListener() {},
      removeEventListener() {},
      matchMedia: () => ({ matches: false, addEventListener() {} }),
      Blob,
      URL,
      TextEncoder,
      TextDecoder,
      crypto,
    };
    sb.window = sb;
    vm.createContext(sb);
    const code =
      HEAD +
      file.c +
      `\nglobalThis.ids=Object.keys(TM.tests);globalThis.check=function(){var test=TM.tests[${JSON.stringify(file.ids[0])}],se={id:'fixture',date:'2026-10-23',answers:{},majeur:true};var t=TM.resolve(test,se);t.sections.forEach(function(section){section.items.forEach(function(item){if(item.noScale)se.answers[item.id]={text:'Réponse de test'};else{var scale=TM.scaleOf(t,item);if(scale)se.answers[item.id]={score:scale.min}}})});return JSON.stringify(TM.analyze(TM.resolve(test,se),se))};})();`;
    assert.doesNotThrow(() => vm.runInContext(code, sb), file.f);
    assert.deepEqual(Array.from(sb.ids as string[]), file.ids, file.f);
    const result = JSON.parse(vm.runInContext("check()", sb));
    assert.equal(
      result.completion.done,
      result.completion.total,
      file.f + " : toutes les notes renseignées sont calculées",
    );
  }
});

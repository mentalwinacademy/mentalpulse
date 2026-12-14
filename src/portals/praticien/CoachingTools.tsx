import { allTools, TOOL_GROUPS } from "../../coaching-tools/catalogue";
import { practitionerContext } from "../../core/access/policy";
import type { Space } from "../../core/access/policy";

/* 5.12.165 (décision de Darius) : une seule page Outils, rangée par moment d'usage, quel que soit l'espace. */
export function CoachingTools({
  space,
  onOpen,
}: {
  space: Space;
  onOpen: (action: string) => void;
}) {
  void space;
  const tools = allTools(practitionerContext);
  return (
    <div data-react-portal="praticien" className="tools-page">
      <input
        type="search"
        className="plus-search"
        aria-label="Chercher un outil"
        placeholder="Chercher un outil : carnets, respiration, protocoles…"
        autoComplete="off"
        onInput={(e) => {
          const q = e.currentTarget.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
          const root = e.currentTarget.parentElement;
          root?.querySelectorAll<HTMLElement>(".tool-row").forEach((a) => {
            const t = (a.textContent || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            a.hidden = !!q && !t.includes(q);
          });
          root?.querySelectorAll<HTMLElement>(".tools-group").forEach((g) => {
            g.hidden = !g.querySelector(".tool-row:not([hidden])");
          });
        }}
      />
      {TOOL_GROUPS.map((group) => {
        const list = tools.filter((t) => t.group === group);
        if (!list.length) return null;
        return (
          <section className="tools-group" key={group}>
            <h2 className="sect">{group}</h2>
            <div className="tool-list">
              {list.map((tool) => (
                <button type="button" className="tool-row" key={tool.id} data-tool={tool.id} onClick={() => onOpen(tool.action)}>
                  <span className="tr-t">
                    <b>
                      {tool.title}
                      {tool.spaces.length === 1 && tool.spaces[0] === "cabinet" ? <small className="tool-tag">Cabinet</small> : null}
                    </b>
                    <span>{tool.description}</span>
                  </span>
                  <span className="tr-ch" aria-hidden="true">›</span>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

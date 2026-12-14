export interface Course {
  id: string;
  title: string;
  goal: string;
  phase: string;
  done: number;
  next: number;
  steps: {
    title: string;
    done: boolean;
    tests: {
      id: string;
      title: string;
      sessions: number;
      pending?: string;
      done: boolean;
    }[];
  }[];
}
export function Courses({ courses }: { courses: Course[] }) {
  if (!courses.length) return null;
  return (
    <section className="tm-course-entry">
      <h2>Par où commencer ?</h2>
      <p className="tm-mut">
        Un parcours regroupe les tests existants dans un ordre proposé. Tu
        gardes le choix des étapes.
      </p>
      <details className="tm-parcours">
        <summary>
          <b>Choisir un parcours</b>
          <span className="tm-mut">{courses.length} parcours conseillés</span>
        </summary>
        <div className="tm-parcours-in">
          {courses.map((c) => (
            <details className="tm-course" key={c.id}>
              <summary>
                <b>{c.title}</b>
                <span className="tm-mut">
                  {c.done} / {c.steps.length} étapes terminées
                </span>
              </summary>
              <div>
                <p className="lead">{c.goal}</p>
                <p className="tm-mut">{c.phase}</p>
                <ol style={{ margin: 0, paddingLeft: 20 }}>
                  {c.steps.map((step, i) => (
                    <li style={{ margin: "6px 0" }} key={i}>
                      <b>{step.title}</b>
                      {step.done ? (
                        <span className="tm-ok" aria-label="terminée">
                          {" "}
                          ✓
                        </span>
                      ) : i === c.next ? (
                        <span className="tm-mut"> étape suivante</span>
                      ) : null}
                      {step.tests.map((test) => {
                        const cls =
                          (i === c.next && !test.done ? "act" : "sec") +
                          " tm-mini";
                        return (
                          <div
                            className="actions"
                            style={{ margin: "4px 0 0" }}
                            key={test.id}
                          >
                            <span style={{ flex: 1, minWidth: 140 }}>
                              {test.title}
                            </span>
                            {test.pending ? (
                              <a
                                className={cls}
                                href={
                                  "#/t/" +
                                  test.id +
                                  "/" +
                                  encodeURIComponent(test.pending) +
                                  "/reprendre"
                                }
                              >
                                Reprendre
                              </a>
                            ) : (
                              <button
                                type="button"
                                className={cls}
                                data-new={test.id}
                              >
                                {test.sessions
                                  ? "Nouvelle passation"
                                  : "Commencer"}
                              </button>
                            )}
                            {!!test.sessions && (
                              <a className="sec tm-mini" href="#/tests/dossier">
                                Voir
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </li>
                  ))}
                </ol>
              </div>
            </details>
          ))}
        </div>
      </details>
    </section>
  );
}

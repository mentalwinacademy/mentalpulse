import { Fragment } from "react";
import { spaces, type SpaceDefinition } from "../../spaces/registry";
export function HeaderTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <>
      <b id="viewTitle" title={title}>
        {title}
      </b>
      <span id="viewSub" title={subtitle}>
        {subtitle}
      </span>
    </>
  );
}
const labels: Record<SpaceDefinition["id"], string> = {
  athletes: "Athlètes — bilan, tests et documents",
  supervision: "Mentorat — coachs et coachs sportifs",
  cabinet: "Cabinet — clients hors sport",
  entreprise: "Animation en entreprise",
};
const spaceOrder: readonly SpaceDefinition["id"][] = ["athletes", "supervision", "cabinet", "entreprise"];
export function SpaceSelector({
  current,
  onSelect,
}: {
  current: string;
  onSelect: (route: string) => void;
}) {
  return (
    <div data-react-shell="spaces">
      <p className="hp-space-note">
        Choisis ton espace de travail. Tes dossiers restent sur cet appareil.
      </p>
      <div className="hp-actions">
        {spaceOrder.map((id) => {
          const space = spaces.find((item) => item.id === id)!;
          return (
            <Fragment key={id}><button
              type="button"
              data-header-go={space.listRoute}
              aria-current={current === space.listRoute ? "true" : undefined}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(space.listRoute);
              }}
            >
              {labels[id]}
            </button>{id === "cabinet" && <button type="button" data-header-go="supervises" aria-current={current === "supervises" ? "true" : undefined}
              onClick={e => { e.stopPropagation(); onSelect("supervises"); }}>Accès et abonnements — coachs, athlètes et clients suivis</button>}</Fragment>
          );
        })}
        <a
          href="#/accueil"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onSelect("accueil");
          }}
        >
          Accueil — tous les espaces
        </a>
      </div>
    </div>
  );
}

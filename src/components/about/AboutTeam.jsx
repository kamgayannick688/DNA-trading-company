import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";
import TeamCard from "./TeamCard";
import { team } from "../../data/teamData";

// "Notre équipe" section: large founder card on top, other people in a grid below.
export default function AboutTeam() {
  const { t } = useTranslation();
  const ref = useReveal();

  const featured = team.filter((m) => m.featured);
  const others = team.filter((m) => !m.featured);

  return (
    <section className="section section--grey abt" ref={ref}>
      <div className="container">
        <header className="abt__head">
          <span className="eyebrow rv">{t("about.team.label")}</span>
          <h2 className="rv" style={{ "--d": "0.08s" }}>
            {t("about.team.title")}
          </h2>
        </header>

        {featured.map((m) => (
          <TeamCard key={m.key} member={m} delay={0.16} />
        ))}

        {others.length > 0 && (
          <div className="abt__grid">
            {others.map((m, i) => (
              <TeamCard key={m.key} member={m} delay={0.1 * (i + 1)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
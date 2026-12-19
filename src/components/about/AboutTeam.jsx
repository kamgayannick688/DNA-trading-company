import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";
import TeamCard from "./TeamCard";
import { team } from "../../data/teamData";
import "../../styles/about-team.css";

export default function AboutTeam() {
  const { t } = useTranslation();
  const ref = useReveal();

  // The founder always comes first
  const ordered = [...team].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <section className="section section--grey abt2" ref={ref}>
      <div className="container">
        <header className="abt2__head">
          <h2 className="rv">{t("about.team.title")}</h2>
          <span className="abt2__bar rv" style={{ "--d": "0.06s" }}></span>
          <p className="abt2__text rv" style={{ "--d": "0.12s" }}>{t("about.team.text")}</p>
        </header>

        <div className="abt2__grid">
          {ordered.map((member, i) => (
            <TeamCard key={member.key} member={member} delay={`${0.12 * (i + 1)}s`} />
          ))}
        </div>
      </div>
    </section>
  );
}
import { useTranslation } from "react-i18next";
import HeroBackdrop from "../common/HeroBackdrop";

// Builds one wavy line that repeats every 150px (so the loop is seamless)
const wave = (y) => `M-300 ${y} q37.5 -30 75 0` + " t75 0".repeat(23);

export default function ActivitiesHero() {
  const { t } = useTranslation();
  return (
    <section className="ach">
      <HeroBackdrop>
        <svg
          className="ach__art"
          viewBox="0 0 1200 520"
          preserveAspectRatio="xMaxYMax slice"
          aria-hidden="true"
        >
          <circle className="ach__c1" cx="170" cy="120" r="120" />
          <circle className="ach__c2" cx="1050" cy="100" r="70" />
          <circle className="ach__c3" cx="1120" cy="430" r="170" />
          <g className="ach__waves">
            <path d={wave(360)} />
            <path d={wave(410)} />
            <path d={wave(460)} />
          </g>
        </svg>
      </HeroBackdrop>
      <div className="container ach__content">
        <h1 className="ach__title">{t("activities.hero.title")}</h1>
        <span className="ach__bar"></span>
        <p className="ach__subtitle">{t("activities.hero.subtitle")}</p>
      </div>
    </section>
  );
}
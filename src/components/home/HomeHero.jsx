import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import HeroBackdrop from "../common/HeroBackdrop";

export default function HomeHero() {
  const { t } = useTranslation();
  return (
    <section className="hh">
      <HeroBackdrop>
        <svg
          className="hh__art"
          viewBox="0 0 1200 560"
          preserveAspectRatio="xMaxYMax slice"
          aria-hidden="true"
        >
          <circle className="hh__c1" cx="150" cy="130" r="130" />
          <circle className="hh__c2" cx="1040" cy="90" r="72" />
          <circle className="hh__c3" cx="1140" cy="440" r="180" />
          <g className="hh__bars">
            <rect className="hh__bar1" x="780" y="400" width="52" height="160" />
            <rect className="hh__bar2" x="850" y="340" width="52" height="220" />
            <rect className="hh__bar3" x="920" y="270" width="52" height="290" />
            <rect className="hh__bar4" x="990" y="190" width="52" height="370" />
          </g>
          <path className="hh__line" d="M760 380L860 320L940 250L1040 160" />
        </svg>
      </HeroBackdrop>

      <div className="container hh__content">
        <h1 className="hh__title">{t("home.hero.title")}</h1>
        <span className="hh__rule"></span>
        <p className="hh__subtitle">{t("home.hero.subtitle")}</p>
        <div className="hh__actions">
          <Link className="btn btn--green" to="/activities">{t("home.hero.primary")}</Link>
          <Link className="btn btn--outline" to="/about">{t("home.hero.secondary")}</Link>
        </div>
      </div>
    </section>
  );
}
import { useState } from "react";
import { useTranslation } from "react-i18next";

// Top banner of the About Us page.
// Photo: public/images/about/hero.jpg (plain navy if missing).
// Flat decoration (circles, skyline, wind turbines) is drawn inline, no image files.
const Blade = ({ angle }) => (
  <path d="M0 0 L-4 -64 L4 -64 Z" transform={`rotate(${angle})`} />
);

const Turbine = ({ x, y, scale = 1, delay = "0s" }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x="-3" y="0" width="6" height="170" />
    <g className="abh__blades" style={{ animationDelay: delay }}>
      <Blade angle={0} />
      <Blade angle={120} />
      <Blade angle={240} />
      <circle r="6" />
    </g>
  </g>
);

export default function AboutHero() {
  const { t } = useTranslation();
  const [imgOk, setImgOk] = useState(true);

  return (
    <section className="abh">
      <div className="abh__bg">
        {imgOk && (
          <img
            src="/images/about/hero.jpg"
            alt={t("about.hero.imageAlt")}
            onError={() => setImgOk(false)}
          />
        )}
      </div>
      <div className="abh__overlay"></div>

      <svg
        className="abh__art"
        viewBox="0 0 1200 520"
        preserveAspectRatio="xMaxYMax slice"
        aria-hidden="true"
      >
        <circle className="abh__c1" cx="170" cy="130" r="130" />
        <circle className="abh__c2" cx="1040" cy="95" r="72" />
        <circle className="abh__c3" cx="1130" cy="420" r="170" />

        <g className="abh__city">
          <rect x="820" y="400" width="44" height="120" />
          <rect x="872" y="360" width="52" height="160" />
          <rect x="932" y="420" width="40" height="100" />
          <rect x="980" y="380" width="56" height="140" />
        </g>

        <g className="abh__wind">
          <Turbine x={640} y={330} scale={1} />
          <Turbine x={730} y={365} scale={0.7} delay="-2s" />
        </g>
      </svg>

      <div className="container abh__content">
        <span className="eyebrow abh__label">{t("about.hero.label")}</span>
        <h1 className="abh__title">{t("about.hero.title")}</h1>
        <span className="abh__bar"></span>
        <p className="abh__subtitle">{t("about.hero.subtitle")}</p>
        <a href="#about-intro" className="btn btn--green abh__cta">
          {t("about.hero.cta")}
        </a>
      </div>
    </section>
  );
}
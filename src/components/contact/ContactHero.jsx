import { useTranslation } from "react-i18next";
import HeroBackdrop from "../common/HeroBackdrop";

export default function ContactHero() {
  const { t } = useTranslation();
  return (
    <section className="cth">
      <HeroBackdrop>
        <svg
          className="cth__art"
          viewBox="0 0 1200 520"
          preserveAspectRatio="xMaxYMax slice"
          aria-hidden="true"
        >
          <circle className="cth__c1" cx="170" cy="120" r="120" />
          <circle className="cth__c2" cx="1050" cy="100" r="70" />
          <circle className="cth__c3" cx="1120" cy="430" r="170" />
          <g className="cth__bubbles">
            <path className="cth__b1" d="M760 250h190v110H830l-40 36v-36h-30z" />
            <path className="cth__b2" d="M880 360h170v90h-30v34l-40-34H880z" />
          </g>
        </svg>
      </HeroBackdrop>
      <div className="container cth__content">
        <h1 className="cth__title">{t("contact.hero.title")}</h1>
        <span className="cth__bar"></span>
        <p className="cth__subtitle">{t("contact.hero.subtitle")}</p>
      </div>
    </section>
  );
}
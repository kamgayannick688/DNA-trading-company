import { useTranslation } from "react-i18next";
import { pageImages } from "../../data/activitiesData";
import "../../styles/activities.css";

export default function ActivitiesHero() {
  const { t } = useTranslation();

  return (
    <section className="ah">
      <div
        className="ah__bg"
        style={{
          backgroundImage: `url("${pageImages.hero}"), linear-gradient(135deg, #073763, #0c508c)`,
        }}
      />
      <div className="ah__overlay" />

      <div className="container ah__content">
        <p className="ah__eyebrow">{t("activities.hero.eyebrow")}</p>
        <h1>{t("activities.hero.title")}</h1>
        <div className="ah__bar"></div>
        <p className="ah__text">{t("activities.hero.text")}</p>
      </div>
    </section>
  );
}
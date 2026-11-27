import { useTranslation } from "react-i18next";
import Reveal from "../Reveal";
import FramedImage from "../FramedImage";
import { pageImages } from "../../data/activitiesData";
import "../../styles/activities.css";

export default function ActivitiesIntro() {
  const { t } = useTranslation();

  return (
    <section className="section ai">
      <div className="container ai__grid">
        <Reveal direction="left" className="ai__text">
          <h2>{t("activities.intro.title")}</h2>
          <p>{t("activities.intro.p1")}</p>
          <p>{t("activities.intro.p2")}</p>
        </Reveal>

        <Reveal direction="right" className="ai__media">
          <FramedImage src={pageImages.intro} alt={t("activities.intro.title")} />
        </Reveal>
      </div>
    </section>
  );
}
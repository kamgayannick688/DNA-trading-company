import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Reveal from "../Reveal";
import "../../styles/activities.css";

export default function ActivitiesCTA() {
  const { t } = useTranslation();

  return (
    <section className="acta">
      <div className="acta__shapes" aria-hidden="true">
        <span></span><span></span><span></span>
      </div>
      <Reveal className="container acta__inner">
        <h2>{t("activities.cta.title")}</h2>
        <p>{t("activities.cta.text")}</p>
        <Link to="/contact" className="btn btn--green">
          {t("activities.cta.button")}
        </Link>
      </Reveal>
    </section>
  );
}
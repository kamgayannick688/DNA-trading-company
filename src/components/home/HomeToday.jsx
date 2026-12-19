import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";

const stats = [0, 1, 2];

export default function HomeToday() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className="section section--grey ht" ref={ref}>
      <div className="container">

        <div className="ht__grid">
          <div className="ht__text">
            <span className="ht__badge rv">{t("activities.today.aqua.badge")}</span>
            <h2 className="rv" style={{ "--d": "0.06s" }}>{t("home.today.title")}</h2>
            <span className="ht__bar rv" style={{ "--d": "0.1s" }}></span>
            <p className="rv" style={{ "--d": "0.14s" }}>
              {t("activities.today.response.p1")}
            </p>
            <Link className="hb rv" style={{ "--d": "0.22s" }} to="/activities">
              {t("home.today.link")}
            </Link>
          </div>

          <blockquote className="ht__quote rv" style={{ "--d": "0.16s" }}>
            <span className="ht__mark" aria-hidden="true">&ldquo;</span>
            <p className="ht__quote-text">{t("activities.today.quote.text")}</p>
            <span className="ht__quote-label">{t("home.today.quoteLabel")}</span>
          </blockquote>
        </div>

        <ul className="ht__stats">
          {stats.map((i) => (
            <li key={i} className="ht__stat rv" style={{ "--d": `${0.1 * (i + 1)}s` }}>
              <strong>{t(`home.today.stats.${i}.value`)}</strong>
              <span>{t(`home.today.stats.${i}.label`)}</span>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
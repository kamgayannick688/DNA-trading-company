import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";
import FutureIcon from "../activities/FutureIcon";
import { future } from "../../data/activitiesData";

export default function HomeFuture() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className="section section--grey hf" ref={ref}>
      <div className="container">
        <header className="hf__head">
          <h2 className="rv">{t("home.future.title")}</h2>
          <span className="hf__bar rv" style={{ "--d": "0.06s" }}></span>
          <p className="hf__text rv" style={{ "--d": "0.12s" }}>{t("home.future.text")}</p>
        </header>

        <div className="hf__grid">
          {future.map((item, i) => (
            <article key={item.icon} className="hc rv" style={{ "--d": `${0.1 * (i + 1)}s` }}>
              <span className="hc__num">{item.num}</span>
              <div className="hc__icon"><FutureIcon name={item.icon} /></div>
              <h3 className="hc__title">{t(`activities.tomorrow.items.${i}.title`)}</h3>
              <p className="hc__text">{t(`activities.tomorrow.items.${i}.text`)}</p>
            </article>
          ))}
        </div>

        <div className="hf__more rv">
          <Link className="hb" to="/activities">{t("home.future.link")}</Link>
        </div>
      </div>
    </section>
  );
}
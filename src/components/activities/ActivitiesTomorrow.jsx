import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";
import FutureIcon from "./FutureIcon";
import { future } from "../../data/activitiesData";

export default function ActivitiesTomorrow() {
  const { t } = useTranslation();
  const ref = useReveal();
  const a = "activities.tomorrow";

  return (
    <section className="section section--grey act-tomorrow" ref={ref}>
      <div className="container">
        <header className="act-head">
          <h2 className="rv">{t(`${a}.title`)}</h2>
          <span className="act-bar rv" style={{ "--d": "0.06s" }}></span>
          <p className="act-head__text rv" style={{ "--d": "0.12s" }}>{t(`${a}.intro`)}</p>
        </header>

        <div className="act-future">
          {future.map((item, i) => (
            <article key={item.icon} className="fc rv" style={{ "--d": `${0.1 * (i + 1)}s` }}>
              <span className="fc__num">{item.num}</span>
              <div className="fc__icon"><FutureIcon name={item.icon} /></div>
              <h3 className="fc__title">{t(`${a}.items.${i}.title`)}</h3>
              <p className="fc__text">{t(`${a}.items.${i}.text`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
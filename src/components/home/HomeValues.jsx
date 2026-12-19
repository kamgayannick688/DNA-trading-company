import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";
import ValueIcon from "../about/ValueIcon";
import { values } from "../../data/valuesData";

export default function HomeValues() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className="section hv" ref={ref}>
      <div className="container">
        <header className="hv__head">
          <h2 className="rv">{t("home.values.title")}</h2>
          <span className="hv__bar rv" style={{ "--d": "0.06s" }}></span>
          <p className="hv__text rv" style={{ "--d": "0.12s" }}>{t("about.values.text")}</p>
        </header>

        <div className="hv__grid">
          {values.map((v, i) => (
            <article key={v.key} className="hvc rv" style={{ "--d": `${0.1 * (i + 1)}s` }}>
              <span className="hvc__num">{v.num}</span>
              <div className="hvc__icon"><ValueIcon name={v.icon} /></div>
              <h3 className="hvc__title">{t(`about.values.items.${v.key}.title`)}</h3>
              <p className="hvc__text">{t(`about.values.items.${v.key}.text`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";
import ValueIcon from "./ValueIcon";
import { values } from "../../data/valuesData";

// "Nos valeurs" section: four value cards, driven by valuesData.js.
export default function AboutValues() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className="section abv" ref={ref}>
      <div className="container">
        <header className="abv__head">
          <span className="eyebrow rv">{t("about.values.label")}</span>
          <h2 className="rv" style={{ "--d": "0.08s" }}>
            {t("about.values.title")}
          </h2>
        </header>

        <div className="abv__grid">
          {values.map((v, i) => (
            <article
              key={v.key}
              className="vc rv"
              style={{ "--d": `${0.12 * (i + 1)}s` }}
            >
              <span className="vc__num">{v.num}</span>
              <div className="vc__icon">
                <ValueIcon name={v.icon} />
              </div>
              <h3 className="vc__title">
                {t(`about.values.items.${v.key}.title`)}
              </h3>
              <p className="vc__text">
                {t(`about.values.items.${v.key}.text`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
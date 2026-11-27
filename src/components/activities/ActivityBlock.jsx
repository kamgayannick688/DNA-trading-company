import { useTranslation } from "react-i18next";
import Reveal from "../Reveal";
import FramedImage from "../FramedImage";
import "../../styles/activities.css";

export default function ActivityBlock({ item, index }) {
  const { t } = useTranslation();
  const reverse = index % 2 === 1;
  const title = t(`activities.items.${item.key}.title`);

  return (
    <section
      id={item.key}
      className={`ab ${reverse ? "ab--reverse ab--grey" : ""}`}
    >
      <div className="container ab__grid">
        <Reveal direction={reverse ? "right" : "left"} className="ab__media">
          <FramedImage src={item.image} alt={title} focus={item.focus} />
        </Reveal>

        <Reveal direction={reverse ? "left" : "right"} className="ab__text">
          <span className="ab__num">{item.num}</span>
          <h2>{title}</h2>
          <p>{t(`activities.items.${item.key}.text`)}</p>

          {item.key === "aqua" && (
            <div className="ab__branch">
              <p>{t("activities.aquacare.note")}</p>
              <a
                className="btn btn--green"
                href="https://aquacare.tech/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("activities.aquacare.button")} ↗
              </a>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
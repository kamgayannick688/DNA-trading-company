import { useState } from "react";
import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";

// "Qui sommes-nous ?" section. Photo: public/images/about/intro.jpg
export default function AboutIntro() {
  const { t } = useTranslation();
  const ref = useReveal();
  const [imgOk, setImgOk] = useState(true);

  return (
    <section className="section abi" id="about-intro" ref={ref}>
      <div className="container abi__grid">
        <div className="abi__text">
          <span className="eyebrow rv">{t("about.intro.label")}</span>
          <h2 className="rv" style={{ "--d": "0.08s" }}>
            {t("about.intro.title")}
          </h2>
          <p className="abi__lead rv" style={{ "--d": "0.16s" }}>
            {t("about.intro.p1")}
          </p>
          <p className="rv" style={{ "--d": "0.24s" }}>{t("about.intro.p2")}</p>
          <p className="rv" style={{ "--d": "0.32s" }}>{t("about.intro.p3")}</p>
          <p className="rv" style={{ "--d": "0.40s" }}>{t("about.intro.p4")}</p>
        </div>

        <div className="abi__media rv" style={{ "--d": "0.2s" }}>
          <div className="abi__photo">
            {imgOk && (
              <img
                src="/images/about/intro.jpg"
                alt={t("about.intro.imageAlt")}
                loading="lazy"
                onError={() => setImgOk(false)}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
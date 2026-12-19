import { useState } from "react";
import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";

// "Qui sommes-nous ?" section. Photo: public/images/about/intro.jpg
export default function AboutIntro() {
  const { t } = useTranslation();
  const ref = useReveal();
  const [imgOk, setImgOk] = useState(true);

  return (
    <section className="section abi" ref={ref}>
      <div className="container abi__grid">
        <div className="abi__text">
          <h2 className="rv">{t("about.intro.title")}</h2>
          <span className="abi__bar rv" style={{ "--d": "0.06s" }}></span>
                   <p className="rv" style={{ "--d": "0.14s" }}>
            {t("about.intro.p1")}
          </p>
          <p className="rv" style={{ "--d": "0.22s" }}>{t("about.intro.p2")}</p>
          <p className="rv" style={{ "--d": "0.30s" }}>{t("about.intro.p3")}</p>
          <p className="rv" style={{ "--d": "0.38s" }}>{t("about.intro.p4")}</p>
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
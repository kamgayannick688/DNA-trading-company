import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";

export default function HomeAbout() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className="section hw" ref={ref}>
      <div className="container">
        <div className="hw__grid">
          <header className="hw__head">
            <h2 className="rv">{t("home.who.title")}</h2>
            <span className="hw__bar rv" style={{ "--d": "0.06s" }}></span>
          </header>

          <div className="hw__body">
            <p className="rv" style={{ "--d": "0.1s" }}>{t("about.intro.p1")}</p>
            <p className="rv" style={{ "--d": "0.18s" }}>{t("about.intro.p4")}</p>
            <Link className="hb rv" style={{ "--d": "0.26s" }} to="/about">
              {t("home.who.link")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
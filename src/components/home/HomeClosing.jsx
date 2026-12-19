import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";

export default function HomeClosing() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className="hx" ref={ref}>
      <div className="container">
        <div className="hx__card rv">
          <div className="hx__text">
            <h2 className="hx__title">{t("home.closing.title")}</h2>
            <p className="hx__sub">{t("home.closing.text")}</p>
          </div>
          <Link className="btn btn--green" to="/contact">
            {t("home.closing.cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
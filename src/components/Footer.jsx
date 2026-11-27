import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../styles/footer.css";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h3 className="footer__brand">DNA <span>Trading</span> Company</h3>
          <p>{t("footer.tagline")}</p>
        </div>
        <div>
          <h4>{t("footer.pages")}</h4>
          <ul>
            <li><Link to="/">{t("nav.home")}</Link></li>
            <li><Link to="/about">{t("nav.about")}</Link></li>
            <li><Link to="/activities">{t("nav.activities")}</Link></li>
            <li><Link to="/products-services">{t("nav.products")}</Link></li>
            <li><Link to="/contact">{t("nav.contact")}</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          © 2026 DNA Trading Company. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}
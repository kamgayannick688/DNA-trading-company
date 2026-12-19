import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { pages } from "../config/navigation";
import "../styles/footer.css";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="ft">
      <div className="container ft__inner">
        <div className="ft__brand">
          <Link to="/" aria-label="DNA Trading Company">
            <img
              className="ft__logo"
              src="/images/logo-light.png"
              alt="DNA Trading Company"
            />
          </Link>
          <p className="ft__tagline">{t("footer.tagline")}</p>
        </div>

        <nav className="ft__links" aria-label={t("footer.pages")}>
          {pages.map((p) => (
            <Link key={p.key} to={p.path}>{t(p.labelKey)}</Link>
          ))}
        </nav>
      </div>

      <div className="ft__bottom">
        <div className="container">
          <p>&copy; {year} DNA Trading Company &mdash; {t("footer.rights")}</p>
        </div>
      </div>
    </footer>
  );
}
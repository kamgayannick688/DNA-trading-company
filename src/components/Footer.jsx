import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { pages } from "../config/navigation";
import "../styles/footer.css";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__name">
            DNA <em>Trading</em> Company
          </p>
          <p className="footer__tagline">{t("footer.tagline")}</p>
        </div>

        <nav className="footer__nav" aria-label={t("footer.pages")}>
          <ul>
            {pages.map((p) => (
              <li key={p.key}>
                <Link to={p.path}>{t(p.labelKey)}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>
            © {year} DNA Trading Company — {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
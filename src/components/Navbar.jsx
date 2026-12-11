import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { pages } from "../config/navigation";
import "../styles/navbar.css";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoOk, setLogoOk] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const changeLang = (lng) => {
    i18n.changeLanguage(lng);
    document.documentElement.lang = lng;
    try { localStorage.setItem("lang", lng); } catch (e) {}
  };

  const close = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" onClick={close} aria-label="DNA Trading Company">
          {logoOk ? (
            <img src="/images/logo-light.png" alt="DNA Trading Company" onError={() => setLogoOk(false)} />
          ) : (
            <span>DNA <em>Trading</em> Company</span>
          )}
        </Link>

        <nav>
          <ul className={`navbar__menu ${open ? "is-open" : ""}`}>
            {pages.map((p) => (
              <li key={p.key}>
                <NavLink to={p.path} end={p.path === "/"} className="navbar__link" onClick={close}>
                  {t(p.labelKey)}
                </NavLink>
              </li>
            ))}
            <li className="navbar__lang">
              <button className={i18n.language === "en" ? "is-active" : ""} onClick={() => changeLang("en")}>EN</button>
              <button className={i18n.language === "fr" ? "is-active" : ""} onClick={() => changeLang("fr")}>FR</button>
            </li>
            
          </ul>
        </nav>

        <button
          className={`navbar__burger ${open ? "is-open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
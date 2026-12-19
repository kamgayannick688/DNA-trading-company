import { useTranslation } from "react-i18next";
import useReveal from "../../hooks/useReveal";
import ContactIcon from "./ContactIcon";
import { contact } from "../../data/contactData";

export default function ContactCards() {
  const { t, i18n } = useTranslation();
  const ref = useReveal();
  const lang = i18n.language && i18n.language.startsWith("en") ? "en" : "fr";

  // Each card appears only when its detail is filled in contactData.js
  const cards = [];

  if (contact.whatsapp) {
    cards.push({
      key: "whatsapp",
      icon: "whatsapp",
      value: contact.whatsappLabel,
      href: `https://wa.me/${contact.whatsapp}`,
      external: true,
    });
  }

  if (contact.email) {
    cards.push({
      key: "email",
      icon: "email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      external: false,
    });
  }

  if (contact.hours[lang]) {
    cards.push({
      key: "hours",
      icon: "hours",
      value: contact.hours[lang],
    });
  }

  return (
    <section className="section ctc" ref={ref}>
      <div className="container">
        <header className="ctc__head">
          <h2 className="rv">{t("contact.intro.title")}</h2>
          <span className="ctc__bar rv" style={{ "--d": "0.06s" }}></span>
          <p className="ctc__text rv" style={{ "--d": "0.12s" }}>{t("contact.intro.text")}</p>
        </header>

        <div className="ctc__grid">
          {cards.map((c, i) => (
            <article key={c.key} className="cc rv" style={{ "--d": `${0.1 * (i + 1)}s` }}>
              <div className="cc__icon"><ContactIcon name={c.icon} /></div>
              <h3 className="cc__title">{t(`contact.${c.key}.title`)}</h3>
              <p className="cc__text">{t(`contact.${c.key}.text`)}</p>
              <p className="cc__value">{c.value}</p>
              {c.href && (
                <a
                  className="btn btn--green"
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener noreferrer" : undefined}
                >
                  {t(`contact.${c.key}.cta`)}
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
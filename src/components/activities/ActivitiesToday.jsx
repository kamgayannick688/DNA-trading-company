import { useTranslation, Trans } from "react-i18next";
import useReveal from "../../hooks/useReveal";

const challengeNums = ["01", "02", "03"];

// Each block fades in by itself when it scrolls into view
function Block({ className = "", children }) {
  const ref = useReveal();
  return <div className={className} ref={ref}>{children}</div>;
}

export default function ActivitiesToday() {
  const { t } = useTranslation();
  const a = "activities.today";

  return (
    <section className="section act-today">
      <div className="container">

        {/* Section heading */}
        <Block className="act-head">
          <h2 className="rv">{t(`${a}.title`)}</h2>
          <span className="act-bar rv" style={{ "--d": "0.06s" }}></span>
          <p className="act-head__text rv" style={{ "--d": "0.12s" }}>{t(`${a}.intro`)}</p>
        </Block>

        {/* Aqua Care: text on the left (figures inside), photo on the right */}
        <Block className="act-aqua">
          <div className="act-aqua__text">
            <span className="act-badge rv">{t(`${a}.aqua.badge`)}</span>
            <h3 className="act-aqua__title rv" style={{ "--d": "0.08s" }}>{t(`${a}.aqua.title`)}</h3>
            <p className="rv" style={{ "--d": "0.16s" }}>{t(`${a}.aqua.p1`)}</p>
            <p className="rv" style={{ "--d": "0.24s" }}>
              <Trans i18nKey={`${a}.aqua.imports`} components={{ b: <strong /> }} />
            </p>
            <p className="rv" style={{ "--d": "0.32s" }}>{t(`${a}.aqua.p2`)}</p>
          </div>

          <div className="act-aqua__media rv" style={{ "--d": "0.2s" }}>
            <svg className="act-aqua__fish" viewBox="0 0 64 40" aria-hidden="true">
              <path d="M4 20C16 6 36 6 46 20 36 34 16 34 4 20z M46 20l14-12v24z" />
            </svg>
            <img
              src="/images/activities/aquacare.jpg"
              alt="Aqua Care"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>
        </Block>

        {/* Key question */}
        <Block className="act-figures">
          <p className="act-question rv">{t(`${a}.aqua.question`)}</p>
        </Block>

        {/* Obstacles */}
        <Block className="act-block">
          <h3 className="act-sub rv">{t(`${a}.challenges.title`)}</h3>
          <p className="act-lead rv" style={{ "--d": "0.06s" }}>{t(`${a}.challenges.intro`)}</p>
          <div className="act-cards">
            {challengeNums.map((n, i) => (
              <article key={n} className="act-card rv" style={{ "--d": `${0.1 * (i + 1)}s` }}>
                <span className="act-card__num">{n}</span>
                <h4 className="act-card__title">{t(`${a}.challenges.items.${i}.title`)}</h4>
                <p className="act-card__text">{t(`${a}.challenges.items.${i}.text`)}</p>
              </article>
            ))}
          </div>
        </Block>

        {/* Vision + response */}
        <Block className="act-duo">
          <article className="act-panel act-panel--light rv">
            <h3 className="act-sub">{t(`${a}.vision.title`)}</h3>
            <p>{t(`${a}.vision.p1`)}</p>
            <p>{t(`${a}.vision.p2`)}</p>
          </article>
          <article className="act-panel act-panel--navy rv" style={{ "--d": "0.12s" }}>
            <h3 className="act-sub">{t(`${a}.response.title`)}</h3>
            <p>{t(`${a}.response.p1`)}</p>
            <p>{t(`${a}.response.p2`)}</p>
            <p>{t(`${a}.response.p3`)}</p>
          </article>
        </Block>

        {/* Key sentence */}
        <Block className="act-quote-wrap">
          <blockquote className="act-quote rv">
            <p className="act-quote__text">{t(`${a}.quote.text`)}</p>
            <p className="act-quote__sub">{t(`${a}.quote.sub`)}</p>
          </blockquote>
        </Block>

        {/* Partnership + link */}
        <Block className="act-partner-wrap">
          <div className="act-partner rv">
            <div className="act-partner__text">
              <h3 className="act-sub">{t(`${a}.partner.title`)}</h3>
              <p>{t(`${a}.partner.text`)}</p>
              <p>{t(`${a}.partner.text2`)}</p>
            </div>
            <a
              className="btn btn--green"
              href={t(`${a}.partner.url`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(`${a}.partner.cta`)}
            </a>
          </div>
        </Block>

      </div>
    </section>
  );
}
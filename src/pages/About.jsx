import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Hero from "../components/Hero";
import Reveal from "../components/Reveal";
import ValueIcon from "../components/ValueIcon";
import heroAbout from "../assets/images/about-hero.jpg";
import overviewImg from "../assets/images/about-overview.jpg";
import approachImg from "../assets/images/about-approach.jpg";
import "../styles/about.css";

const valueKeys = ["integrity", "innovation", "excellence", "customer", "professionalism", "reliability", "collaboration", "sustainability"];
const whyKeys = ["satisfaction", "quality", "relations", "personalized"];

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="page-enter">
      {/* 1. Hero */}
      <Hero
        size="md"
        image={heroAbout}
        label={t("about.hero.label")}
        title={t("about.hero.title")}
        text={t("about.hero.text")}
      >
        <a href="#story" className="btn btn--green">{t("about.hero.button")}</a>
      </Hero>

      {/* 2. Company Overview */}
      <section className="section container split">
        <Reveal direction="left" className="split__text">
          <p className="eyebrow">{t("about.overview.eyebrow")}</p>
          <h2>{t("about.overview.title")}</h2>
          {["p1", "p2", "p3", "p4"].map((k) => (
            <p key={k}>{t(`about.overview.${k}`)}</p>
          ))}
        </Reveal>
        <Reveal direction="right" className="split__media">
          <img src={overviewImg} alt="" loading="lazy" />
        </Reveal>
      </section>

      {/* 3. Our Story */}
      <section id="story" className="section section--grey">
        <Reveal className="container narrow">
          <p className="eyebrow">{t("about.story.eyebrow")}</p>
          <h2>{t("about.story.title")}</h2>
          <p>{t("about.story.text")}</p>
        </Reveal>
      </section>

      {/* 4 + 5. Vision and Mission */}
      <section className="section container">
        <div className="grid-2">
          <Reveal direction="left">
            <div className="card card--tall">
              <h3>{t("about.vision.title")}</h3>
              <p>{t("about.vision.text")}</p>
            </div>
          </Reveal>
          <Reveal direction="right">
            <div className="card card--tall">
              <h3>{t("about.mission.title")}</h3>
              <p>{t("about.mission.text")}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Core Values */}
      <section className="section section--grey">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{t("about.values.eyebrow")}</p>
            <h2>{t("about.values.title")}</h2>
          </Reveal>
          <div className="values">
            {valueKeys.map((k, i) => (
              <Reveal key={k} direction="zoom" delay={(i % 4) * 120}>
                <div className="value-card">
                  <div className="value-card__icon"><ValueIcon name={k} /></div>
                  <h3>{t(`about.values.${k}.title`)}</h3>
                  <p>{t(`about.values.${k}.text`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Our Approach */}
      <section className="section container split split--reverse">
        <Reveal direction="left" className="split__media">
          <img src={approachImg} alt="" loading="lazy" />
        </Reveal>
        <Reveal direction="right" className="split__text">
          <p className="eyebrow">{t("about.approach.eyebrow")}</p>
          <h2>{t("about.approach.title")}</h2>
          <p>{t("about.approach.text")}</p>
        </Reveal>
      </section>

      {/* 8. Why Choose Us */}
      <section className="section section--grey">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{t("about.why.eyebrow")}</p>
            <h2>{t("about.why.title")}</h2>
            <p>{t("about.why.text")}</p>
          </Reveal>
          <div className="why-grid">
            {whyKeys.map((k, i) => (
              <Reveal key={k} delay={i * 120}>
                <div className="why-item">
                  <span className="why-item__check">✓</span>
                  <div>
                    <h3>{t(`about.why.${k}.title`)}</h3>
                    <p>{t(`about.why.${k}.text`)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action (links to the Contact page) */}
      <section className="cta-band">
        <Reveal className="container">
          <h2>{t("about.cta.title")}</h2>
          <Link to="/contact" className="btn btn--green">{t("about.cta.button")}</Link>
        </Reveal>
      </section>
    </div>
  );
}
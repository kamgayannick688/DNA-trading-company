import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { activities } from "../../data/activitiesData";
import "../../styles/activities.css";

export default function ActivitiesIndex() {
  const { t } = useTranslation();
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    activities.forEach((a) => {
      const el = document.getElementById(a.key);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="aidx" aria-label={t("activities.indexLabel")}>
      <div className="container aidx__inner">
        {activities.map((a) => (
          <a
            key={a.key}
            href={`#${a.key}`}
            className={`aidx__chip ${active === a.key ? "is-active" : ""}`}
          >
            <span>{a.num}</span> {t(`activities.items.${a.key}.short`)}
          </a>
        ))}
      </div>
    </nav>
  );
}
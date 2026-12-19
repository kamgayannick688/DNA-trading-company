import { useState } from "react";
import { useTranslation } from "react-i18next";

// One person block: role bar, then round photo on the left and text on the right.
// The description comes from about.team.members.<key>.desc in fr.json / en.json.
// Until you add it, "Description à venir" / "Description coming soon" is shown.
export default function TeamCard({ member, delay }) {
  const { t } = useTranslation();
  const [missing, setMissing] = useState(false);
  const base = `about.team.members.${member.key}`;
  const name = t(`${base}.name`);

  return (
    <article className="pb rv" style={{ "--d": delay }}>
      <h3 className="pb__bar">{t(`${base}.role`)}</h3>

      <div className="pb__row">
        <div className="pb__photo">
          {!missing ? (
            <img
              src={member.photo}
              alt={name}
              style={{ objectPosition: member.focus }}
              onError={() => setMissing(true)}
            />
          ) : (
            <svg className="pb__silhouette" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="38" r="18" />
              <path d="M14 100c0-24 16-38 36-38s36 14 36 38z" />
            </svg>
          )}
        </div>

        <div className="pb__body">
          <h4 className="pb__name">{name}</h4>
          <span className="pb__line"></span>
          <p className="pb__desc">
            {t(`${base}.desc`, { defaultValue: t("about.team.descSoon") })}
          </p>
        </div>
      </div>
    </article>
  );
}
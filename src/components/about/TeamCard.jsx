import { useState } from "react";
import { useTranslation } from "react-i18next";

// One person card. Used for the large founder card and for the regular cards.
export default function TeamCard({ member, delay = 0 }) {
  const { t } = useTranslation();
  const [imgOk, setImgOk] = useState(true);

  const base = `about.team.members.${member.key}`;
  const name = t(`${base}.name`);
  const role = t(`${base}.role`);
  // Shows "Description à venir" until a real "desc" text is added in the JSON files.
  const desc = t(`${base}.desc`, { defaultValue: t("about.team.descSoon") });

  return (
    <article
      className={`tc rv ${member.featured ? "tc--featured" : ""}`}
      style={{ "--d": `${delay}s` }}
    >
      <div className="tc__photo">
        {imgOk ? (
          <img
            src={member.photo}
            alt={name}
            loading="lazy"
            style={{ objectPosition: member.focus }}
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className="tc__placeholder">
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="24" r="11" />
              <path d="M10 58c0-13 10-21 22-21s22 8 22 21z" />
            </svg>
            <span>{t("about.team.photoSoon")}</span>
          </div>
        )}
      </div>

      <div className="tc__body">
        <h3 className="tc__name">{name}</h3>
        <p className="tc__role">{role}</p>
        <p className="tc__desc">{desc}</p>
      </div>
    </article>
  );
}
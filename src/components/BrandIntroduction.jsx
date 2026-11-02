import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DirectionalArrow from "./DirectionalArrow";
import "./BrandIntroduction.css";

export default function BrandIntroduction() {
  const { t } = useTranslation();
  const { lang = "ar" } = useParams();

  return (
    <section id="about" className="brand section">
      <div className="brand__inner container">
        <div className="brand__grid">
          <div className="brand__media" data-reveal>
            <figure className="brand__figure">
              <img
                src="/images/about-craft.webp"
                alt={t("about.altCraft")}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="brand__caption">
                <span className="latin">{t("about.caption")}</span>
              </figcaption>
            </figure>
            <figure
              className="brand__figure brand__figure--overlay"
              data-reveal
              style={{ "--reveal-delay": "160ms" }}
            >
              <img
                src="/images/about-detail.webp"
                alt={t("about.altDetail")}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>

          <div className="brand__content" data-reveal style={{ "--reveal-delay": "140ms" }}>
            <p className="eyebrow">{t("about.eyebrow")}</p>
            <h2>
              {t("about.title")}
              <em>{t("about.titleEm")}</em>
            </h2>
            <p className="brand__lead">{t("about.lead")}</p>
            <p className="brand__text">{t("about.text1")}</p>
            <p className="brand__text">{t("about.text2")}</p>
            <div className="brand__actions">
              <Link className="btn btn--outline" to={`/${lang}#contact`}>
                {t("about.cta")}
                <DirectionalArrow size={17} strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

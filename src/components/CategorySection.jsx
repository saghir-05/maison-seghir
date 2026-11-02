import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DirectionalArrow from "./DirectionalArrow";
import { categories } from "../data/categories";
import { useLocalized } from "../hooks/useLocalized";
import "./CategorySection.css";

export default function CategorySection({ items = categories }) {
  const { t } = useTranslation();
  const { lang = "ar" } = useParams();
  const pick = useLocalized();

  return (
    <section id="categories" className="categories section section--ivory-deep">
      <div className="container">
        <header className="section-head" data-reveal>
          <div className="section-head__lead">
            <p className="eyebrow">{t("categories.eyebrow")}</p>
            <h2>
              {t("categories.title")}
              <em>{t("categories.titleEm")}</em>
            </h2>
            <p className="section-head__intro">{t("categories.intro")}</p>
          </div>
          <div className="section-head__aside">
            <span className="demo-chip">{t("categories.demoChip")}</span>
            <span className="section-head__latin latin">{t("categories.latin")}</span>
          </div>
        </header>

        <div className="categories__grid">
          {items.map((category, index) => (
            <Link
              key={category.id}
              to={`/${lang}${category.href}`}
              className="category-card"
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` }}
            >
              <div className="category-card__media">
                <img
                  src={category.image}
                  alt={pick(category.alt)}
                  loading="lazy"
                  decoding="async"
                />
                <span className="category-card__veil" aria-hidden="true" />
              </div>
              <div className="category-card__content">
                <div>
                  <p className="category-card__latin latin">{pick(category.latin)}</p>
                  <h3 className="category-card__name">{pick(category.name)}</h3>
                </div>
                <span className="category-card__cta">
                  {t("categories.browse")}
                  <DirectionalArrow size={16} strokeWidth={1.7} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

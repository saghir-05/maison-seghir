import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DirectionalArrow from "./DirectionalArrow";
import { useLocalized } from "../hooks/useLocalized";

export default function CategoryCard({ category, index = 0, eager = false, className = "" }) {
  const { t } = useTranslation();
  const { lang = "ar" } = useParams();
  const pick = useLocalized();

  return (
    <Link
      to={`/${lang}${category.href}`}
      className={`category-card${className ? ` ${className}` : ""}`}
      data-reveal
      style={{ "--reveal-delay": `${index * 70}ms` }}
    >
      <div className="category-card__media">
        <img
          src={category.image}
          alt={pick(category.alt)}
          loading={eager ? "eager" : "lazy"}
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
  );
}

import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DirectionalArrow from "./DirectionalArrow";
import { getCategoryById } from "../data/categories";
import { formatProductPrice } from "../data/products";
import { useLocalized } from "../hooks/useLocalized";

export default function ProductCard({
  product,
  eager = false,
  reveal = false,
  index = 0,
  className = "",
}) {
  const { t, i18n } = useTranslation();
  const { lang = "ar" } = useParams();
  const pick = useLocalized();
  const language = i18n.resolvedLanguage || i18n.language;
  const name = pick(product.name);
  const category = getCategoryById(product.categoryId);
  const price = formatProductPrice(product, language);
  const href = `/${lang}/product/${product.slug}`;
  const revealProps = reveal
    ? { "data-reveal": true, style: { "--reveal-delay": `${index * 70}ms` } }
    : {};

  return (
    <article className={`product-card${className ? ` ${className}` : ""}`} {...revealProps}>
      <Link
        className="product-card__media"
        to={href}
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={product.image}
          alt={pick(product.alt)}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
        <span className="product-card__overlay" aria-hidden="true" />
      </Link>
      <div className="product-card__body">
        <div className="product-card__meta">
          <p className="product-card__category">{category ? pick(category.name) : ""}</p>
          {price ? (
            <p className="product-card__price">{price}</p>
          ) : (
            <span className="product-card__pill">{t("products.priceOnRequest")}</span>
          )}
        </div>
        <h3 className="product-card__name">{name}</h3>
        <Link
          className="link-arrow product-card__cta"
          to={href}
          aria-label={t("products.discoverAria", { name })}
        >
          {t("products.discover")}
          <DirectionalArrow size={15} strokeWidth={1.7} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

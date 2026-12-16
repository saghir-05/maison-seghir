import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Breadcrumbs from "../components/Breadcrumbs";
import CategoryCard from "../components/CategoryCard";
import DirectionalArrow from "../components/DirectionalArrow";
import ProductCard from "../components/ProductCard";
import { usePageMeta } from "../hooks/usePageMeta";
import { fetchCategories, fetchCategoryBySlug } from "../services/catalog";
import { getBrandName } from "../data/site";
import { useLocalized } from "../hooks/useLocalized";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import NotFoundPage from "./NotFoundPage";
import "./DetailPages.css";

export default function CategoryPage() {
  const { lang = "ar", slug } = useParams();
  const { t, i18n } = useTranslation();
  const pick = useLocalized();
  const language = i18n.resolvedLanguage || i18n.language;
  const [category, setCategory] = useState(null);
  const [otherCategories, setOtherCategories] = useState([]);
  const [status, setStatus] = useState("loading");
  const brand = getBrandName(language);

  useRevealOnScroll(status);

  useEffect(() => {
    let active = true;
    setStatus("loading");

    Promise.all([fetchCategoryBySlug(slug), fetchCategories()])
      .then(([foundCategory, allCategories]) => {
        if (!active) return;
        setCategory(foundCategory);
        setOtherCategories(
          (allCategories || []).filter((item) => item.slug !== slug).slice(0, 3),
        );
        setStatus(foundCategory ? "ready" : "notfound");
      })
      .catch(() => {
        if (!active) return;
        setCategory(null);
        setOtherCategories([]);
        setStatus("notfound");
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const categoryProducts = category?.products ?? [];

  usePageMeta(
    category
      ? {
          title: `${pick(category.name)} | ${brand}`,
          description: pick(category.description),
          image: category.image,
        }
      : {
          title: `${t("notFound.title")} | ${brand}`,
          description: t("notFound.text"),
          robots: status === "notfound" ? "noindex, follow" : undefined,
        },
  );

  if (status === "loading") {
    return (
      <div className="collection-page collection-page--loading" aria-busy="true">
        <div className="container page-loading"><span className="page-loading__dot" aria-hidden="true" /></div>
      </div>
    );
  }

  if (status === "notfound" || !category) return <NotFoundPage />;

  return (
    <article className="collection-page">
      <header className="collection-hero">
        <div className="collection-hero__media">
          <img
            src={category.image}
            alt={pick(category.alt)}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <span className="collection-hero__veil" aria-hidden="true" />

        <div className="collection-hero__inner container">
          <Breadcrumbs
            items={[
              { label: t("breadcrumbs.home"), to: `/${lang}` },
              { label: t("breadcrumbs.collections"), to: `/${lang}#categories` },
              { label: pick(category.name) },
            ]}
            tone="light"
          />

          <div className="collection-hero__content" data-reveal>
            <p className="eyebrow eyebrow--light">{t("categoryPage.eyebrow")}</p>
            <h1>{pick(category.name)}</h1>
            <p className="collection-hero__latin latin">{pick(category.latin)}</p>
            <p className="collection-hero__desc">{pick(category.description)}</p>
            <div className="collection-hero__meta">
              <span className="collection-hero__count">
                {t("categoryPage.count", { count: categoryProducts.length })}
              </span>
              <span className="demo-chip">{t("categories.demoChip")}</span>
            </div>
            <p className="collection-hero__note">{t("categoryPage.demoNote")}</p>
          </div>
        </div>
      </header>

      <section className="section collection-body">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__lead">
              <p className="eyebrow">{t("categories.browse")}</p>
              <h2>{t("categoryPage.pieces")}</h2>
              <p className="section-head__intro">{t("categoryPage.piecesIntro")}</p>
            </div>
            <div className="section-head__aside">
              <span className="demo-chip">
                {t("categoryPage.count", { count: categoryProducts.length })}
              </span>
            </div>
          </header>

          {categoryProducts.length > 0 ? (
            <div className="product-grid">
              {categoryProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  reveal
                  index={index}
                  eager={index < 3}
                />
              ))}
            </div>
          ) : (
            <div className="collection-empty" data-reveal>
              <span className="collection-empty__mark" aria-hidden="true">
                •
              </span>
              <h3>{t("categoryPage.empty")}</h3>
              <p>{t("categoryPage.emptyHint")}</p>
              <Link className="btn btn--outline" to={`/${lang}#categories`}>
                {t("categoryPage.back")}
                <DirectionalArrow size={16} strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </div>
          )}

          {categoryProducts.length > 0 ? (
            <Link className="link-arrow collection-back" to={`/${lang}#categories`}>
              {t("categoryPage.back")}
              <DirectionalArrow direction="back" size={15} strokeWidth={1.7} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </section>

      {otherCategories.length > 0 ? (
        <section className="section section--ivory-deep collection-other">
          <div className="container">
            <header className="section-head" data-reveal>
              <div className="section-head__lead">
                <p className="eyebrow">{t("categories.eyebrow")}</p>
                <h2>{t("categoryPage.other")}</h2>
                <p className="section-head__intro">{t("categoryPage.otherIntro")}</p>
              </div>
            </header>

            <div className="categories__grid">
              {otherCategories.map((item, index) => (
                <CategoryCard key={item.id} category={item} index={index} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}

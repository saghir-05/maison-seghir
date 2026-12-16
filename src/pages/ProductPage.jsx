import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Breadcrumbs from "../components/Breadcrumbs";
import DirectionalArrow from "../components/DirectionalArrow";
import ProductCard from "../components/ProductCard";
import { usePageMeta } from "../hooks/usePageMeta";
import { useToast } from "../components/ToastContext";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { fetchCategoryBySlug, fetchProductBySlug } from "../services/catalog";
import { getBrandName, getWhatsAppLink } from "../data/site";
import { useLocalized } from "../hooks/useLocalized";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import NotFoundPage from "./NotFoundPage";
import "./DetailPages.css";

export default function ProductPage() {
  const { lang = "ar", slug } = useParams();
  const { t, i18n } = useTranslation();
  const pick = useLocalized();
  const notify = useToast();
  const language = i18n.resolvedLanguage || i18n.language;
  const [product, setProduct] = useState(null);
  const [category, setCategory] = useState(null);
  const [related, setRelated] = useState([]);
  const [status, setStatus] = useState("loading");
  const [gallerySelection, setGallerySelection] = useState({ slug, index: 0 });
  const whatsapp = getWhatsAppLink(language);
  const brand = getBrandName(language);

  useRevealOnScroll(status);

  useEffect(() => {
    let active = true;
    setStatus("loading");

    fetchProductBySlug(slug)
      .then(async (foundProduct) => {
        if (!active) return;
        if (!foundProduct) {
          setProduct(null);
          setCategory(null);
          setRelated([]);
          setStatus("notfound");
          return;
        }

        const categorySlug = foundProduct.category?.slug || foundProduct.categoryId;
        const foundCategory = categorySlug ? await fetchCategoryBySlug(categorySlug) : null;
        if (!active) return;

        const categoryProducts = foundCategory?.products ?? [];
        const relatedItems = categoryProducts
          .filter((item) => item.slug !== foundProduct.slug)
          .slice(0, 3);

        setProduct(foundProduct);
        setCategory(foundCategory || foundProduct.category || null);
        setRelated(relatedItems);
        setStatus("ready");
      })
      .catch(() => {
        if (!active) return;
        setProduct(null);
        setCategory(null);
        setRelated([]);
        setStatus("notfound");
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const gallery = product
    ? [
        {
          image: product.image,
          alt: pick(product.alt),
          label: t("productPage.galleryProduct"),
        },
        ...(category
          ? [
              {
                image: category.image,
                alt: pick(category.alt),
                label: t("productPage.galleryAmbiance"),
              },
            ]
          : []),
      ]
    : [];
  const activeImage = gallerySelection.slug === slug ? gallerySelection.index : 0;
  const currentImage = gallery[activeImage] ?? gallery[0];

  usePageMeta(
    product
      ? {
          title: `${pick(product.name)} | ${brand}`,
          description: pick(product.description),
          image: product.image,
          type: "product",
        }
      : {
          title: `${t("notFound.title")} | ${brand}`,
          description: t("notFound.text"),
          robots: status === "notfound" ? "noindex, follow" : undefined,
        },
  );

  if (status === "loading") {
    return (
      <div className="product-detail product-detail--loading" aria-busy="true">
        <div className="container page-loading"><span className="page-loading__dot" aria-hidden="true" /></div>
      </div>
    );
  }

  if (status === "notfound" || !product || !currentImage) return <NotFoundPage />;

  const backHref = category ? `/${lang}/category/${category.slug}` : `/${lang}#categories`;

  return (
    <article className="product-detail">
      <div className="container product-detail__shell">
        <div className="product-detail__crumbs" data-reveal>
          <Breadcrumbs
            items={[
              { label: t("breadcrumbs.home"), to: `/${lang}` },
              { label: t("breadcrumbs.collections"), to: `/${lang}#categories` },
              ...(category
                ? [{ label: pick(category.name), to: `/${lang}/category/${category.slug}` }]
                : []),
              { label: pick(product.name) },
            ]}
          />
        </div>

        <div className="product-detail__grid">
          <div className="product-gallery" data-reveal>
            <div className="product-gallery__main">
              <img
                src={currentImage.image}
                alt={currentImage.alt}
                fetchPriority="high"
                decoding="async"
              />
            </div>

            {gallery.length > 1 ? (
              <div className="product-gallery__thumbs" role="group" aria-label={t("productPage.gallery")}>
                {gallery.map((item, index) => (
                  <button
                    key={`${item.image}-${index}`}
                    type="button"
                    className={`product-gallery__thumb${index === activeImage ? " is-active" : ""}`}
                    onClick={() => setGallerySelection({ slug, index })}
                    aria-pressed={index === activeImage}
                    aria-label={item.label}
                  >
                    <img src={item.image} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="product-info" data-reveal style={{ "--reveal-delay": "110ms" }}>
            <p className="eyebrow">{category ? pick(category.name) : t("productPage.eyebrow")}</p>
            <h1>{pick(product.name)}</h1>
            {category ? (
              <p className="product-info__latin latin">{pick(category.latin)}</p>
            ) : null}
            <p className="product-info__desc">{pick(product.description)}</p>

            <p className="product-info__price">
              <span className="product-card__pill">{t("products.priceOnRequest")}</span>
            </p>

            <dl className="product-info__details">
              <div className="product-info__detail">
                <dt>{t("productPage.materials")}</dt>
                <dd>{pick(product.materials)}</dd>
              </div>
              <div className="product-info__detail">
                <dt>{t("productPage.dimensions")}</dt>
                <dd>{t("productPage.dimensionsPending")}</dd>
              </div>
              <div className="product-info__detail">
                <dt>{t("productPage.care")}</dt>
                <dd>{t("productPage.careNote")}</dd>
              </div>
            </dl>

            <div className="product-info__actions">
              {whatsapp ? (
                <a
                  className="btn btn--gold"
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={18} />
                  {t("productPage.request")}
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn--gold"
                  onClick={() => notify(t("productPage.requestToast"))}
                >
                  <WhatsAppIcon size={18} />
                  {t("productPage.request")}
                </button>
              )}
              <Link className="btn btn--outline" to={backHref}>
                {t("productPage.back")}
                <DirectionalArrow direction="back" size={16} strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </div>

            <p className="product-info__note">{t("productPage.demoNote")}</p>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="section section--ivory-deep product-related">
          <div className="container">
            <header className="section-head" data-reveal>
              <div className="section-head__lead">
                <p className="eyebrow">{t("products.eyebrow")}</p>
                <h2>{t("productPage.related")}</h2>
                <p className="section-head__intro">{t("productPage.relatedIntro")}</p>
              </div>
            </header>

            <div className="product-grid">
              {related.map((item, index) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  reveal
                  index={index}
                  eager={index < 3}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}

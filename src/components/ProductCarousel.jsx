import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import DirectionalArrow from "./DirectionalArrow";
import { getCategoryById } from "../data/categories";
import { products, formatProductPrice } from "../data/products";
import { useLocalized } from "../hooks/useLocalized";
import { useToast } from "./ToastContext";
import "./ProductCarousel.css";

export default function ProductCarousel({ items = products }) {
  const { t, i18n } = useTranslation();
  const pick = useLocalized();
  const language = i18n.resolvedLanguage || i18n.language;
  const track = useRef(null);
  const sectionRef = useRef(null);
  const notify = useToast();
  const [loadAll, setLoadAll] = useState(false);
  const [edges, setEdges] = useState({ prev: false, next: true });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const offset = Math.abs(el.scrollLeft);
    setEdges({ prev: offset > 4, next: offset < max - 4 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [measure]);

  // Off-screen cards in a horizontal rail are never fetched by native lazy
  // loading. Switch them to eager once the section approaches the viewport.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || loadAll) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadAll(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [loadAll]);

  const scrollBy = (direction) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector(".product-card");
    const step = card ? card.getBoundingClientRect().width + 18 : 320;
    const rtl = getComputedStyle(el).direction === "rtl";
    const delta = (direction === "next" ? 1 : -1) * step * (rtl ? -1 : 1);
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  if (!items.length) return null;

  return (
    <section id="products" className="products section" ref={sectionRef}>
      <div className="container">
        <header className="section-head" data-reveal>
          <div className="section-head__lead">
            <p className="eyebrow">{t("products.eyebrow")}</p>
            <h2>
              {t("products.title")}
              <em>{t("products.titleEm")}</em>
            </h2>
            <p className="section-head__intro">{t("products.intro")}</p>
          </div>
          <div className="section-head__aside">
            <span className="demo-chip">{t("products.demoChip")}</span>
            <span className="section-head__latin latin">{t("products.latin")}</span>
          </div>
        </header>

        <div className="products__frame" data-reveal style={{ "--reveal-delay": "120ms" }}>
          <div className="products__controls">
            <button
              type="button"
              className="products__ctrl"
              onClick={() => scrollBy("prev")}
              aria-label={t("products.prev")}
              disabled={!edges.prev}
            >
              <DirectionalArrow
                direction="back"
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              className="products__ctrl"
              onClick={() => scrollBy("next")}
              aria-label={t("products.next")}
              disabled={!edges.next}
            >
              <DirectionalArrow size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="products__track" ref={track}>
            {items.map((product) => {
              const name = pick(product.name);
              const category = getCategoryById(product.categoryId);
              const price = formatProductPrice(product, language);

              return (
                <article key={product.id} className="product-card">
                  <div className="product-card__media">
                    <img
                      src={product.image}
                      alt={pick(product.alt)}
                      loading={loadAll ? "eager" : "lazy"}
                      decoding="async"
                    />
                    <span className="product-card__overlay" aria-hidden="true" />
                  </div>
                  <div className="product-card__body">
                    <div className="product-card__meta">
                      <p className="product-card__category">
                        {category ? pick(category.name) : ""}
                      </p>
                      {price ? (
                        <p className="product-card__price">{price}</p>
                      ) : (
                        <span className="product-card__pill">{t("products.priceOnRequest")}</span>
                      )}
                    </div>
                    <h3 className="product-card__name">{name}</h3>
                    <button
                      type="button"
                      className="link-arrow product-card__cta"
                      onClick={() => notify(t("products.toast"))}
                      aria-label={t("products.discoverAria", { name })}
                    >
                      {t("products.discover")}
                      <DirectionalArrow size={15} strokeWidth={1.7} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

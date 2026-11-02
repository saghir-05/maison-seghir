import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { products, formatProductPrice } from "../data/products";
import { useToast } from "./ToastContext";
import "./ProductCarousel.css";

export default function ProductCarousel({ items = products }) {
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
            <p className="eyebrow">مجموعتنا</p>
            <h2>
              انتقاءٌ يروي
              <em> حكاية الدفء</em>
            </h2>
            <p className="section-head__intro">
              قطع مختارة لخلق مساحات أكثر هدوءاً، أكثر دفئاً، وأصدق تعبيراً عن ذوقكم. المحتوى أدناه
              تجريبي، وسيُستبدل بالكتالوج الرسمي فور اعتماده.
            </p>
          </div>
          <div className="section-head__aside">
            <span className="demo-chip">أسماء وصور تجريبية</span>
            <span className="section-head__latin latin">Selected Pieces</span>
          </div>
        </header>

        <div className="products__frame" data-reveal style={{ "--reveal-delay": "120ms" }}>
          <div className="products__controls">
            <button
              type="button"
              className="products__ctrl"
              onClick={() => scrollBy("prev")}
              aria-label="المنتجات السابقة"
              disabled={!edges.prev}
            >
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="products__ctrl"
              onClick={() => scrollBy("next")}
              aria-label="المنتجات التالية"
              disabled={!edges.next}
            >
              <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="products__track" ref={track}>
            {items.map((product) => {
              const price = formatProductPrice(product);
              return (
                <article key={product.id} className="product-card">
                  <div className="product-card__media">
                    <img
                      src={product.image}
                      alt={product.alt}
                      loading={loadAll ? "eager" : "lazy"}
                      decoding="async"
                    />
                    <span className="product-card__overlay" aria-hidden="true" />
                  </div>
                  <div className="product-card__body">
                    <div className="product-card__meta">
                      <p className="product-card__category">{product.category}</p>
                      {price ? (
                        <p className="product-card__price">{price}</p>
                      ) : (
                        <span className="product-card__pill">السعر عند الاستفسار</span>
                      )}
                    </div>
                    <h3 className="product-card__name">{product.name}</h3>
                    <button
                      type="button"
                      className="link-arrow product-card__cta"
                      onClick={() =>
                        notify(
                          "صفحة تفاصيل المنتج ستُضاف في المرحلة التالية، بعد اعتماد الكتالوج الرسمي.",
                        )
                      }
                      aria-label={`اكتشف المنتج: ${product.name}`}
                    >
                      اكتشف المنتج
                      <ArrowLeft size={15} strokeWidth={1.7} aria-hidden="true" />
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

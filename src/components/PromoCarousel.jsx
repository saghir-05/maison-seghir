import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DirectionalArrow from "./DirectionalArrow";
import { promotions } from "../data/promotions";
import { useDirection } from "../hooks/useDirection";
import { useLocalized } from "../hooks/useLocalized";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import "./PromoCarousel.css";

const INTERVAL = 6500;
const FADE = 850;

export default function PromoCarousel({ slides = promotions }) {
  const { t } = useTranslation();
  const { lang = "ar" } = useParams();
  const pick = useLocalized();
  const rtl = useDirection() === "rtl";
  const reducedMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const timer = useRef(null);
  const busy = useRef(false);

  const PrevIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;

  const goTo = useCallback(
    (index) => {
      if (busy.current || index === active) return;
      busy.current = true;
      setTransitioning(true);

      window.setTimeout(() => {
        setActive(index);
        window.setTimeout(() => {
          setTransitioning(false);
          busy.current = false;
        }, FADE - 40);
      }, 60);
    },
    [active],
  );

  const next = useCallback(() => goTo((active + 1) % slides.length), [active, slides.length, goTo]);
  const prev = useCallback(
    () => goTo((active - 1 + slides.length) % slides.length),
    [active, slides.length, goTo],
  );

  useEffect(() => {
    if (reducedMotion || slides.length <= 1) return undefined;
    timer.current = window.setInterval(next, INTERVAL);
    return () => window.clearInterval(timer.current);
  }, [next, reducedMotion, slides.length]);

  const pause = useCallback(() => window.clearInterval(timer.current), []);
  const resume = useCallback(() => {
    if (reducedMotion || slides.length <= 1) return;
    window.clearInterval(timer.current);
    timer.current = window.setInterval(next, INTERVAL);
  }, [next, reducedMotion, slides.length]);

  if (!slides.length) return null;
  const slide = slides[active];

  return (
    <section className="promo" aria-labelledby="promo-title">
      <div
        className="promo__stage"
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocusCapture={pause}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) resume();
        }}
      >
        {slides.map((item, index) => (
          <article
            key={item.id}
            className={`promo__slide${index === active ? " is-active" : ""}${transitioning && index === active ? " is-out" : ""}`}
            aria-hidden={index !== active}
            style={{ "--promo-img": `url(${item.image})` }}
          >
            <div className="promo__backdrop" aria-hidden="true" />
          </article>
        ))}

        <div className="promo__overlay container">
          <div className="promo__content" data-reveal>
            <p className="eyebrow eyebrow--light">{pick(slide.eyebrow)}</p>
            <h2 id="promo-title">{pick(slide.title)}</h2>
            <p className="promo__desc">{pick(slide.description)}</p>
            <div className="promo__actions">
              <Link className="btn btn--light" to={`/${lang}${slide.cta.href}`}>
                {pick(slide.cta.label)}
                <DirectionalArrow size={17} strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="promo__rail" data-reveal style={{ "--reveal-delay": "120ms" }}>
            <div className="promo__controls">
              <button
                type="button"
                className="promo__ctrl"
                onClick={prev}
                aria-label={t("promo.prev")}
              >
                <PrevIcon size={19} strokeWidth={1.4} aria-hidden="true" />
              </button>
              <span className="promo__count">
                <span className="promo__count-current">{String(active + 1).padStart(2, "0")}</span>
                <span className="promo__count-sep">/</span>
                <span>{String(slides.length).padStart(2, "0")}</span>
              </span>
              <button
                type="button"
                className="promo__ctrl"
                onClick={next}
                aria-label={t("promo.next")}
              >
                <NextIcon size={19} strokeWidth={1.4} aria-hidden="true" />
              </button>
            </div>

            <div className="promo__dots" role="tablist" aria-label={t("promo.tablist")}>
              {slides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={index === active}
                  aria-label={t("promo.slideLabel", {
                    index: index + 1,
                    title: pick(item.title),
                  })}
                  className={`promo__dot${index === active ? " is-active" : ""}`}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

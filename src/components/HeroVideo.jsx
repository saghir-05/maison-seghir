import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DirectionalArrow from "./DirectionalArrow";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useMediaQuery } from "../hooks/useMediaQuery";
import "./HeroVideo.css";

const DESKTOP_VIDEO = "/media/hero-desktop.mp4";
const MOBILE_VIDEO = "/media/hero-mobile.mp4";
const DESKTOP_POSTER = "/images/hero-poster.webp";
const MOBILE_POSTER = "/images/hero-poster-mobile.webp";

export default function HeroVideo() {
  const { t } = useTranslation();
  const { lang = "ar" } = useParams();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const poster = isMobile ? MOBILE_POSTER : DESKTOP_POSTER;
  const src = isMobile ? MOBILE_VIDEO : DESKTOP_VIDEO;

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || reducedMotion || videoFailed) return undefined;

    let inView = true;
    const play = () => {
      if (document.hidden || !inView) return;
      const promise = video.play();
      if (promise) promise.catch(() => {});
    };
    const pause = () => video.pause();

    const onVisibility = () => {
      if (document.hidden) pause();
      else play();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) play();
        else pause();
      },
      { threshold: 0.05 },
    );

    observer.observe(section);
    video.addEventListener("loadeddata", play);
    document.addEventListener("visibilitychange", onVisibility);
    play();

    return () => {
      observer.disconnect();
      video.removeEventListener("loadeddata", play);
      document.removeEventListener("visibilitychange", onVisibility);
      video.pause();
    };
  }, [reducedMotion, videoFailed, src]);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" ref={sectionRef}>
      <div className="hero__media">
        <img
          className={`hero__poster${videoReady && !videoFailed ? " is-hidden" : ""}`}
          src={poster}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          width={isMobile ? 1080 : 1920}
          height={isMobile ? 1620 : 1080}
        />

        {!reducedMotion && !videoFailed ? (
          <video
            ref={videoRef}
            className={`hero__video${videoReady ? " is-ready" : ""}`}
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            disableRemotePlayback
            disablePictureInPicture
            tabIndex={-1}
            aria-hidden="true"
            onLoadedData={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          />
        ) : null}

        <div className="hero__veil" aria-hidden="true" />
        <div className="hero__grain" aria-hidden="true" />
      </div>

      <div className="hero__content container">
        <div className="hero__copy">
          <p className="hero__kicker">
            <span className="hero__kicker-line" aria-hidden="true" />
            <span className="latin">Maison Seghir</span>
            <span className="hero__kicker-dot" aria-hidden="true">
              ◆
            </span>
            <span className="hero__kicker-ar">{t("brand.country")}</span>
          </p>

          <h1 id="hero-title" className="hero__title">
            {t("hero.titleLine1")}
            <br />
            <span className="hero__title-second">
              {t("hero.titleLine2")}
              <span className="hero__title-dot">.</span>
            </span>
          </h1>

          <p className="hero__lede">{t("hero.lede")}</p>

          <div className="hero__actions">
            <Link className="btn btn--light" to={`/${lang}#products`}>
              {t("hero.ctaPrimary")}
              <DirectionalArrow size={17} strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <Link className="btn btn--ghost" to={`/${lang}#contact`}>
              {t("hero.ctaSecondary")}
            </Link>
          </div>
        </div>

        <ul className="hero__meta" aria-label={t("hero.valuesLabel")}>
          <li>
            <span className="hero__meta-index" aria-hidden="true">
              01
            </span>
            <span>{t("hero.value1")}</span>
          </li>
          <li>
            <span className="hero__meta-index" aria-hidden="true">
              02
            </span>
            <span>{t("hero.value2")}</span>
          </li>
          <li>
            <span className="hero__meta-index" aria-hidden="true">
              03
            </span>
            <span>{t("hero.value3")}</span>
          </li>
        </ul>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span className="latin hero__scroll-label">{t("hero.scroll")}</span>
      </div>

      <div className="hero__edge" aria-hidden="true" />
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useMediaQuery } from "../hooks/useMediaQuery";
import "./HeroVideo.css";

const DESKTOP_VIDEO = "/media/hero-desktop.mp4";
const MOBILE_VIDEO = "/media/hero-mobile.mp4";
const DESKTOP_POSTER = "/images/hero-poster.webp";
const MOBILE_POSTER = "/images/hero-poster-mobile.webp";

export default function HeroVideo() {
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
            <span className="latin">Darna Concept</span>
            <span className="hero__kicker-dot" aria-hidden="true">
              ◆
            </span>
            <span className="hero__kicker-ar">المغرب</span>
          </p>

          <h1 id="hero-title" className="hero__title">
            للبيت روح،
            <br />
            <span className="hero__title-second">
              وللجمال حكاية<span className="hero__title-dot">.</span>
            </span>
          </h1>

          <p className="hero__lede">اكتشفوا تفاصيل تضيف إلى بيوتكم لمسة من الجمال والأناقة.</p>

          <div className="hero__actions">
            <a className="btn btn--light" href="#products">
              اكتشفوا مجموعتنا
              <ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#contact">
              تواصلوا معنا
            </a>
          </div>
        </div>

        <ul className="hero__meta" aria-label="قيم المجموعة">
          <li>
            <span className="hero__meta-index" aria-hidden="true">
              01
            </span>
            <span>انتقاء بعناية</span>
          </li>
          <li>
            <span className="hero__meta-index" aria-hidden="true">
              02
            </span>
            <span>حرفة مغربية</span>
          </li>
          <li>
            <span className="hero__meta-index" aria-hidden="true">
              03
            </span>
            <span>تفاصيل معاصرة</span>
          </li>
        </ul>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span className="latin hero__scroll-label">Scroll</span>
      </div>

      <div className="hero__edge" aria-hidden="true" />
    </section>
  );
}

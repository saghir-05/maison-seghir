import { siteConfig } from "../data/site";

/**
 * Temporary typographic wordmark.
 * The official Darna Concept logo has not been supplied yet — this text
 * lockup is a placeholder, not a new brand mark. Set
 * `siteConfig.brand.logoUrl` to an image in /public/images to swap it in.
 */
export default function Logo({ tone = "light", asLink = true }) {
  const wordmark = (
    <>
      <span className="logo__latin" dir="ltr">
        <span className="logo__name">Darna</span>
        <span className="logo__sub">Concept</span>
      </span>
      <span className="logo__rule" aria-hidden="true" />
      <span className="logo__ar" aria-hidden="true">
        دارنا
      </span>
    </>
  );

  const content = siteConfig.brand.logoUrl ? (
    <img
      className="logo__img"
      src={siteConfig.brand.logoUrl}
      alt="Darna Concept — دارنا كونسبت"
      decoding="async"
    />
  ) : (
    wordmark
  );

  if (!asLink) {
    return <div className={`logo logo--${tone}`}>{content}</div>;
  }

  return (
    <a href="#home" className={`logo logo--${tone}`}>
      {content}
      <span className="sr-only">العودة إلى أعلى الصفحة</span>
    </a>
  );
}

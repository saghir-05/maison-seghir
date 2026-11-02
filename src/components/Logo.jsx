import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { siteConfig } from "../data/site";

/**
 * Temporary typographic wordmark for the Maison Seghir concept.
 * The official logo has not been designed yet — set
 * `siteConfig.brand.logoUrl` to an image in /public/images to swap it in.
 */
export default function Logo({ tone = "light", asLink = true }) {
  const { t } = useTranslation();
  const { lang = "ar" } = useParams();
  const [firstName, ...rest] = siteConfig.brand.nameLatin.split(" ");
  const familyName = rest.join(" ");

  const wordmark = (
    <>
      <span className="logo__latin" dir="ltr">
        <span className="logo__name">{firstName}</span>
        <span className="logo__sub">{familyName}</span>
      </span>
      <span className="logo__rule" aria-hidden="true" />
      <span className="logo__ar" aria-hidden="true" lang="ar" dir="rtl">
        {siteConfig.brand.nameAr}
      </span>
    </>
  );

  const content = siteConfig.brand.logoUrl ? (
    <img
      className="logo__img"
      src={siteConfig.brand.logoUrl}
      alt={`${siteConfig.brand.nameLatin} — ${siteConfig.brand.nameAr}`}
      decoding="async"
    />
  ) : (
    wordmark
  );

  if (!asLink) {
    return <div className={`logo logo--${tone}`}>{content}</div>;
  }

  return (
    <Link to={`/${lang}`} className={`logo logo--${tone}`}>
      {content}
      <span className="sr-only">{t("a11y.home")}</span>
    </Link>
  );
}

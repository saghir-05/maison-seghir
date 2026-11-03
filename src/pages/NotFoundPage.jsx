import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DirectionalArrow from "../components/DirectionalArrow";
import { usePageMeta } from "../hooks/usePageMeta";
import { getBrandName } from "../data/site";

export default function NotFoundPage() {
  const { t, i18n } = useTranslation();
  const { lang = "ar" } = useParams();
  const language = i18n.resolvedLanguage || i18n.language;

  usePageMeta({
    title: `${t("notFound.title")} | ${getBrandName(language)}`,
    description: t("notFound.text"),
    robots: "noindex, follow",
  });

  return (
    <section className="not-found section">
      <div className="container not-found__inner">
        <p className="eyebrow">{t("notFound.eyebrow")}</p>
        <h1>{t("notFound.title")}</h1>
        <p className="not-found__text">{t("notFound.text")}</p>
        <Link className="btn btn--outline" to={`/${lang}`}>
          {t("notFound.cta")}
          <DirectionalArrow size={16} strokeWidth={1.8} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

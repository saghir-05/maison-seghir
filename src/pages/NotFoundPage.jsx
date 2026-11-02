import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DirectionalArrow from "../components/DirectionalArrow";

export default function NotFoundPage() {
  const { t } = useTranslation();
  const { lang = "ar" } = useParams();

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

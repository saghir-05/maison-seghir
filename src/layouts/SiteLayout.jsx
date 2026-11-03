import { Navigate, Outlet, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import ScrollManager from "../components/ScrollManager";
import { usePageMetaValue } from "../hooks/usePageMeta";
import { useLocaleSync } from "../hooks/useLocaleSync";
import { DEFAULT_LANGUAGE, isSupportedLanguage } from "../i18n/languages";

export default function SiteLayout() {
  const { lang } = useParams();
  const { t } = useTranslation();
  const valid = isSupportedLanguage(lang);
  const pageMeta = usePageMetaValue();

  useLocaleSync(valid ? lang : DEFAULT_LANGUAGE, pageMeta);

  if (!valid) {
    return <Navigate to={`/${DEFAULT_LANGUAGE}`} replace />;
  }

  return (
    <>
      <ScrollManager />
      <a className="skip-link" href="#main">
        {t("a11y.skip")}
      </a>

      <Navbar />

      <main id="main">
        <Outlet />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

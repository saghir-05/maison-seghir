import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import SiteLayout from "./layouts/SiteLayout";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import ProductPage from "./pages/ProductPage";
import NotFoundPage from "./pages/NotFoundPage";
import { PageMetaProvider } from "./components/PageMetaProvider";
import { DEFAULT_LANGUAGE, detectPreferredLanguage } from "./i18n/languages";

function RootRedirect() {
  const { hash } = useLocation();
  const language = detectPreferredLanguage();

  return <Navigate to={`/${language}${hash}`} replace />;
}

export default function App() {
  return (
    <PageMetaProvider>
      <Routes>
        <Route path="/" element={<RootRedirect />} />

        <Route path="/:lang" element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="category/:slug" element={<CategoryPage />} />
          <Route path="product/:slug" element={<ProductPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="*" element={<Navigate to={`/${DEFAULT_LANGUAGE}`} replace />} />
      </Routes>
    </PageMetaProvider>
  );
}

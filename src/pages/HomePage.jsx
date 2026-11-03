import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import { usePageMeta } from "../hooks/usePageMeta";
import HeroVideo from "../components/HeroVideo";
import PromoCarousel from "../components/PromoCarousel";
import CategorySection from "../components/CategorySection";
import ProductCarousel from "../components/ProductCarousel";
import BrandIntroduction from "../components/BrandIntroduction";
import EditorialQuote, { ContactCta } from "../components/EditorialQuote";

export default function HomePage() {
  useRevealOnScroll();
  usePageMeta();
  const { i18n } = useTranslation();

  // Re-read the localised copy when the visitor switches language without
  // leaving the homepage.
  useEffect(() => {
    document.documentElement.dataset.language = i18n.resolvedLanguage || i18n.language;
  }, [i18n.language, i18n.resolvedLanguage]);

  return (
    <>
      <HeroVideo />
      <PromoCarousel />
      <CategorySection />
      <ProductCarousel />
      <BrandIntroduction />
      <EditorialQuote />
      <ContactCta />
    </>
  );
}

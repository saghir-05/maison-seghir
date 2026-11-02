import Navbar from "./components/Navbar";
import HeroVideo from "./components/HeroVideo";
import PromoCarousel from "./components/PromoCarousel";
import CategorySection from "./components/CategorySection";
import ProductCarousel from "./components/ProductCarousel";
import BrandIntroduction from "./components/BrandIntroduction";
import EditorialQuote, { ContactCta } from "./components/EditorialQuote";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";

export default function App() {
  useRevealOnScroll();

  return (
    <>
      <a className="skip-link" href="#main">
        تخطوا إلى المحتوى
      </a>

      <Navbar />

      <main id="main">
        <HeroVideo />
        <PromoCarousel />
        <CategorySection />
        <ProductCarousel />
        <BrandIntroduction />
        <EditorialQuote />
        <ContactCta />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

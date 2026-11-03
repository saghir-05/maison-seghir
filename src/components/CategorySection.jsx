import { useTranslation } from "react-i18next";
import CategoryCard from "./CategoryCard";
import { categories } from "../data/categories";
import "./CategorySection.css";

export default function CategorySection({ items = categories }) {
  const { t } = useTranslation();

  return (
    <section id="categories" className="categories section section--ivory-deep">
      <div className="container">
        <header className="section-head" data-reveal>
          <div className="section-head__lead">
            <p className="eyebrow">{t("categories.eyebrow")}</p>
            <h2>
              {t("categories.title")}
              <em>{t("categories.titleEm")}</em>
            </h2>
            <p className="section-head__intro">{t("categories.intro")}</p>
          </div>
          <div className="section-head__aside">
            <span className="demo-chip">{t("categories.demoChip")}</span>
            <span className="section-head__latin latin">{t("categories.latin")}</span>
          </div>
        </header>

        <div className="categories__grid">
          {items.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

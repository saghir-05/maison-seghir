import { categories } from "../data/categories";
import { ArrowLeft } from "lucide-react";
import "./CategorySection.css";

export default function CategorySection({ items = categories }) {
  return (
    <section id="categories" className="categories section section--ivory-deep">
      <div className="container">
        <header className="section-head" data-reveal>
          <div className="section-head__lead">
            <p className="eyebrow">المجموعات</p>
            <h2>
              ابحثوا عن
              <em> اللمسة المناسبة</em>
            </h2>
            <p className="section-head__intro">
              ستُعدّل هذه المجموعات وفقاً للكتالوج المعتمد. كل قسم صُمم ليحافظ على الإيقاع الهادئ
              للموقع مع سهولة التحديث مستقبلاً.
            </p>
          </div>
          <div className="section-head__aside">
            <span className="demo-chip">مجموعات مؤقتة</span>
            <span className="section-head__latin latin">Collections</span>
          </div>
        </header>

        <div className="categories__grid">
          {items.map((category, index) => (
            <a
              key={category.id}
              href={category.href}
              className="category-card"
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` }}
            >
              <div className="category-card__media">
                <img src={category.image} alt={category.alt} loading="lazy" decoding="async" />
                <span className="category-card__veil" aria-hidden="true" />
              </div>
              <div className="category-card__content">
                <div>
                  <p className="category-card__latin latin">{category.latin}</p>
                  <h3 className="category-card__name">{category.name}</h3>
                </div>
                <span className="category-card__cta">
                  تصفحوا
                  <ArrowLeft size={16} strokeWidth={1.7} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

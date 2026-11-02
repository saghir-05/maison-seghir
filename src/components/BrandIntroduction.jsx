import { ArrowLeft } from "lucide-react";
import "./BrandIntroduction.css";

export default function BrandIntroduction() {
  return (
    <section id="about" className="brand section">
      <div className="brand__inner container">
        <div className="brand__grid">
          <div className="brand__media" data-reveal>
            <figure className="brand__figure">
              <img
                src="/images/about-craft.webp"
                alt="يد حرفية تشكل الفخار على دولاب الخزف"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="brand__caption">
                <span className="latin">Artisanat marocain</span>
              </figcaption>
            </figure>
            <figure className="brand__figure brand__figure--overlay" data-reveal style={{ "--reveal-delay": "160ms" }}>
              <img
                src="/images/about-detail.webp"
                alt="أطباق سيراميك ذات طابع دافئ"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>

          <div className="brand__content" data-reveal style={{ "--reveal-delay": "140ms" }}>
            <p className="eyebrow">من نحن</p>
            <h2>
              روح البيت
              <em> في كل تفصيل</em>
            </h2>
            <p className="brand__lead">
              دارنا كونسبت قصة انتقاء تهدف إلى جمع أرقى القطع من الديكور، وفنون المائدة،
              ومستلزمات المنزل، حيث يلتقي التراث المغربي بالذوق المعاصر.
            </p>
            <p className="brand__text">
              نؤمن بأن الجمال يكمن في الهدوء: في ملمس السيراميك، في دفء الخشب، وفي ضوء هادئ
              يملأ المساحة. كل قطعة تُختار بعناية لإضفاء لمسة من الأناقة الدافئة على روتين الحياة
              اليومي، دون إفراط، ودون زينة زائدة.
            </p>
            <p className="brand__text">
              هذا الموقع نموذج أولي لعرض رؤية العلامة — بعض التفاصيل قيد التحقق، وسيُكملها المحتوى
              الرسمي قريباً.
            </p>
            <div className="brand__actions">
              <a className="btn btn--outline" href="#contact">
                تواصلوا مع دارنا كونسبت
                <ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

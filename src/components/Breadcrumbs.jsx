import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Breadcrumbs({ items, tone = "dark" }) {
  const { t } = useTranslation();

  return (
    <nav
      className={`breadcrumbs${tone === "light" ? " breadcrumbs--light" : ""}`}
      aria-label={t("breadcrumbs.label")}
    >
      <ol>
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`}>
              {item.to && !current ? (
                <Link to={item.to}>{item.label}</Link>
              ) : (
                <span aria-current={current ? "page" : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

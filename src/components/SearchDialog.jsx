import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Modal from "./Modal";
import DirectionalArrow from "./DirectionalArrow";
import { fetchCategories, searchCatalog } from "../services/catalog";
import { useLocalized } from "../hooks/useLocalized";
import "./Dialogs.css";

export default function SearchDialog({ open, onClose }) {
  const { t } = useTranslation();
  const { lang = "ar" } = useParams();
  const pick = useLocalized();
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [results, setResults] = useState([]);
  const [catalogCategories, setCatalogCategories] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    let active = true;
    fetchCategories().then((items) => {
      if (active) setCatalogCategories(items || []);
    });
    return () => {
      active = false;
    };
  }, []);

  const close = () => {
    onClose();
    setSearched(false);
    setQuery("");
    setResults([]);
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    const found = await searchCatalog(trimmed);
    const productResults = (found.products || []).slice(0, 4).map((product) => {
      const categoryName = product.category ? pick(product.category.name) : "";
      return {
        key: `product-${product.id}`,
        kind: "product",
        name: pick(product.name),
        meta: categoryName,
        image: product.image,
        to: `/${lang}/product/${product.slug}`,
      };
    });

    const categoryResults = (found.categories || []).slice(0, 3).map((category) => ({
      key: `category-${category.id}`,
      kind: "category",
      name: pick(category.name),
      meta: pick(category.description),
      image: category.image,
      to: `/${lang}${category.href}`,
    }));

    setResults([...productResults, ...categoryResults]);
    setSearched(true);
  };

  return (
    <Modal
      open={open}
      onClose={close}
      className="search-dialog"
      labelledBy="search-title"
      closeOnBackdrop
    >
      <div className="search-dialog__inner">
        <div className="search-dialog__head">
          <div>
            <p className="eyebrow">{t("search.eyebrow")}</p>
            <h2 id="search-title">{t("search.title")}</h2>
          </div>
          <button
            type="button"
            className="dialog__close"
            onClick={close}
            aria-label={t("search.close")}
          >
            <X size={21} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <form className="search-dialog__form" role="search" onSubmit={handleSearch}>
          <Search
            size={24}
            strokeWidth={1.4}
            aria-hidden="true"
            className="search-dialog__icon"
          />
          <label htmlFor="site-search" className="sr-only">
            {t("search.label")}
          </label>
          <input
            id="site-search"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSearched(false);
            }}
            placeholder={t("search.placeholder")}
            autoComplete="off"
          />
          <button type="submit" className="search-dialog__submit">
            {t("search.submit")}
            <DirectionalArrow size={17} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </form>

        {searched ? (
          results.length > 0 ? (
            <div className="search-dialog__results">
              <p className="search-dialog__label" role="status">
                {t("search.resultsLabel")}
              </p>
              <ul className="search-dialog__result-list">
                {results.map((result) => (
                  <li key={result.key}>
                    <Link className="search-result" to={result.to} onClick={close}>
                      <span className="search-result__media">
                        <img src={result.image} alt="" loading="lazy" decoding="async" />
                      </span>
                      <span className="search-result__body">
                        <span className="search-result__kind">
                          {t(
                            result.kind === "product"
                              ? "search.productLabel"
                              : "search.categoryLabel",
                          )}
                        </span>
                        <span className="search-result__name">{result.name}</span>
                        {result.meta ? (
                          <span className="search-result__meta">{result.meta}</span>
                        ) : null}
                      </span>
                      <DirectionalArrow
                        className="search-result__arrow"
                        size={18}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="search-dialog__status" role="status">
              <strong>{t("search.noResults")}</strong>
              <span>{t("search.noResultsHint")}</span>
            </div>
          )
        ) : (
          <p className="search-dialog__hint">{t("search.hint")}</p>
        )}

        <div className="search-dialog__collections">
          <p className="search-dialog__label">{t("search.collectionsLabel")}</p>
          <ul className="search-dialog__chips">
            {catalogCategories.map((category) => (
              <li key={category.id}>
                <Link
                  className="search-dialog__chip"
                  to={`/${lang}${category.href}`}
                  onClick={close}
                >
                  {pick(category.name)}
                  <DirectionalArrow size={15} strokeWidth={1.7} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Modal>
  );
}

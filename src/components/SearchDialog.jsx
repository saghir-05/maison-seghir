import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Modal from "./Modal";
import DirectionalArrow from "./DirectionalArrow";
import { categories } from "../data/categories";
import { useLocalized } from "../hooks/useLocalized";
import "./Dialogs.css";

export default function SearchDialog({ open, onClose }) {
  const { t } = useTranslation();
  const { lang = "ar" } = useParams();
  const pick = useLocalized();
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const close = () => {
    onClose();
    setSearched(false);
    setQuery("");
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
            <X size={19} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <form
          className="search-dialog__form"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            if (!query.trim()) return;
            setSearched(true);
          }}
        >
          <Search
            size={21}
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
            <DirectionalArrow size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </form>

        {searched ? (
          <p className="search-dialog__status" role="status">
            {t("search.status")}
          </p>
        ) : (
          <p className="search-dialog__hint">{t("search.hint")}</p>
        )}

        <div className="search-dialog__collections">
          <p className="search-dialog__label">{t("search.collectionsLabel")}</p>
          <ul className="search-dialog__chips">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  className="search-dialog__chip"
                  to={`/${lang}#categories`}
                  onClick={close}
                >
                  {pick(category.name)}
                  <DirectionalArrow size={13} strokeWidth={1.7} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Modal>
  );
}

import { useState } from "react";
import { Menu, Search } from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "./Logo";
import SearchDialog from "./SearchDialog";
import MobileMenu from "./MobileMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { siteConfig } from "../data/site";
import { useScrolled } from "../hooks/useScrolled";
import { useActiveSection } from "../hooks/useActiveSection";
import "./Navbar.css";

const sectionIds = siteConfig.nav.map((item) => item.id);

export default function Navbar() {
  const { t } = useTranslation();
  const { lang = "ar" } = useParams();
  const { pathname } = useLocation();
  const scrolled = useScrolled(32);
  const active = useActiveSection(sectionIds, pathname);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === `/${lang}`;
  const isCollection =
    pathname.startsWith(`/${lang}/category/`) || pathname.startsWith(`/${lang}/product/`);
  const solid = scrolled || !isHome;
  const activeId = isHome ? active : isCollection ? "products" : "";

  return (
    <>
      <header className={`navbar${solid ? " is-solid" : ""}`}>
        <div className="navbar__inner container">
          <Logo tone={solid ? "dark" : "light"} />

          <nav className="navbar__nav" aria-label={t("nav.mainLabel")}>
            <ul>
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/${lang}${item.href}`}
                    className={activeId === item.id ? "is-active" : undefined}
                    aria-current={activeId === item.id ? "true" : undefined}
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <LanguageSwitcher />

            <button
              type="button"
              className="navbar__icon"
              onClick={() => setSearchOpen(true)}
              aria-label={t("nav.search")}
              aria-haspopup="dialog"
            >
              <Search size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="navbar__icon navbar__menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label={t("nav.openMenu")}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={24} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={activeId} />
    </>
  );
}
